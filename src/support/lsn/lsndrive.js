import got from "got";
import { syncError } from "../workersync/synclogger.js";
import { Proxies } from "../proxies.js";
import { getLsnDriveApiUrl } from "./lsnauth.js";
import { isFolder, folderType } from "../helpers.js";
import { newLsnAbout } from "./lsnabout.js";
import { newLsnFiles } from "./lsnfiles.js";
import { newLsnPermissions } from "./lsnpermissions.js";

/**
 * La Suite Numerique (LSN) Drive API client.
 */
export class LsnDrive {
  /**
   * Create an LSN Drive client instance.
   * @param {object} [options] Client configuration options.
   * @param {string} [options.token] Bearer access token for LSN Drive API.
   * @param {object|null} [options.effectiveUser] Cached effective user object.
   * @param {string} [options.baseUrl] Override for the LSN Drive API base URL.
   */
  constructor({ token, effectiveUser, baseUrl } = {}) {
    this.token = token;
    this.__effectiveUser = effectiveUser || null;
    this.baseUrl = (baseUrl || getLsnDriveApiUrl()).replace(/\/$/, "");
    this.folderType = folderType;
    this.__mainWorkspaceId = null;
    this.__about = newLsnAbout(this);
    this.__files = newLsnFiles(this);
    this.__permissions = newLsnPermissions(this);
  }

  /**
   * Get the LSN Drive about resource handler.
   * @returns {import('./lsnabout.js').LsnAbout}
   */
  get about() {
    return this.__about;
  }

  /**
   * Get the LSN Drive files resource handler.
   * @returns {import('./lsnfiles.js').LsnFiles}
   */
  get files() {
    return this.__files;
  }

  /**
   * Get the LSN Drive permissions resource handler.
   * @returns {import('./lsnpermissions.js').LsnPermissions}
   */
  get permissions() {
    return this.__permissions;
  }
  
  /**
   * Centralized HTTP request handler for LSN Drive external API calls.
   * @private
   * @param {string} method HTTP method.
   * @param {string} path Relative API path or full URL.
   * @param {object} [options] Request options passed to `got`.
   * @returns {Promise<import('got').Response<any>>}
   */
  async _request(method, path, options = {}) {
    const url = path.startsWith("http") ? path : `${this.baseUrl}${path}`;
    const { headers, responseType, suppressSyncError, ...otherOptions } =
      options;

    const requestOptions = {
      method: method.toUpperCase(),
      headers: {
        Authorization: `Bearer ${this.token}`,
        Accept: "application/json",
        ...headers,
      },
      responseType: responseType || "json",
      ...otherOptions,
    };

    try {
      return await got(url, requestOptions);
    } catch (err) {
      let msg = `LSN API Error [${method} ${path}]: ${err.message}`;
      if (err.response?.body) {
        const body =
          typeof err.response.body === "object"
            ? JSON.stringify(err.response.body)
            : String(err.response.body);
        msg += ` - Response: ${body}`;
      }

      const error = new Error(msg);
      error.statusCode = err.response?.statusCode || err.statusCode;
      error.code =
        err.response?.body?.error?.code || err.response?.body?.code || err.code;
      error.response = err.response;

      if (!suppressSyncError && typeof syncError === "function") {
        syncError(msg);
      }

      throw error;
    }
  }

  /**
   * Retrieve the current authenticated or impersonated LSN user profile.
   * @param {boolean} [forceRefresh=false] Bypass cached effective user.
   * @returns {Promise<object>} LSN `UserMe` record from `/external_api/v1.0/users/me/`.
   */
  async getEffectiveUser(forceRefresh = false) {
    if (this.__effectiveUser && !forceRefresh) {
      return this.__effectiveUser;
    }

    const response = await this._request("GET", "/external_api/v1.0/users/me/");
    this.__effectiveUser = response.body;
    return this.__effectiveUser;
  }

  /**
   * Resolve the main workspace ID if one exists.
   * @mapsTo getRootFolder
   * @returns {Promise<string|null>} Main workspace ID or `null` when unavailable.
   */
  async getMainWorkspaceId() {
    if (this.__mainWorkspaceId) return this.__mainWorkspaceId;

    const response = await this._request("GET", "/external_api/v1.0/items/");
    const body = response.body;
    const items = Array.isArray(body)
      ? body
      : body?.results || body?.items || body?.data || [];

    const mainWorkspace = items.find((item) => Boolean(item.main_workspace));
    this.__mainWorkspaceId = mainWorkspace?.id
      ? String(mainWorkspace.id)
      : null;
    return this.__mainWorkspaceId;
  }

  /**
   * Normalize an LSN Drive `Item` / `ListItem` payload into a Google Drive-like metadata object.
   * @mapsTo getId
   * @mapsTo getName
   * @mapsTo getMimeType
   * @mapsTo getSize
   * @mapsTo getDescription
   * @mapsTo getUrl
   * @mapsTo getDownloadUrl
   * @mapsTo getTargetId
   * @mapsTo getTargetMimeType
   * @mapsTo getTargetResourceKey
   * @mapsTo getResourceKey
   * @mapsTo getSecurityUpdateEligible
   * @mapsTo getSecurityUpdateEnabled
   * @mapsTo getDateCreated
   * @mapsTo getLastUpdated
   * @mapsTo getParents
   * @mapsTo isStarred
   * @mapsTo isTrashed
   * @param {object|null} lsnItem Raw LSN item payload.
   * @param {object} [options] Translation options.
   * @param {string|null} [options.parentId=null] Known parent item ID.
   * @returns {object|null} Normalized Drive-like file metadata object, or `null`.
   */
  translateFile(lsnItem, { parentId: explicitParentId = null } = {}) {
    if (!lsnItem) return null;

    const id = lsnItem.id != null ? String(lsnItem.id) : undefined;
    const isRootOrWorkspace =
      Boolean(lsnItem.main_workspace) || lsnItem.type === "workspace";
    const isDir =
      isRootOrWorkspace ||
      lsnItem.type === "folder" ||
      lsnItem.type === "restriction";

    let parentId = null;
    if (!isRootOrWorkspace) {
      if (explicitParentId) {
        parentId = String(explicitParentId);
      } else if (lsnItem.parent?.id) {
        parentId = String(lsnItem.parent.id);
      } else if (lsnItem.parent_id) {
        parentId = String(lsnItem.parent_id);
      } else if (
        typeof lsnItem.path === "string" &&
        lsnItem.path.includes(".")
      ) {
        const parts = lsnItem.path.split(".").filter(Boolean);
        if (parts.length >= 2) {
          parentId = parts[parts.length - 2];
        }
      }
    }

    const downloadUri = isDir
      ? null
      : lsnItem.url_permalink || lsnItem.url || null;

    const restrictionTarget =
      lsnItem.target && typeof lsnItem.target === "object"
        ? lsnItem.target
        : null;

    return {
      id,
      downloadUri,
      downloadUrl: downloadUri,
      targetId: restrictionTarget?.id ? String(restrictionTarget.id) : null,
      targetMimeType: null,
      targetResourceKey: null,
      resourceKey: null,
      securityUpdateEligible: false,
      securityUpdateEnabled: false,
      name: lsnItem.title ?? lsnItem.filename ?? "",
      description: lsnItem.description ?? null,
      mimeType: isDir
        ? folderType
        : lsnItem.mimetype || "application/octet-stream",
      kind: "drive#file",
      createdTime: lsnItem.created_at ?? null,
      modifiedTime: lsnItem.updated_at ?? lsnItem.created_at ?? null,
      size: String(lsnItem.size ?? 0),
      parents: parentId ? [parentId] : [],
      trashed: Boolean(lsnItem.deleted_at),
      starred: Boolean(lsnItem.is_favorite),
      writersCanShare: Boolean(lsnItem.writersCanShare),
      capabilities: {
        canEdit: Boolean(
          lsnItem.abilities?.update ??
          lsnItem.abilities?.partial_update ??
          true,
        ),
        canRename: Boolean(
          lsnItem.abilities?.partial_update ??
          lsnItem.abilities?.update ??
          true,
        ),
        canAddChildren: Boolean(lsnItem.abilities?.children_create ?? isDir),
        canMoveItem: Boolean(lsnItem.abilities?.move ?? true),
      },
      webViewLink: lsnItem.url || lsnItem.url_permalink || null,
      platform: "lsn",
      __platformCustom: { ...lsnItem },
    };
  }

  /**
   * Resolve Drive `'root'` or empty parent IDs to LSN's main workspace ID.
   * @param {string|null|undefined} parentId Target parent ID or `'root'`.
   * @returns {Promise<string|null>} Resolved parent item ID.
   */
  async resolveParentId(parentId) {
    if (!parentId || parentId === "root") {
      return this.getMainWorkspaceId();
    }
    return String(parentId);
  }
}

/**
 * Create a proxied `LsnDrive` instance.
 * @param {...any} args Arguments forwarded to `new LsnDrive(...)`.
 * @returns {LsnDrive}
 */
export const newLsnDrive = (...args) => {
  return Proxies.guard(new LsnDrive(...args));
};