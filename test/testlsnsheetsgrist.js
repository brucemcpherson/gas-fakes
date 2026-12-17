import "@mcpher/gas-fakes";
import is from "@sindresorhus/is";
import {
  wrapupTest,
  checkBackend,
  createTrashCollector,
  trasher,
} from "./testassist.js";
import { initTests } from "./testinit.js";

/**
 * Explicit differences where LSN intentionally diverges from Google Drive.
 */
const LSN_EXCEPTIONS = {
  duplicateNameSuffixes: true, // LSN suffixes duplicate names (e.g. _01) instead of allowing identical names
  byteUpdateReplacesId: false, // In-place RustFS/S3 updates preserve the existing LSN item ID
  requiresAllowedExtension: true, // LSN enforces allowed file extensions on creation
};

/**
 * Runs the LSN Drive integration test suite against `DriveApp` and `Drive.Files`.
 * @param {object} [pack] Optional test pack (`{ unit, fixes }`) from a parent runner.
 * @returns {object|undefined} The test pack with updated `unit` and `fixes`, or undefined when skipped.
 */
export const testLsnDrive = (pack) => {
  if (!checkBackend("lsn")) return pack;

  const prevPlatform = ScriptApp.__platform;
  ScriptApp.__platform = "lsn";

  const behavior = ScriptApp.__behavior;
  const toTrash = createTrashCollector();
  const { unit, fixes: originalFixes } = pack || initTests();

  let lsnFixes = { ...originalFixes };
  const runId = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;

  /**
   * Registers an item ID in the sandbox allowlist when running in sandbox mode.
   * @param {string} id Item identifier to whitelist.
   */
  const whitelistItem = (id) => {
    if (
      id &&
      behavior &&
      behavior.sandBoxMode &&
      typeof behavior.addIdWhitelist === "function" &&
      typeof behavior.newIdWhitelistItem === "function"
    ) {
      behavior.addIdWhitelist(behavior.newIdWhitelistItem(id));
      console.log(
        "...dynamically whitelisted file item",
        id,
        "on platform",
        ScriptApp.__platform,
      );
    }
  };

  unit.section("LSN Token and Effective User", (t) => {
    const token = ScriptApp.getOAuthToken();
    t.true(
      is.nonEmptyString(token),
      "ScriptApp.getOAuthToken() should return a token",
    );
    t.is(token.split(".").length, 3, "LSN token should be a JWT");

    const effectiveUser = Session.getEffectiveUser();
    const activeUser = Session.getActiveUser();
    t.is(
      effectiveUser.getEmail(),
      lsnFixes.EMAIL,
      "Effective user email should match lsnFixes.EMAIL",
    );
    t.is(
      effectiveUser.toString(),
      lsnFixes.EMAIL,
      "Effective user toString() should match lsnFixes.EMAIL",
    );
    t.is(
      activeUser.getEmail(),
      lsnFixes.EMAIL,
      "Active user email should match lsnFixes.EMAIL",
    );
    t.true(
      is.nonEmptyString(effectiveUser.getName()),
      "Effective user name should be non-empty",
    );
    t.truthy(
      t.threw(() => effectiveUser.getDomain()),
      "User.getDomain() should throw as unimplementable on LSN",
    );
    t.truthy(
      t.threw(() => effectiveUser.getPhotoUrl()),
      "User.getPhotoUrl() should throw as unimplementable on LSN",
    );

    const sourceToken = ScriptApp.__getSourceOAuthToken();
    t.true(
      is.nonEmptyString(sourceToken),
      "ScriptApp.__getSourceOAuthToken() should return a token",
    );
    t.is(sourceToken.split(".").length, 3, "LSN source token should be a JWT");
  });

  unit.section("LSN Fixture Setup", (t) => {
    const root = DriveApp.getRootFolder();
    const prefix = originalFixes.PREFIX;

    const fixtureFolderName = `${prefix}lsn-fix-folder`;
    const existingFolders = root.getFoldersByName(fixtureFolderName);
    let fixtureFolder;
    if (existingFolders.hasNext()) {
      fixtureFolder = existingFolders.next();
      whitelistItem(fixtureFolder.getId());
    } else {
      fixtureFolder = root.createFolder(fixtureFolderName);
    }
    lsnFixes.TEST_FOLDER_ID = fixtureFolder.getId();
    lsnFixes.TEST_FOLDER_NAME = fixtureFolder.getName();

    const fixtureTextName = `${prefix}lsn-fix-text.txt`;
    const existingTextFiles = fixtureFolder.getFilesByName(fixtureTextName);
    let fixtureTextFile;
    if (existingTextFiles.hasNext()) {
      fixtureTextFile = existingTextFiles.next();
      whitelistItem(fixtureTextFile.getId());
    } else {
      fixtureTextFile = fixtureFolder.createFile(
        fixtureTextName,
        originalFixes.TEXT_FILE_CONTENT,
        originalFixes.TEXT_FILE_TYPE,
      );
    }
    lsnFixes.TEXT_FILE_ID = fixtureTextFile.getId();
    lsnFixes.TEXT_FILE_NAME = fixtureTextFile.getName();

    // Use the restored PDF fixture ID directly so active searches and lookups resolve it.
    lsnFixes.PDF_ID = "dbc19857-b8ae-484f-b566-81aca2de10f0";
    whitelistItem(lsnFixes.PDF_ID);
    const pdfFile = DriveApp.getFileById(lsnFixes.PDF_ID);
    t.truthy(
      pdfFile && pdfFile.getId() === lsnFixes.PDF_ID,
      `Required PDF fixture ${lsnFixes.PDF_ID} should exist in LSN`,
    );

    lsnFixes.UI_SAMPLE_ID = "f5b803d3-d866-4521-b9d9-6ec4aa063907";
    whitelistItem(lsnFixes.UI_SAMPLE_ID);

    t.true(is.nonEmptyString(lsnFixes.TEST_FOLDER_ID));
    t.true(is.nonEmptyString(lsnFixes.TEXT_FILE_ID));
  });

  unit.section("LSN Search Helpers (Folders, Files, and MIME Type)", (t) => {
    const prefix = lsnFixes.PREFIX || "";
    const searchFolderName = `${prefix}lsn-search-dir-${runId}`;
    const searchFileName = `${prefix}lsn-search-doc-${runId}.txt`;
    const searchContent = `searchable content ${runId}`;

    const folder = DriveApp.getRootFolder().createFolder(searchFolderName);
    toTrash.push(folder);

    const file = folder.createFile(searchFileName, searchContent, "text/plain");
    toTrash.push(file);

    const folderMatches = DriveApp.getFoldersByName(searchFolderName);
    const foundFolders = [];
    while (folderMatches.hasNext()) {
      foundFolders.push(folderMatches.next());
    }
    t.true(
      foundFolders.length >= 1,
      "getFoldersByName should find the created folder",
    );
    t.true(
      foundFolders.some((f) => f.getId() === folder.getId()),
      "getFoldersByName results should include created folder ID",
    );

    const folderFileMatches = folder.getFilesByName(searchFileName);
    t.true(
      folderFileMatches.hasNext(),
      "folder.getFilesByName should find the created file",
    );
    const matchedFolderFile = folderFileMatches.next();
    t.is(
      matchedFolderFile.getId(),
      file.getId(),
      "Matched file ID should match created file",
    );
    t.false(
      folderFileMatches.hasNext(),
      "folder.getFilesByName should return only one match for unique runId name",
    );

    const appFileMatches = DriveApp.getFilesByName(searchFileName);
    const hasAppMatch = appFileMatches.hasNext();
    t.true(hasAppMatch, "DriveApp.getFilesByName should find the created file");
    if (hasAppMatch) {
      t.is(
        appFileMatches.next().getName(),
        searchFileName,
        "Matched file name should match",
      );
    }

    const pdfMatches = DriveApp.getFilesByType("application/pdf");
    const pdfIds = [];
    while (pdfMatches.hasNext()) {
      const pdfItem = pdfMatches.next();
      t.is(
        pdfItem.getMimeType(),
        "application/pdf",
        "getFilesByType('application/pdf') item MIME type should be application/pdf",
      );
      pdfIds.push(pdfItem.getId());
    }
    t.true(
      pdfIds.includes(lsnFixes.PDF_ID),
      "getFilesByType('application/pdf') should include PDF fixture",
    );

    // Trashed files and folders iterators (verify actual trashbin lookup)
    const trashedTestFolder = DriveApp.getRootFolder().createFolder(
      `${prefix}lsn-trash-dir-${runId}`,
    );
    toTrash.push(trashedTestFolder);
    const trashedTestFile = DriveApp.getRootFolder().createFile(
      `${prefix}lsn-trash-file-${runId}.txt`,
      `trash-${runId}`,
      "text/plain",
    );
    toTrash.push(trashedTestFile);

    trashedTestFolder.setTrashed(true);
    trashedTestFile.setTrashed(true);

    const trashedFilesIt = DriveApp.getTrashedFiles();
    t.true(Reflect.has(trashedFilesIt, "hasNext"));
    t.true(Reflect.has(trashedFilesIt, "next"));
    const trashedFileIds = [];
    while (trashedFilesIt.hasNext()) {
      trashedFileIds.push(trashedFilesIt.next().getId());
    }
    t.true(
      trashedFileIds.includes(trashedTestFile.getId()),
      "DriveApp.getTrashedFiles() should include trashed file",
    );

    const trashedFoldersIt = DriveApp.getTrashedFolders();
    t.true(Reflect.has(trashedFoldersIt, "hasNext"));
    t.true(Reflect.has(trashedFoldersIt, "next"));
    const trashedFolderIds = [];
    while (trashedFoldersIt.hasNext()) {
      trashedFolderIds.push(trashedFoldersIt.next().getId());
    }
    t.true(
      trashedFolderIds.includes(trashedTestFolder.getId()),
      "DriveApp.getTrashedFolders() should include trashed folder",
    );

    trashedTestFile.setTrashed(false);
    trashedTestFolder.setTrashed(false);
  });

  unit.section("LSN FakeDriveMeta Permissions, Sharing, and Ownership", (t) => {
    const prefix = lsnFixes.PREFIX || "";
    const testEmail = lsnFixes.EMAIL || "test@example.com";
    const collaboratorEmail = `collab-${runId}@example.com`;
    const viewerEmail = `viewer-${runId}@example.com`;
    const commenterEmail = `commenter-${runId}@example.com`;

    const targetFolder = DriveApp.getRootFolder().createFolder(
      `${prefix}lsn-meta-folder-${runId}`,
    );
    toTrash.push(targetFolder);

    const targetFile = targetFolder.createFile(
      `${prefix}lsn-meta-file-${runId}.txt`,
      `meta-content-${runId}`,
      "text/plain",
    );
    toTrash.push(targetFile);

    // 1. Folder shareable flag & security update setter
    t.true(
      is.boolean(targetFolder.isShareableByEditors()),
      "Folder.isShareableByEditors() should return a boolean",
    );
    const initialFolderShareable = targetFolder.isShareableByEditors();
    targetFolder.setShareableByEditors(!initialFolderShareable);
    t.is(
      targetFolder.isShareableByEditors(),
      !initialFolderShareable,
      "Folder.setShareableByEditors() should toggle folder shareable flag",
    );
    targetFolder.setShareableByEditors(initialFolderShareable);
    t.is(
      targetFolder.isShareableByEditors(),
      initialFolderShareable,
      "Folder.setShareableByEditors() should restore folder shareable flag",
    );

    t.falsey(
      t.threw(() => targetFile.setSecurityUpdateEnabled(true)),
      "File.setSecurityUpdateEnabled() should not throw",
    );
    t.falsey(
      t.threw(() => targetFolder.setSecurityUpdateEnabled(true)),
      "Folder.setSecurityUpdateEnabled() should not throw",
    );

    // 2. Sharing access & permission getters/setters on File and Folder
    const initialFileAccess = targetFile.getSharingAccess();
    const initialFilePerm = targetFile.getSharingPermission();
    t.truthy(
      initialFileAccess !== undefined,
      "File.getSharingAccess() should return an access value",
    );
    t.truthy(
      initialFilePerm !== undefined,
      "File.getSharingPermission() should return a permission value",
    );

    if (DriveApp.Access && DriveApp.Permission) {
      targetFile.setSharing(
        DriveApp.Access.ANYONE_WITH_LINK,
        DriveApp.Permission.VIEW,
      );
      t.is(
        targetFile.getSharingAccess(),
        DriveApp.Access.ANYONE_WITH_LINK,
        "File.setSharing() should update sharing access",
      );
      t.is(
        targetFile.getSharingPermission(),
        DriveApp.Permission.VIEW,
        "File.setSharing() should update sharing permission",
      );

      targetFolder.setSharing(
        DriveApp.Access.PRIVATE,
        DriveApp.Permission.NONE,
      );
      t.is(
        targetFolder.getSharingAccess(),
        DriveApp.Access.PRIVATE,
        "Folder.setSharing() should update sharing access",
      );
      t.is(
        targetFolder.getSharingPermission(),
        DriveApp.Permission.NONE,
        "Folder.setSharing() should update sharing permission",
      );

      // Update link permission to EDIT and verify persistence on a fresh fetch
      targetFile.setSharing(
        DriveApp.Access.ANYONE_WITH_LINK,
        DriveApp.Permission.EDIT,
      );
      const freshSharedFile = DriveApp.getFileById(targetFile.getId());
      t.is(
        freshSharedFile.getSharingAccess(),
        DriveApp.Access.ANYONE_WITH_LINK,
        "Freshly fetched file should reflect ANYONE_WITH_LINK",
      );
      t.is(
        freshSharedFile.getSharingPermission(),
        DriveApp.Permission.EDIT,
        "Freshly fetched file should reflect EDIT link permission",
      );

      // Unimplementable Access / Permission values on LSN must throw
      t.truthy(
        t.threw(() =>
          targetFile.setSharing(
            DriveApp.Access.ANYONE,
            DriveApp.Permission.VIEW,
          ),
        ),
        "Access.ANYONE should throw on LSN",
      );
      t.truthy(
        t.threw(() =>
          targetFile.setSharing(
            DriveApp.Access.DOMAIN,
            DriveApp.Permission.VIEW,
          ),
        ),
        "Access.DOMAIN should throw on LSN",
      );
      t.truthy(
        t.threw(() =>
          targetFile.setSharing(
            DriveApp.Access.DOMAIN_WITH_LINK,
            DriveApp.Permission.VIEW,
          ),
        ),
        "Access.DOMAIN_WITH_LINK should throw on LSN",
      );
      t.truthy(
        t.threw(() =>
          targetFile.setSharing(
            DriveApp.Access.ANYONE_WITH_LINK,
            DriveApp.Permission.COMMENT,
          ),
        ),
        "Permission.COMMENT should throw on LSN",
      );
      t.truthy(
        t.threw(() =>
          targetFile.setSharing(
            DriveApp.Access.ANYONE_WITH_LINK,
            DriveApp.Permission.ORGANIZER,
          ),
        ),
        "Permission.ORGANIZER should throw on LSN",
      );
      t.truthy(
        t.threw(() =>
          targetFile.setSharing(
            DriveApp.Access.ANYONE_WITH_LINK,
            DriveApp.Permission.FILE_ORGANIZER,
          ),
        ),
        "Permission.FILE_ORGANIZER should throw on LSN",
      );
      t.truthy(
        t.threw(() =>
          targetFile.setSharing(
            DriveApp.Access.ANYONE_WITH_LINK,
            DriveApp.Permission.OWNER,
          ),
        ),
        "Permission.OWNER in setSharing should throw on LSN",
      );
    }

    // 3. Editors, viewers, commenters, access lookup & revocation (File)
    t.true(
      Array.isArray(targetFile.getEditors()),
      "File.getEditors() should return an array",
    );
    t.true(
      Array.isArray(targetFile.getViewers()),
      "File.getViewers() should return an array",
    );

    targetFile.addEditor(collaboratorEmail);
    t.true(
      targetFile.getEditors().some((u) => u.getEmail() === collaboratorEmail),
      "File.addEditor() should add an editor visible in getEditors()",
    );
    t.is(
      targetFile.getAccess(collaboratorEmail),
      DriveApp.Permission.EDIT,
      "File.getAccess() should return Permission.EDIT for added editor",
    );

    targetFile.addEditors([`${prefix}ed2-${runId}@example.com`]);
    targetFile.removeEditor(collaboratorEmail);
    t.is(
      targetFile.getAccess(collaboratorEmail),
      DriveApp.Permission.NONE,
      "File.getAccess() should return Permission.NONE after removeEditor()",
    );

    targetFile.addViewer(viewerEmail);
    t.true(
      targetFile.getViewers().some((u) => u.getEmail() === viewerEmail),
      "File.addViewer() should add a viewer visible in getViewers()",
    );
    t.is(
      targetFile.getAccess(viewerEmail),
      DriveApp.Permission.VIEW,
      "File.getAccess() should return Permission.VIEW for added viewer",
    );
    targetFile.addViewers([`${prefix}vw2-${runId}@example.com`]);
    targetFile.removeViewer(viewerEmail);

    // Commenters are not supported in LSN
    t.truthy(
      t.threw(() => targetFile.addCommenter(commenterEmail)),
      "File.addCommenter() should throw on LSN",
    );
    t.truthy(
      t.threw(() =>
        targetFile.addCommenters([`${prefix}cm2-${runId}@example.com`]),
      ),
      "File.addCommenters() should throw on LSN",
    );
    t.truthy(
      t.threw(() => targetFile.removeCommenter(commenterEmail)),
      "File.removeCommenter() should throw on LSN",
    );

    targetFile.revokePermissions(`${prefix}vw2-${runId}@example.com`);
    t.falsey(
      t.threw(() => targetFile.revokePermissions(commenterEmail)),
      "File.revokePermissions() should not throw for non-existent user",
    );

    // 4. Editors, viewers, access lookup & revocation (Folder)
    t.true(
      Array.isArray(targetFolder.getEditors()),
      "Folder.getEditors() should return an array",
    );
    t.true(
      Array.isArray(targetFolder.getViewers()),
      "Folder.getViewers() should return an array",
    );

    targetFolder.addEditor(collaboratorEmail);
    targetFolder.addEditors([`${prefix}fed2-${runId}@example.com`]);
    t.truthy(
      targetFolder.getAccess(collaboratorEmail) !== undefined,
      "Folder.getAccess() should return permission for added editor",
    );
    targetFolder.removeEditor(collaboratorEmail);

    targetFolder.addViewer(viewerEmail);
    targetFolder.addViewers([`${prefix}fvw2-${runId}@example.com`]);
    targetFolder.removeViewer(viewerEmail);
    targetFolder.revokePermissions(viewerEmail);

    // 5. Owner getter & setter (File and Folder) + User methods
    const initialFileOwner = targetFile.getOwner();
    t.truthy(
      initialFileOwner !== undefined,
      "File.getOwner() should return owner info",
    );
    t.is(
      initialFileOwner.getEmail(),
      testEmail,
      "File owner getEmail() should match testEmail",
    );
    t.true(
      is.nonEmptyString(initialFileOwner.getName()),
      "File owner getName() should be non-empty",
    );
    t.truthy(
      t.threw(() => initialFileOwner.getDomain()),
      "File owner getDomain() should throw on LSN",
    );
    t.truthy(
      t.threw(() => initialFileOwner.getPhotoUrl()),
      "File owner getPhotoUrl() should throw on LSN",
    );
    t.falsey(
      t.threw(() => targetFile.setOwner(testEmail)),
      "File.setOwner() should not throw",
    );

    const initialFolderOwner = targetFolder.getOwner();
    t.truthy(
      initialFolderOwner !== undefined,
      "Folder.getOwner() should return owner info",
    );
    t.is(
      initialFolderOwner.getEmail(),
      testEmail,
      "Folder owner getEmail() should match testEmail",
    );
    t.falsey(
      t.threw(() => targetFolder.setOwner(testEmail)),
      "Folder.setOwner() should not throw",
    );
  });

  unit.section(
    "LSN getAs, ResourceKey Getters, enforceSingleParent, and getThumbnail",
    (t) => {
      const textFile = DriveApp.getFileById(lsnFixes.TEXT_FILE_ID);
      t.truthy(textFile, "Fixture text file should exist");

      const sameTypeBlob = textFile.getAs("text/plain");
      t.truthy(sameTypeBlob, "File.getAs('text/plain') should return a blob");
      t.is(
        sameTypeBlob.getContentType(),
        "text/plain",
        "getAs('text/plain') blob should have text/plain content type",
      );
      t.is(
        sameTypeBlob.getDataAsString(),
        textFile.getBlob().getDataAsString(),
        "getAs('text/plain') content should match original file content",
      );
      t.truthy(
        t.threw(() => textFile.getAs("application/pdf")),
        "File.getAs('application/pdf') cross-type conversion should throw on LSN",
      );

      // Shortcuts cannot be simulated in LSN and must throw when called
      const rootFolder = DriveApp.getRootFolder();
      t.truthy(
        t.threw(() => DriveApp.createShortcut(lsnFixes.TEXT_FILE_ID)),
        "DriveApp.createShortcut() should throw on LSN",
      );
      t.truthy(
        t.threw(() =>
          DriveApp.createShortcutForTargetIdAndResourceKey(
            lsnFixes.TEXT_FILE_ID,
            "rk",
          ),
        ),
        "DriveApp.createShortcutForTargetIdAndResourceKey() should throw on LSN",
      );
      t.truthy(
        t.threw(() => rootFolder.createShortcut(lsnFixes.TEXT_FILE_ID)),
        "Folder.createShortcut() should throw on LSN",
      );
      t.truthy(
        t.threw(() =>
          rootFolder.createShortcutForTargetIdAndResourceKey(
            lsnFixes.TEXT_FILE_ID,
            "rk",
          ),
        ),
        "Folder.createShortcutForTargetIdAndResourceKey() should throw on LSN",
      );

      const thumbnail = textFile.getThumbnail();
      t.true(
        thumbnail === null || typeof thumbnail === "object",
        "File.getThumbnail() should return null or a blob object",
      );

      const fileByKey = DriveApp.getFileByIdAndResourceKey(
        lsnFixes.TEXT_FILE_ID,
        "lsn-unused-resource-key",
      );
      t.truthy(fileByKey, "getFileByIdAndResourceKey() should return a file");
      t.is(
        fileByKey.getId(),
        lsnFixes.TEXT_FILE_ID,
        "getFileByIdAndResourceKey() ID should match fixture file ID",
      );

      const folderByKey = DriveApp.getFolderByIdAndResourceKey(
        lsnFixes.TEST_FOLDER_ID,
        "lsn-unused-resource-key",
      );
      t.truthy(
        folderByKey,
        "getFolderByIdAndResourceKey() should return a folder",
      );
      t.is(
        folderByKey.getId(),
        lsnFixes.TEST_FOLDER_ID,
        "getFolderByIdAndResourceKey() ID should match fixture folder ID",
      );

      t.falsey(
        t.threw(() => DriveApp.enforceSingleParent(true)),
        "DriveApp.enforceSingleParent(true) should not throw",
      );
      t.falsey(
        t.threw(() => DriveApp.enforceSingleParent(false)),
        "DriveApp.enforceSingleParent(false) should not throw",
      );
      // Restore default single-parent setting used across DriveApp
      DriveApp.enforceSingleParent(true);
    },
  );

  unit.section("LSN PDF Fixture Download", (t) => {
    const pdfFixtureId = lsnFixes.PDF_ID;
    const meta = Drive.Files.get(pdfFixtureId, { fields: "*" });
    t.truthy(meta, "Fetched PDF fixture metadata should exist");
    t.is(
      meta.id,
      pdfFixtureId,
      "Fetched PDF metadata ID should match fixture ID",
    );

    const file = DriveApp.getFileById(pdfFixtureId);
    t.truthy(file, "DriveApp.getFileById() should return fixture PDF file");
    t.is(file.getId(), pdfFixtureId, "File ID should match fixture PDF ID");

    const blob = file.getBlob();
    t.truthy(blob, "getBlob() should return a blob for the PDF fixture");

    const bytes = blob.getBytes();
    t.true(
      Array.isArray(bytes),
      "blob.getBytes() should return an array of bytes",
    );
    t.true(bytes.length > 4, "Downloaded PDF byte array should not be empty");

    const header = String.fromCharCode(...bytes.slice(0, 5));
    t.is(
      header,
      "%PDF-",
      "Downloaded fixture bytes should begin with %PDF- header",
    );

    const mimeType = file.getMimeType();
    t.true(
      mimeType === "application/pdf" ||
        blob.getContentType() === "application/pdf",
      "PDF fixture MIME type should resolve to application/pdf",
    );

    const mediaResp = Drive.Files.get(pdfFixtureId, { alt: "media" });
    t.truthy(
      mediaResp,
      "Drive.Files.get(id, { alt: 'media' }) should return media bytes",
    );
    const mediaBytes = Array.isArray(mediaResp) ? mediaResp : mediaResp?.data;
    t.true(
      Array.isArray(mediaBytes) && mediaBytes.length > 4,
      "Media response should contain PDF bytes",
    );
    t.is(
      String.fromCharCode(...mediaBytes.slice(0, 5)),
      "%PDF-",
      "Drive.Files.get(id, { alt: 'media' }) bytes should begin with %PDF-",
    );
  });

  unit.section("LSN Drive Root and Listing", (t) => {
    const rootFolder = DriveApp.getRootFolder();
    t.truthy(rootFolder, "DriveApp.getRootFolder() should return a folder");
    t.true(
      is.nonEmptyString(rootFolder.getId()),
      "Root folder ID should be non-empty",
    );
    t.true(
      is.nonEmptyString(rootFolder.getName()),
      "Root folder name should be non-empty",
    );

    const listed = Drive.Files.list({ pageSize: 10 });
    t.truthy(listed, "Drive.Files.list() should return a response");
    t.true(
      Array.isArray(listed.files),
      "Drive.Files.list().files should be an array",
    );
  });

  unit.section("LSN Drive Folder and File Lifecycle", (t) => {
    const prefix = lsnFixes.PREFIX || "";
    const folderName = `${prefix}lsn-folder-${runId}`;
    const renamedFolderName = `${prefix}lsn-folder-renamed-${runId}`;
    const fileNameWithExt = `${prefix}lsn-file-${runId}.txt`;
    const fileNameWithoutExt = `${prefix}lsn-noext-${runId}`;
    const renamedFileName = `${prefix}lsn-renamed-${runId}.txt`;
    const initialContent = `Hello LSN Drive ${runId}`;
    const updatedContent = `Updated LSN Drive ${runId}`;

    const createdFolder = DriveApp.getRootFolder().createFolder(folderName);
    t.truthy(createdFolder, "createFolder() should return a folder");
    t.is(
      createdFolder.getName(),
      folderName,
      "Created folder name should match",
    );
    toTrash.push(createdFolder);

    createdFolder.setName(renamedFolderName);
    t.is(
      createdFolder.getName(),
      renamedFolderName,
      "Folder.setName() should update folder name",
    );
    createdFolder.setDescription(`folder-desc-${runId}`);
    t.is(
      createdFolder.getDescription(),
      `folder-desc-${runId}`,
      "Folder.setDescription() should update folder description",
    );
    createdFolder.setStarred(true);
    t.true(
      createdFolder.isStarred(),
      "Folder.setStarred(true) should star folder",
    );
    createdFolder.setStarred(false);
    t.false(
      createdFolder.isStarred(),
      "Folder.setStarred(false) should unstar folder",
    );

    const blobWithExt = Utilities.newBlob(
      initialContent,
      "text/plain",
      fileNameWithExt,
    );
    const createdFile = createdFolder.createFile(blobWithExt);
    const initialFileId = createdFile.getId();
    toTrash.push(createdFile);

    t.truthy(createdFile, "createFile() should return a file");
    t.is(
      createdFile.getName(),
      fileNameWithExt,
      "Created file name should match",
    );
    t.is(
      createdFile.getMimeType(),
      "text/plain",
      "Created .txt file should preserve text/plain MIME type",
    );
    t.is(
      createdFile.getBlob().getDataAsString(),
      initialContent,
      "Downloaded file content should match initial content",
    );
    t.true(
      is.date(createdFile.getDateCreated()),
      "File.getDateCreated() should return a Date",
    );
    t.true(
      is.date(createdFile.getLastUpdated()),
      "File.getLastUpdated() should return a Date",
    );

    const fileParents = createdFile.getParents();
    t.true(
      fileParents.hasNext(),
      "File.getParents() should return parent folder",
    );
    if (fileParents.hasNext()) {
      t.is(
        fileParents.next().getId(),
        createdFolder.getId(),
        "File parent should match createdFolder",
      );
    }

    createdFile.setDescription(`file-desc-${runId}`);
    t.is(
      createdFile.getDescription(),
      `file-desc-${runId}`,
      "File.setDescription() should update file description",
    );

    const fetchedMeta = Drive.Files.get(createdFile.getId(), { fields: "*" });
    t.is(
      fetchedMeta.id,
      createdFile.getId(),
      "Drive.Files.get() ID should match created file ID",
    );
    t.is(
      createdFile.getId(),
      DriveApp.getFileById(fetchedMeta.id).getId(),
      "DriveApp.getFileById() ID should match created file ID",
    );

    const blobWithoutExt = Utilities.newBlob(
      initialContent,
      "text/plain",
      fileNameWithoutExt,
    );
    const extErr = t.threw(() => createdFolder.createFile(blobWithoutExt));
    t.truthy(
      extErr,
      "Creating a file without an allowed extension should throw an error",
    );
    if (LSN_EXCEPTIONS.requiresAllowedExtension) {
      t.rxMatch(
        String(extErr?.message || extErr),
        /item_create_file_extension_not_allowed/,
        "Thrown error message should include item_create_file_extension_not_allowed",
      );
    }

    // In-place RustFS/S3 update should overwrite bytes without changing the item ID
    createdFile.setContent(updatedContent);
    const postUpdateFileId = createdFile.getId();
    t.is(
      postUpdateFileId,
      initialFileId,
      "setContent() should preserve the existing LSN item ID via in-place RustFS update",
    );

    const refetchedAfterSetContent = DriveApp.getFileById(initialFileId);
    t.truthy(
      refetchedAfterSetContent,
      "Original item ID should still be retrievable via DriveApp.getFileById()",
    );
    t.is(
      createdFile.getMimeType(),
      "text/plain",
      "setContent() should preserve text/plain MIME type",
    );
    t.is(
      refetchedAfterSetContent.getBlob().getDataAsString(),
      updatedContent,
      "Re-fetched file content should reflect in-place update",
    );
    t.true(
      behavior.isKnown(initialFileId),
      "Original file ID should remain known to sandbox after setContent",
    );

    // Second sequential content update on the same ID
    const secondUpdatedContent = `Second In-Place LSN Drive ${runId}`;
    createdFile.setContent(secondUpdatedContent);
    t.is(
      createdFile.getId(),
      initialFileId,
      "Repeated setContent() should continue preserving the LSN item ID",
    );
    t.is(
      DriveApp.getFileById(initialFileId).getBlob().getDataAsString(),
      secondUpdatedContent,
      "Re-fetched file content should reflect repeated in-place update",
    );

    createdFile.setName(renamedFileName);
    t.is(
      createdFile.getName(),
      renamedFileName,
      "File name should reflect rename",
    );

    const searchedFiles = createdFolder.searchFiles(
      `title contains '${runId}'`,
    );
    const matchedSearchFileNames = [];
    while (searchedFiles.hasNext()) {
      matchedSearchFileNames.push(searchedFiles.next().getName());
    }
    t.true(
      matchedSearchFileNames.includes(renamedFileName),
      "Folder.searchFiles() should find renamed file in folder",
    );

    const subFolder = createdFolder.createFolder(`${prefix}lsn-sub-${runId}`);
    toTrash.push(subFolder);
    const searchedFolders = createdFolder.searchFolders(
      `title contains '${runId}'`,
    );
    const matchedSearchFolderNames = [];
    while (searchedFolders.hasNext()) {
      matchedSearchFolderNames.push(searchedFolders.next().getName());
    }
    t.true(
      matchedSearchFolderNames.includes(subFolder.getName()),
      "Folder.searchFolders() should find child folder",
    );

    const moveDest = DriveApp.getRootFolder().createFolder(
      `${prefix}lsn-folder-move-${runId}`,
    );
    toTrash.push(moveDest);
    const movedSubFolder = subFolder.moveTo(moveDest);
    t.is(
      movedSubFolder.getId(),
      subFolder.getId(),
      "Folder.moveTo() should preserve folder ID",
    );
    const folderParents = movedSubFolder.getParents();
    t.true(
      folderParents.hasNext(),
      "Folder.getParents() should return destination folder",
    );
    if (folderParents.hasNext()) {
      t.is(
        folderParents.next().getId(),
        moveDest.getId(),
        "Moved folder parent should match moveDest",
      );
    }
    movedSubFolder.setTrashed(true);
    t.true(
      movedSubFolder.isTrashed(),
      "Folder.setTrashed(true) should mark folder trashed",
    );
    movedSubFolder.setTrashed(false);
    t.false(
      movedSubFolder.isTrashed(),
      "Folder.setTrashed(false) should untrash folder",
    );

    const children = createdFolder.getFiles();
    const foundNames = [];
    while (children.hasNext()) {
      foundNames.push(children.next().getName());
    }
    t.true(
      foundNames.includes(renamedFileName),
      "Folder children should include renamed file",
    );
  });

  unit.section("LSN Fixture Copies", (t) => {
    const prefix = lsnFixes.PREFIX || "";
    const tempFolderName = `${prefix}lsn-copy-temp-${runId}`;
    const tempFolder = DriveApp.getRootFolder().createFolder(tempFolderName);

    t.truthy(tempFolder, "createFolder() should return a temporary folder");
    t.is(
      tempFolder.getName(),
      tempFolderName,
      "Temporary folder name should match",
    );
    toTrash.push(tempFolder);

    const origTextFile = DriveApp.getFileById(lsnFixes.TEXT_FILE_ID);
    const copiedTextName = `${prefix}lsn-copy-text-${runId}.txt`;
    const copiedTextFile = origTextFile.makeCopy(copiedTextName, tempFolder);

    t.truthy(copiedTextFile, "makeCopy() should return a copied text file");
    t.not(
      copiedTextFile.getId(),
      origTextFile.getId(),
      "Copied text file should have a distinct ID",
    );
    t.is(
      copiedTextFile.getName(),
      copiedTextName,
      "Copied text file name should match requested copy name",
    );
    t.is(
      copiedTextFile.getMimeType(),
      origTextFile.getMimeType(),
      "Copied text file MIME type should match original",
    );
    t.is(
      copiedTextFile.getBlob().getDataAsString(),
      origTextFile.getBlob().getDataAsString(),
      "Copied text file content should match original content",
    );
    toTrash.push(copiedTextFile);

    const origPdfFile = DriveApp.getFileById(lsnFixes.PDF_ID);
    const copiedPdfName = `${prefix}lsn-copy-pdf-${runId}.pdf`;
    const copiedPdfFile = origPdfFile.makeCopy(copiedPdfName, tempFolder);

    t.truthy(copiedPdfFile, "makeCopy() should return a copied PDF file");
    t.not(
      copiedPdfFile.getId(),
      origPdfFile.getId(),
      "Copied PDF file should have a distinct ID",
    );
    t.is(
      copiedPdfFile.getName(),
      copiedPdfName,
      "Copied PDF file name should match requested copy name",
    );

    const origBytes = origPdfFile.getBlob().getBytes();
    const copiedBytes = copiedPdfFile.getBlob().getBytes();
    t.is(
      copiedBytes.length,
      origBytes.length,
      "Copied PDF byte length should match original PDF byte length",
    );
    t.deepEqual(
      copiedBytes,
      origBytes,
      "Copied PDF bytes should match original PDF bytes",
    );
    t.is(
      String.fromCharCode(...copiedBytes.slice(0, 5)),
      "%PDF-",
      "Copied PDF should begin with %PDF- header",
    );
    t.true(
      copiedPdfFile.getMimeType() === "application/pdf" ||
        copiedPdfFile.getBlob().getContentType() === "application/pdf",
      "Copied PDF MIME type should resolve to application/pdf",
    );
    toTrash.push(copiedPdfFile);
  });

  unit.section("LSN DriveApp & Adv Drive Parity", (t) => {
    const prefix = lsnFixes.PREFIX || "";
    const workFolder = DriveApp.getRootFolder().createFolder(
      `${prefix}lsn-parity-${runId}`,
    );
    toTrash.push(workFolder);

    const advName = `${prefix}lsn-adv-${runId}.txt`;
    const advCreated = Drive.Files.create(
      { name: advName, mimeType: "text/plain" },
      Utilities.newBlob(originalFixes.TEXT_FILE_CONTENT, "text/plain", advName),
    );
    t.true(is.nonEmptyString(advCreated.id), "Adv create should return an ID");
    t.is(advCreated.name, advName, "Adv create name should match");

    const viaDriveApp = DriveApp.getFileById(advCreated.id);
    toTrash.push(viaDriveApp);
    t.is(
      viaDriveApp.getBlob().getDataAsString(),
      originalFixes.TEXT_FILE_CONTENT,
      "DriveApp content should match Adv created file content",
    );

    const advCopyName = `${prefix}lsn-adv-copy-${runId}.txt`;
    const advCopy = Drive.Files.copy({ name: advCopyName }, advCreated.id);
    t.true(is.nonEmptyString(advCopy.id), "Adv copy should return an ID");
    t.is(advCopy.name, advCopyName, "Adv copy name should match");

    const copiedViaApp = DriveApp.getFileById(advCopy.id);
    toTrash.push(copiedViaApp);
    t.is(
      copiedViaApp.getBlob().getDataAsString(),
      originalFixes.TEXT_FILE_CONTENT,
      "Copied file content should match original",
    );

    const moved = copiedViaApp.moveTo(workFolder);
    t.is(moved.getId(), copiedViaApp.getId(), "moveTo should preserve file ID");
    t.deepEqual(
      moved.getBlob().getBytes(),
      copiedViaApp.getBlob().getBytes(),
      "moveTo should preserve file bytes",
    );

    t.truthy(
      t.threw(() => Drive.Files.copy(null, null)),
      "Drive.Files.copy with null args should throw",
    );
    t.truthy(
      t.threw(() => moved.moveTo()),
      "moveTo() with no arguments should throw",
    );
    t.truthy(
      t.threw(() => moved.moveTo("not-a-folder")),
      "moveTo() with string argument should throw",
    );
  });

  unit.section("LSN Extended Metadata and File Properties", (t) => {
    const prefix = lsnFixes.PREFIX || "";
    const propName = `${prefix}lsn-props-${runId}.txt`;
    const propContent = `props-content-${runId}`;

    const file = DriveApp.createFile(
      Utilities.newBlob(propContent, "text/plain", propName),
    );
    toTrash.push(file);

    t.true(
      is.date(file.getDateCreated()),
      "getDateCreated() should return a Date",
    );
    t.true(
      is.date(file.getLastUpdated()),
      "getLastUpdated() should return a Date",
    );
    t.true(is.number(file.getSize()), "getSize() should return a number");
    t.is(
      file.getSize(),
      propContent.length,
      "getSize() should match content length",
    );

    const desc = file.getDescription();
    t.true(
      is.string(desc) || is.null(desc),
      "getDescription() should return string or null",
    );
    file.setDescription(`desc-${runId}`);
    t.is(
      file.getDescription(),
      `desc-${runId}`,
      "setDescription() should update description",
    );

    t.false(file.isStarred(), "New file should not be starred");
    file.setStarred(true);
    t.true(file.isStarred(), "setStarred(true) should star the file");
    file.setStarred(false);
    t.false(file.isStarred(), "setStarred(false) should unstar the file");

    t.true(
      is.boolean(file.isShareableByEditors()),
      "isShareableByEditors() should return a boolean",
    );
    const initialShareable = file.isShareableByEditors();
    file.setShareableByEditors(!initialShareable);
    t.is(
      file.isShareableByEditors(),
      !initialShareable,
      "setShareableByEditors() should toggle flag",
    );
    file.setShareableByEditors(initialShareable);
    t.is(
      file.isShareableByEditors(),
      initialShareable,
      "setShareableByEditors() should restore initial flag",
    );

    const folder = DriveApp.getFolderById(lsnFixes.TEST_FOLDER_ID);
    t.true(
      is.date(folder.getDateCreated()),
      "Folder getDateCreated() should return a Date",
    );
    t.true(
      is.date(folder.getLastUpdated()),
      "Folder getLastUpdated() should return a Date",
    );
    t.true(
      is.number(folder.getSize()),
      "Folder getSize() should return a number",
    );
  });

  unit.section("LSN makeCopy Overloads and Parents", (t) => {
    const prefix = lsnFixes.PREFIX || "";
    const destFolder = DriveApp.getRootFolder().createFolder(
      `${prefix}lsn-copy-dest-${runId}`,
    );
    toTrash.push(destFolder);

    const srcFile = DriveApp.getFileById(lsnFixes.TEXT_FILE_ID);
    const srcContent = srcFile.getBlob().getDataAsString();

    const copyNoArgs = srcFile.makeCopy();
    toTrash.push(copyNoArgs);
    t.truthy(copyNoArgs.getId(), "makeCopy() should return a file");
    t.not(copyNoArgs.getId(), srcFile.getId(), "Copy ID should differ");
    const actualCopyName = copyNoArgs.getName();
    t.true(is.nonEmptyString(actualCopyName), "Copy name should be non-empty");
    if (LSN_EXCEPTIONS.duplicateNameSuffixes) {
      t.rxMatch(
        actualCopyName,
        /^--flsn-fix-text(_\d+)?\.txt$/,
        "LSN copy name should match original or carry a duplicate suffix like _01",
      );
    } else {
      t.is(actualCopyName, srcFile.getName(), "Copy name should match");
    }
    t.is(
      copyNoArgs.getBlob().getDataAsString(),
      srcContent,
      "Copy content should match",
    );

    const customName = `${prefix}lsn-c1-${runId}.txt`;
    const copyNamed = srcFile.makeCopy(customName);
    toTrash.push(copyNamed);
    t.is(copyNamed.getName(), customName, "Named copy should use given name");
    t.is(
      copyNamed.getBlob().getDataAsString(),
      srcContent,
      "Named copy content should match",
    );

    const copyInFolder = srcFile.makeCopy(destFolder);
    toTrash.push(copyInFolder);
    t.is(
      copyInFolder.getName(),
      srcFile.getName(),
      "Folder copy should keep original name",
    );
    const folderCopyParents = copyInFolder.getParents();
    t.true(folderCopyParents.hasNext(), "Folder copy should have a parent");
    if (folderCopyParents.hasNext()) {
      t.is(
        folderCopyParents.next().getId(),
        destFolder.getId(),
        "Folder copy parent should match destFolder",
      );
    }

    const folderCustomName = `${prefix}lsn-c2-${runId}.txt`;
    const copyNamedInFolder = srcFile.makeCopy(folderCustomName, destFolder);
    toTrash.push(copyNamedInFolder);
    t.is(
      copyNamedInFolder.getName(),
      folderCustomName,
      "Named folder copy should use given name",
    );
    const namedFolderCopyParents = copyNamedInFolder.getParents();
    t.true(
      namedFolderCopyParents.hasNext(),
      "Named folder copy should have a parent",
    );
    if (namedFolderCopyParents.hasNext()) {
      t.is(
        namedFolderCopyParents.next().getId(),
        destFolder.getId(),
        "Named folder copy parent should match destFolder",
      );
    }
  });

  unit.section("LSN Drive.Files.update Media and Flags", (t) => {
    const prefix = lsnFixes.PREFIX || "";
    const startName = `${prefix}lsn-upd-${runId}.txt`;
    const created = Drive.Files.create(
      { name: startName, mimeType: "text/plain" },
      Utilities.newBlob("initial text", "text/plain", startName),
    );
    t.true(is.nonEmptyString(created.id), "Created file should have an ID");
    toTrash.push(DriveApp.getFileById(created.id));

    const pdfBlob = DriveApp.getFileById(lsnFixes.PDF_ID).getBlob();
    const updatedPdfName = `${prefix}lsn-upd-${runId}.pdf`;
    const updated = Drive.Files.update(
      { name: updatedPdfName },
      created.id,
      pdfBlob,
    );
    const effectiveId = updated?.id || created.id;

    t.is(updated.name, updatedPdfName, "Updated name should match");
    if (!LSN_EXCEPTIONS.byteUpdateReplacesId) {
      t.is(
        updated.id,
        created.id,
        "In-place RustFS update should preserve the original file ID",
      );
    }

    const refetchedFile = DriveApp.getFileById(created.id);
    t.deepEqual(
      refetchedFile.getBlob().getBytes(),
      pdfBlob.getBytes(),
      "Re-fetched file bytes under original ID should match PDF blob",
    );

    // Also verify overwriting back to text bytes preserves created.id
    const restoredText = `restored-text-${runId}`;
    const updatedBack = Drive.Files.update(
      { name: `${prefix}lsn-upd-restored-${runId}.txt` },
      created.id,
      Utilities.newBlob(restoredText, "text/plain", startName),
    );
    if (!LSN_EXCEPTIONS.byteUpdateReplacesId) {
      t.is(
        updatedBack.id,
        created.id,
        "Subsequent media update should continue preserving original file ID",
      );
    }
    t.is(
      DriveApp.getFileById(created.id).getBlob().getDataAsString(),
      restoredText,
      "Re-fetched file content should match subsequent media update",
    );

    const appFile = DriveApp.getFileById(effectiveId);
    t.false(appFile.isTrashed(), "Fresh file should not be trashed");
    appFile.setTrashed(true);
    t.true(appFile.isTrashed(), "setTrashed(true) should mark file trashed");
    appFile.setTrashed(false);
    t.false(appFile.isTrashed(), "setTrashed(false) should untrash file");
  });

  unit.section("LSN Batch 3 Storage and Inspect Getters", (t) => {
    const storageLimit = DriveApp.getStorageLimit();
    const storageUsed = DriveApp.getStorageUsed();

    t.true(
      is.number(storageLimit) &&
        !Number.isNaN(storageLimit) &&
        storageLimit >= 0,
      "DriveApp.getStorageLimit() should return a non-negative number",
    );
    t.true(
      is.number(storageUsed) && !Number.isNaN(storageUsed) && storageUsed >= 0,
      "DriveApp.getStorageUsed() should return a non-negative number",
    );

    const file = DriveApp.getFileById(lsnFixes.TEXT_FILE_ID);
    const downloadUrl = file.getDownloadUrl();
    t.true(
      is.string(downloadUrl) || is.null(downloadUrl),
      "File.getDownloadUrl() should return a string or null",
    );
    t.true(
      file.getTargetId() === null || is.nonEmptyString(file.getTargetId()),
      "File.getTargetId() should return null or a non-empty string",
    );
    t.true(
      file.getTargetMimeType() === null ||
        is.nonEmptyString(file.getTargetMimeType()),
      "File.getTargetMimeType() should return null or a non-empty string",
    );
    t.true(
      file.getTargetResourceKey() === null ||
        is.nonEmptyString(file.getTargetResourceKey()),
      "File.getTargetResourceKey() should return null or a non-empty string",
    );
    t.true(
      file.getResourceKey() === null ||
        is.nonEmptyString(file.getResourceKey()),
      "File.getResourceKey() should return null or a non-empty string",
    );
    t.true(
      is.boolean(file.getSecurityUpdateEligible()),
      "File.getSecurityUpdateEligible() should return a boolean",
    );
    t.true(
      is.boolean(file.getSecurityUpdateEnabled()),
      "File.getSecurityUpdateEnabled() should return a boolean",
    );

    const folder = DriveApp.getFolderById(lsnFixes.TEST_FOLDER_ID);
    t.true(
      folder.getResourceKey() === null ||
        is.nonEmptyString(folder.getResourceKey()),
      "Folder.getResourceKey() should return null or a non-empty string",
    );
    t.true(
      is.boolean(folder.getSecurityUpdateEligible()),
      "Folder.getSecurityUpdateEligible() should return a boolean",
    );
    t.true(
      is.boolean(folder.getSecurityUpdateEnabled()),
      "Folder.getSecurityUpdateEnabled() should return a boolean",
    );
  });

  unit.section("LSN Metadata, Iterators, and Null IDs", (t) => {
    const file = DriveApp.getFileById(lsnFixes.TEXT_FILE_ID);
    t.is(file.getId(), lsnFixes.TEXT_FILE_ID);
    t.true(is.nonEmptyString(file.getName()));
    t.true(is.nonEmptyString(file.getMimeType()));
    t.false(file.isTrashed(), "Fixture text file should not be trashed");

    const folder = DriveApp.getFolderById(lsnFixes.TEST_FOLDER_ID);
    t.is(folder.getId(), lsnFixes.TEST_FOLDER_ID);
    t.true(is.nonEmptyString(folder.getName()));

    const filesIt = DriveApp.getFiles();
    t.true(Reflect.has(filesIt, "hasNext"));
    t.true(Reflect.has(filesIt, "next"));
    t.true(Reflect.has(filesIt, "getContinuationToken"));

    const token = filesIt.getContinuationToken();
    if (token) {
      const resumedFiles = DriveApp.continueFileIterator(token);
      t.true(Reflect.has(resumedFiles, "hasNext"));
      t.true(Reflect.has(resumedFiles, "next"));
    }

    const foldersIt = DriveApp.getFolders();
    t.true(Reflect.has(foldersIt, "hasNext"));
    t.true(Reflect.has(foldersIt, "next"));
    t.true(Reflect.has(foldersIt, "getContinuationToken"));

    const folderToken = foldersIt.getContinuationToken();
    if (folderToken) {
      const resumedFolders = DriveApp.continueFolderIterator(folderToken);
      t.true(Reflect.has(resumedFolders, "hasNext"));
      t.true(Reflect.has(resumedFolders, "next"));
    }

    const checkThrows = (fn, label) => {
      const err = t.threw(fn);
      t.truthy(err, `Expected error for ${label}`);
    };
    checkThrows(() => DriveApp.getFileById(null), "getFileById(null)");
    checkThrows(
      () => DriveApp.getFileById(undefined),
      "getFileById(undefined)",
    );
    checkThrows(() => DriveApp.getFileById(""), "getFileById('')");
    checkThrows(() => DriveApp.getFolderById(null), "getFolderById(null)");
    checkThrows(
      () => DriveApp.getFolderById(undefined),
      "getFolderById(undefined)",
    );
    checkThrows(() => DriveApp.getFolderById(""), "getFolderById('')");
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

wrapupTest(testLsnDrive, true);