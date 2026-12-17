import { colIndexToLetter, nextDefaultSheetName } from "./gristhelpers.js";
import { lsnUnimplementable } from "../lsn/lsnhelpers.js";

const UNIMPLEMENTABLE_BATCH_UPDATE_REQS = [
  "createDeveloperMetadata",
  "updateDeveloperMetadata",
  "deleteDeveloperMetadata",
  "addConditionalFormatRule",
  "updateConditionalFormatRule",
  "deleteConditionalFormatRule",
  "addProtectedRange",
  "updateProtectedRange",
  "deleteProtectedRange",
  "addNamedRange",
  "updateNamedRange",
  "deleteNamedRange",
  "addBanding",
  "updateBanding",
  "deleteBanding",
  "addChart",
  "updateChart",
  "updateChartObjectPosition",
  "deleteEmbeddedObject",
];

const handleDeleteDimension = async (grist, docId, req, current) => {
  const del = req.deleteDimension || {};
  const range = del.range || {};
  const dimension = range.dimension || "ROWS";
  const startIndex = Number.isInteger(range.startIndex) ? range.startIndex : 0;
  const endIndex = Number.isInteger(range.endIndex)
    ? range.endIndex
    : startIndex + 1;
  const count = Math.max(1, endIndex - startIndex);

  const sheets = current.sheets || [];
  const targetSheet =
    sheets.find((s) => s.properties?.sheetId === range.sheetId) || sheets[0];
  const tableId = targetSheet?.properties?.title;

  if (!tableId) {
    throw new Error(
      `Grist deleteDimension could not resolve target table for sheetId ${range.sheetId}`,
    );
  }

  let updated = current;

  if (dimension === "COLUMNS") {
    const colsResp = await grist._request(
      "GET",
      `/api/docs/${docId}/tables/${encodeURIComponent(tableId)}/columns`,
    );
    const userCols = Array.isArray(colsResp?.columns)
      ? colsResp.columns.filter((c) => !String(c.id).startsWith("gristHelper_"))
      : [];

    const colsToRemove = userCols
      .slice(startIndex, startIndex + count)
      .map((c) => c.id)
      .filter(Boolean);

    if (colsToRemove.length > 0) {
      for (const colId of colsToRemove) {
        await grist._request("POST", `/api/docs/${docId}/apply`, {
          json: [["RemoveColumn", tableId, colId]],
        });
      }
      updated = await grist.getSpreadsheet(docId);
    }
  } else if (dimension === "ROWS") {
    const recsResp = await grist._request(
      "GET",
      `/api/docs/${docId}/tables/${encodeURIComponent(tableId)}/records`,
    );
    const records = Array.isArray(recsResp?.records)
      ? [...recsResp.records].sort((a, b) => (a.id ?? 0) - (b.id ?? 0))
      : [];

    const idsToDelete = records
      .slice(startIndex, startIndex + count)
      .map((r) => r.id)
      .filter((id) => id !== undefined && id !== null);

    if (idsToDelete.length > 0) {
      await grist._request(
        "POST",
        `/api/docs/${docId}/tables/${encodeURIComponent(tableId)}/records/delete`,
        { json: idsToDelete },
      );
    }
  } else {
    throw new Error(
      `Grist deleteDimension unsupported dimension: ${dimension}`,
    );
  }

  return { current: updated, reply: { deleteDimension: {} } };
};

const handleInsertDimension = async (grist, docId, req, current) => {
  const ins = req.insertDimension || {};
  const range = ins.range || {};
  const dimension = range.dimension || "ROWS";
  const startIndex = Number.isInteger(range.startIndex) ? range.startIndex : 0;
  const endIndex = Number.isInteger(range.endIndex)
    ? range.endIndex
    : startIndex + 1;
  const count = Math.max(1, endIndex - startIndex);

  const sheets = current.sheets || [];
  const targetSheet =
    sheets.find((s) => s.properties?.sheetId === range.sheetId) || sheets[0];
  const tableId = targetSheet?.properties?.title;

  if (!tableId) {
    throw new Error(
      `Grist insertDimension could not resolve target table for sheetId ${range.sheetId}`,
    );
  }

  let updated = current;

  if (dimension === "COLUMNS") {
    const colsResp = await grist._request(
      "GET",
      `/api/docs/${docId}/tables/${encodeURIComponent(tableId)}/columns`,
    );
    const existingCols = Array.isArray(colsResp?.columns)
      ? colsResp.columns.filter((c) => !String(c.id).startsWith("gristHelper_"))
      : [];

    const existingIds = new Set(existingCols.map((c) => c.id));
    const newCols = [];
    let candidateIdx = existingCols.length + 1;
    while (newCols.length < count) {
      const colId = `Col${candidateIdx}`;
      if (!existingIds.has(colId)) {
        existingIds.add(colId);
        newCols.push({ id: colId, fields: { label: colId, type: "Any" } });
      }
      candidateIdx += 1;
    }

    await grist._request(
      "POST",
      `/api/docs/${docId}/tables/${encodeURIComponent(tableId)}/columns`,
      { json: { columns: newCols } },
    );
    updated = await grist.getSpreadsheet(docId);
  } else if (dimension === "ROWS") {
    const records = Array.from({ length: count }, () => ({ fields: {} }));
    await grist._request(
      "POST",
      `/api/docs/${docId}/tables/${encodeURIComponent(tableId)}/records`,
      { json: { records } },
    );
  } else {
    throw new Error(
      `Grist insertDimension unsupported dimension: ${dimension}`,
    );
  }

  return { current: updated, reply: { insertDimension: {} } };
};

const removeTable = async (grist, docId, tableId) => {
  await grist._request("POST", `/api/docs/${docId}/apply`, {
    json: [["RemoveTable", tableId]],
  });
};

const handleAddSheet = async (grist, docId, req, current) => {
  const existingNames = (current.sheets || []).map((s) => s.properties?.title);
  const newTitle =
    req.addSheet.properties?.title || nextDefaultSheetName(existingNames);
  const colCount = req.addSheet.properties?.gridProperties?.columnCount || 10;
  const columns = Array.from({ length: colCount }, (_, idx) => ({
    id: `Col${idx + 1}`,
    fields: { label: `Col${idx + 1}`, type: "Any" },
  }));

  await grist._request("POST", `/api/docs/${docId}/tables`, {
    json: { tables: [{ id: newTitle, columns }] },
  });

  const updated = await grist.getSpreadsheet(docId);
  const addedSheet =
    updated.sheets.find((s) => s.properties?.title === newTitle) ||
    updated.sheets[updated.sheets.length - 1];

  return {
    current: updated,
    reply: {
      addSheet: addedSheet || {
        properties: {
          sheetId: updated.sheets.length - 1,
          title: newTitle,
          index: updated.sheets.length - 1,
        },
      },
    },
  };
};

const handleDeleteSheet = async (grist, docId, req, current) => {
  const targetId = req.deleteSheet.sheetId;
  const targetTitle = req.deleteSheet.title;
  const sheets = current.sheets || [];

  if (sheets.length <= 1) {
    throw new Error("Cannot delete the last remaining sheet in a spreadsheet");
  }

  const targetSheet =
    sheets.find((s) => s.properties?.sheetId === targetId) ||
    (targetTitle
      ? sheets.find((s) => s.properties?.title === targetTitle)
      : null);

  let updated = current;
  if (targetSheet?.properties?.title) {
    await removeTable(grist, docId, targetSheet.properties.title);
    updated = await grist.getSpreadsheet(docId);
  }

  return { current: updated, reply: { deleteSheet: {} } };
};

const handleUpdateSheetProperties = async (grist, docId, req, current) => {
  const props = req.updateSheetProperties.properties || {};
  const fieldsList = String(req.updateSheetProperties.fields || "")
    .split(",")
    .map((f) => f.trim())
    .filter(Boolean);

  const nonTitleFields = fieldsList.filter((f) => f !== "title");
  if (nonTitleFields.length > 0) {
    throw new Error(
      `Grist updateSheetProperties fields not supported: ${nonTitleFields.join(", ")}`,
    );
  }

  let updated = current;
  const targetSheet = (current.sheets || []).find(
    (s) => s.properties?.sheetId === props.sheetId,
  );

  if (
    targetSheet &&
    props.title &&
    (fieldsList.length === 0 || fieldsList.includes("title"))
  ) {
    const oldTitle = targetSheet.properties.title;
    const newTitle = String(props.title);
    if (oldTitle !== newTitle) {
      const [colsResp, recsResp] = await Promise.all([
        grist._request(
          "GET",
          `/api/docs/${docId}/tables/${encodeURIComponent(oldTitle)}/columns`,
        ),
        grist._request(
          "GET",
          `/api/docs/${docId}/tables/${encodeURIComponent(oldTitle)}/records`,
        ),
      ]);

      const cols = Array.isArray(colsResp?.columns)
        ? colsResp.columns
            .filter((c) => !String(c.id).startsWith("gristHelper_"))
            .map((c) => ({
              id: c.id,
              fields: { label: c.fields?.label || c.id, type: "Any" },
            }))
        : [{ id: "A", fields: { label: "A", type: "Any" } }];

      await grist._request("POST", `/api/docs/${docId}/tables`, {
        json: { tables: [{ id: newTitle, columns: cols }] },
      });

      const recs = Array.isArray(recsResp?.records) ? recsResp.records : [];
      if (recs.length > 0) {
        await grist._request(
          "POST",
          `/api/docs/${docId}/tables/${encodeURIComponent(newTitle)}/records`,
          {
            json: { records: recs.map((r) => ({ fields: r.fields || {} })) },
          },
        );
      }

      await removeTable(grist, docId, oldTitle);
      updated = await grist.getSpreadsheet(docId);
    }
  }

  return { current: updated, reply: { updateSheetProperties: {} } };
};

const handleUpdateCells = async (grist, docId, req, current) => {
  const uc = req.updateCells;
  const gridRange = uc.range || {};
  const sheets = current.sheets || [];
  const targetSheet =
    sheets.find((s) => s.properties?.sheetId === gridRange.sheetId) ||
    sheets[0];
  const tableId = targetSheet?.properties?.title;

  if (tableId) {
    const startRow = (gridRange.startRowIndex ?? 0) + 1;
    const startCol = (gridRange.startColumnIndex ?? 0) + 1;
    const endRow = gridRange.endRowIndex ?? startRow;
    const endCol = gridRange.endColumnIndex ?? startCol;

    if (Array.isArray(uc.rows) && uc.rows.length > 0) {
      const values = uc.rows.map((r) =>
        (r.values || []).map((cell) => {
          const v = cell?.userEnteredValue;
          if (!v) return "";
          if ("stringValue" in v) return v.stringValue;
          if ("numberValue" in v) return v.numberValue;
          if ("boolValue" in v) return v.boolValue;
          return "";
        }),
      );
      const startColLetter = colIndexToLetter(startCol);
      await grist
        .range(docId, tableId)
        .update(`${tableId}!${startColLetter}${startRow}`, values, "ROWS");
    } else {
      const startColLetter = colIndexToLetter(startCol);
      const endColLetter = colIndexToLetter(Math.max(startCol, endCol));
      const a1Range = `${tableId}!${startColLetter}${startRow}:${endColLetter}${Math.max(startRow, endRow)}`;
      await grist.range(docId, tableId).clear(a1Range);
    }
  }

  return { current, reply: { updateCells: {} } };
};

export const applySpreadsheetBatchUpdate = async (
  grist,
  docId,
  requests = [],
) => {
  const replies = [];
  let current = await grist.getSpreadsheet(docId);

  for (const req of Array.isArray(requests) ? requests : []) {
    const reqKeys = Object.keys(req || {});
    if (reqKeys.length === 0) {
      throw new Error(
        "Grist spreadsheets.batchUpdate received empty request object",
      );
    }

    let step;
    if (req.addSheet) {
      step = await handleAddSheet(grist, docId, req, current);
    } else if (req.deleteSheet) {
      step = await handleDeleteSheet(grist, docId, req, current);
    } else if (req.updateSheetProperties) {
      step = await handleUpdateSheetProperties(grist, docId, req, current);
    } else if (req.updateCells) {
      step = await handleUpdateCells(grist, docId, req, current);
    } else if (req.insertDimension) {
      step = await handleInsertDimension(grist, docId, req, current);
    } else if (req.deleteDimension) {
      step = await handleDeleteDimension(grist, docId, req, current);
    } else if (UNIMPLEMENTABLE_BATCH_UPDATE_REQS.some((key) => Boolean(req[key]) )) {
      const matchedKey = UNIMPLEMENTABLE_BATCH_UPDATE_REQS.find((key) =>
        Boolean(req[key]),
      );
      return lsnUnimplementable(`grist.${matchedKey}`);
    } else {
      throw new Error(
        `Grist spreadsheets.batchUpdate request not supported: ${reqKeys.join(", ")}`,
      );
    }

    current = step.current;
    replies.push(step.reply);
  }

  return {
    spreadsheetId: String(docId),
    replies,
  };
};
