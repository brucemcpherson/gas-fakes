import { Proxies } from "../proxies.js";
import {
  colIndexToLetter,
  parseA1Range,
  shapeByDimension,
  toRowGrid,
} from "./gristhelpers.js";

/**
 * Range-level operations backed by a Grist document's tables, columns, and records.
 */
export class GristRange {
  constructor(client, docId, defaultSheetName = null) {
    this.client = client;
    this.docId = String(docId);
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

  _normalizeCellValue(raw, colMeta) {
    if (raw === undefined || raw === null) return "";
    const colType = colMeta?.fields?.type || colMeta?.type || "";
    if (
      (colType === "Numeric" || colType === "Int") &&
      typeof raw === "string" &&
      raw.trim() !== "" &&
      !Number.isNaN(Number(raw))
    ) {
      return Number(raw);
    }
    return raw;
  }

  async _loadTableData(explicitTableId = null) {
    const tablesResp = await this.client._request(
      "GET",
      `/api/docs/${this.docId}/tables`,
    );
    const tables = Array.isArray(tablesResp?.tables) ? tablesResp.tables : [];
    const fallbackTable =
      explicitTableId ||
      this.defaultSheetName ||
      (tables[0] ? tables[0].id : "Table1");

    const tableId = tables.some((t) => t.id === fallbackTable)
      ? fallbackTable
      : explicitTableId || (tables[0] ? tables[0].id : fallbackTable);

    const [colsResp, recsResp] = await Promise.all([
      this.client._request(
        "GET",
        `/api/docs/${this.docId}/tables/${encodeURIComponent(tableId)}/columns`,
      ),
      this.client._request(
        "GET",
        `/api/docs/${this.docId}/tables/${encodeURIComponent(tableId)}/records`,
      ),
    ]);

    const columns = Array.isArray(colsResp?.columns) ? colsResp.columns : [];
    const records = Array.isArray(recsResp?.records)
      ? [...recsResp.records].sort((a, b) => (a.id ?? 0) - (b.id ?? 0))
      : [];

    return { tableId, columns, records };
  }

  async _ensureColumns(tableId, existingColumns, targetEndCol) {
    const cols = [...existingColumns];
    const toAdd = [];
    for (let c = cols.length + 1; c <= targetEndCol; c++) {
      const colId = `Col${c}`;
      toAdd.push({ id: colId, fields: { label: colId, type: "Any" } });
    }
    if (toAdd.length === 0) return cols;

    await this.client._request(
      "POST",
      `/api/docs/${this.docId}/tables/${encodeURIComponent(tableId)}/columns`,
      { json: { columns: toAdd } },
    );
    const refreshed = await this.client._request(
      "GET",
      `/api/docs/${this.docId}/tables/${encodeURIComponent(tableId)}/columns`,
    );
    return Array.isArray(refreshed?.columns) ? refreshed.columns : cols;
  }

  async get(rangeNotation, majorDimension = "ROWS") {
    const normalizedRange = this._normalizeRangeNotation(rangeNotation);
    const initial = await this._loadTableData(null);
    const parsed = parseA1Range(normalizedRange, initial.tableId);
    const active =
      parsed.tableId === initial.tableId
        ? initial
        : await this._loadTableData(parsed.tableId);

    const colIds = active.columns.map((c) => c.id);
    const startRow = Math.max(1, parsed.startRow || 1);
    const endRow = parsed.endRow || Math.max(startRow, active.records.length);
    const startCol = Math.max(1, parsed.startCol || 1);
    const endCol = parsed.endCol || Math.max(startCol, colIds.length);

    const rowGrid = [];
    for (let r = startRow; r <= endRow; r++) {
      const rec = active.records[r - 1];
      const rowVals = [];
      for (let c = startCol; c <= endCol; c++) {
        const colMeta = active.columns[c - 1];
        const colId = colMeta?.id;
        const raw = colId && rec?.fields ? rec.fields[colId] : undefined;
        rowVals.push(this._normalizeCellValue(raw, colMeta));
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
      spreadsheetId: this.docId,
      valueRanges,
    };
  }

  async update(rangeNotation, values = [], majorDimension = "ROWS") {
    const normalizedRange = this._normalizeRangeNotation(rangeNotation);
    const rowGrid = toRowGrid(values, majorDimension);
    const initial = await this._loadTableData(null);
    const parsed = parseA1Range(normalizedRange, initial.tableId);
    const active =
      parsed.tableId === initial.tableId
        ? initial
        : await this._loadTableData(parsed.tableId);

    const startRow = Math.max(1, parsed.startRow || 1);
    const startCol = Math.max(1, parsed.startCol || 1);
    const maxRowWidth = rowGrid.reduce(
      (max, r) => Math.max(max, Array.isArray(r) ? r.length : 0),
      0,
    );
    const endCol = Math.max(startCol, startCol + maxRowWidth - 1);

    const columns = await this._ensureColumns(
      active.tableId,
      active.columns,
      endCol,
    );
    const colIds = columns.map((c) => c.id);

    const toUpdate = [];
    const toAdd = [];

    for (let i = 0; i < rowGrid.length; i++) {
      const targetRowIndex = startRow + i - 1;
      const rowCells = Array.isArray(rowGrid[i]) ? rowGrid[i] : [];
      const fields = {};
      for (let j = 0; j < rowCells.length; j++) {
        const colId = colIds[startCol + j - 1];
        if (colId) {
          fields[colId] = rowCells[j];
        }
      }

      const existingRec = active.records[targetRowIndex];
      if (existingRec && existingRec.id !== undefined) {
        toUpdate.push({ id: existingRec.id, fields });
      } else {
        toAdd.push({ fields });
      }
    }

    const endpoint = `/api/docs/${this.docId}/tables/${encodeURIComponent(active.tableId)}/records`;
    if (toUpdate.length > 0) {
      await this.client._request("PATCH", endpoint, {
        json: { records: toUpdate },
      });
    }
    if (toAdd.length > 0) {
      await this.client._request("POST", endpoint, {
        json: { records: toAdd },
      });
    }

    return {
      spreadsheetId: this.docId,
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
      spreadsheetId: this.docId,
      responses,
    };
  }

  async append(rangeNotation, values = [], majorDimension = "ROWS") {
    const normalizedRange = this._normalizeRangeNotation(rangeNotation);
    const initial = await this._loadTableData(null);
    const parsed = parseA1Range(normalizedRange, initial.tableId);
    const active =
      parsed.tableId === initial.tableId
        ? initial
        : await this._loadTableData(parsed.tableId);

    const nextRow = Math.max(parsed.startRow || 1, active.records.length + 1);
    const startCol = Math.max(1, parsed.startCol || 1);
    const a1Start = `${active.tableId}!${colIndexToLetter(startCol)}${nextRow}`;

    const updates = await this.update(a1Start, values, majorDimension);
    return {
      spreadsheetId: this.docId,
      tableRange: rangeNotation,
      updates,
    };
  }

async clear(rangeNotation) {
    const normalizedRange = this._normalizeRangeNotation(rangeNotation);
    const initial = await this._loadTableData(null);
    const parsed = parseA1Range(normalizedRange, initial.tableId);
    const active =
      parsed.tableId === initial.tableId
        ? initial
        : await this._loadTableData(parsed.tableId);

    const colIds = active.columns.map((c) => c.id);
    const startRow = Math.max(1, parsed.startRow || 1);
    const endRow = Math.min(
      parsed.endRow || active.records.length,
      active.records.length,
    );
    const startCol = Math.max(1, parsed.startCol || 1);
    const endCol = Math.min(parsed.endCol || colIds.length, colIds.length);

    const toUpdate = [];
    for (let r = startRow; r <= endRow; r++) {
      const rec = active.records[r - 1];
      if (!rec || rec.id === undefined) continue;
      const fields = {};
      for (let c = startCol; c <= endCol; c++) {
        const colId = colIds[c - 1];
        if (colId) fields[colId] = "";
      }
      toUpdate.push({ id: rec.id, fields });
    }

    if (toUpdate.length > 0) {
      await this.client._request(
        "PATCH",
        `/api/docs/${this.docId}/tables/${encodeURIComponent(active.tableId)}/records`,
        { json: { records: toUpdate } },
      );
    }

    return {
      spreadsheetId: this.docId,
      clearedRange: rangeNotation,
    };
  }

}
/**
 * Create a proxied `GristRange` instance.
 * @param {...any} args Arguments forwarded to `new GristRange(...)`.
 * @returns {GristRange}
 */
export const newGristRange = (...args) => {
  return Proxies.guard(new GristRange(...args));
};