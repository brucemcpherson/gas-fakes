/**
 * Auth and Init
 * all these functions run in the worker
 * thus turning async operations into sync
 * note
 * - arguments and returns must be serializable ie. primitives or plain objects
 */
import got from "got";
import { Auth } from "./auth.js";
import { syncError, syncLog, syncWarn } from "./workersync/synclogger.js";
import { readFile, writeFile, mkdir } from "fs/promises";
import path from "path";
import { newKSuiteDrive } from "./ksuite/kdrive.js";
import { getMsGraphToken, mapGasScopesToMsGraph } from "./msgraph/msauth.js";
import { MsGraph } from "./msgraph/msclient.js";
import { CodaConstants } from "./coda/constants.js";
import { fetchCodaProfile } from "./coda/codaauth.js";
import { getLsnToken } from "./lsn/lsnauth.js";
import { newLsnDrive } from "./lsn/lsndrive.js";

const decodeJwtPayload = (token) => {
  if (!token || typeof token !== "string") return null;
  const parts = token.split(".");
  if (parts.length !== 3) return null;
  try {
    return JSON.parse(Buffer.from(parts[1], "base64url").toString("utf8"));
  } catch {
    return null;
  }
};

let _loggedSummary = false;

/**
 * initialize key stuff at the beginning such as manifest content and settings
 * @param {object} p pargs
 * @param {string} p.manifestPath where to find the manifest by default
 * @param {string} p.claspPath where to find the clasp file by default
 * @param {string} p.settingsPath where to find the settings file
 * @param {string} p.cachePath the cache files
 * @param {string} p.propertiesPath the properties file location
 * @param {string} p.fakeId a fake script id to use if one isnt in the settings
 * @param {string[]} [p.platformAuth] list of platforms to authenticate
 * @return {object} the finalized versions of all the above
 */
export const sxInit = async ({
  manifestPath,
  claspPath,
  settingsPath,
  cachePath,
  propertiesPath,
  fakeId,
  platformAuth,
}) => {
  // Default to google if nothing specified
  const platforms =
    platformAuth ||
    (process.env.GF_PLATFORM_AUTH
      ? process.env.GF_PLATFORM_AUTH.split(",")
      : ["google"]);

  // get a file and parse if it exists
  const getIfExists = async (file) => {
    if (!file) return {};
    try {
      const content = await readFile(file, { encoding: "utf8" });
      return JSON.parse(content);
    } catch (err) {
      return {};
    }
  };

  const manifestFile = process.env.GF_MANIFEST_PATH || manifestPath;
  const claspFile = process.env.GF_CLASP_PATH || claspPath;

  const [manifest, clasp] = await Promise.all([
    getIfExists(manifestFile),
    getIfExists(claspFile),
  ]);

  const manifestExists = Object.keys(manifest).length > 0;

  // Emulate manifest scopes from .env if missing or empty
  if (!manifest.oauthScopes || manifest.oauthScopes.length === 0) {
    const envScopes = Array.from(
      new Set([
        ...(process.env.DEFAULT_SCOPES || "").split(","),
        ...(process.env.EXTRA_SCOPES || "").split(","),
      ]),
    )
      .map((s) => s.trim())
      .filter((s) => s);

    if (envScopes.length > 0) {
      manifest.oauthScopes = envScopes;
      if (!manifest.timeZone) {
        manifest.timeZone = process.env.GF_TIMEZONE || "America/New_York";
      }
      if (!_loggedSummary) {
        if (manifestExists) {
          syncLog(
            `...appsscript.json found but 'oauthScopes' is missing. Emulating scopes from .env file`,
          );
        } else {
          syncLog(
            `...appsscript.json missing. Emulating manifest using scopes from .env file`,
          );
        }
      }
    } else if (!_loggedSummary) {
      if (manifestExists) {
        syncWarn(
          `...Warning: appsscript.json found but 'oauthScopes' is missing, and no DEFAULT_SCOPES/EXTRA_SCOPES defined in .env. Downstream API calls may fail with 'insufficient authentication scopes'.`,
        );
      } else {
        syncWarn(
          `...Warning: No appsscript.json found and no DEFAULT_SCOPES/EXTRA_SCOPES defined in .env. Downstream API calls may fail with 'insufficient authentication scopes'.`,
        );
      }
    }
  }

  const settings = {
    manifest: manifestFile,
    clasp: claspFile,
    scriptId: process.env.GF_SCRIPT_ID || clasp.scriptId || fakeId,
    documentId: process.env.GF_DOCUMENT_ID || null,
    cache: process.env.GF_CACHE_PATH || cachePath,
    properties: process.env.GF_PROPERTIES_PATH || propertiesPath,
  };

  const identities = {};

  // --- Google Auth Block ---
  let finalScopes = [];
  if (platforms.includes("google")) {
    try {
      // Ensure platform is set for info discovery
      Auth.setPlatform("google");

      const scopes = manifest.oauthScopes || [];
      const mandatoryScopes = [
        "openid",
        "https://www.googleapis.com/auth/userinfo.email",
        "https://www.googleapis.com/auth/cloud-platform",
      ];
      const scopeSet = new Set(scopes);
      mandatoryScopes.forEach((scope) => scopeSet.add(scope));
      finalScopes = Array.from(scopeSet);

      // Check for file-type scopes that also require Drive scope
      const hasWorkspaceFileScope = finalScopes.some(
        (s) =>
          s.includes("auth/spreadsheets") ||
          s.includes("auth/documents") ||
          s.includes("auth/presentations") ||
          s.includes("auth/forms"),
      );
      const hasDriveScope = finalScopes.some((s) => s.includes("auth/drive"));

      if (hasWorkspaceFileScope && !hasDriveScope && !_loggedSummary) {
        const envScopesStr =
          (process.env.DEFAULT_SCOPES || "") +
          "," +
          (process.env.EXTRA_SCOPES || "");
        const envHasDrive = envScopesStr.includes("auth/drive");

        if (envHasDrive) {
          syncWarn(
            `...Warning: A Workspace file scope (e.g., spreadsheets) was requested, but the Drive scope is missing from your appsscript.json. Your .env file permits Drive access, so please add "https://www.googleapis.com/auth/drive" to your appsscript.json.`,
          );
        } else {
          syncWarn(
            `...Warning: A Workspace file scope (e.g., spreadsheets) was requested, but the Drive scope is missing. Please add "https://www.googleapis.com/auth/drive" to your appsscript.json and .env file (EXTRA_SCOPES), then re-run 'gas-fakes auth' to re-authenticate.`,
          );
        }
      }

      await Auth.setAuth(finalScopes);

      const [activeInfo, effectiveInfo] = await Promise.all([
        Auth.getSourceAccessTokenInfo(),
        Auth.getAccessTokenInfo(),
      ]);

      const activeUser = {
        id:
          activeInfo.tokenInfo.sub ||
          activeInfo.tokenInfo.email ||
          activeInfo.tokenInfo.user_id ||
          "unknown-active-user",
        email: activeInfo.tokenInfo.email,
        token: activeInfo.token,
      };
      const effectiveUser = {
        id:
          effectiveInfo.tokenInfo.sub ||
          effectiveInfo.tokenInfo.email ||
          effectiveInfo.tokenInfo.user_id ||
          "unknown-effective-user",
        email: effectiveInfo.tokenInfo.email,
        token: effectiveInfo.token,
      };

      if (!effectiveUser.email) {
        syncWarn(
          `...Warning: Could not resolve user email from OAuth token. Session.getActiveUser().getEmail() will return undefined.`,
        );
        syncWarn(
          `...To fix: add 'openid' and 'https://www.googleapis.com/auth/userinfo.email' to your appsscript.json scopes and re-run 'gas-fakes auth', or set GOOGLE_WORKSPACE_SUBJECT=your@email.com in your .env.`,
        );
      }

      identities.google = {
        activeUser,
        effectiveUser,
        projectId: Auth.getProjectId(),
        tokenScopes:
          effectiveInfo.tokenInfo.scopes || effectiveInfo.tokenInfo.scope,
        authMethod: Auth.getAuthMethod("google"),
      };

      // Set current worker identity to google for remainder of init if needed
      Auth.setIdentity("google", identities.google);
    } catch (err) {
      syncWarn(`Google authentication failed: ${err.message}`);

      // Provide guidance for Domain Wide Delegation issues
      if (err.message.includes("unauthorized_client")) {
        const msg = [
          "",
          "=".repeat(80),
          "GOOGLE AUTHENTICATION ERROR: unauthorized_client",
          "The scopes defined in your appsscript.json are not currently authorized.",
          "",
          "The following scopes are required:",
          finalScopes.join(","),
          "",
          "To fix this:",
          "1. Run 'gas-fakes init'",
          "2. Run 'gas-fakes auth' to re-authenticate and sync your appsscript.json scopes.",
          "3. If this is a Service Account with Domain-Wide Delegation (DWD), ensure these scopes are also added in the Google Admin Console (Security -> API Controls).",
          "=".repeat(80),
          "",
        ].join("\n");
        console.error(msg);
        process.exit(1);
      }

      if (
        !platforms.includes("ksuite") &&
        !platforms.includes("msgraph") &&
        !platforms.includes("coda") &&
        !platforms.includes("lsn")
      )
        throw err;
    }
  }

  // --- lsn Auth Block
  if (platforms.includes("lsn")) {
    try {
      Auth.setPlatform("lsn");
      const targetUser =
        process.env.LSN_SUBJECT ||
        process.env.LSN_TARGET_USER ||
        process.env.LSN_USER_EMAIL ||
        null;

      const lsnToken = await getLsnToken(targetUser);
      // at this point we dont know the effective user
      const lsnDrive = newLsnDrive({
        token: lsnToken,
        effectiveUser: undefined,
      });
      const me = await lsnDrive.getEffectiveUser();

      if (!me || (!me.id && !me.email)) {
        throw new Error("Could not retrieve LSN user info.");
      }

      const effectiveUser = {
        id: String(me.id || me.email),
        email: me.email,
        name: me.full_name || me.short_name || me.email,
        token: lsnToken,
      };

      let activeUser = effectiveUser;
      if (targetUser) {
        const serviceToken = await getLsnToken(null);
        const saClaims = decodeJwtPayload(serviceToken);
        if (saClaims) {
          activeUser = {
            id: String(saClaims.sub || saClaims.email || "service-account"),
            email: saClaims.email || saClaims.sub,
            name: saClaims.name || saClaims.preferred_username,
            token: serviceToken,
          };
        }
      }

      const tokenClaims = decodeJwtPayload(lsnToken);

      identities.lsn = {
        activeUser,
        effectiveUser,
        accessToken: lsnToken,
        projectId: null,
        tokenScopes: tokenClaims?.scope || "",
        authMethod: targetUser ? "token-exchange" : "client_credentials",
      };

      Auth.setIdentity("lsn", identities.lsn);
    } catch (err) {
      syncWarn(`LSN authentication failed: ${err.message}`);
      if (
        !platforms.includes("google") &&
        !platforms.includes("ksuite") &&
        !platforms.includes("msgraph") &&
        !platforms.includes("coda")
      )
        throw err;
    }
  }
  // --- KSuite Auth Block ---
  if (platforms.includes("ksuite")) {
    const kToken = process.env.KSUITE_TOKEN;
    if (!kToken) {
      syncWarn(
        "ksuite requested in platformAuth but KSUITE_TOKEN is missing from environment.",
      );
    } else {
      try {
        Auth.setPlatform("ksuite");
        // at this point we dont know the the effective user
        const kDrive = newKSuiteDrive({
          token: kToken,
          effectiveUser: undefined,
        });
        const accountId = await kDrive.getAccountId();

        if (!accountId)
          throw new Error("Could not retrieve Infomaniak account info.");

        const kUser = {
          id: String(accountId),
          email: process.env.KSUITE_EMAIL || "ksuite-user@infomaniak.com",
          token: kToken,
        };

        identities.ksuite = {
          activeUser: kUser,
          effectiveUser: kUser,
          accessToken: kToken,
          projectId: null,
          authMethod: "token",
        };

        Auth.setIdentity("ksuite", identities.ksuite);
      } catch (err) {
        syncWarn(`KSuite authentication failed: ${err.message}`);
        if (
          !platforms.includes("google") &&
          !platforms.includes("msgraph") &&
          !platforms.includes("coda") &&
          !platforms.includes("lsn")
        )
          throw err;
      }
    }
  }

  // --- Coda Auth Block ---
  if (platforms.includes("coda")) {
    const codaKey = process.env.CODA_API_KEY;
    if (!codaKey) {
      syncWarn(
        "coda requested in platformAuth but CODA_API_KEY is missing from environment.",
      );
    } else {
      try {
        Auth.setPlatform("coda");
        let codaUser = {
          id: CodaConstants.DEFAULT_USER_ID,
          email:
            process.env.CODA_USER_EMAIL || CodaConstants.DEFAULT_USER_EMAIL,
          name: CodaConstants.DEFAULT_USER_NAME,
          token: codaKey,
        };

        try {
          codaUser = await fetchCodaProfile(codaKey);
        } catch (fetchErr) {
          syncWarn(
            `Coda profile fetch failed, using fallback identity: ${fetchErr.message}`,
          );
        }

        identities.coda = {
          activeUser: codaUser,
          effectiveUser: codaUser,
          accessToken: codaKey,
          projectId: null,
          authMethod: "token",
        };

        Auth.setIdentity("coda", identities.coda);
      } catch (err) {
        syncWarn(`Coda authentication failed: ${err.message}`);
        if (
          !platforms.includes("google") &&
          !platforms.includes("msgraph") &&
          !platforms.includes("ksuite") &&
          !platforms.includes("lsn")
        )
          throw err;
      }
    }
  }

  // --- MS Graph Auth Block ---
  if (platforms.includes("msgraph")) {
    try {
      Auth.setPlatform("msgraph");

      // If we already have a valid identity (passed from main thread), use it
      if (Auth.hasAuth("msgraph")) {
        const id = Auth.getActiveUser(); // This will return the sync-ed user
        identities.msgraph = {
          activeUser: Auth.getActiveUser(),
          effectiveUser: Auth.getEffectiveUser(),
          accessToken: await Auth.getAccessToken(),
          projectId: null,
          authMethod: Auth.getAuthMethod("msgraph") || "native",
        };
        if (!Auth._msgraphSyncedLogged) {
          syncLog("...using MS Graph identity synchronized from main process");
          Auth._msgraphSyncedLogged = true;
        }
      } else {
        const gasScopes = manifest.oauthScopes || [];
        const msScopes = mapGasScopesToMsGraph(gasScopes);

        const token = await getMsGraphToken(msScopes);
        const msGraph = new MsGraph(token);
        const me = await msGraph.getMe();

        const msUser = {
          id: me.id,
          email:
            me.userPrincipalName || me.mail || "msgraph-user@microsoft.com",
          token: token,
        };

        identities.msgraph = {
          activeUser: msUser,
          effectiveUser: msUser,
          accessToken: token,
          projectId: null,
          authMethod: "native",
        };

        Auth.setIdentity("msgraph", identities.msgraph);
      }
    } catch (err) {
      syncWarn(`Microsoft Graph authentication failed: ${err.message}`);
      if (
        !platforms.includes("google") &&
        !platforms.includes("ksuite") &&
        !platforms.includes("coda") &&
        !platforms.includes("lsn")
      )
        throw err;
    }
  }

  // Restore default platform context only if not already set or defaulted
  // Auth.setPlatform(defaultPlatform);

  // Final Summary Report (Concise, single instance)
  if (!_loggedSummary) {
    const summary = Object.keys(identities)
      .map((p) => {
        const id = identities[p];
        const isImpersonating =
          id.activeUser?.email !== id.effectiveUser?.email;
        const userPart = isImpersonating
          ? `${id.activeUser?.email} impersonating ${id.effectiveUser?.email}`
          : id.effectiveUser?.email;

        const methodPart = id.authMethod
          ? ` via ${id.authMethod.toUpperCase()}`
          : "";
        return `${p}${methodPart} (${userPart})`;
      })
      .join(", ");

    if (summary) {
      const scriptIdSource = process.env.GF_SCRIPT_ID
        ? "env"
        : clasp.scriptId
          ? "clasp"
          : "random";
      syncLog(`...authorized backends: ${summary}`);
      syncLog(
        `...using scriptId: ${settings.scriptId} (source: ${scriptIdSource})`,
      );
      _loggedSummary = true;
    }
  }

  return {
    identities,
    settings,
    manifest,
    clasp,
  };
};
