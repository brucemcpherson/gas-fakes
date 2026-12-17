import got from "got";
import { Proxies } from "../proxies.js";
import { isFolder } from "../helpers.js";
import { downloadFromLocalRustFs, uploadToLocalRustFs } from "./localrust.js";
import { lsnUnimplementable } from "./lsnhelpers.js";

/**
 * LSN Drive files resource handler.
 */
export class LsnFiles {
  /**
   * Create a files resource handler bound to an `LsnDrive` client.
   * @param {import('./lsndrive.js').LsnDrive} drive Parent LSN Drive client instance.
   */
  constructor(drive) {
    this.drive = drive;
  }

  /**
   * Retrieve normalized metadata for a single file, folder, or workspace (`'root'`).
   * @mapsTo getFileById
   * @mapsTo getFolderById
   * @param {string|null} fileId Item ID or `'root'`.
   * @param {object} [options] Metadata options.
   * @returns {Promise<object>} Normalized Drive-like item metadata.
   */
  async getFile(fileId, { parentId = null } = {}) {
    if (!fileId || fileId === "root") {
      const workspaceId = await this.drive.getMainWorkspaceId();
      if (!workspaceId) {
        return {
          id: "root",
          name: "LSN Drive Root",
          mimeType: this.drive.folderType,
          kind: "drive#file",
          downloadUri: null,
          downloadUrl: null,
          targetId: null,
          targetMimeType: null,
          targetResourceKey: null,
          resourceKey: null,
          securityUpdateEligible: false,
          securityUpdateEnabled: false,
          parents: [],
          trashed: false,
          starred: false,
          writersCanShare: false,
          description: null,
          capabilities: {
            canEdit: false,
            canRename: false,
            canAddChildren: true,
            canMoveItem: false,
          },
          platform: "lsn",
        };
      }
      fileId = workspaceId;
    }

    const response = await this.drive._request(
      "GET",
      `/external_api/v1.0/items/${fileId}/`,
      { suppressSyncError: true },
    );
    return this.drive.translateFile(response.body, { parentId });
  }

  /**
   * Return the download URL for a non-folder item or `null` when unavailable.
   * @mapsTo getDownloadUrl
   * @param {object|string} itemOrId Normalized item metadata or item ID.
   * @returns {Promise<string|null>}
   */
  async getDownloadUrl(itemOrId) {
    const meta =
      typeof itemOrId === "string" ? await this.getFile(itemOrId) : itemOrId;
    if (!meta || isFolder(meta)) return null;
    return meta.downloadUrl ?? meta.downloadUri ?? null;
  }

  /**
   * Fetch item metadata or raw media bytes in a Drive-compatible response envelope.
   * @param {object} [params] Get request parameters.
   * @returns {Promise<{data: object|number[], response: {status: number}}>}
   */
  async get(params = {}) {
    if (!params?.fileId) {
      throw new Error(
        `fileId required for get operation: ${JSON.stringify(params, null, 2)}`,
      );
    }

    const isMedia =
      params.alt === "media" ||
      (params.params && params.params.alt === "media");

    if (isMedia) {
      const data = await this.downloadFile(params.fileId);
      const resultArray = Array.from(data);

      Object.defineProperty(resultArray, "platform", {
        value: "lsn",
        enumerable: true,
        writable: true,
        configurable: true,
      });

      return {
        data: resultArray,
        response: { status: 200 },
      };
    }

    const data = await this.getFile(params.fileId);
    return {
      data,
      response: { status: 200 },
    };
  }

  /**
   * List children of a parent item (or top-level items when parentId is null).
   * @mapsTo getFiles
   * @mapsTo getFolders
   * @mapsTo continueFileIterator
   * @mapsTo continueFolderIterator
   * @param {string|null} parentId Parent item ID, `'root'`, or `null`.
   * @param {object} [params] Pagination options.
   * @returns {Promise<{files: object[], nextPageToken: string|null}>}
   */
  async listFiles(parentId, params = {}) {
    const actualParentId = await this.drive.resolveParentId(parentId);
    const searchParams = {};
    if (params.maxResults) searchParams.page_size = params.maxResults;
    if (params.pageToken) {
      let token = String(params.pageToken);
      if (
        token.includes("%3A") ||
        token.includes("%2F") ||
        token.includes("%3F")
      ) {
        try {
          token = decodeURIComponent(token);
        } catch (_) {
          // Keep raw token if URI decoding fails
        }
      }
      if (token.startsWith("http://") || token.startsWith("https://")) {
        try {
          const parsedUrl = new URL(token);
          const pageVal = parsedUrl.searchParams.get("page");
          if (pageVal) {
            searchParams.page = pageVal;
          }
        } catch (_) {
          // Ignore unparseable URL token
        }
      } else {
        searchParams.page = token;
      }
    }

    const endpoint = actualParentId
      ? `/external_api/v1.0/items/${actualParentId}/children/`
      : `/external_api/v1.0/items/`;

    const response = await this.drive._request("GET", endpoint, {
      searchParams,
    });

    const body = response.body || {};
    const rawItems = Array.isArray(body)
      ? body
      : body.results || body.items || body.data || [];

    let nextPageToken = null;
    if (body.next) {
      try {
        const nextUrl = new URL(String(body.next), this.drive.baseUrl);
        nextPageToken = nextUrl.searchParams.get("page") || null;
      } catch (_) {
        nextPageToken = null;
      }
    }

    return {
      files: rawItems.map((item) =>
        this.drive.translateFile(item, { parentId: actualParentId }),
      ),
      nextPageToken,
    };
  }

  /**
   * Recursively collect descendant items for unscoped searches.
   * @private
   */
  async _collectDescendants(
    rootParentId,
    maxDepth = 8,
    seen = new Set(),
    { searchHint = null } = {},
  ) {
    const collected = [];
    const queue = [];

    const collectPagedItems = async (parentIdHint = null) => {
      let pageToken = null;
      do {
        const res = await this.listFiles(parentIdHint, {
          maxResults: 100,
          pageToken,
        });
        for (const file of res.files || []) {
          if (!file?.id || seen.has(file.id)) continue;
          seen.add(file.id);
          collected.push(file);
          if (isFolder(file)) {
            queue.push({ parentId: file.id, depth: 1 });
          }
        }
        pageToken = res.nextPageToken || null;
      } while (pageToken);
    };

    try {
      await collectPagedItems(null);
    } catch (_) {
      // Top-level listing may be restricted or empty
    }

    if (rootParentId) {
      queue.push({ parentId: rootParentId, depth: 0 });
    }

    while (queue.length > 0) {
      const { parentId, depth } = queue.shift();
      if (!parentId || depth > maxDepth) continue;
      let files = [];
      try {
        const res = await this.listFiles(parentId, { maxResults: 100 });
        files = res.files || [];
      } catch (_) {
        continue;
      }
      for (const file of files) {
        if (!file?.id || seen.has(file.id)) continue;
        seen.add(file.id);
        collected.push(file);
        if (isFolder(file) && depth < maxDepth) {
          queue.push({ parentId: file.id, depth: depth + 1 });
        }
      }
    }

    if (searchHint) {
      try {
        const searchResp = await this.drive._request(
          "GET",
          "/external_api/v1.0/items/search/",
          {
            searchParams: { q: searchHint },
            suppressSyncError: true,
          },
        );
        const body = searchResp.body || {};
        const raw = Array.isArray(body)
          ? body
          : body.results || body.items || body.data || [];
        for (const item of raw) {
          const translated = this.drive.translateFile(item);
          if (translated?.id && !seen.has(translated.id)) {
            seen.add(translated.id);
            collected.push(translated);
          }
        }
      } catch (_) {
        // Ignore search endpoint errors when falling back
      }
    }

    return collected;
  }

  /**
   * List or search LSN items using a subset of Google Drive `q` syntax.
   * @mapsTo searchFiles
   * @mapsTo searchFolders
   * @mapsTo getFilesByName
   * @mapsTo getFilesByType
   * @mapsTo getFoldersByName
   * @mapsTo getTrashedFiles
   * @mapsTo getTrashedFolders
   * @param {object} [params] Query and pagination parameters.
   * @returns {Promise<{data: {files: object[], nextPageToken: string|null}, response: {status: number}}>}
   */
  async list(params = {}) {
    let parentId = null;
    let hasExplicitParent = false;
    let mimeTypeFilter = null;
    let mimeTypeExclude = false;
    let nameFilter = null;
    let trashedFilter = null;

    if (params.q) {
      const parentMatch = params.q.match(/'([^']*)' in parents/);
      if (parentMatch) {
        parentId = parentMatch[1];
        hasExplicitParent = true;
      }

      const mimeMatch = params.q.match(/mimeType\s*(!?=)\s*'([^']*)'/);
      if (mimeMatch) {
        mimeTypeExclude = mimeMatch[1] === "!=";
        mimeTypeFilter = mimeMatch[2];
      }

      const nameEqMatch = params.q.match(/(?:name|title)\s*=\s*'([^']*)'/);
      const nameContainsMatch = params.q.match(
        /(?:name|title)\s+contains\s+'([^']*)'/i,
      );
      if (nameEqMatch) {
        nameFilter = { mode: "exact", value: nameEqMatch[1] };
      } else if (nameContainsMatch) {
        nameFilter = { mode: "contains", value: nameContainsMatch[1] };
      }

      const trashedMatch = params.q.match(/trashed\s*=\s*(true|false)/i);
      if (trashedMatch) {
        trashedFilter = trashedMatch[1].toLowerCase() === "true";
      }
    }

    let files;
    let nextPageToken = null;

    if (trashedFilter === true && !hasExplicitParent) {
      const trashItems = [];
      let page = 1;
      while (true) {
        const resp = await this.drive._request(
          "GET",
          "/external_api/v1.0/items/trashbin/",
          {
            searchParams: page > 1 ? { page } : undefined,
            suppressSyncError: true,
          },
        );
        const body = resp.body || {};
        const raw = Array.isArray(body)
          ? body
          : body.results || body.items || body.data || [];
        if (!raw.length) break;
        trashItems.push(...raw.map((item) => this.drive.translateFile(item)));
        if (!body.next) break;
        page += 1;
      }
      files = trashItems;
    } else if (hasExplicitParent || (!nameFilter && !mimeTypeFilter)) {
      const result = await this.listFiles(parentId, params);
      files = result.files;
      nextPageToken = result.nextPageToken;
    } else if (nameFilter) {
      const merged = new Map();
      try {
        const searchResp = await this.drive._request(
          "GET",
          "/external_api/v1.0/items/search/",
          {
            searchParams: { q: nameFilter.value },
            suppressSyncError: true,
          },
        );
        const body = searchResp.body || {};
        const raw = Array.isArray(body)
          ? body
          : body.results || body.items || body.data || [];
        for (const item of raw) {
          const translated = this.drive.translateFile(item);
          if (translated?.id) merged.set(translated.id, translated);
        }
      } catch (_) {
        // Fall back to tree traversal
      }

      const matchesName = (f) =>
        nameFilter.mode === "contains"
          ? String(f.name || "").includes(nameFilter.value)
          : f.name === nameFilter.value;

      if (!Array.from(merged.values()).some(matchesName)) {
        const rootId = await this.drive.getMainWorkspaceId();
        const descendants = await this._collectDescendants(rootId);
        for (const item of descendants) {
          if (item?.id && !merged.has(item.id)) {
            merged.set(item.id, item);
          }
        }
      }

      files = Array.from(merged.values());
    } else {
      const rootId = await this.drive.getMainWorkspaceId();
      const searchHint =
        mimeTypeFilter && mimeTypeFilter.toLowerCase().includes("pdf")
          ? "pdf"
          : null;
      files = await this._collectDescendants(rootId, 8, new Set(), {
        searchHint,
      });
    }

    if (typeof trashedFilter === "boolean") {
      files = files.filter((f) => Boolean(f.trashed) === trashedFilter);
    }

    if (mimeTypeFilter) {
      files = files.filter((f) => {
        const match =
          f.mimeType === mimeTypeFilter ||
          (isFolder({ mimeType: mimeTypeFilter }) && isFolder(f));
        return mimeTypeExclude ? !match : match;
      });
    }

    if (nameFilter) {
      files = files.filter((f) =>
        nameFilter.mode === "contains"
          ? String(f.name || "").includes(nameFilter.value)
          : f.name === nameFilter.value,
      );
    }

    return {
      data: {
        files,
        nextPageToken,
      },
      response: { status: 200 },
    };
  }

  /**
   * Create a folder item in LSN Drive under the given parent ID.
   * @mapsTo createFolder
   * @param {string|null} parentId Parent item ID, `'root'`, or `null`.
   * @param {string} name Folder title.
   * @returns {Promise<object>} Normalized folder metadata.
   */
  async createDirectory(parentId, name) {
    const actualParentId = await this.drive.resolveParentId(parentId);
    const endpoint = actualParentId
      ? `/external_api/v1.0/items/${actualParentId}/children/`
      : `/external_api/v1.0/items/`;

    const response = await this.drive._request("POST", endpoint, {
      json: {
        type: "folder",
        title: name,
      },
    });
    return this.drive.translateFile(response.body, {
      parentId: actualParentId,
    });
  }

  /**
   * Three-step LSN external upload flow.
   * @private
   */
  async _presignUpload(
    endpoint,
    filename,
    buffer,
    resolvedMime,
    parentId = null,
  ) {
    const initResponse = await this.drive._request("POST", endpoint, {
      json: {
        type: "file",
        filename: filename || "Untitled",
        size: buffer.length,
      },
    });

    const itemData = initResponse.body;
    const itemId = itemData?.id;

    if (itemData?.policy && buffer.length > 0) {
      const uploadResponse = await got(itemData.policy, {
        method: "PUT",
        headers: {
          "Content-Type": resolvedMime,
          "x-amz-acl": "private",
        },
        body: buffer,
      });

      if (uploadResponse.statusCode < 200 || uploadResponse.statusCode >= 300) {
        throw new Error(
          `LSN presigned upload failed with status ${uploadResponse.statusCode} for item ${itemId || filename}`,
        );
      }
    }

    if (itemId) {
      const uploadEndedResponse = await this.drive._request(
        "POST",
        `/external_api/v1.0/items/${itemId}/upload-ended/`,
        { json: {} },
      );

      if (
        uploadEndedResponse.statusCode < 200 ||
        uploadEndedResponse.statusCode >= 300
      ) {
        throw new Error(
          `LSN upload-ended failed with status ${uploadEndedResponse.statusCode} for item ${itemId}`,
        );
      }

      return this.getFile(itemId, { parentId });
    }

    return this.drive.translateFile(itemData, { parentId });
  }

  /**
   * Upload a new file or replace content of an existing `fileId`.
   * @mapsTo createFile
   * @mapsTo setContent
   * @param {string|null} parentId Target parent ID or `'root'`.
   * @param {string} name File name.
   * @param {Buffer|string} content File bytes or string payload.
   * @param {string} [mimeType] File MIME type.
   * @param {string|null} [fileId=null] Existing item ID to replace.
   * @returns {Promise<object>} Normalized created or replacement item metadata.
   */
  async uploadFile(parentId, name, content, mimeType, fileId = null) {
    const buffer = Buffer.isBuffer(content)
      ? content
      : Buffer.from(content || "");
    const resolvedMime = mimeType || "application/octet-stream";

    if (fileId) {
      const existing = await this.getFile(fileId);
      const targetName = name || existing?.name || "Untitled";
      const targetMime = mimeType || existing?.mimeType || resolvedMime;

      const overwritten = await uploadToLocalRustFs(
        existing,
        buffer,
        targetMime,
      );

      if (overwritten) {
        if (name && existing?.name && name !== existing.name) {
          return this.renameFile(fileId, name);
        }
        return this.getFile(fileId);
      }

      // Fallback when file_key is unavailable: create replacement without deleting existing item
      const rawPath = existing?.__platformCustom?.path;
      const pathParentId =
        typeof rawPath === "string" && rawPath.includes(".")
          ? rawPath.split(".").slice(-2, -1)[0]
          : null;

      const existingParentId =
        existing?.parents?.[0] ||
        existing?.__platformCustom?.parent?.id ||
        existing?.__platformCustom?.parent_id ||
        pathParentId ||
        null;

      const targetParent = existingParentId
        ? await this.drive.resolveParentId(existingParentId)
        : await this.drive.getMainWorkspaceId();

      const endpoint = targetParent
        ? `/external_api/v1.0/items/${targetParent}/children/`
        : `/external_api/v1.0/items/`;

      return this._presignUpload(
        endpoint,
        targetName,
        buffer,
        targetMime,
        targetParent,
      );
    }

    const actualParentId = await this.drive.resolveParentId(parentId);
    const endpoint = actualParentId
      ? `/external_api/v1.0/items/${actualParentId}/children/`
      : `/external_api/v1.0/items/`;

    return this._presignUpload(
      endpoint,
      name || "Untitled",
      buffer,
      resolvedMime,
      actualParentId,
    );
  }

  /**
   * Shortcuts cannot be simulated in LSN Drive.
   * @lsnUnimplementable createShortcut
   */
  createShortcut() {
    return lsnUnimplementable("createShortcut");
  }

  /**
   * Shortcuts with resource keys cannot be simulated in LSN Drive.
   * @lsnUnimplementable createShortcutForTargetIdAndResourceKey
   */
  createShortcutForTargetIdAndResourceKey() {
    return lsnUnimplementable("createShortcutForTargetIdAndResourceKey");
  }

  /**
   * Create a folder or file in LSN Drive in a Drive-compatible response envelope.
   * @param {object} [params] Create request parameters.
   * @returns {Promise<{data: object, response: {status: number}}>}
   */
  async create(params = {}) {
    const isDir = isFolder(params.resource);
    const parentId = params.resource?.parents?.[0];
    const name = params.resource?.name;
    const content = params.content;
    const mimeType = params.mimeType || params.resource?.mimeType;

    if (mimeType === "application/vnd.google-apps.shortcut") {
      return lsnUnimplementable("createShortcut");
    }

    const data = isDir
      ? await this.createDirectory(parentId, name)
      : await this.uploadFile(parentId, name, content ?? "", mimeType);

    return {
      data,
      response: { status: 200 },
    };
  }

  /**
   * Copy a folder or file in LSN Drive, preserving target parent and name.
   * @mapsTo makeCopy
   * @param {object} [params] Copy request parameters.
   * @returns {Promise<{data: object, response: {status: number}}>}
   */
  async copy(params = {}) {
    const fileId = params?.fileId;
    if (!fileId) {
      throw new Error(
        `fileId required for copy operation: ${JSON.stringify(params, null, 2)}`,
      );
    }

    const sourceMeta = await this.getFile(fileId);
    const targetName =
      params?.resource?.name || params?.name || sourceMeta?.name || "Untitled";

    const requestedParent =
      params?.resource?.parents?.[0] ||
      (Array.isArray(params?.parents) ? params.parents[0] : null);

    const fallbackParent =
      sourceMeta?.parents?.[0] ||
      sourceMeta?.__platformCustom?.parent?.id ||
      sourceMeta?.__platformCustom?.parent_id ||
      null;

    const targetParent = requestedParent
      ? await this.drive.resolveParentId(requestedParent)
      : fallbackParent
        ? await this.drive.resolveParentId(fallbackParent)
        : await this.drive.getMainWorkspaceId();

    if (isFolder(sourceMeta)) {
      const folderCopy = await this.createDirectory(targetParent, targetName);
      if (folderCopy && !folderCopy.parents?.length && targetParent) {
        folderCopy.parents = [String(targetParent)];
      }
      return {
        data: folderCopy,
        response: { status: 200 },
      };
    }

    const bytes = await this.downloadFile(fileId);
    const resolvedMime =
      params?.mimeType ||
      params?.resource?.mimeType ||
      sourceMeta?.mimeType ||
      "application/octet-stream";

    const copiedFile = await this.uploadFile(
      targetParent,
      targetName,
      bytes,
      resolvedMime,
    );

    if (copiedFile && !copiedFile.parents?.length && targetParent) {
      copiedFile.parents = [String(targetParent)];
    }

    return {
      data: copiedFile,
      response: { status: 200 },
    };
  }

  /**
   * Delete an item in LSN Drive by ID, treating HTTP 404 as already removed.
   * @mapsTo remove
   * @param {string} fileId Item ID to delete.
   * @returns {Promise<boolean>} `true` when deleted or already absent.
   */
  async deleteFile(fileId) {
    try {
      await this.drive._request(
        "DELETE",
        `/external_api/v1.0/items/${fileId}/`,
        { suppressSyncError: true },
      );
      return true;
    } catch (err) {
      if (err.statusCode === 404) return true;
      throw err;
    }
  }

  /**
   * Restore a trashed item via `/external_api/v1.0/items/{id}/restore/`.
   * @mapsTo setTrashed
   * @param {string} fileId Item ID to restore.
   * @returns {Promise<object>} Restored normalized item metadata.
   */
  async restoreFile(fileId) {
    const response = await this.drive._request(
      "POST",
      `/external_api/v1.0/items/${fileId}/restore/`,
      { json: {} },
    );
    const body = response.body || {};
    const restoredId =
      body.id || body.item?.id || body.restored_item?.id || fileId;
    return this.getFile(String(restoredId));
  }

  /**
   * Rename an item by updating its LSN `title`.
   * @mapsTo setName
   * @param {string} fileId Item ID to rename.
   * @param {string} name New item name.
   * @returns {Promise<object>} Updated normalized item metadata.
   */
  async renameFile(fileId, name) {
    const response = await this.drive._request(
      "PATCH",
      `/external_api/v1.0/items/${fileId}/`,
      {
        json: { title: name },
      },
    );
    return this.drive.translateFile(response.body);
  }

  /**
   * Update an item's description field.
   * @mapsTo setDescription
   * @param {string} fileId Item ID to update.
   * @param {string|null} description New description text.
   * @returns {Promise<object>} Updated normalized item metadata.
   */
  async setDescription(fileId, description) {
    const response = await this.drive._request(
      "PATCH",
      `/external_api/v1.0/items/${fileId}/`,
      {
        json: { description },
      },
    );
    return this.drive.translateFile(response.body);
  }

  /**
   * Add or remove favorite (`is_favorite`) state on an item.
   * @mapsTo setStarred
   * @param {string} fileId Item ID to update.
   * @param {boolean} starred Whether the item should be marked as favorite or starred.
   * @returns {Promise<object>} Updated normalized item metadata.
   */
  async setFavorite(fileId, starred) {
    const method = starred ? "POST" : "DELETE";
    await this.drive._request(
      method,
      `/external_api/v1.0/items/${fileId}/favorite/`,
      method === "POST" ? { json: {} } : {},
    );
    return this.getFile(fileId);
  }

  /**
   * Move an item to a different parent folder or workspace.
   * @mapsTo moveTo
   * @param {string} fileId Item ID to move.
   * @param {string|null} destinationParentId Destination parent ID or `'root'`.
   * @returns {Promise<object>} Updated normalized item metadata.
   */
  async moveFile(fileId, destinationParentId) {
    const destId = await this.drive.resolveParentId(destinationParentId);
    const response = await this.drive._request(
      "POST",
      `/external_api/v1.0/items/${fileId}/move/`,
      {
        json: { target_parent_id: destId },
      },
    );
    return this.drive.translateFile(response.body, { parentId: destId });
  }

  /**
   * Download file bytes from LSN.
   * @mapsTo getBlob
   * @param {string} fileId Item ID to download.
   * @param {object} [options] Download and polling options.
   * @returns {Promise<Buffer>} Downloaded file bytes.
   */
  async downloadFile(
    fileId,
    {
      maxAnalyzeWaitMs = 15000,
      pollIntervalMs = 300,
      allowLocalMediaAuthForbidden = false,
    } = {},
  ) {
    if (!fileId) {
      throw new Error("fileId is required for downloadFile");
    }

    const deadline = Date.now() + maxAnalyzeWaitMs;
    let metaResponse = await this.drive._request(
      "GET",
      `/external_api/v1.0/items/${fileId}/`,
    );
    let meta = metaResponse.body || {};

    while (meta.upload_state === "analyzing" && Date.now() < deadline) {
      await new Promise((resolve) => setTimeout(resolve, pollIntervalMs));
      metaResponse = await this.drive._request(
        "GET",
        `/external_api/v1.0/items/${fileId}/`,
      );
      meta = metaResponse.body || {};
    }

    if (meta.upload_state === "analyzing") {
      throw new Error(
        `LSN item ${fileId} remained in upload_state="analyzing" after ${maxAnalyzeWaitMs}ms`,
      );
    }

    const isDir =
      meta.type === "folder" ||
      meta.type === "workspace" ||
      Boolean(meta.main_workspace);

    if (isDir) {
      throw new Error(`Cannot download folder/workspace item ${fileId}`);
    }

    if (meta.upload_state === "suspicious") {
      throw new Error(
        `LSN item ${fileId} is flagged as suspicious (upload_state: ${meta.upload_state})`,
      );
    }

    const downloadEndpoint = `/external_api/v1.0/items/${fileId}/download/`;
    let targetUrl = null;

    try {
      const initDownload = await this.drive._request("GET", downloadEndpoint, {
        followRedirect: false,
        responseType: "buffer",
        suppressSyncError: true,
      });

      if (initDownload.statusCode >= 200 && initDownload.statusCode < 300) {
        return Buffer.isBuffer(initDownload.body)
          ? initDownload.body
          : Buffer.from(initDownload.body || "");
      }

      targetUrl = initDownload.headers?.location || meta.url || null;
    } catch (err) {
      const statusCode = err.statusCode || err.response?.statusCode;
      const location = err.response?.headers?.location;

      if (statusCode >= 300 && statusCode < 400 && location) {
        targetUrl = location;
      } else if (meta.url) {
        targetUrl = meta.url;
      } else {
        throw new Error(
          `LSN download failed at ${downloadEndpoint} for item ${fileId} (upload_state: ${meta.upload_state || "unknown"}): ${err.message}`,
          { cause: err },
        );
      }
    }

    if (!targetUrl) {
      throw new Error(
        `LSN download returned no target URL for item ${fileId} (upload_state: ${meta.upload_state || "unknown"})`,
      );
    }

    const resolvedTarget = targetUrl.startsWith("http")
      ? targetUrl
      : `${this.drive.baseUrl}${targetUrl.startsWith("/") ? "" : "/"}${targetUrl}`;

    const parsedTarget = new URL(resolvedTarget);
    const isPresigned =
      parsedTarget.searchParams.has("X-Amz-Signature") ||
      parsedTarget.searchParams.has("X-Amz-Algorithm") ||
      parsedTarget.searchParams.has("Signature") ||
      parsedTarget.searchParams.has("AWSAccessKeyId");
    const isLocalMediaProxy = parsedTarget.pathname.startsWith("/media/");
    const isLocalHostTarget = ["localhost", "127.0.0.1", "::1"].includes(
      parsedTarget.hostname,
    );

    try {
      const mediaResponse = isPresigned
        ? await got(resolvedTarget, {
            method: "GET",
            responseType: "buffer",
            headers: { Accept: "*/*" },
          })
        : await this.drive._request("GET", resolvedTarget, {
            headers: { Accept: "*/*" },
            responseType: "buffer",
            suppressSyncError: true,
          });

      return Buffer.isBuffer(mediaResponse.body)
        ? mediaResponse.body
        : Buffer.from(mediaResponse.body || "");
    } catch (err) {
      const statusCode = err.statusCode || err.response?.statusCode || null;

      if (statusCode === 403 && isLocalMediaProxy && !isPresigned) {
        if (isLocalHostTarget) {
          try {
            return await downloadFromLocalRustFs(meta, resolvedTarget);
          } catch (rustErr) {
            throw new Error(
              `LSN /media/ returned 403 and local RustFS fallback failed for item ${fileId} (key=${meta.file_key || "unknown"}): ${rustErr.message}`,
              { cause: rustErr },
            );
          }
        }

        const mediaAuthMsg =
          `LSN /media/ proxy rejected external Bearer token with 403 for item ${fileId} (${resolvedTarget}) ` +
          `because /api/v1.0/items/media-auth/ uses SessionAuthentication rather than ResourceServerAuthentication in this stack`;

        if (allowLocalMediaAuthForbidden) {
          console.warn(`[LSN downloadFile] ${mediaAuthMsg}`);
          return Buffer.alloc(0);
        }

        throw new Error(mediaAuthMsg, { cause: err });
      }

      throw new Error(
        `LSN download failed for item ${fileId} (${resolvedTarget}, status=${statusCode ?? "unknown"}, upload_state: ${meta.upload_state || "unknown"}): ${err.message}`,
        { cause: err },
      );
    }
  }

  /**
   * Dispatch file update operations.
   * @param {object} [params] Update request parameters.
   * @returns {Promise<{data: object, response: {status: number}}>}
   */
  async update(params = {}) {
    const { fileId, resource, bytes, mimeType } = params;
    if (!fileId) {
      throw new Error(
        `No fileId provided for update ${JSON.stringify(params)}`,
      );
    }

    let currentId = fileId;
    let latestData = null;

    if (resource && Reflect.has(resource, "trashed")) {
      if (resource.trashed) {
        await this.deleteFile(currentId);
        const data = await this.getFile(currentId);
        return { data, response: { status: 200 } };
      } else {
        latestData = await this.restoreFile(currentId);
        if (latestData?.id) {
          currentId = latestData.id;
        }
        return { data: latestData, response: { status: 200 } };
      }
    }

    if (resource?.name) {
      latestData = await this.renameFile(currentId, resource.name);
      if (latestData?.id) {
        currentId = latestData.id;
      }
    }

    if (resource && Reflect.has(resource, "description")) {
      latestData = await this.setDescription(currentId, resource.description);
      if (latestData?.id) {
        currentId = latestData.id;
      }
    }

    if (resource && typeof resource.starred === "boolean") {
      latestData = await this.setFavorite(currentId, resource.starred);
      if (latestData?.id) {
        currentId = latestData.id;
      }
    }

    if (params.addParents) {
      latestData = await this.moveFile(currentId, params.addParents);
      if (latestData?.id) {
        currentId = latestData.id;
      }
    }

    if (bytes) {
      const targetName = resource?.name || latestData?.name || null;
      const targetMime = mimeType || latestData?.mimeType || null;
      latestData = await this.uploadFile(
        null,
        targetName,
        bytes,
        targetMime,
        currentId,
      );
      if (resource && Reflect.has(resource, "writersCanShare")) {
        latestData = {
          ...latestData,
          writersCanShare: Boolean(resource.writersCanShare),
        };
      }
      return { data: latestData, response: { status: 200 } };
    }

    const baseData = latestData || (await this.getFile(currentId));
    const finalData =
      resource && Reflect.has(resource, "writersCanShare")
        ? { ...baseData, writersCanShare: Boolean(resource.writersCanShare) }
        : baseData;

    return { data: finalData, response: { status: 200 } };
  }
}

/**
 * Create a proxied `LsnFiles` instance.
 * @param {...any} args Arguments forwarded to `new LsnFiles(...)`.
 * @returns {LsnFiles}
 */
export const newLsnFiles = (...args) => {
  return Proxies.guard(new LsnFiles(...args));
};
