import "@mcpher/gas-fakes";
import is from "@sindresorhus/is";
import {
  wrapupTest,
  checkBackend,
  createTrashCollector,
  trasher,
} from "./testassist.js";
import { initTests } from "./testinit.js";

const XLSX_MIME_TYPE =
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";

/**
 * Runs the LSN SpreadsheetApp integration test suite.
 * @param {object} [pack] Optional test pack (`{ unit, fixes }`) from a parent runner.
 * @returns {object|undefined} The test pack with updated `unit` and `fixes`, or undefined when skipped.
 */
export const testLsnSheets = (pack) => {
  if (!checkBackend("lsn")) return pack;

  const prevPlatform = ScriptApp.__platform;
  ScriptApp.__platform = "lsn";

  const toTrash = createTrashCollector();
  const { unit, fixes: originalFixes } = pack || initTests();

  let lsnFixes = { ...originalFixes };
  const runId = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;

  unit.section("LSN SpreadsheetApp Create, Open, and ID Preservation", (t) => {
    const prefix = lsnFixes.PREFIX || "";
    const title = `${prefix}lsn-ss-${runId}`;

    const ss = SpreadsheetApp.create(title);
    t.truthy(ss, "SpreadsheetApp.create() should return a Spreadsheet");

    const id = ss.getId();
    t.true(
      is.nonEmptyString(id),
      "Spreadsheet.getId() should return a non-empty ID",
    );

    const driveFile = DriveApp.getFileById(id);
    toTrash.push(driveFile);
    t.truthy(driveFile, "Created spreadsheet should be retrievable via DriveApp");
    t.is(
      driveFile.getMimeType(),
      XLSX_MIME_TYPE,
      "Created spreadsheet should be stored as an .xlsx file in LSN Drive",
    );

    const reopened = SpreadsheetApp.openById(id);
    t.truthy(reopened, "SpreadsheetApp.openById() should return a Spreadsheet");
    t.is(
      reopened.getId(),
      id,
      "Re-opened spreadsheet should preserve the original LSN item ID",
    );
  });

  unit.section("LSN SpreadsheetApp Range Read, Write, Append, and Clear", (t) => {
    const prefix = lsnFixes.PREFIX || "";
    const title = `${prefix}lsn-range-${runId}`;

    const ss = SpreadsheetApp.create(title);
    const id = ss.getId();
    toTrash.push(DriveApp.getFileById(id));

    const sheets = ss.getSheets();
    t.true(
      Array.isArray(sheets) && sheets.length >= 1,
      "Spreadsheet.getSheets() should return at least one Sheet",
    );

    const sheet = sheets[0];
    const initialRows = [
      ["Name", "Score", "Passed"],
      ["Ada", 98, true],
      ["Linus", 92, true],
    ];

    sheet.getRange("A1:C3").setValues(initialRows);

    t.is(
      SpreadsheetApp.openById(id).getId(),
      id,
      "Writing cell values should preserve spreadsheet ID",
    );

    const readBack = SpreadsheetApp.openById(id)
      .getSheets()[0]
      .getRange("A1:C3")
      .getValues();
    t.deepEqual(
      readBack,
      initialRows,
      "Range.getValues() should round-trip written values",
    );

    sheet.appendRow(["Grace", 99, true]);
    const afterAppend = SpreadsheetApp.openById(id)
      .getSheets()[0]
      .getRange("A1:C4")
      .getValues();
    t.is(afterAppend.length, 4, "appendRow() should add a fourth row");
    t.deepEqual(
      afterAppend[3],
      ["Grace", 99, true],
      "Appended row values should match",
    );

    sheet.getRange("B2:B4").clearContent();
    const afterClear = SpreadsheetApp.openById(id)
      .getSheets()[0]
      .getRange("B2:B4")
      .getValues();
    t.true(
      afterClear.every((row) => row[0] === "" || row[0] === null),
      "Range.clearContent() should clear target cell values",
    );
  });

  unit.section("LSN SpreadsheetApp Sheet Management", (t) => {
    const prefix = lsnFixes.PREFIX || "";
    const title = `${prefix}lsn-tabs-${runId}`;
    const tabName = `Metrics_${runId.slice(-4)}`;
    const renamedTab = `Summary_${runId.slice(-4)}`;

    const ss = SpreadsheetApp.create(title);
    const id = ss.getId();
    toTrash.push(DriveApp.getFileById(id));

    const addedSheet = ss.insertSheet(tabName);
    t.truthy(addedSheet, "insertSheet() should return the new Sheet");
    t.is(addedSheet.getName(), tabName, "New sheet name should match");

    addedSheet.getRange("A1:B2").setValues([
      ["Metric", "Value"],
      ["LatencyMs", 14],
    ]);

    addedSheet.setName(renamedTab);
    t.is(addedSheet.getName(), renamedTab, "Sheet.setName() should rename sheet");

    const fetchedByName = SpreadsheetApp.openById(id).getSheetByName(
      renamedTab,
    );
    t.truthy(
      fetchedByName,
      "getSheetByName() should find renamed sheet on re-opened spreadsheet",
    );
    t.deepEqual(
      fetchedByName.getRange("A1:B2").getValues(),
      [
        ["Metric", "Value"],
        ["LatencyMs", 14],
      ],
      "Renamed sheet should preserve its cell values",
    );

    SpreadsheetApp.openById(id).deleteSheet(fetchedByName);
    t.is(
      SpreadsheetApp.openById(id).getSheetByName(renamedTab),
      null,
      "deleteSheet() should remove the target sheet",
    );
    t.is(
      SpreadsheetApp.openById(id).getId(),
      id,
      "Sheet operations should preserve spreadsheet ID",
    );
  });

  if (originalFixes.CLEAN) {
    trasher(toTrash);
  }

  ScriptApp.__platform = prevPlatform;

  if (!pack) {
    unit.report();
  }

  return { unit, fixes: lsnFixes };
};

wrapupTest(testLsnSheets, true);