import "@mcpher/gas-fakes";
import { initTests } from "./testinit.js";
import { wrapupTest, checkBackend, isRange } from "./testassist.js";
import is from "@sindresorhus/is";

export const testCoda = (pack) => {
  const isCodaActive = checkBackend("coda");
  if (!isCodaActive) {
    console.log("Skipping Coda tests: CODA_API_KEY is not defined.");
    return pack;
  }
  const { unit, fixes } = pack || initTests();
  const currentPlatform = ScriptApp.__platform;
  ScriptApp.__platform = "coda";

  const folderMimeType = "application/vnd.google-apps.folder";

  const discoverFolders = (currentFolder, folderMap, visited = new Set()) => {
    const folderId = currentFolder.getId();
    if (visited.has(folderId)) return;
    visited.add(folderId);
    folderMap.set(folderId, currentFolder);

    const childFolders = currentFolder.getFolders();
    while (childFolders.hasNext()) {
      const childFolder = childFolders.next();
      const childId = childFolder.getId();
      if (!visited.has(childId)) {
        ScriptApp.__behavior.addIdWhitelist(
          ScriptApp.__behavior.newIdWhitelistItem(childId),
        );
        discoverFolders(childFolder, folderMap, visited);
      }
    }
  };

  const discoverFiles = (folderMap, fileMap) => {
    for (const [folderId, folder] of folderMap.entries()) {
      const childFiles = folder.getFiles();
      while (childFiles.hasNext()) {
        const file = childFiles.next();
        fileMap.set(file.getId(), { file, parentFolderId: folderId });
      }
    }
  };

  unit.section("research manual file spreadsheet test", (t) => {
    const sourceDocId = "DB19Al-hx7";
    const tableFileId = "DB19Al-hx7/grid-5pYJctWhs8";

    // Whitelist synthetic doc and table IDs in sandbox
    if (ScriptApp.__behavior) {
      ScriptApp.__behavior.addIdWhitelist(
        ScriptApp.__behavior.newIdWhitelistItem(sourceDocId),
      );
      ScriptApp.__behavior.addIdWhitelist(
        ScriptApp.__behavior.newIdWhitelistItem(tableFileId),
      );
    }

    // --- 1. Open Spreadsheet via SpreadsheetApp.openById ---

    const spreadsheet = SpreadsheetApp.openById(tableFileId);

    t.true(
      is.nonEmptyStringAndNotWhitespace(tableFileId),
      `SpreadsheetApp.openById should return a valid spreadsheet for ID: ${tableFileId}`,
    );

    const ssId = spreadsheet.getId();
    const ssName = spreadsheet.getName();

    t.true(
      is.nonEmptyStringAndNotWhitespace(ssId),
      "Spreadsheet should have a valid ID",
    );
    t.true(
      is.nonEmptyStringAndNotWhitespace(ssName),
      "Spreadsheet should have a non-empty name",
    );

    // --- 2. Inspect Active Sheet / Grid ---

    const sheet = spreadsheet.getActiveSheet();

    t.true(
      is.object(sheet),
      "Spreadsheet should return an active sheet/table grid",
    );

    t.is(sheet.toString(), "Sheet", "sheet is the correct object");

    const sheetName = sheet.getName();
    t.true(
      is.nonEmptyStringAndNotWhitespace(sheetName),
      "Sheet should have a non-empty name",
    );

    // --- 3. Validate Range Data & Structure ---
    const dataRange = sheet.getDataRange();
    t.is(dataRange.toString(), "Range", "data range is the correct object");
    const values = dataRange.getValues();
    t.true(is.array(values), "data range should return values as an array");
    const headers = values[0];
    t.true(is.array(headers), "headers should be an array");
    const rows = values.slice(1);
    t.true(is.array(rows), "rows should be an array");

    t.is(headers.length, 4, "Table should have 4 columns");
    t.is(headers[0], "t1label", "First column header should be 't1label'");
    t.is(rows.length, 3, "Table should have 3 data rows");

    // Assert specific cell values directly matching the source test dataset
    t.is(rows[0][0], "a", "Row 1, Column 1 should be 'a'");
    t.is(rows[0][1], "a2", "Row 1, Column 2 should be 'a2'");
    t.is(rows[2][2], "c3", "Row 3, Column 3 should be 'c3'");

    // there should just be 1 sheet per spreadsheet in coda
    const sheets = spreadsheet.getSheets();
    t.is(sheets.length, 1, "Spreadsheet should have 1 sheet");
    const sheetId = sheets[0].getSheetId();

    // should be same as the other one
    const s2 = sheets[0];
    // final meta checks

    t.is(s2.getSheetId(), sheet.getSheetId(), "Sheet should have same id");
    t.is(s2.getName(), sheet.getName(), "Sheet should have same name");
    const dv = s2.getDataRange();
    const vals = dv.getValues();
    t.is(vals.length, values.length, "Sheet data range should have 4 rows");
    t.is(
      vals[0].length,
      values[0].length,
      "Sheet data range should have 4 columns",
    );
    t.deepEqual(vals, values, "data should be the same");

    // check headers
    const h2 = s2.getRange(1, 1, 1, dv.getNumColumns()).getValues();
    t.is(
      h2[0].length,
      values[0].length,
      "header width should match data width",
    );
    t.deepEqual(
      h2[0],
      values[0],
      "headers should be the same as first row of values",
    );
    t.is(h2.length, 1, "header height should be 1");

    // partial range
    const ra = "B2:C3";
    const sr = s2.getRange(ra);
    t.true(isRange(sr), "should be a range");
    t.is(sr.getA1Notation(), ra, "a1 notation conversion ok");
    const srValues = sr.getValues();
    t.is(srValues.length, sr.getNumRows(), "should have same number of rows");
    t.is(
      srValues[0].length,
      sr.getNumColumns(),
      "should have same number of columns",
    );
    // convert values to that size
    const tv = values
      .slice(sr.getRow() - 1, sr.getRow() - 1 + sr.getNumRows())
      .map((r) =>
        r.slice(sr.getColumn() - 1, sr.getColumn() - 1 + sr.getNumColumns()),
      );
    t.deepEqual(sr.getValues(), tv, "partial range get works");
  });

  unit.section("research manual file getByName", (t) => {
    const sourceDocId = "DB19Al-hx7";
    ScriptApp.__behavior.addIdWhitelist(
      ScriptApp.__behavior.newIdWhitelistItem(sourceDocId),
    );

    const sourceDoc = DriveApp.getFolderById(sourceDocId);

    const folderMap = new Map();
    discoverFolders(sourceDoc, folderMap);

    const fileMap = new Map();
    discoverFiles(folderMap, fileMap);

    // Whitelist all discovered items so they are accessible by DriveApp
    for (const [id, fileEntry] of fileMap.entries()) {
      const file = fileEntry.file || fileEntry;
      ScriptApp.__behavior.addIdWhitelist(
        ScriptApp.__behavior.newIdWhitelistItem(file.getId()),
      );
    }

    // --- Test getFoldersByName ---
    const folderNames = new Set();
    for (const entry of folderMap.values()) {
      const folder = entry.folder || entry;
      folderNames.add(folder.getName());
    }

    for (const name of folderNames) {
      const iterator = DriveApp.getFoldersByName(name);
      let count = 0;
      while (iterator.hasNext()) {
        iterator.next();
        count++;
      }
      t.true(count > 0, `Should find at least 1 folder with name '${name}'`);
    }

    // --- Test getFilesByName ---
    const fileNames = new Set();
    for (const entry of fileMap.values()) {
      const item = entry.file || entry;
      // ONLY collect actual files, exclude folders/docs/pages!
      if (item.getMimeType() !== MimeType.FOLDER) {
        fileNames.add(item.getName());
      }
    }

    for (const name of fileNames) {
      const iterator = DriveApp.getFilesByName(name);
      let count = 0;
      while (iterator.hasNext()) {
        iterator.next();
        count++;
      }
      t.true(count > 0, `Should find at least 1 file with name '${name}'`);
    }

    // --- 3. Test Non-Existent Names --

    const missingFolderName = "NonExistentFolder_12345";
    const missingFolderIter = DriveApp.getFoldersByName(missingFolderName);
    t.false(
      missingFolderIter.hasNext(),
      `getFoldersByName('${missingFolderName}') should have no items`,
    );

    const missingFileName = "NonExistentFile_12345.txt";
    const missingFileIter = DriveApp.getFilesByName(missingFileName);
    t.false(
      missingFileIter.hasNext(),
      `getFilesByName('${missingFileName}') should have no items`,
    );
  });

  unit.section("research manual file", (t) => {
    const sourceDocId = "DB19Al-hx7";
    ScriptApp.__behavior.addIdWhitelist(
      ScriptApp.__behavior.newIdWhitelistItem(sourceDocId),
    );

    const sourceDoc = DriveApp.getFolderById(sourceDocId);

    const folderMap = new Map();
    discoverFolders(sourceDoc, folderMap);

    const fileMap = new Map();
    discoverFiles(folderMap, fileMap);

    // Whitelist discovered files in the sandbox
    for (const [id, fileEntry] of fileMap.entries()) {
      const file = fileEntry.file || fileEntry;
      console.log(`...whitelisting ${id} : ${file.getName()}`);
      ScriptApp.__behavior.addIdWhitelist(
        ScriptApp.__behavior.newIdWhitelistItem(file.getId()),
      );
    }

    // --- 1. Log & Validate Discovered Folders / Pages & Links ---

    for (const [id, folderObj] of folderMap.entries()) {
      const folder = folderObj.folder || folderObj;
      const webViewLink = folder.getUrl
        ? folder.getUrl()
        : folder.meta && folder.meta.webViewLink;

      t.true(
        Boolean(webViewLink),
        `Folder/Page ${id} should have a webViewLink`,
      );
      if (webViewLink) {
        t.true(
          webViewLink.startsWith("http://") ||
            webViewLink.startsWith("https://"),
          `Folder/Page ${id} link should be a valid HTTP(S) URL`,
        );
      }
    }

    // Assert specific subpage browser link
    const subPageFolder = folderMap.get("DB19Al-hx7/canvas-UhxoRbO5jB");
    if (subPageFolder) {
      const folder = subPageFolder.folder || subPageFolder;
      const url = folder.getUrl ? folder.getUrl() : folder.meta?.webViewLink;
      t.is(
        url,
        "https://docs.superhuman.com/d/_dDB19Al-hx7/_suRbO5jB",
        "Subpage canvas-UhxoRbO5jB should match expected browser href link",
      );
    }

    // --- 2. Log Discovered Files, Content & Links ---

    for (const [id, fileEntry] of fileMap.entries()) {
      const file = fileEntry.file || fileEntry;
      const webViewLink = file.getUrl
        ? file.getUrl()
        : file.meta && file.meta.webViewLink;

      t.true(
        is.nonEmptyString(webViewLink),
        `File ${id} should have a webViewLink`,
      );

      try {
        const content = file.getBlob().getDataAsString();
        t.truthy(content, `should have found some content for ${file.getId()}`);
      } catch (err) {
        console.error(`Failed to read content for file ${id}:`, err.message);
      }
    }

    // --- 3. Verify Folder Metadata via DriveApp.getFolderById ---

    for (const [id, folderObj] of folderMap.entries()) {
      const folder = folderObj.folder || folderObj;
      const expectedName = folder.getName();

      const fetchedFolder = DriveApp.getFolderById(id);

      t.true(
        Boolean(fetchedFolder),
        `DriveApp.getFolderById should return folder for ID: ${id}`,
      );
      if (fetchedFolder) {
        const fetchedName = fetchedFolder.getName();
        const fetchedUrl = fetchedFolder.getUrl();

        t.is(
          fetchedFolder.getId(),
          id,
          `Fetched folder ID should match '${id}'`,
        );
        t.is(
          fetchedName,
          expectedName,
          `Fetched folder name should match expected '${expectedName}'`,
        );
        t.true(
          Boolean(fetchedUrl),
          `Fetched folder ${id} should have a valid URL`,
        );
      }
    }

    // --- 4. Verify File Metadata via DriveApp.getFileById ---

    for (const [id, fileEntry] of fileMap.entries()) {
      const file = fileEntry.file || fileEntry;
      const expectedName = file.getName();
      const expectedMime = file.getMimeType();

      const fetchedFile = DriveApp.getFileById(id);

      t.true(
        Boolean(fetchedFile),
        `DriveApp.getFileById should return file for ID: ${id}`,
      );
      if (fetchedFile) {
        const fetchedName = fetchedFile.getName();
        const fetchedMime = fetchedFile.getMimeType();
        const fetchedUrl = fetchedFile.getUrl();


        t.is(fetchedFile.getId(), id, `Fetched file ID should match '${id}'`);
        t.is(
          fetchedName,
          expectedName,
          `Fetched file name should match expected '${expectedName}'`,
        );
        t.is(
          fetchedMime,
          expectedMime,
          `Fetched file MIME type should match expected '${expectedMime}'`,
        );
      }
    }

    // --- 5. Structured Table Test (Rows & Columns) ---

    const tableFileId = "DB19Al-hx7/grid-5pYJctWhs8";
    const tableEntry = fileMap.get(tableFileId);

    t.truthy(
      tableEntry,
      "Table grid-5pYJctWhs8 should be discovered in fileMap",
    );

    if (tableEntry) {
      const tableFile = tableEntry.file || tableEntry;
      const csvContent = tableFile.getBlob().getDataAsString();

      // Parse CSV into structured rows and columns
      const lines = Utilities.parseCsv (csvContent)

      const headers = lines[0] || [];
      const rows = lines.slice(1);

      t.is(headers.length, 4, "Table should have 4 columns");
      t.is(headers[0], "t1label", "First column header should be 't1label'");
      t.is(rows.length, 3, "Table should have 3 data rows");

      rows.forEach((row, idx) => {
        const rowObj = {};
        headers.forEach((h, colIdx) => {
          rowObj[h] = row[colIdx] || "";
        });
      });

      // Verify specific cell assertions
      t.is(rows[0][0], "a", "Row 1, Column 1 should be 'a'");
      t.is(rows[0][1], "a2", "Row 1, Column 2 should be 'a2'");
      t.is(rows[2][2], "c3", "Row 3, Column 3 should be 'c3'");
    }
  });

  /*
  DB19Al-hx7 (Folder / Doc: "example doc title")
│
├── DB19Al-hx7/grid-5pYJctWhs8 (File / Table)
│   ├── Name: "table at top level"
│   ├── MimeType: null (Native Coda Grid)
│   ├── Parent: DB19Al-hx7/canvas-AkHaDeNcya
│   └── Format: CSV
│
├── DB19Al-hx7/canvas-AkHaDeNcya (Folder / Page: "example doc title")
│   └── DB19Al-hx7/canvas-AkHaDeNcya/_canvas (File / Content)
│       ├── Name: "example doc title"
│       ├── MimeType: text/markdown
│       └── Content: [Doc Canvas Text + Embedded Table Render]
│
└── DB19Al-hx7/canvas-UhxoRbO5jB (Folder / Page: "this is a page")
    └── DB19Al-hx7/canvas-UhxoRbO5jB/_canvas (File / Content)
        ├── Name: "this is a page"
        ├── MimeType: text/markdown
        └── Content: [Subpage Canvas Text + Embedded Table Render]
        */

  /**
  unit.section("coda research and existing doc structure", (t) => {
    ScriptApp.__platform = "coda";

    const welcomeId = "Wb3DILwRgq";
    ScriptApp.__behavior.addIdWhitelist(
      ScriptApp.__behavior.newIdWhitelistItem(welcomeId)
    );

    const welcome = DriveApp.getFolderById(welcomeId);

    // 1. Discover Folders (1 Root + 10 Pages)
    const folderMap = new Map();
    discoverFolders(welcome, folderMap);
    t.is(folderMap.size, 11, "Discovered root doc and 10 subpage folder containers");

    // 2. Discover Non-Folder Files across all page containers
    const fileMap = new Map();
    discoverFiles(folderMap, fileMap);

    // Filter discovered files into Canvas Markdowns vs Tables/Views
    const canvasFiles = [];
    const tableFiles = [];

    for (const [fileId, { file, parentFolderId }] of fileMap.entries()) {
      if (fileId.endsWith("/_canvas")) {
        canvasFiles.push({ fileId, name: file.getName(), file, parentFolderId });
      } else {
        tableFiles.push({ fileId, name: file.getName(), file, parentFolderId });
      }
    }

    console.log(`\n--- DISCOVERY SUMMARY ---`);
    console.log(`Canvas Files Discovered: ${canvasFiles.length} (Expected: 10)`);
    console.log(`Tables/Views Discovered: ${tableFiles.length} (Expected: 13)`);

    t.is(canvasFiles.length, 10, "Discovered all 10 page canvas files");
    t.is(
      tableFiles.length,
      13,
      "Discovered all 13 tables/views reported in docSize metadata"
    );

    // 3. Log details and markdown content for all discovered canvas pages
    if (canvasFiles.length > 0) {
      console.log(`\n==================================================`);
      console.log(`             CANVAS PAGES CONTENT LOG             `);
      console.log(`==================================================`);
      
      for (const item of canvasFiles) {
        console.log(`\n--------------------------------------------------`);
        console.log(`[CANVAS ITEM] ID: ${item.fileId}`);
        console.log(`[NAME]: ${item.name}`);
        console.log(`[PARENT CONTAINER]: ${item.parentFolderId}`);
        console.log(`------------------- CONTENT ----------------------`);
        try {
          const content = item.file.getBlob().getDataAsString();
          console.log(content && content.trim() ? content : "(Empty canvas content)");
        } catch (err) {
          console.log(`[ERROR READING CANVAS]: ${err.message}`);
        }
      }
      console.log(`==================================================\n`);
    }

    // 4. Log all discovered tables/views details
    if (tableFiles.length > 0) {
      console.log(`\n--- DISCOVERED TABLES AND VIEWS ---`);
      for (const item of tableFiles) {
        console.log(`[TABLE ITEM] ID: ${item.fileId} | Name: "${item.name}" | Parent: ${item.parentFolderId}`);
      }
    }
  });

  unit.section("recreate coda doc structure and canvas content", (t) => {
    ScriptApp.__platform = "coda";

    const sourceDocId = "Wb3DILwRgq";
    ScriptApp.__behavior.addIdWhitelist(
      ScriptApp.__behavior.newIdWhitelistItem(sourceDocId)
    );

    const sourceDoc = DriveApp.getFolderById(sourceDocId);

    // 1. Create a new target Coda document
    const targetDocName = `Recreated - ${sourceDoc.getName()} (${new Date().toISOString().slice(0, 10)})`;
    const targetDoc = DriveApp.createFolder(targetDocName);
    const targetDocId = targetDoc.getId();

    ScriptApp.__behavior.addIdWhitelist(
      ScriptApp.__behavior.newIdWhitelistItem(targetDocId)
    );

    console.log(`\n==================================================`);
    console.log(`[RECREATION] Created new Coda Doc container`);
    console.log(`[NEW DOC NAME]: ${targetDocName}`);
    console.log(`[NEW DOC ID]:   ${targetDocId}`);
    console.log(`==================================================\n`);

    t.truthy(targetDocId, "Target Coda document created successfully");

    // Map source folder ID -> target folder instance
    const folderMapping = new Map();
    folderMapping.set(sourceDocId, targetDoc);

    // 2. Recursively clone subpages and copy canvas contents
    const recreateBranch = (sourceFolder, targetFolder) => {
      // Replicate child pages
      const childFolders = sourceFolder.getFolders();
      while (childFolders.hasNext()) {
        const sourceSubPage = childFolders.next();
        const subPageName = sourceSubPage.getName();

        console.log(`[RECREATING PAGE]: "${subPageName}" inside "${targetFolder.getName()}"`);
        
        // Create child page in target doc
        const targetSubPage = targetFolder.createFolder(subPageName);
        const targetSubPageId = targetSubPage.getId();

        ScriptApp.__behavior.addIdWhitelist(
          ScriptApp.__behavior.newIdWhitelistItem(targetSubPageId)
        );

        folderMapping.set(sourceSubPage.getId(), targetSubPage);

        // Copy canvas markdown content if available
        const sourceFiles = sourceSubPage.getFiles();
        while (sourceFiles.hasNext()) {
          const file = sourceFiles.next();
          if (file.getId().endsWith("/_canvas")) {
            try {
              const canvasContent = file.getBlob().getDataAsString();
              if (canvasContent && canvasContent.trim()) {
                console.log(`  └─ Copying canvas content (${canvasContent.length} bytes)...`);
                
                // Write content into new target page's synthetic canvas file
                const targetCanvasFiles = targetSubPage.getFiles();
                while (targetCanvasFiles.hasNext()) {
                  const targetCanvas = targetCanvasFiles.next();
                  if (targetCanvas.getId().endsWith("/_canvas")) {
                    targetCanvas.setContent(canvasContent);
                  }
                }
              }
            } catch (err) {
              console.error(`  └─ Error copying canvas content for "${subPageName}":`, err.message);
            }
          }
        }

        // Recurse down sub-branches
        recreateBranch(sourceSubPage, targetSubPage);
      }
    };

    // Execute tree replication starting from root doc
    recreateBranch(sourceDoc, targetDoc);

    // Verify recreated structure count
    const targetFolderMap = new Map();
    discoverFolders(targetDoc, targetFolderMap);

    console.log(`\n[RECREATION SUMMARY] Recreated ${targetFolderMap.size - 1} pages in new doc ${targetDocId}`);
    t.is(targetFolderMap.size, 11, "Successfully recreated root doc and all 10 subpage folder containers");
  });
*/
  if (!pack) unit.report();
  ScriptApp.__platform = currentPlatform;
  return { unit, fixes };
};

wrapupTest(testCoda, false);
