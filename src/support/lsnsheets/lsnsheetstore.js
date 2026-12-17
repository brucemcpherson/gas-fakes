import xlsx from "node-xlsx";
import { Proxies } from "../proxies.js";
import { newLsnDrive } from "../lsn/lsndrive.js";
import { newLsnSheetRange } from "./lsnsheetrange.js";
import {
  DEFAULT_SHEET_NAME,
  XLSX_MIME_TYPE,
  ensureXlsxFilename,
  stripXlsxExtension,
} from "./lsnsheethelpers.js";

const normalizeSheets = (rawSheets) => {
  const list = Array.isArray(rawSheets) ? rawSheets : [];
  if (list.length === 0) {
    return [{ sheetId: 0, name: DEFAULT_SHEET_NAME, data: [] }];
  }

  let nextId = 0;
  const usedIds = new Set();

  return list.map((s, idx) => {
    let sheetId;
    if (
      typeof s?.sheetId === "number" &&
      Number.isInteger(s.sheetId) &&
      s.sheetId >= 0 &&
      !usedIds.has(s.sheetId)
    ) {
      sheetId = s.sheetId;
    } else {
      while (usedIds.has(nextId)) {
        nextId += 1;
      }
      sheetId = nextId;
    }
    usedIds.add(sheetId);
    if (sheetId >= nextId) {
      nextId = sheetId + 1;
    }

    return {
      sheetId,
      name: String(s?.name || `${DEFAULT_SHEET_NAME}${idx + 1}`),
      data: Array.isArray(s?.data)
        ? s.data.map((row) => (Array.isArray(row) ? [...row] : []))
        : [],
    };
  });
};

/**
 * Manages parsed node-xlsx sheet arrays backed by .xlsx items in LSN Drive.
 */
export class LsnSheetStore {
  constructor(Auth, files = null) {
    this.Auth = Auth;
    this.files = files;
    this.cache = new Map(); // fileId -> { fileId, meta, sheets, dirty }
  }

  async ensureFiles() {
    if (this.files) return this.files;
    if (!this.Auth) {
      throw new Error("Auth is required to initialize LSN Drive files");
    }
    const token =
      typeof this.Auth.getAccessToken === "function"
        ? await this.Auth.getAccessToken()
        : null;
    const effectiveUser =
      typeof this.Auth.getEffectiveUser === "function"
        ? await this.Auth.getEffectiveUser()
        : null;

    const drive = newLsnDrive({ token, effectiveUser });
    this.files = drive.files;
    return this.files;
  }

  range(spreadsheetId, defaultSheetName = null) {
    return newLsnSheetRange(this, spreadsheetId, defaultSheetName);
  }

  async loadEntry(fileId, { forceReload = false } = {}) {
    const id = String(fileId);
    if (!forceReload && this.cache.has(id)) {
      return this.cache.get(id);
    }

    const files = await this.ensureFiles();
    const meta = await files.getFile(id);
    const bytes = await files.downloadFile(id);

    let sheets = normalizeSheets([]);
    if (bytes && bytes.length > 0) {
      const buf = Buffer.isBuffer(bytes) ? bytes : Buffer.from(bytes);
      sheets = normalizeSheets(xlsx.parse(buf));
    }

    const entry = { fileId: id, meta, sheets, dirty: false };
    this.cache.set(id, entry);
    return entry;
  }

  markDirty(fileId) {
    const entry = this.cache.get(String(fileId));
    if (entry) entry.dirty = true;
  }

  async flush(fileId, { force = false } = {}) {
    const id = String(fileId);
    const entry = this.cache.get(id);
    if (!entry) return null;
    if (!entry.dirty && !force) return entry.meta;

    const files = await this.ensureFiles();
    const buffer = xlsx.build(entry.sheets);
    const filename = entry.meta?.name || ensureXlsxFilename(id);

    const updatedMeta = await files.uploadFile(
      null,
      filename,
      buffer,
      XLSX_MIME_TYPE,
      id,
    );

    entry.dirty = false;
    entry.meta = updatedMeta || entry.meta;
    return entry.meta;
  }

  async createSpreadsheet(title, parentId = null, sheetConfig = null) {
    const files = await this.ensureFiles();
    const cleanTitle = String(title || "Untitled Spreadsheet");
    const filename = ensureXlsxFilename(cleanTitle);

    const firstSheetName =
      sheetConfig?.properties?.title || DEFAULT_SHEET_NAME;
    const colCount =
      sheetConfig?.properties?.gridProperties?.columnCount || 10;
    const rowCount =
      sheetConfig?.properties?.gridProperties?.rowCount || 1000;

    const sheets = normalizeSheets([{ name: firstSheetName, data: [] }]);
    const buffer = xlsx.build(sheets);

    const createdMeta = await files.uploadFile(
      parentId,
      filename,
      buffer,
      XLSX_MIME_TYPE,
    );

    const fileId = String(createdMeta.id);
    this.cache.set(fileId, {
      fileId,
      meta: createdMeta,
      sheets,
      dirty: false,
    });

    return {
      spreadsheetId: fileId,
      properties: {
        title: stripXlsxExtension(createdMeta?.name || cleanTitle),
      },
      sheets: [
        {
          properties: {
            sheetId: sheets[0].sheetId,
            title: firstSheetName,
            index: 0,
            gridProperties: {
              rowCount,
              columnCount: colCount,
            },
          },
        },
      ],
    };
  }

  async getSpreadsheet(fileId, { forceReload = false } = {}) {
    const entry = await this.loadEntry(fileId, { forceReload });
    entry.sheets = normalizeSheets(entry.sheets);
    const title = stripXlsxExtension(entry.meta?.name || entry.fileId);

    return {
      spreadsheetId: entry.fileId,
      properties: { title },
      sheets: entry.sheets.map((ws, index) => {
        const rowCount = ws.data.length;
        const colCount = ws.data.reduce(
          (m, r) => Math.max(m, Array.isArray(r) ? r.length : 0),
          0,
        );
        return {
          properties: {
            sheetId: ws.sheetId,
            title: ws.name,
            index,
            gridProperties: {
              rowCount: Math.max(rowCount, 1000),
              columnCount: Math.max(colCount, 26),
            },
          },
        };
      }),
    };
  }
}

export const newLsnSheetStore = (...args) => {
  return Proxies.guard(new LsnSheetStore(...args));
};
