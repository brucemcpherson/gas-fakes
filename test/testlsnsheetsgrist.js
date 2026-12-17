import "@mcpher/gas-fakes";
import { initTests } from "./testinit.js";
import {
  wrapupTest,
  checkBackend,
  createTrashCollector,
  cachePerformance,
  maketss,
  trasher,
} from "./testassist.js";

import is from "@sindresorhus/is";

export const testLsnSheetsGrist = (pack) => {
  if (!checkBackend("lsn")) return pack;

  const prevPlatform = ScriptApp.__platform;
  ScriptApp.__platform = "lsn";

  const behavior = ScriptApp.__behavior;
  const toTrash = createTrashCollector();
  const { unit, fixes: originalFixes } = pack || initTests();

  let lsnFixes = { ...originalFixes };
  const runId = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;

  const trackSpreadsheet = (name) => {
    const m = maketss(name, toTrash, lsnFixes);
    toTrash.push(m.ss.getId());
    return m;
  };

  unit.section("Grist Spreadsheet & Sheet Lifecycle", () => {
    const sheetTabName = `grist_lifecycle_${runId.replace(/-/g, "_")}`;
    const { ss, sheet: firstSheet } = trackSpreadsheet(sheetTabName);
    unit.not(ss, null, "created spreadsheet on LSN/Grist");

    const id = ss.getId();
    unit.true(is.nonEmptyString(id), "spreadsheet has string id");
    unit.is(
      ss.getName(),
      `${lsnFixes.PREFIX}tss-sheet`,
      "spreadsheet name matches",
    );

    const reopened = SpreadsheetApp.openById(id);
    unit.not(reopened, null, "reopened spreadsheet by id");
    unit.is(reopened.getId(), id, "reopened id matches");
    unit.is(
      reopened.getName(),
      `${lsnFixes.PREFIX}tss-sheet`,
      "reopened name matches",
    );

    const sheets = reopened.getSheets();
    unit.is(Array.isArray(sheets), true, "getSheets returns array");
    unit.is(sheets.length >= 1, true, "at least one sheet/table exists");

    const originalName = firstSheet.getName();
    unit.true(is.nonEmptyString(originalName), "sheet has string name");

    const renamed = `${originalName}_renamed`;
    firstSheet.setName(renamed);
    unit.is(firstSheet.getName(), renamed, "sheet renamed in memory/instance");

    const afterRenameSheets = SpreadsheetApp.openById(id).getSheets();
    unit.true(
      afterRenameSheets.some((s) => s.getName() === renamed),
      "renamed sheet persists across reopen",
    );

    const addedName = `Added_${runId.replace(/-/g, "_")}`;
    const added = reopened.insertSheet(addedName);
    unit.not(added, null, "insertSheet creates new sheet/table");
    unit.is(added.getName(), addedName, "added sheet name matches");

    reopened.deleteSheet(added);
    const afterDeleteNames = reopened.getSheets().map((s) => s.getName());
    unit.false(
      afterDeleteNames.includes(addedName),
      "deleteSheet removes extra sheet/table",
    );
  });

  unit.section("Grist Active Spreadsheet & Sheet Selection", () => {
    const { ss, sheet: firstSheet } = trackSpreadsheet(
      `grist_active_${runId.replace(/-/g, "_")}`,
    );
    const secondName = `Secondary_${runId.replace(/-/g, "_")}`;
    const secondSheet = ss.insertSheet(secondName);

    unit.not(secondSheet, null, "inserted secondary sheet");
    unit.is(secondSheet.getSheetName(), secondName, "getSheetName matches");
    unit.is(
      secondSheet.getIndex() >= 1,
      true,
      "getIndex returns 1-based sheet index",
    );
    unit.truthy(
      secondSheet.getSheetId(),
      "getSheetId returns sheet identifier",
    );

    ss.setActiveSheet(secondSheet);
    unit.is(
      ss.getActiveSheet().getSheetName(),
      secondName,
      "ss.getActiveSheet returns newly activated sheet",
    );

    SpreadsheetApp.setActiveSpreadsheet(ss);
    const activeSs = SpreadsheetApp.getActiveSpreadsheet();
    if (activeSs) {
      unit.is(
        activeSs.getId(),
        ss.getId(),
        "SpreadsheetApp.getActiveSpreadsheet matches active ss",
      );
    }

    SpreadsheetApp.setActiveSheet(firstSheet);
    const activeAppSheet = SpreadsheetApp.getActiveSheet();
    if (activeAppSheet) {
      unit.is(
        activeAppSheet.getSheetName(),
        firstSheet.getSheetName(),
        "SpreadsheetApp.getActiveSheet matches firstSheet",
      );
    }
  });

  unit.section("Grist Range Addressing & Dimensions", () => {
    const { sheet } = trackSpreadsheet(`grist_range_dims_${Date.now()}`);

    const r1 = sheet.getRange(1, 1, 1, 1);
    unit.is(r1.getA1Notation(), "A1", "1x1 at A1 notation");
    unit.is(r1.getNumRows(), 1, "1x1 row count");
    unit.is(r1.getNumColumns(), 1, "1x1 column count");

    const r2 = sheet.getRange(2, 3, 4, 5);
    unit.is(r2.getA1Notation(), "C2:G5", "row/col/numRows/numCols A1 notation");
    unit.is(r2.getNumRows(), 4, "r2 row count");
    unit.is(r2.getNumColumns(), 5, "r2 column count");

    const r3 = sheet.getRange("c2:f9");
    unit.is(r3.getA1Notation().toUpperCase(), "C2:F9", "A1 range notation");
    unit.is(r3.getNumRows(), 8, "C2:F9 row count");
    unit.is(r3.getNumColumns(), 4, "C2:F9 column count");

    unit.true(
      sheet.getMaxRows() >= 9,
      "getMaxRows reflects sheet row capacity",
    );
    unit.true(
      sheet.getMaxColumns() >= 7,
      "getMaxColumns reflects sheet column capacity",
    );

    const rangeList = sheet.getRangeList(["A1", "C2:D3"]);
    unit.not(rangeList, null, "getRangeList returns range list");
  });

  unit.section("Grist Sheet Rows, Columns & Clear Operations", () => {
    const { ss, sheet } = trackSpreadsheet(
      `grist_rows_cols_${runId.replace(/-/g, "_")}`,
    );

    unit.is(sheet.getParent().getId(), ss.getId(), "sheet.getParent matches ss");

    sheet.getRange(1, 1, 3, 3).setValues([
      ["H1", "H2", "H3"],
      ["R2C1", "R2C2", "R2C3"],
      ["R3C1", "R3C2", "R3C3"],
    ]);

    const lastRowBefore = sheet.getLastRow();
    const lastColBefore = sheet.getLastColumn();
    unit.is(lastRowBefore >= 3, true, "getLastRow reflects populated rows");
    unit.is(lastColBefore >= 3, true, "getLastColumn reflects populated cols");

    sheet.insertRowBefore(2);
    const row2AfterInsert = sheet.getRange(2, 1, 1, 3).getValues()[0];
    unit.is(
      Array.isArray(row2AfterInsert) && row2AfterInsert.length === 3,
      true,
      "insertRowBefore(2) keeps row 2 readable as a 3-column array",
    );

    sheet.insertRowAfter(2);
    sheet.deleteRow(2);
    sheet.deleteRow(2);
    unit.is(
      typeof sheet.getMaxRows(),
      "number",
      "insertRowAfter and deleteRow keep maxRows numeric",
    );

    sheet.insertColumnBefore(2);
    sheet.insertColumnAfter(2);
    sheet.deleteColumn(2);
    sheet.deleteColumn(2);
    unit.is(
      typeof sheet.getMaxColumns(),
      "number",
      "insertColumnBefore/After and deleteColumn keep maxColumns numeric",
    );

    sheet.clearContents();
    const afterClearContents = sheet.getRange(1, 1, 3, 3).getValues().flat();
    unit.is(
      afterClearContents.every(
        (v) => v === "" || v === null || v === undefined,
      ),
      true,
      "sheet.clearContents clears cell values",
    );
  });

  unit.section("Grist Range Values Read, Write, Append & Clear", () => {
    const { ss, sheet } = trackSpreadsheet(`grist-values-${Date.now()}`);
    unit.not(ss, null, "spreadsheet available for values section");

    const writeRange = sheet.getRange(1, 1, 2, 3);
    const input = [
      ["Name", "Role", "Score"],
      ["Alice", "Engineer", 95],
    ];
    writeRange.setValues(input);

    const readBack = sheet.getRange(1, 1, 2, 3).getValues();
    unit.deepEqual(
      readBack,
      input,
      "setValues + getValues round-trips 2x3 block",
    );

    unit.is(
      sheet.getLastRow() >= 2,
      true,
      "getLastRow reflects populated rows",
    );
    unit.is(
      sheet.getLastColumn() >= 3,
      true,
      "getLastColumn reflects populated columns",
    );

    const dataRange = sheet.getDataRange();
    unit.not(dataRange, null, "getDataRange returns populated range");

    sheet.appendRow(["Bob", "Analyst", 88]);
    const threeRows = sheet.getRange(1, 1, 3, 3).getValues();
    unit.deepEqual(
      threeRows[2],
      ["Bob", "Analyst", 88],
      "appendRow adds third row",
    );

    const clearTarget = sheet.getRange(2, 2, 1, 1);
    clearTarget.clearContent();
    const afterClear = sheet.getRange(2, 2, 1, 1).getValues();
    unit.is(
      afterClear[0][0] === "" || afterClear[0][0] === null,
      true,
      "cleared cell is empty or null",
    );

    sheet.getRange(3, 1, 1, 3).clear();
    const afterRangeClear = sheet.getRange(3, 1, 1, 3).getValues()[0];
    unit.true(
      afterRangeClear.every((v) => v === "" || v === null || v === undefined),
      "range.clear() clears row values",
    );
  });

  unit.section("Grist Unimplementable Methods & BatchUpdate Traps", () => {
    const { ss, sheet } = trackSpreadsheet(`grist_unimpl_${runId}`);
    const rangeA1 = sheet.getRange("A1:B2");

    const unimplementableCases = [
      {
        label: "Spreadsheet.addDeveloperMetadata",
        fn: () => ss.addDeveloperMetadata("ss_key", "ss_val"),
      },
      {
        label: "Sheet.addDeveloperMetadata",
        fn: () => sheet.addDeveloperMetadata("sheet_key", "sheet_val"),
      },
      {
        label: "Spreadsheet.addEditor",
        fn: () => ss.addEditor("editor@example.com"),
      },
      {
        label: "Sheet.protect",
        fn: () => sheet.protect(),
      },
      {
        label: "Sheet.getProtections",
        fn: () => sheet.getProtections(SpreadsheetApp.ProtectionType.SHEET),
      },
      {
        label: "Sheet.setConditionalFormatRules",
        fn: () => {
          const rule = SpreadsheetApp.newConditionalFormatRule()
            .whenTextContains("x")
            .setRanges([rangeA1])
            .build();
          sheet.setConditionalFormatRules([rule]);
        },
      },
      {
        label: "Sheet.insertChart",
        fn: () => {
          const chart = sheet
            .newChart()
            .addRange(rangeA1)
            .setPosition(5, 5, 0, 0)
            .build();
          sheet.insertChart(chart);
        },
      },
      {
        label: "Sheet.insertImage",
        fn: () => {
          const img = SpreadsheetApp.newCellImage().build();
          sheet.insertImage(img, 1, 1);
        },
      },
      {
        label: "SpreadsheetApp.enableAllDataSourcesExecution",
        fn: () => SpreadsheetApp.enableAllDataSourcesExecution(),
      },
      {
        label: "SpreadsheetApp.enableBigQueryExecution",
        fn: () => SpreadsheetApp.enableBigQueryExecution(),
      },
      {
        label: "SpreadsheetApp.enableLookerExecution",
        fn: () => SpreadsheetApp.enableLookerExecution(),
      },
      {
        label: "SpreadsheetApp.getUi",
        fn: () => SpreadsheetApp.getUi(),
      },
    ];

    for (const item of unimplementableCases) {
      unit.truthy(
        unit.threw(item.fn),
        `${item.label} should throw as unimplementable on LSN`,
      );
    }
  });

  if (lsnFixes.CLEAN) {
    trasher(toTrash);
  }
  if (!pack) {
    unit.report();
  }
  if (SpreadsheetApp.isFake) {
    cachePerformance();
  }
  ScriptApp.__platform = prevPlatform;

  return { unit };
};

wrapupTest(testLsnSheetsGrist, true);