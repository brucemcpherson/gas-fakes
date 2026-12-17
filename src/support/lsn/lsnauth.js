// handle auth for la suite numerique (lsn)

// Cache tokens keyed by targetUser (or 'service-account' for the base token)
const tokenCache = new Map();

const getNetworkErrorCode = (err) => {
  if (!err || typeof err !== "object") return null;
  if (err.cause?.code) return err.cause.code;
  if (Array.isArray(err.cause?.errors)) {
    const firstWithCode = err.cause.errors.find((e) => e && e.code);
    if (firstWithCode) return firstWithCode.code;
  }
  return err.code || null;
};

const formatTokenFetchError = (contextLabel, url, err) => {
  const code = getNetworkErrorCode(err);
  if (code === "ECONNREFUSED") {
    return (
      `${contextLabel}: connection refused to ${url} (ECONNREFUSED). ` +
      `Nothing is listening on that host/port—if using Docker, the LSN/Keycloak container may be stopped or not publishing this port.`
    );
  }
  const causeDetail = err?.cause?.message ? ` (cause: ${err.cause.message})` : "";
  return `${contextLabel} to ${url} failed: ${err.message}${causeDetail}`;
};

const fetchTokenWithDiagnostics = async (contextLabel, tokenUrl, params) => {
  try {
    return await fetch(tokenUrl, {
      method: "POST",
      body: params,
    });
  } catch (err) {
    const message = formatTokenFetchError(contextLabel, tokenUrl, err);
    throw new Error(message, { cause: err });
  }
};

export const getLsnToken = async (targetUser = null) => {
  const cacheKey = targetUser || "service-account";
  const cached = tokenCache.get(cacheKey);

  // Return cached token if it exists and won't expire in the next 30 seconds
  if (cached && cached.expires > Date.now() + 30000) {
    return cached.token;
  }

  const config = getLsnEnv();

  // 1. Always ensure we have a valid base service account token first
  const serviceToken = targetUser
    ? await getLsnToken(null)
    : await requestServiceAccountToken(config);

  if (!targetUser) {
    return serviceToken;
  }

  // 2. Exchange the service account token for an impersonated user token
  const params = new URLSearchParams({
    grant_type: "urn:ietf:params:oauth:grant-type:token-exchange",
    client_id: config.serviceAccountClientId,
    client_secret: config.serviceAccountClientSecret,
    subject_token: serviceToken,
    subject_token_type: "urn:ietf:params:oauth:token-type:access_token",
    requested_token_type: "urn:ietf:params:oauth:token-type:access_token",
    requested_subject: targetUser,
    audience: "drive", // <-- Matches the client ID where you enabled token-exchange
    scope: "openid email profile",
  });

  const response = await fetchTokenWithDiagnostics(
    "Keycloak impersonation request",
    config.keycloakTokenUrl,
    params,
  );

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(
      `Keycloak impersonation error (${response.status}): ${errorText}`,
    );
  }

  const data = await response.json();
  const entry = {
    token: data.access_token,
    expires: Date.now() + data.expires_in * 1000,
  };

  tokenCache.set(cacheKey, entry);
  return entry.token;
};

const requestServiceAccountToken = async (config) => {
  const params = new URLSearchParams({
    grant_type: "client_credentials",
    scope: "openid email profile",
    client_id: config.serviceAccountClientId,
    client_secret: config.serviceAccountClientSecret,
  });

  const response = await fetchTokenWithDiagnostics(
    "Keycloak service account token request",
    config.keycloakTokenUrl,
    params,
  );

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Keycloak error (${response.status}): ${errorText}`);
  }

  const data = await response.json();
  const entry = {
    token: data.access_token,
    expires: Date.now() + data.expires_in * 1000,
  };

  if (!entry.token || !entry.expires) {
    throw new Error("Failed to retrieve access token from LSN");
  }

  tokenCache.set("service-account", entry);
  return entry.token;
};

export const getLsnDriveApiUrl = () => {
  return getLsnEnv().driveApiUrl.replace(/\/$/, "");
};

const getLsnEnv = () => {
  const keys = {
    driveApiUrl: "LSN_DRIVE_API_URL",
    keycloakTokenUrl: "LSN_KEYCLOAK_TOKEN_URL",
    serviceAccountClientId: "LSN_SERVICE_ACCOUNT_CLIENT_ID",
    serviceAccountClientSecret: "LSN_SERVICE_ACCOUNT_CLIENT_SECRET",
  };

  const pack = Object.keys(keys).reduce((p, key) => {
    p[key] = process.env[keys[key]];
    return p;
  }, {});

  const missingKeys = Object.keys(pack).reduce((p, key) => {
    if (!pack[key]) p.push(key);
    return p;
  }, []);

  if (missingKeys.length > 0) {
    throw new Error(
      `Missing LSN environment variables: ${missingKeys.map((k) => keys[k]).join(", ")}`,
    );
  }

  return pack;
};

export const getLsnRustFsEnv = () => {
  const endpoint =
    process.env.AWS_S3_DOMAIN_REPLACE ||
    process.env.LSN_RUSTFS_ENDPOINT ||
    "http://localhost:9000";
  const bucket = process.env.AWS_STORAGE_BUCKET_NAME;
  const region = process.env.AWS_S3_REGION_NAME;
  const accessKeyId =
    process.env.AWS_S3_ACCESS_KEY_ID || process.env.RUSTFS_ACCESS_KEY;
  const secretAccessKey =
    process.env.AWS_S3_SECRET_ACCESS_KEY || process.env.RUSTFS_SECRET_KEY;

  const missing = [];
  if (!endpoint) missing.push("LSN_RUSTFS_ENDPOINT / AWS_S3_DOMAIN_REPLACE");
  if (!bucket) missing.push("AWS_STORAGE_BUCKET_NAME");
  if (!region) missing.push("AWS_S3_REGION_NAME");
  if (!accessKeyId) missing.push("AWS_S3_ACCESS_KEY_ID / RUSTFS_ACCESS_KEY");
  if (!secretAccessKey) {
    missing.push("AWS_S3_SECRET_ACCESS_KEY / RUSTFS_SECRET_KEY");
  }

  if (missing.length > 0) {
    throw new Error(
      `Missing LSN RustFS/S3 environment variables: ${missing.join(", ")}`,
    );
  }

  return {
    endpoint,
    bucket,
    region,
    accessKeyId,
    secretAccessKey,
  };
};