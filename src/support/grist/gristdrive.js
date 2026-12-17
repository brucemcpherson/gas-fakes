import { Proxies } from "../proxies.js";
import {
  DOC_ID_PREFIX,
  extractDocIdFromDescription,
  withDocIdDescription,
} from "./gristhelpers.js";
import { newLsnDrive } from "../lsn/lsndrive.js";

export const GRIST_MIME_TYPE = "application/vnd.grist.doc";

export class GristDriveLinker {
  constructor(Auth, gristClient) {
    this.Auth = Auth;
    this.grist = gristClient;
    this.lsnToGrist = new Map();
    this.gristToLsn = new Map();
  }

  async getLsnDrive() {
    if (!this.Auth) return null;
    const token =
      typeof this.Auth.getAccessToken === "function"
        ? await this.Auth.getAccessToken()
        : null;
    if (!token) return null;

    const effectiveUser =
      typeof this.Auth.getEffectiveUser === "function"
        ? await this.Auth.getEffectiveUser()
        : null;

    return newLsnDrive({ token, effectiveUser });
  }

  linkIds(lsnId, gristDocId) {
    if (!lsnId || !gristDocId) return;
    const lsnStr = String(lsnId);
    const gristStr = String(gristDocId);
    this.lsnToGrist.set(lsnStr, gristStr);
    this.gristToLsn.set(gristStr, lsnStr);
  }

  getLsnId(gristDocId, fallbackId = null) {
    return this.gristToLsn.get(String(gristDocId)) || fallbackId;
  }

  async resolveGristDocId(id, { autoProvision = false } = {}) {
    const rawId = String(id);

    if (this.gristToLsn.has(rawId)) {
      return rawId;
    }

    if (this.lsnToGrist.has(rawId)) {
      return this.lsnToGrist.get(rawId);
    }

    const lsnDrive = await this.getLsnDrive();
    if (!lsnDrive) return rawId;

    let meta = null;
    try {
      meta = await lsnDrive.files.getFile(rawId);
    } catch {
      return rawId;
    }

    const linkedDocId = extractDocIdFromDescription(meta?.description);
    if (linkedDocId) {
      this.linkIds(rawId, linkedDocId);
      return String(linkedDocId);
    }

    if (!autoProvision) {
      return rawId;
    }

    const title = meta?.name || rawId;
    const createdDoc = await this.grist.createDocument(title);
    const newDocId = createdDoc?.spreadsheetId;

    if (newDocId) {
      const resolvedDocId = String(newDocId);
      this.linkIds(rawId, resolvedDocId);
      try {
        await lsnDrive.files.setDescription(
          rawId,
          withDocIdDescription(meta?.description, resolvedDocId),
        );
      } catch {
        // Non-fatal if metadata update isn't permitted
      }
      return resolvedDocId;
    }

    return rawId;
  }

  async createLsnDriveEntry(title, gristDocId, parentId = null) {
    const lsnDrive = await this.getLsnDrive();
    if (!lsnDrive) return null;

    const cleanTitle = String(title || "Untitled Spreadsheet");
    const payload = JSON.stringify({ gristDocId, title: cleanTitle });

    let created;
    try {
      created = await lsnDrive.files.uploadFile(
        parentId,
        cleanTitle,
        payload,
        GRIST_MIME_TYPE,
      );
    } catch (err) {
      const msg = String(err?.message || "");
      const needsExt =
        msg.includes("item_create_file_extension_not_allowed") &&
        !/\.[A-Za-z0-9]{1,8}$/.test(cleanTitle);

      if (!needsExt) {
        throw err;
      }

      created = await lsnDrive.files.uploadFile(
        parentId,
        `${cleanTitle}.json`,
        payload,
        GRIST_MIME_TYPE,
      );

      if (created?.id && typeof lsnDrive.files.renameFile === "function") {
        try {
          await lsnDrive.files.renameFile(created.id, cleanTitle);
        } catch {
          // Non-fatal if renaming isn't allowed
        }
      }
    }

    if (created?.id) {
      this.linkIds(created.id, gristDocId);
      try {
        await lsnDrive.files.setDescription(
          created.id,
          `${DOC_ID_PREFIX}${gristDocId}`,
        );
      } catch {
        // Non-fatal if description patch is not allowed
      }
    }

    return created;
  }
}

/**
 * Create a proxied `GristDriveLinker` instance.
 * @param {...any} args Arguments forwarded to `new GristDriveLinker(...)`.
 * @returns {GristDriveLinker}
 */
export const newGristDriveLinker = (...args) => {
  return Proxies.guard(new GristDriveLinker(...args));
};