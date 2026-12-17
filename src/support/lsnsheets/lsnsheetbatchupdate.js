
import { colIndexToLetter, nextDefaultSheetName } from "./lsnsheethelpers.js";

const allocateSheetId = (sheets) => {
  let maxId = -1;
  sheets.forEach((s, idx) => {
    const candidate = typeof s?.sheetId === "number" ? s.sheetId : idx;
    if (candidate > maxId) maxId = candidate;
  });
  return maxId + 1;
};

const findSheetIndexById = (sheets, sheetId) => {
  if (sheetId === undefined || sheetId === null) return -1;
  const numericId = Number(sheetId);
  if (Number.isNaN(numericId)) return -1;

  return sheets.findIndex((s) => typeof s?.sheetId === "number" && s.sheetId === numericId);
};

const resolveTargetSheet = (sheets, sheetId) => {
  if (sheetId !== undefined && sheetId !== null) {
    const idx = findSheetIndexById(sheets, sheetId);
    if (idx >= 0) {
      return { sheet: sheets[idx], index: idx };
    }
  }
  return sheets.length > 0 ? { sheet: sheets[0], index: 0 } : null;
};

const handleAddSheet = (sheets, req) => {
  const existingNames = sheets.map((s) => s.name);
  const title =
    req.addSheet.properties?.title || nextDefaultSheetName(existingNames);
  const colCount = req.addSheet.properties?.gridProperties?.columnCount || 26;
  const rowCount = req.addSheet.properties?.gridProperties?.rowCount || 1000;

  const sheetId = allocateSheetId(sheets);
  sheets.push({ sheetId, name: title, data: [] });
  const index = sheets.length - 1;

  return {
    addSheet: {
      properties: {
        sheetId,
        title,
        index,
        gridProperties: {
          rowCount,
          columnCount: colCount,
        },
      },
    },
  };
};

const handleDeleteSheet = (sheets, req) => {
  if (sheets.length <= 1) {
    throw new Error("Cannot delete the last remaining sheet in a spreadsheet");
  }

  const delReq = req.deleteSheet || {};
  let targetIdx = -1;

  if (delReq.sheetId !== undefined && delReq.sheetId !== null) {
    targetIdx = findSheetIndexById(sheets, delReq.sheetId);
  }

  if (targetIdx < 0 && delReq.title) {
    targetIdx = sheets.findIndex((s) => s.name === delReq.title);
  }

  if (targetIdx >= 0 && targetIdx < sheets.length) {
    sheets.splice(targetIdx, 1);
  }

  return { deleteSheet: {} };
};

const handleUpdateSheetProperties = (sheets, req) => {
  const props = req.updateSheetProperties.properties || {};
  const fieldsList = String(req.updateSheetProperties.fields || "")
    .split(",")
    .map((f) => f.trim())
    .filter(Boolean);

  const nonTitleFields = fieldsList.filter((f) => f !== "title");
  if (nonTitleFields.length > 0) {
    throw new Error(
      `LSN updateSheetProperties fields not supported: ${nonTitleFields.join(", ")}`,
    );
  }

  const resolved = resolveTargetSheet(sheets, props.sheetId);
  if (
    resolved?.sheet &&
    props.title &&
    (fieldsList.length === 0 || fieldsList.includes("title"))
  ) {
    resolved.sheet.name = String(props.title);
  }

  return { updateSheetProperties: {} };
};

const handleUpdateCells = async (store, spreadsheetId, sheets, req) => {
  const uc = req.updateCells;
  const gridRange = uc.range || {};
  const resolved = resolveTargetSheet(sheets, gridRange.sheetId);
  if (!resolved?.sheet) return { updateCells: {} };

  const sheetName = resolved.sheet.name;
  const startRow = (gridRange.startRowIndex ?? 0) + 1;
  const startCol = (gridRange.startColumnIndex ?? 0) + 1;

  if (Array.isArray(uc.rows) && uc.rows.length > 0) {
    const values = uc.rows.map((r) =>
      (r.values || []).map((cell) => {
        const v = cell?.userEnteredValue;
        if (!v) return "";
        if ("stringValue" in v) return v.stringValue;
        if ("numberValue" in v) return v.numberValue;
        if ("boolValue" in v) return v.boolValue;
        if ("formulaValue" in v) return v.formulaValue;
        return "";
      }),
    );
    const startRef = `${sheetName}!${colIndexToLetter(startCol)}${startRow}`;
    await store.range(spreadsheetId).update(startRef, values, "ROWS");
  } else {
    const endRow = Math.max(startRow, gridRange.endRowIndex ?? startRow);
    const endCol = Math.max(startCol, gridRange.endColumnIndex ?? startCol);
    const a1Range = `${sheetName}!${colIndexToLetter(startCol)}${startRow}:${colIndexToLetter(endCol)}${endRow}`;
    await store.range(spreadsheetId).clear(a1Range);
  }

  return { updateCells: {} };
};

const handleInsertDimension = (sheets, req) => {
  const ins = req.insertDimension || {};
  const range = ins.range || {};
  const dimension = range.dimension || "ROWS";
  const startIndex = Number.isInteger(range.startIndex) ? range.startIndex : 0;
  const endIndex = Number.isInteger(range.endIndex)
    ? range.endIndex
    : startIndex + 1;
  const count = Math.max(1, endIndex - startIndex);

  const resolved = resolveTargetSheet(sheets, range.sheetId);
  if (!resolved?.sheet) return { insertDimension: {} };
  const sheet = resolved.sheet;

  if (dimension === "ROWS") {
    const blankRows = Array.from({ length: count }, () => []);
    sheet.data.splice(startIndex, 0, ...blankRows);
  } else if (dimension === "COLUMNS") {
    const blanks = Array.from({ length: count }, () => "");
    sheet.data = sheet.data.map((row) => {
      const r = Array.isArray(row) ? [...row] : [];
      return [
        ...r.slice(0, startIndex),
        ...blanks,
        ...r.slice(startIndex),
      ];
    });
  } else {
    throw new Error(
      `LSN insertDimension unsupported dimension: ${dimension}`,
    );
  }

  return { insertDimension: {} };
};

const handleDeleteDimension = (sheets, req) => {
  const del = req.deleteDimension || {};
  const range = del.range || {};
  const dimension = range.dimension || "ROWS";
  const startIndex = Number.isInteger(range.startIndex) ? range.startIndex : 0;
  const endIndex = Number.isInteger(range.endIndex)
    ? range.endIndex
    : startIndex + 1;
  const count = Math.max(1, endIndex - startIndex);

  const resolved = resolveTargetSheet(sheets, range.sheetId);
  if (!resolved?.sheet) return { deleteDimension: {} };
  const sheet = resolved.sheet;

  if (dimension === "ROWS") {
    sheet.data.splice(startIndex, count);
  } else if (dimension === "COLUMNS") {
    sheet.data = sheet.data.map((row) => {
      const r = Array.isArray(row) ? [...row] : [];
      r.splice(startIndex, count);
      return r;
    });
  } else {
    throw new Error(
      `LSN deleteDimension unsupported dimension: ${dimension}`,
    );
  }

  return { deleteDimension: {} };
};

export const applySpreadsheetBatchUpdate = async (
  store,
  spreadsheetId,
  requests = [],
) => {
  const id = String(spreadsheetId);
  const entry = await store.loadEntry(id);
  const replies = [];

  for (const req of Array.isArray(requests) ? requests : []) {
    const reqKeys = Object.keys(req || {});
    if (reqKeys.length === 0) {
      throw new Error(
        "LSN spreadsheets.batchUpdate received empty request object",
      );
    }

    let reply;
    if (req.addSheet) {
      reply = handleAddSheet(entry.sheets, req);
    } else if (req.deleteSheet) {
      reply = handleDeleteSheet(entry.sheets, req);
    } else if (req.updateSheetProperties) {
      reply = handleUpdateSheetProperties(entry.sheets, req);
    } else if (req.updateCells) {
      reply = await handleUpdateCells(store, id, entry.sheets, req);
    } else if (req.insertDimension) {
      reply = handleInsertDimension(entry.sheets, req);
    } else if (req.deleteDimension) {
      reply = handleDeleteDimension(entry.sheets, req);
    } else {
      throw new Error(
        `LSN spreadsheets.batchUpdate request not supported: ${reqKeys.join(", ")}`,
      );
    }

    replies.push(reply);
  }

  store.markDirty(id);
  await store.flush(id);

  return {
    spreadsheetId: id,
    replies,
  };
};
