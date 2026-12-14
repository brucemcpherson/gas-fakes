import is from "@sindresorhus/is";
import { _null } from "zod/v4/core";
import { getPotentialBackends } from "./testfixes.js";
import { getErrorStatus } from "../src/support/utils.js";

let __mss = null;
let __mdoc = null;
let __mfolder = null;
let __mcals = new Map();

export const performances = {
  get getDrivePerformance() {
    return ScriptApp.isFake && Drive?.__getDrivePerformance;
  },
  get getSheetsPerformance() {
    return ScriptApp.isFake && Sheets?.__getSheetsPerformance;
  },
  get getDocsPerformance() {
    return ScriptApp.isFake && Docs?.__getDocsPerformance;
  },
  get getSlidesPerformance() {
    return ScriptApp.isFake && Slides?.__getSlidesPerformance;
  },
  get getFormsPerformance() {
    return ScriptApp.isFake && Forms?.__getFormsPerformance;
  },
  get getGmailPerformance() {
    return ScriptApp.isFake && Gmail?.__getGmailPerformance;
  },
  get getChatPerformance() {
    return ScriptApp.isFake && Chat?.__getChatPerformance;
  },
  get getPeoplePerformance() {
    return ScriptApp.isFake && People?.__getPeoplePerformance;
  },
  get getTasksPerformance() {
    return ScriptApp.isFake && Tasks?.__getTasksPerformance;
  },
  get getCalendarPerformance() {
    return ScriptApp.isFake && Calendar?.__getCalendarPerformance;
  },
  get getWorkspaceEventsPerformance() {
    return ScriptApp.isFake && WorkspaceEvents?.__getWorkspaceEventsPerformance;
  },
};

export const cachePerformance = () => {
  if (ScriptApp.isFake) {
    let p = performances.getDrivePerformance();
    if (p.hits + p.misses)
      console.log("...cumulative drive cache performance", p);

    p = performances.getDocsPerformance();
    if (p.hits + p.misses)
      console.log("...cumulative docs cache performance", p);

    p = performances.getSheetsPerformance();
    if (p.hits + p.misses)
      console.log("...cumulative sheets cache performance", p);

    p = performances.getSlidesPerformance();
    if (p.hits + p.misses)
      console.log("...cumulative slides cache performance", p);

    p = performances.getFormsPerformance();
    if (p.hits + p.misses)
      console.log("...cumulative forms cache performance", p);

    p = performances.getChatPerformance();
    if (p.hits + p.misses)
      console.log("...cumulative people cache performance", p);

    p = performances.getWorkspaceEventsPerformance();
    if (p.hits + p.misses)
      console.log("...cumulative workspaceevents cache performance", p);

    p = performances.getCalendarPerformance();
    if (p.hits + p.misses)
      console.log("...cumulative calendar cache performance", p);
    p = performances.getTasksPerformance();
    if (p.hits + p.misses)
      console.log("...cumulative tasks cache performance", p);
    p = performances.getGmailPerformance();
    if (p.hits + p.misses)
      console.log("...cumulative gmail cache performance", p);
  }
};

export const getSharedScriptStore = (kind) => {
  const type =
    kind === "property"
      ? "getScriptProperties"
      : kind === "cache"
        ? "getScriptCache"
        : null;

  if (!type) {
    throw new Error(`Unsupported store kind: ${kind}`);
  }

  let store = PropertiesService[type]();

  if (!ScriptApp.isFake) {
    const scriptStore = PropertiesService[type]();
    const dope = scriptStore.getProperty("dropin_upstash_credentials");
    const crob = dope && JSON.parse(dope);
    if (crob) {
      store = newCacheDropin({
        creds: { ...crob, scriptId: ScriptApp.getScriptId(), kind },
      });
    } else {
      console.log(
        "...didnt find a share store for " +
          kind +
          " using native apps script store",
      );
      store = scriptStore;
    }
  }
  return store;
};

export const getJdbcBackends = (Jdbc, use) => {
  const potentialBackends = getPotentialBackends(Jdbc, use);
  const props = getSharedScriptStore("property");

  if (ScriptApp.isFake) {
    potentialBackends.forEach((f) => {
      const val = process.env[f.prop];
      if (val) {
        const universal = Jdbc.__normalConnection(val);
        props.setProperty(f.prop, JSON.stringify(universal));
      } else {
        props.deleteProperty(f.prop);
      }
    });
  }

  return potentialBackends
    .filter((b) => props.getProperty(b.prop))
    .map((b) => ({
      ...b,
      storedVal: props.getProperty(b.prop),
    }));
};

/**
 * Centeralized JDBC connection helper to handle Google Cloud SQL vs Standard
 */
export const getJdbcConnection = (Jdbc, envConfig) => {
  const { url, user, password } = envConfig;
  if (url.startsWith("jdbc:google:")) {
    return Jdbc.getCloudSqlConnection(url, user, password);
  } else {
    return Jdbc.getConnection(url, user, password);
  }
};

export const checkBackend = (name) => {
  if (!ScriptApp.isFake) {
    console.log("...skipping " + name + " tests as not in fake mode");
    return false;
  }
  if (!is.array(ScriptApp.__platforms)) {
    throw "ScriptApp.__platforms- should be a list of supported platforms";
  }

  if (!ScriptApp.__isPlatformAuthed(name)) {
    console.log("...skipping " + name + " tests as not authenticated");
    return false;
  }
  return true;
};

export const wrapupTest = (func, trash = true) => {
  if (
    ScriptApp.isFake &&
    globalThis.process?.argv.slice(2).includes("execute")
  ) {
    func();
    cachePerformance();

    if (trash) {
      ScriptApp.__behavior.trash();
    } else {
      console.log("...wrap is skippping sandbox trashing");
    }

    __mss = null;
    __mdoc = null;
    __mfolder = null;
    __mcals.clear();

    ScriptApp.__platform = "google";

    console.log("...its a wrap");
  }
};

/**
 * Creates a simple array for toTrash.
 * Platform tracking is now handled natively by the resources.
 */
export const createTrashCollector = () => {
  return [];
};

const shouldTrashDriveFile = (file, platformLabel) => {
  if (!file || typeof file.getId !== "function") return false;
  const id = file.getId();
  if (!id) return false;

  const prevPlatform = ScriptApp.__platform;
  try {
    if (
      ScriptApp.isFake &&
      platformLabel &&
      platformLabel !== "default" &&
      platformLabel !== "live GAS"
    ) {
      ScriptApp.__platform = platformLabel;
    }

    let resolved = null;
    try {
      resolved = DriveApp.getFileById(id);
    } catch (e) {
      const es = getErrorStatus(e);
      if (es === 404) return false;
      try {
        resolved = DriveApp.getFolderById(id);
      } catch (ee) {
        const es = getErrorStatus(ee);
        if (es === 404) {
          return false;
        }
        return false;
      }
    }

    if (!resolved) return false;
    if (typeof resolved.isTrashed === "function" && resolved.isTrashed()) {
      return false;
    }
    return true;
  } finally {
    ScriptApp.__platform = prevPlatform;
  }
};

export const trasher = (toTrash) => {
  const behavior = ScriptApp.isFake ? ScriptApp.__behavior : null;
  const originalMode = behavior ? behavior.sandboxMode : false;
  if (behavior) behavior.sandboxMode = false;
  const seenIds = new Set();

  try {
    toTrash.forEach((item) => {
      const f = item && item.file ? item.file : item;
      const itemId = f && typeof f.getId === "function" ? f.getId() : null;
      if (itemId) {
        if (seenIds.has(itemId)) return;
        seenIds.add(itemId);
      }

      if (f && typeof f.deleteCalendar === "function") {
        const platformLabel =
          typeof f.getPlatform === "function"
            ? f.getPlatform()
            : ScriptApp.isFake
              ? ScriptApp.__platform || "default"
              : "live GAS";
        console.log(`deleting temp calendar ${f.getId()} on ${platformLabel}`);
        try {
          f.deleteCalendar();
        } catch (e) {
          console.log(
            "...warning:failed to delete calendar",
            f.getId(),
            e.message,
          );
        }
      } else if (f && typeof f.setTrashed === "function") {
        const platformLabel =
          typeof f.getPlatform === "function"
            ? f.getPlatform()
            : ScriptApp.isFake
              ? ScriptApp.__platform || "default"
              : "live GAS";
        if (!shouldTrashDriveFile(f, platformLabel)) {
          return;
        }
        console.log(`trashing temp file ${f.getId()} on ${platformLabel}`);
        try {
          f.setTrashed(true);
        } catch (e) {
          const es = getErrorStatus(e);
          if (es !== 404 && es !== 403) {
            console.log(
              "...warning:failed to trash file",
              f.getId(),
              e.message,
            );
          }
        }
      }
    });
  } finally {
    if (behavior) behavior.sandboxMode = originalMode;
  }
};

export const moveToTestFolder = (id) => {
  const file = DriveApp.getFileById(id);
  file.moveTo(getTestFolder());
  return file;
};

export const getTestFolder = (fixes) => {
  const p = ScriptApp.__platform || "google";
  if (!__mfolder) {
    const folderName = fixes.PREFIX + "gassy-mcfakeface";
    const folders = DriveApp.getFoldersByName(folderName);
    if (folders.hasNext()) {
      __mfolder = folders.next();
    } else {
      __mfolder = DriveApp.createFolder(folderName);
    }
    console.log(
      "...created folder",
      __mfolder.getName(),
      __mfolder.getId(),
      "on",
      p,
    );
  }
  console.log(
    "...test files will be in",
    __mfolder.getName(),
    __mfolder.getId(),
    "on",
    p,
  );
  return __mfolder;
};

export const maketcal = (
  toTrash,
  fixes,
  { nameSuffix = "default", clear = true } = {},
) => {
  const behavior = ScriptApp.isFake ? ScriptApp.__behavior : null;
  const originalMode = behavior ? behavior.sandboxMode : false;
  if (behavior) behavior.sandboxMode = false;
  const p = ScriptApp.__platform || "google";

  const calName = fixes.PREFIX + "tss-calendar-" + nameSuffix;
  let cal = __mcals.get(calName);
  let reuse = false;

  try {
    if (!cal) {
      const existing = CalendarApp.getCalendarsByName(calName);
      if (existing.length > 0) {
        cal = existing[0];
        if (existing.length > 1) {
          console.log(
            "...cleaning up duplicate calendars for",
            calName,
            "on",
            p,
          );
          for (let i = 1; i < existing.length; i++) {
            try {
              existing[i].deleteCalendar();
            } catch (e) {
              console.log("failed to delete duplicate", e.message);
            }
          }
        }
        console.log(
          "...found existing calendar",
          cal.getName(),
          cal.getId(),
          "on",
          p,
        );
        reuse = true;
      } else {
        cal = CalendarApp.createCalendar(calName);
        console.log("...created calendar", cal.getName(), cal.getId(), "on", p);
      }
      __mcals.set(calName, cal);
    } else {
      try {
        cal = CalendarApp.getCalendarById(cal.getId());
        if (!cal) throw new Error("Calendar not found");
        reuse = true;
      } catch (e) {
        cal = CalendarApp.createCalendar(calName);
        __mcals.set(calName, cal);
        console.log(
          "...re-created calendar (was deleted)",
          cal.getName(),
          cal.getId(),
          "on",
          p,
        );
        reuse = false;
      }
    }
  } finally {
    if (behavior) behavior.sandboxMode = originalMode;
  }

  if (behavior && cal) {
    behavior.addCalendarId(cal.getId(), true);
  }

  if (toTrash && cal) {
    const id = cal.getId();
    const exists = toTrash.some((item) => {
      const f = item && item.file ? item.file : item;
      return f && typeof f.getId === "function" && f.getId() === id;
    });

    if (!exists) {
      toTrash.push(cal);
    }
  }

  return {
    cal,
    calName,
    reuse,
  };
};

export const maketdoc = (
  toTrash,
  fixes,
  { clear = true, forceNew = false } = {},
) => {
  const docName = fixes.PREFIX + "tss-docs";
  const folder = getTestFolder(fixes);
  const p = ScriptApp.__platform || "google";
  let reuse = false;
  if (forceNew || !__mdoc || __mdoc.getName() !== docName) {
    __mdoc = DocumentApp.create(docName);
    console.log("...created doc", __mdoc.getName(), __mdoc.getId(), "on", p);
    moveToTestFolder(__mdoc.getId());

    if (fixes.CLEAN) {
      const id = __mdoc.getId();
      const exists = toTrash.some((f) => {
        const fileObj = f && f.file ? f.file : f;
        return (
          fileObj &&
          typeof fileObj.getId === "function" &&
          fileObj.getId() === id
        );
      });
      if (!exists) {
        console.log("...will be deleting it later on", p);
        toTrash.push(DriveApp.getFileById(id));
      }
    }
  } else {
    __mdoc = DocumentApp.openById(__mdoc.getId());
    console.log("...re-opened doc", __mdoc.getName(), __mdoc.getId(), "on", p);
    if (ScriptApp.isFake) ScriptApp.__behavior.addFile(__mdoc.getId(), true);
    reuse = true;
  }

  if (clear && reuse) {
    const header = __mdoc.getHeader();
    if (header) header.removeFromParent();

    const footer = __mdoc.getFooter();
    if (footer) footer.removeFromParent();

    __mdoc.getBody().appendParagraph("");
    __mdoc.clear();
  }
  return {
    doc: __mdoc,
    docName,
    reuse,
  };
};

export const maketss = (
  sheetName,
  toTrash,
  fixes,
  { clearContents = true, clearFormats = true } = {},
) => {
  const folder = getTestFolder(fixes);
  const aname = fixes.PREFIX + "tss-sheet";
  const p = ScriptApp.__platform || "google";
  if (!__mss || __mss.getName() !== aname) {
    __mss = SpreadsheetApp.create(aname);
    moveToTestFolder(__mss.getId());
    console.log("...created ss", __mss.getName(), __mss.getId(), "on", p);
  } else {
    if (ScriptApp.isFake) ScriptApp.__behavior.addFile(__mss.getId(), true);
  }
  if (fixes.CLEAN) {
    const id = __mss.getId();
    const exists = toTrash.some((f) => {
      const fileObj = f && f.file ? f.file : f;
      return (
        fileObj && typeof fileObj.getId === "function" && fileObj.getId() === id
      );
    });
    if (!exists) {
      console.log("...will be deleting it later on", p);
      toTrash.push(DriveApp.getFileById(id));
    }
  }

  let sheet = null;
  if (sheetName) {
    sheet = __mss.getSheetByName(sheetName);
  }

  if (!sheet) {
    sheet = __mss.insertSheet(sheetName);
    console.log(
      "...created sheet",
      sheet.getName(),
      sheet.getSheetId(),
      "on",
      p,
    );
  } else {
    if (clearContents || clearFormats) {
      sheet.clear({ contentsOnly: !clearFormats, formatsOnly: !clearContents });
    }
  }

  return {
    ss: __mss,
    sheet,
    sheets: __mss.getSheets(),
    folder,
  };
};

export const toHex = (c) => {
  if (!c) return "00";
  const val = Math.round(c * 255);
  const hex = val.toString(16);
  return hex.length === 1 ? "0" + hex : hex;
};

export const rgbToHex = ({ red: r, green: g, blue: b }) => {
  const red = toHex(r);
  const green = toHex(g);
  const blue = toHex(b);
  return `#${red}${green}${blue}`;
};
export const getRandomRgb = () => ({
  red: Math.random(),
  green: Math.random(),
  blue: Math.random(),
});
export const getRandomHex = () => rgbToHex(getRandomRgb());
export const getStuff = (range, funStuff = () => Utilities.getUuid()) =>
  Array.from({ length: range.getNumRows() }, (_) =>
    Array.from({ length: range.getNumColumns() }, funStuff),
  );

export const getRandomBetween = (max, min = 0) =>
  Math.floor(Math.random() * (max - min + 1)) + min;
export const getRandomFromDomain = (domain) =>
  domain[getRandomBetween(domain.length - 1)];
export const fillRangeFromDomain = (range, domain) =>
  getStuff(range, () => getRandomFromDomain(domain));
export const isACheckbox = (cell) =>
  is.nonEmptyObject(cell) && cell.getCriteriaType().toString() === "CHECKBOX";
export const BLACK = "#000000";
export const RED = "#ff0000";

export const isRange = (a) =>
  is.object(a) &&
  !is.null(a) &&
  is.function(a.toString) &&
  a.toString() === "Range";
export const isEnum = (a) =>
  is.object(a) && Reflect.has(a, "compareTo") && is.function(a.compareTo);
export const bothEnums = (a, b) => isEnum(a) && isEnum(b);
export const rangeFix = (a) =>
  isRange(a) ? `=${a.getSheet().getName()}!${a.getA1Notation()}` : a;
export const valuesFix = (a) => (is.array(a) ? a.map(stringer) : stringer(a));
export const stringer = (a) =>
  is.null(a) || is.undefined(a)
    ? a
    : isRange(a)
      ? rangeFix(a)
      : is.function(a.toString)
        ? a.toString()
        : a;
export const eString = (a) => (isEnum(a) ? a.toString() : a);

export const compareValue = (t, a, b, prop) => {
  if (bothEnums(a, b)) {
    t.is(a.compareTo(b), 0, prop);
    t.is(a.toString(), b.toString(), prop);
  } else {
    t.deepEqual(valuesFix(a), valuesFix(b), prop);
  }
};

export const addDays = (date, daysToAdd = 1) => {
  const newDate = new Date(date);
  newDate.setDate(date.getDate() + daysToAdd);
  return newDate;
};

export const zeroizeTime = (date) => {
  const year = date.getFullYear();
  const month = date.getMonth();
  const day = date.getDate();
  return new Date(year, month, day, 0, 0, 0, 0);
};

export const getDimensions = (v) => {
  let dims = 0;
  while (is.array(v)) {
    dims++;
    v = v[0];
  }
  return dims;
};

export const makeGridRange = (range) => {
  return {
    sheetId: range.getSheet().getSheetId(),
    startRowIndex: range.getRowIndex() - 1,
    startColumnIndex: range.getColumnIndex() - 1,
    endRowIndex: range.getRowIndex() + range.getNumRows() - 1,
    endColumnIndex: range.getColumnIndex() + range.getNumColumns() - 1,
  };
};

export const makeExtendedValue = (value) => {
  const ev = Sheets.newExtendedValue();
  if (is.string(value)) {
    if (value.substring(0, 1) === "=") return ev.setFormulaValue(value);
    return ev.setStringValue(value);
  } else if (is.boolean(value)) {
    return ev.setBoolValue(value);
  } else if (is.number(value)) {
    return ev.setNumberValue(value);
  } else if (
    !is.nullOrUndefined(value) &&
    is.object(value) &&
    Reflect.has(value, "type")
  ) {
    const errorValue = Sheets.newErrorValue()
      .setType("REF")
      .setMessage("Invalid cell reference!");
    extendedValue.setErrorValue(errorValue);
    throw new Error("not implemented yet - setErrorValue");
  } else if (is.date(value)) {
    return ev.setNumberValue(dateToSerial(value));
  } else {
    throw new Error(`Invalid type ${is(value)}`);
  }
};

export const dateToSerial = (date) => {
  if (!is.date(date)) {
    throw new Error(`dateToSerial is expecting a date but got ${is(date)}`);
  }
  const epochCorrection = 2209161600000;
  const msPerDay = 24 * 60 * 60 * 1000;
  const adjustedMs = date.getTime() + epochCorrection;
  return adjustedMs / msPerDay;
};

export const makeSheetsGridRange = (range) => {
  const gr = Sheets.newGridRange();
  const mr = makeGridRange(range);
  return gr
    .setSheetId(mr.sheetId)
    .setStartRowIndex(mr.startRowIndex)
    .setStartColumnIndex(mr.startColumnIndex)
    .setEndRowIndex(mr.endRowIndex)
    .setEndColumnIndex(mr.endColumnIndex);
};

export const fillRange = (range, value) => {
  if (is.function(value)) {
    return fillRangeFunc(range, value);
  }
  return Array.from({ length: range.getNumRows() }).fill(
    Array.from({ length: range.getNumColumns() }).fill(value),
  );
};

export const fillRangeFunc = (range, value) => {
  return Array.from({ length: range.getNumRows() }, (_) =>
    Array.from({ length: range.getNumColumns() }, () => value()),
  );
};

export const arrMatchesRange = (range, arr, itemType) => {
  if (!is.array(arr)) return false;
  if (arr.length !== range.getNumRows()) return false;
  if (arr.some((r) => !is.array(r))) return false;
  if (arr.some((r) => r.length !== range.getNumColumns())) return false;
  if (itemType && !arr.flat().every((f) => isitemType)) return false;
  return true;
};

const compareMixedValues = (a, b) => {
  const isBlankA = a === null || a === undefined || a === "";
  const isBlankB = b === null || b === undefined || b === "";

  if (isBlankA && !isBlankB) return -1;
  if (!isBlankA && isBlankB) return 1;
  if (isBlankA && isBlankB) return 0;

  const getTypePriority = (val) => {
    if (typeof val === "number") return 1;
    if (typeof val === "string") return 2;
    if (typeof val === "boolean") return 3;
    if (val instanceof Date) return 4;
    return 5;
  };

  const priorityA = getTypePriority(a);
  const priorityB = getTypePriority(b);

  if (priorityA !== priorityB) {
    return priorityA < priorityB ? -1 : 1;
  }

  if (typeof a === "number" && typeof b === "number") {
    return a - b;
  }
  if (typeof a === "string" && typeof b === "string") {
    return a.localeCompare(b, undefined, {
      sensitivity: "base",
      numeric: true,
    });
  }
  if (typeof a === "boolean" && typeof b === "boolean") {
    if (a === b) return 0;
    return a === false ? -1 : 1;
  }
  if (a instanceof Date && b instanceof Date) {
    return a.getTime() - b.getTime();
  }

  const strA = String(a);
  const strB = String(b);
  return strA.localeCompare(strB, undefined, { sensitivity: "base" });
};

export const sort2d = (spec, arr) => {
  const deepCopy = arr.map((row) => [...row]);
  return deepCopy.sort((a, b) => {
    for (const s of spec) {
      const index = typeof s === "object" && s !== null ? s.column - 1 : s - 1;
      const ascending =
        typeof s === "object" && s !== null ? s.ascending !== false : true;
      let result = compareMixedValues(a[index], b[index]);
      if (!ascending) {
        result = -result;
      }
      if (result !== 0) {
        return result;
      }
    }
    return 0;
  });
};

export const prepareTarget = (sourceValues, targetRange) => {
  if (!isRange(targetRange)) {
    throw new Error(`target must be a range - it's a ${is(targetRange)}`);
  }
  if (
    !sourceValues ||
    sourceValues.length === 0 ||
    !sourceValues[0] ||
    sourceValues[0].length === 0
  ) {
    return [];
  }
  const sourceRows = sourceValues.length;
  const sourceCols = sourceValues[0].length;

  const targetRows = targetRange.getNumRows();
  const targetCols = targetRange.getNumColumns();

  const rowMultiplier = Math.floor(targetRows / sourceRows);
  const colMultiplier = Math.floor(targetCols / sourceCols);

  const finalRows = Math.max(1, rowMultiplier) * sourceRows;
  const finalCols = Math.max(1, colMultiplier) * sourceCols;

  return Array.from({ length: finalRows }, (_, rIndex) =>
    Array.from(
      { length: finalCols },
      (_, cIndex) => sourceValues[rIndex % sourceRows][cIndex % sourceCols],
    ),
  );
};

export const transpose2DArray = (arr) => {
  if (!arr || arr.length === 0 || arr[0].length === 0) return [];
  const rows = arr.length;
  const cols = arr[0].length;
  const transposed = Array.from({ length: cols }, () =>
    Array(rows).fill(undefined),
  );
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      transposed[c][r] = arr[r][c];
    }
  }
  return transposed;
};

export const unpackedDoc = (id) => {
  return unpackDocumentTab(Docs.Documents.get(id, { includeTabsContent: true }))
    ?.documentTab;
};
export const unpackDocumentTab = (data) => {
  const tabs = data?.tabs;
  const documentTab = tabs?.[0]?.documentTab || data;
  const body = documentTab?.body;
  if (!documentTab) {
    throw new Error("failed to find document tab in document");
  }
  if (!body) {
    throw new Error("failed to find body in document");
  }
  return {
    tabs,
    documentTab,
    body,
    lists: documentTab.lists,
    namedStyles: documentTab.namedStyles,
    namedRanges: documentTab.namedRanges,
    headers: documentTab.headers,
    footers: documentTab.footers,
    footnotes: documentTab.footnotes,
    documentStyle: documentTab.documentStyle,
    inlineObjects: documentTab.inlineObjects,
    positionedObjects: documentTab.positionedObjects,
  };
};
export const whichType = (element) => {
  const ts = ["paragraph", "pageBreak", "textRun"];
  const [t] = ts.filter((f) => Reflect.has(element, f));
  if (!t) console.log("skipping element", element);
  return t;
};
export const docReport = (gasdoc, what = "\ndoc report") => {
  const id = gasdoc.getId();
  gasdoc.saveAndClose();
  const doc = Docs.Documents.get(id, { includeTabsContent: true });
  console.log(JSON.stringify(doc));
  const content = doc.body.content;
  const children = content.slice(1);
  what += ` -children:${children.length}`;
  console.log(what);
  let text = "  ";
  const typer = (child, text) => {
    const type = whichType(child);

    if (type) {
      text += ` -type:${type} ${child.startIndex}:${child.endIndex}`;
      if (type === "textRun") {
        text += ` -text:${JSON.stringify(child[type].content)}`;
      }

      if (Reflect.has(child[type], "textStyle")) {
        text += ` -textStyle:${JSON.stringify(child[type].textStyle)}\n  `;
      }
      if (Reflect.has(child[type], "paragraphStyle")) {
        text += ` -paragraphStyle:${JSON.stringify(child[type].paragraphStyle)}\n  `;
      }
      if (Reflect.has(child[type], "elements")) {
        text += ` (`;
        child[type].elements.forEach((f) => (text = typer(f, text)));
        text += ")";
      }
    }
    return text;
  };
  const mess = children.map((f) => typer(f, text)).join("\n");
  return {
    mess,
    gasdoc: DocumentApp.openById(id),
  };
};
const getCircularReplacer = () => {
  const seen = new WeakSet();
  return (key, value) => {
    if (typeof value === "object" && value !== null) {
      if (seen.has(value)) {
        return "[Circular]";
      }
      seen.add(value);
    }
    return value;
  };
};

export const stringCircular = (ob) => JSON.stringify(ob, getCircularReplacer());

export const getChildren = (body) => {
  const children = [];
  for (let i = 0; i < body.getNumChildren(); i++) {
    children.push(body.getChild(i));
  }
  return children;
};
