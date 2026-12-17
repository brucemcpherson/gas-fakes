import { Proxies } from "../proxies.js";
import {
  DEFAULT_SHEET_NAME,
  colIndexToLetter,
  parseA1Range,
  shapeByDimension,
  toRowGrid,
} from "./lsnsheethelpers.js";

/**
 * Range-level operations backed by node-xlsx sheet arrays stored in LsnSheetStore.
 */
export class LsnSheetRange {
  constructor(store, spreadsheetId, defaultSheetName = null) {
    this.store = store;
    this.spreadsheetId = String(spreadsheetId);
    this.defaultSheetName = defaultSheetName || null;
  }

  _normalizeRangeNotation(rangeNotation) {
    const raw = String(rangeNotation || "A1").trim();
    if (!this.defaultSheetName || raw.includes("!")) {
      return raw;
    }
    const escaped = String(this.defaultSheetName).replace(/'/g, "''");
    return `'${escaped}'!${raw}`;
  }

  _resolveSheet(sheets, requestedSheetName) {
    if (requestedSheetName) {
      const exact = sheets.find((s) => s.name === requestedSheetName);
      if (exact) return exact;
    }
    if (this.defaultSheetName) {
      const def = sheets.find((s) => s.name === this.defaultSheetName);
      if (def) return def;
    }
    if (sheets.length === 0) {
      sheets.push({ name: DEFAULT_SHEET_NAME, data: [] });
    }
    return sheets[0];
  }

  async get(rangeNotation, majorDimension = "ROWS") {
    const normalizedRange = this._normalizeRangeNotation(rangeNotation);
    const entry = await this.store.loadEntry(this.spreadsheetId);
    const parsed = parseA1Range(normalizedRange, DEFAULT_SHEET_NAME);
    const sheet = this._resolveSheet(entry.sheets, parsed.sheetName);

    const maxRows = sheet.data.length;
    const maxCols = sheet.data.reduce(
      (m, r) => Math.max(m, Array.isArray(r) ? r.length : 0),
      0,
    );

    const startRow = Math.max(1, parsed.startRow || 1);
    const endRow = parsed.endRow || Math.max(startRow, maxRows || 1);
    const startCol = Math.max(1, parsed.startCol || 1);
    const endCol = parsed.endCol || Math.max(startCol, maxCols || 1);

    const rowGrid = [];
    for (let r = startRow; r <= endRow; r++) {
      const row = Array.isArray(sheet.data[r - 1]) ? sheet.data[r - 1] : [];
      const rowVals = [];
      for (let c = startCol; c <= endCol; c++) {
        const val = row[c - 1];
        rowVals.push(val === undefined || val === null ? "" : val);
      }
      rowGrid.push(rowVals);
    }

    return {
      range: rangeNotation,
      majorDimension,
      values: shapeByDimension(rowGrid, majorDimension),
    };
  }

  async batchGet(ranges = [], majorDimension = "ROWS") {
    const list = Array.isArray(ranges) ? ranges : [];
    const valueRanges = await Promise.all(
      list.map((r) => this.get(r, majorDimension)),
    );
    return {
      spreadsheetId: this.spreadsheetId,
      valueRanges,
    };
  }

  async update(rangeNotation, values = [], majorDimension = "ROWS") {
    const normalizedRange = this._normalizeRangeNotation(rangeNotation);
    const rowGrid = toRowGrid(values, majorDimension);
    const entry = await this.store.loadEntry(this.spreadsheetId);
    const parsed = parseA1Range(normalizedRange, DEFAULT_SHEET_NAME);
    const sheet = this._resolveSheet(entry.sheets, parsed.sheetName);

    const startRow = Math.max(1, parsed.startRow || 1);
    const startCol = Math.max(1, parsed.startCol || 1);
    let maxRowWidth = 0;

    for (let i = 0; i < rowGrid.length; i++) {
      const rowIdx = startRow + i - 1;
      if (!Array.isArray(sheet.data[rowIdx])) {
        sheet.data[rowIdx] = [];
      }
      const rowCells = Array.isArray(rowGrid[i]) ? rowGrid[i] : [];
      if (rowCells.length > maxRowWidth) maxRowWidth = rowCells.length;

      for (let j = 0; j < rowCells.length; j++) {
        const colIdx = startCol + j - 1;
        const cellVal = rowCells[j];
        sheet.data[rowIdx][colIdx] =
          cellVal === undefined || cellVal === null ? "" : cellVal;
      }
    }

    this.store.markDirty(this.spreadsheetId);
    await this.store.flush(this.spreadsheetId);

    return {
      spreadsheetId: this.spreadsheetId,
      updatedRange: rangeNotation,
      updatedRows: rowGrid.length,
      updatedColumns: maxRowWidth,
      updatedCells: rowGrid.length * maxRowWidth,
    };
  }

  async batchUpdate(data = [], defaultMajorDimension = "ROWS") {
    const items = Array.isArray(data) ? data : [];
    const responses = [];
    for (const item of items) {
      const res = await this.update(
        item.range,
        item.values || [],
        item.majorDimension || defaultMajorDimension,
      );
      responses.push(res);
    }
    return {
      spreadsheetId: this.spreadsheetId,
      responses,
    };
  }

  async append(rangeNotation, values = [], majorDimension = "ROWS") {
    const normalizedRange = this._normalizeRangeNotation(rangeNotation);
    const entry = await this.store.loadEntry(this.spreadsheetId);
    const parsed = parseA1Range(normalizedRange, DEFAULT_SHEET_NAME);
    const sheet = this._resolveSheet(entry.sheets, parsed.sheetName);

    let lastNonEmptyRow = 0;
    for (let r = sheet.data.length; r >= 1; r--) {
      const row = sheet.data[r - 1];
      if (
        Array.isArray(row) &&
        row.some((v) => v !== undefined && v !== null && v !== "")
      ) {
        lastNonEmptyRow = r;
        break;
      }
    }

    const nextRow = Math.max(parsed.startRow || 1, lastNonEmptyRow + 1);
    const startCol = Math.max(1, parsed.startCol || 1);
    const a1Start = `${sheet.name}!${colIndexToLetter(startCol)}${nextRow}`;

    const updates = await this.update(a1Start, values, majorDimension);
    return {
      spreadsheetId: this.spreadsheetId,
      tableRange: rangeNotation,
      updates,
    };
  }

  async clear(rangeNotation) {
    const normalizedRange = this._normalizeRangeNotation(rangeNotation);
    const entry = await this.store.loadEntry(this.spreadsheetId);
    const parsed = parseA1Range(normalizedRange, DEFAULT_SHEET_NAME);
    const sheet = this._resolveSheet(entry.sheets, parsed.sheetName);

    const maxRows = sheet.data.length;
    const maxCols = sheet.data.reduce(
      (m, r) => Math.max(m, Array.isArray(r) ? r.length : 0),
      0,
    );

    const startRow = Math.max(1, parsed.startRow || 1);
    const endRow = Math.min(parsed.endRow || maxRows, maxRows);
    const startCol = Math.max(1, parsed.startCol || 1);
    const endCol = Math.min(parsed.endCol || maxCols, maxCols);

    for (let r = startRow; r <= endRow; r++) {
      const row = sheet.data[r - 1];
      if (!Array.isArray(row)) continue;
      for (let c = startCol; c <= endCol; c++) {
        row[c - 1] = "";
      }
    }

    this.store.markDirty(this.spreadsheetId);
    await this.store.flush(this.spreadsheetId);

    return {
      spreadsheetId: this.spreadsheetId,
      clearedRange: rangeNotation,
    };
  }
}

export const newLsnSheetRange = (...args) => {
  return Proxies.guard(new LsnSheetRange(...args));
};