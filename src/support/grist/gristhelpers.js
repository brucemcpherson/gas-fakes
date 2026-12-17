import { SheetUtils } from "../sheetutils.js";

export const DOC_ID_PREFIX = "gristDocId:";
export const DEFAULT_SHEET_NAME = "Sheet1";

export const colLetterToIndex = (letters) => {
  const clean = String(letters || "").trim();
  if (!clean || !/^[A-Za-z]+$/.test(clean)) return 0;
  const parsed = SheetUtils.fromRange(`${clean}1`);
  if (parsed && typeof parsed.startColumnIndex === "number") {
    return parsed.startColumnIndex + 1;
  }
  let idx = 0;
  const upper = clean.toUpperCase();
  for (let i = 0; i < upper.length; i++) {
    idx = idx * 26 + (upper.charCodeAt(i) - 64);
  }
  return idx; // 1-based
};

export const colIndexToLetter = (colNum) => {
  const n = Number(colNum) || 0;
  return n > 0 ? SheetUtils.columnToLetter(n) : "";
};

export const rangeBoundsToA1 = (startRow, startCol, endRow, endCol) => {
  return SheetUtils.toRange(startRow, startCol, endRow, endCol);
};

export const parseA1Range = (rangeStr, defaultTableId = DEFAULT_SHEET_NAME) => {
  let tableId = defaultTableId;
  let a1Part = String(rangeStr ?? "").trim();

  if (!a1Part) {
    return { tableId, startRow: 1, startCol: 1, endRow: null, endCol: null };
  }

  if (a1Part.includes("!")) {
    const bangIdx = a1Part.indexOf("!");
    const rawSheet = a1Part.slice(0, bangIdx).trim();
    tableId =
      rawSheet.replace(/^'(.*)'$/, "$1").replace(/''/g, "'") || defaultTableId;
    a1Part = a1Part.slice(bangIdx + 1).trim();

    if (!a1Part) {
      return { tableId, startRow: 1, startCol: 1, endRow: null, endCol: null };
    }
  }

  const clean = a1Part.replace(/\$/g, "");
  const looksLikeCoords =
    /^([A-Za-z]+\d+)(?::([A-Za-z]+\d+))?$/.test(clean) ||
    /^[A-Za-z]+(?::[A-Za-z]+)?$/.test(clean) ||
    /^\d+(?::\d+)?$/.test(clean);

  if (!looksLikeCoords) {
    const bareSheet = clean.replace(/^'(.*)'$/, "$1").replace(/''/g, "'");
    return {
      tableId: bareSheet || tableId,
      startRow: 1,
      startCol: 1,
      endRow: null,
      endCol: null,
    };
  }

  const parsed = SheetUtils.fromRange(clean);
  if (!parsed) {
    return { tableId, startRow: 1, startCol: 1, endRow: null, endCol: null };
  }

  const startRow =
    typeof parsed.startRowIndex === "number" ? parsed.startRowIndex + 1 : 1;
  const endRow =
    typeof parsed.endRowIndex === "number" ? parsed.endRowIndex : null;
  const startCol =
    typeof parsed.startColumnIndex === "number"
      ? parsed.startColumnIndex + 1
      : 1;
  const endCol =
    typeof parsed.endColumnIndex === "number" ? parsed.endColumnIndex : null;

  return { tableId, startRow, startCol, endRow, endCol };
};

export const shapeByDimension = (rowGrid, majorDimension = "ROWS") => {
  if (majorDimension !== "COLUMNS") return rowGrid;
  if (!Array.isArray(rowGrid) || rowGrid.length === 0) return [];
  const colCount = rowGrid.reduce((m, r) => Math.max(m, r.length), 0);
  return Array.from({ length: colCount }, (_, cIdx) =>
    rowGrid.map((r) => (cIdx < r.length ? r[cIdx] : "")),
  );
};

export const toRowGrid = (values = [], majorDimension = "ROWS") => {
  if (!Array.isArray(values) || values.length === 0) return [];
  if (majorDimension !== "COLUMNS") {
    return values.map((row) => (Array.isArray(row) ? row : [row]));
  }
  const rowCount = values.reduce(
    (m, col) => Math.max(m, Array.isArray(col) ? col.length : 0),
    0,
  );
  return Array.from({ length: rowCount }, (_, rIdx) =>
    values.map((col) =>
      Array.isArray(col) && rIdx < col.length ? col[rIdx] : "",
    ),
  );
};

export const nextDefaultSheetName = (existingNames = []) => {
  const taken = new Set(
    (Array.isArray(existingNames) ? existingNames : []).map((n) => String(n)),
  );
  let idx = taken.size + 1;
  while (taken.has(`${DEFAULT_SHEET_NAME}${idx}`)) {
    idx += 1;
  }
  return `${DEFAULT_SHEET_NAME}${idx}`;
};

export const extractDocIdFromDescription = (description) => {
  if (typeof description !== "string") return null;
  const match = description.match(/gristDocId:([^\s]+)/);
  return match ? match[1] : null;
};

export const withDocIdDescription = (existingDescription, gristDocId) => {
  const marker = `${DOC_ID_PREFIX}${gristDocId}`;
  if (!existingDescription || typeof existingDescription !== "string") {
    return marker;
  }
  if (/gristDocId:[^\s]+/.test(existingDescription)) {
    return existingDescription.replace(/gristDocId:[^\s]+/, marker);
  }
  return `${existingDescription.trim()} ${marker}`.trim();
};
