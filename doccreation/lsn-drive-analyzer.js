import fs from "fs";
import path from "path";
import * as acorn from "acorn";
import * as walk from "acorn-walk";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const args = process.argv.slice(2);
const hasFlag = (flag) => args.includes(flag);
const getArg = (flag, fallback) => {
  const idx = args.indexOf(flag);
  return idx !== -1 && args[idx + 1] ? args[idx + 1] : fallback;
};

const repoRoot = path.resolve(getArg("--root", path.resolve(__dirname, "..")));
const lsnDir = path.resolve(
  getArg("--lsn-dir", path.join(repoRoot, "src/support/lsn")),
);
const sourceJsonPath = getArg(
  "--source",
  fs.existsSync(path.join(repoRoot, "gi.json"))
    ? path.join(repoRoot, "gi.json")
    : path.join(__dirname, "gi.json"),
);
const testsPath = path.resolve(
  getArg("--tests", path.join(repoRoot, "test/testlsndrive.js")),
);
const outJsonPath = path.resolve(
  getArg("--out", path.join(__dirname, "lsn-drive-analyzed.json")),
);
const includeShared = hasFlag("--include-shared");

// Maps Google Apps Script Drive classes to LSN / Drive service classes
const GAS_CLASS_TO_LSN_CLASSES = {
  DriveApp: [
    "LsnDrive",
    "LsnFiles",
    "LsnAbout",
    "FakeDriveApp",
    "Peeker",
  ],
  File: [
    "LsnPermissions",
    "LsnFiles",
    "LsnDrive",
    "FakeDriveFile",
    "FakeDriveMeta",
  ],
  Folder: [
    "LsnFiles",
    "LsnDrive",
    "FakeDriveFolder",
    "FakeDriveMeta",
  ],
  FileIterator: ["FileIterator", "Peeker"],
  FolderIterator: ["FolderIterator", "Peeker"],
  User: ["FakeUser"],
  Access: ["LsnPermissions", "Access"],
  Permission: ["LsnPermissions", "Permission"],
};

const extractMethodName = (signature = "") => {
  const match = String(signature).match(/([A-Za-z_$][\w$]*)\s*\(/);
  if (match) return match[1];
  const wordMatch = String(signature).match(/([A-Za-z_$][\w$]*)/);
  return wordMatch ? wordMatch[1] : null;
};

const collectJsFiles = (dir) => {
  if (!fs.existsSync(dir)) return [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  let files = [];
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory() && entry.name !== "node_modules") {
      files = files.concat(collectJsFiles(fullPath));
    } else if (entry.isFile() && entry.name.endsWith(".js")) {
      files.push(fullPath);
    }
  }
  return files;
};

const isMethodStubbed = (methodNode, sourceText) => {
  let stubbed = false;
  walk.simple(methodNode.value.body, {
    CallExpression(callNode) {
      const calleeName =
        callNode.callee?.name || callNode.callee?.property?.name || "";
      if (/^(notYetImplemented|todo|unimplemented)$/i.test(calleeName)) {
        stubbed = true;
      }
    },
    ThrowStatement(throwNode) {
      const snippet = sourceText.slice(throwNode.start, throwNode.end);
      if (/not yet implemented/i.test(snippet)) {
        stubbed = true;
      }
    },
  });

  if (stubbed) return true;
  const bodySnippet = sourceText.slice(
    methodNode.value.body.start,
    methodNode.value.body.end,
  );
  return /\/\/\s*(TODO|FIXME|STUB|NOT IMPLEMENTED)\b/i.test(bodySnippet);
};

const isMethodUnimplementable = (methodNode) => {
  let unimplementable = false;
  walk.simple(methodNode.value.body, {
    CallExpression(callNode) {
      const calleeName =
        callNode.callee?.name || callNode.callee?.property?.name || "";
      if (/^lsnUnimplementable$/i.test(calleeName)) {
        unimplementable = true;
      }
    },
  });
  return unimplementable;
};

// Collects all targets matching a JSDoc tag regex from comments immediately preceding a node
const getTagTargets = (node, comments, sourceText, regex) => {
  const preceding = comments
    .filter((c) => c.end <= node.start)
    .sort((a, b) => a.end - b.end);

  const attached = [];
  let cursor = node.start;

  for (let i = preceding.length - 1; i >= 0; i -= 1) {
    const comment = preceding[i];
    const between = sourceText.slice(comment.end, cursor);
    if (/[;{}]/.test(between)) break;
    attached.unshift(comment);
    cursor = comment.start;
  }

  const combinedText = attached.map((c) => c.value).join("\n");
  const targets = [];
  let match;
  while ((match = regex.exec(combinedText)) !== null) {
    targets.push(match[1]);
  }
  return targets;
};

// Collects all @mapsTo / @driveMethod targets from comments immediately preceding a node
const getMappedTargets = (node, comments, sourceText) =>
  getTagTargets(
    node,
    comments,
    sourceText,
    /@(?:mapsTo|driveMethod)\s+([A-Za-z_$][\w$]*)/gi,
  );

// Collects all @lsnUnimplementable targets from comments immediately preceding a node
const getUnimplementableTargets = (node, comments, sourceText) =>
  getTagTargets(
    node,
    comments,
    sourceText,
    /@lsnUnimplementable\s+([A-Za-z_$][\w$]*)/gi,
  );

const parseClassMethods = (files) => {
  const byLsnClass = new Map();
  const scannedFiles = [];

  for (const filePath of files) {
    const relPath = path.relative(repoRoot, filePath).replace(/\\/g, "/");
    scannedFiles.push(relPath);
    const content = fs.readFileSync(filePath, "utf8");
    const comments = [];

    let ast = null;
    try {
      ast = acorn.parse(content, {
        ecmaVersion: "latest",
        sourceType: "module",
        locations: true,
        onComment: comments,
      });
    } catch (err) {
      console.warn(
        `[lsn-drive-analyzer] Failed to parse ${relPath}: ${err.message}`,
      );
      continue;
    }

    walk.simple(ast, {
      ClassDeclaration(classNode) {
        const clsName = classNode.id?.name;
        if (!clsName) return;
        if (!byLsnClass.has(clsName)) {
          byLsnClass.set(clsName, []);
        }
        const entries = byLsnClass.get(clsName);

        walk.simple(classNode.body, {
          MethodDefinition(methodNode) {
            const name = methodNode.key?.name || methodNode.key?.value;
            if (!name) return;
            entries.push({
              name,
              mappedTargets: getMappedTargets(methodNode, comments, content),
              unimplementableTargets: getUnimplementableTargets(
                methodNode,
                comments,
                content,
              ),
              line: methodNode.loc?.start?.line || 1,
              stubbed: isMethodStubbed(methodNode, content),
              unimplementableCall: isMethodUnimplementable(methodNode),
              relPath,
            });
          },
        });
      },
    });
  }

  return { byLsnClass, scannedFiles };
};

const collectTestedSymbols = (testFilePath) => {
  const tested = new Set();
  if (!fs.existsSync(testFilePath)) return tested;

  const content = fs.readFileSync(testFilePath, "utf8");
  let ast = null;
  try {
    ast = acorn.parse(content, {
      ecmaVersion: "latest",
      sourceType: "module",
    });
  } catch (err) {
    console.warn(
      `[lsn-drive-analyzer] Failed to parse test file ${testFilePath}: ${err.message}`,
    );
    return tested;
  }

  walk.simple(ast, {
    MemberExpression(node) {
      if (!node.computed && node.property?.name) {
        tested.add(node.property.name);
      }
    },
    Identifier(node) {
      tested.add(node.name);
    },
    Literal(node) {
      if (typeof node.value === "string") {
        for (const match of node.value.matchAll(/\b([A-Za-z_$][\w$]*)\s*\(/g)) {
          tested.add(match[1]);
        }
      }
    },
  });

  return tested;
};

const findMatchInLsnClasses = (
  targetMethodName,
  targetLsnClasses,
  byLsnClass,
  testedSymbols,
) => {
  if (!targetMethodName || !targetLsnClasses?.length) {
    return {
      status: "not started",
      implementationLink: null,
      matchedSymbol: null,
      tested: false,
    };
  }

  for (const lsnClassName of targetLsnClasses) {
    const methods = byLsnClass.get(lsnClassName) || [];

    const direct = methods.find((m) => m.name === targetMethodName);
    const tagged =
      !direct && methods.find((m) => m.mappedTargets.includes(targetMethodName));
    const unimplTagged =
      !direct &&
      !tagged &&
      methods.find((m) => m.unimplementableTargets.includes(targetMethodName));
    const match = direct || tagged || unimplTagged;

    if (match) {
      const candidateNames = [
        targetMethodName,
        match.name,
        ...(match.mappedTargets || []),
        ...(match.unimplementableTargets || []),
      ];
      const isTested = candidateNames.some((sym) => testedSymbols.has(sym));
      const isUnimplementable =
        match.unimplementableTargets?.includes(targetMethodName) ||
        (match.name === targetMethodName && match.unimplementableCall);

      let status;
      if (isUnimplementable) {
        status = isTested ? "unimplementable" : "untested";
      } else if (match.stubbed) {
        status = "in progress";
      } else if (!isTested) {
        status = "untested";
      } else {
        status = "completed";
      }

      return {
        status,
        implementationLink: `${match.relPath}#L${match.line}`,
        matchedSymbol: `${lsnClassName}.${match.name}`,
        tested: isTested,
      };
    }
  }

  return {
    status: "not started",
    implementationLink: null,
    matchedSymbol: null,
    tested: false,
  };
};

if (!fs.existsSync(sourceJsonPath)) {
  throw new Error(
    `[lsn-drive-analyzer] Source JSON not found at: ${sourceJsonPath}`,
  );
}

const rawData = JSON.parse(fs.readFileSync(sourceJsonPath, "utf8"));
const servicesArray = Array.isArray(rawData)
  ? rawData
  : Array.isArray(rawData.services)
    ? rawData.services
    : [rawData];

const driveService = servicesArray.find(
  (s) => String(s?.serviceName || s?.name || "").toLowerCase() === "drive",
);

if (!driveService) {
  throw new Error(
    `[lsn-drive-analyzer] Could not find "Drive" service in ${sourceJsonPath}`,
  );
}

const filesToScan = collectJsFiles(lsnDir);
const driveAppImplFiles = [
  path.join(repoRoot, "src/services/driveapp/fakedriveapp.js"),
  path.join(repoRoot, "src/services/driveapp/fakedrivefile.js"),
  path.join(repoRoot, "src/services/driveapp/fakedrivefolder.js"),
];
for (const implFile of driveAppImplFiles) {
  if (fs.existsSync(implFile) && !filesToScan.includes(implFile)) {
    filesToScan.push(implFile);
  }
}

if (includeShared) {
  const sharedPaths = [
    path.join(repoRoot, "src/support/peeker.js"),
    path.join(repoRoot, "src/services/driveapp/fakedrivemeta.js"),
    path.join(repoRoot, "src/services/common/fakeuser.js"),
  ];
  for (const sharedPath of sharedPaths) {
    if (fs.existsSync(sharedPath) && !filesToScan.includes(sharedPath)) {
      filesToScan.push(sharedPath);
    }
  }
}

const { byLsnClass, scannedFiles } = parseClassMethods(filesToScan);
const testedSymbols = collectTestedSymbols(testsPath);

let total = 0;
let completed = 0;
let unimplementable = 0;
let untested = 0;
let inProgress = 0;
let notStarted = 0;

const analyzedClasses = (driveService.classes || []).map((cls) => {
  const mappedLsnClasses = GAS_CLASS_TO_LSN_CLASSES[cls.className] || [];

  const methods = (cls.methods || []).map((m) => {
    const methodName = extractMethodName(m.method || m.name || "");
    const { status, implementationLink, matchedSymbol, tested } =
      findMatchInLsnClasses(
        methodName,
        mappedLsnClasses,
        byLsnClass,
        testedSymbols,
      );

    total += 1;
    if (status === "completed") completed += 1;
    else if (status === "unimplementable") unimplementable += 1;
    else if (status === "untested") untested += 1;
    else if (status === "in progress") inProgress += 1;
    else notStarted += 1;

    return {
      ...m,
      methodName,
      matchedSymbol,
      tested,
      "lsn-drive status": status,
      implementationLink,
    };
  });

  return {
    ...cls,
    summary: {
      total: methods.length,
      completed: methods.filter((m) => m["lsn-drive status"] === "completed")
        .length,
      unimplementable: methods.filter(
        (m) => m["lsn-drive status"] === "unimplementable",
      ).length,
      untested: methods.filter((m) => m["lsn-drive status"] === "untested")
        .length,
      inProgress: methods.filter((m) => m["lsn-drive status"] === "in progress")
        .length,
      notStarted: methods.filter((m) => m["lsn-drive status"] === "not started")
        .length,
    },
    methods,
  };
});

const output = {
  serviceName: driveService.serviceName || "Drive",
  url: driveService.url || "",
  description: driveService.description || "",
  analyzedAt: new Date().toISOString(),
  repoRoot: path.relative(process.cwd(), repoRoot) || ".",
  lsnDir: path.relative(repoRoot, lsnDir).replace(/\\/g, "/"),
  testsFile: path.relative(repoRoot, testsPath).replace(/\\/g, "/"),
  includeShared,
  scannedFiles,
  summary: {
    total,
    completed,
    unimplementable,
    untested,
    inProgress,
    notStarted,
    completionPercent: total
      ? Number(((completed / total) * 100).toFixed(1))
      : 0,
  },
  classes: analyzedClasses,
};

fs.mkdirSync(path.dirname(outJsonPath), { recursive: true });
fs.writeFileSync(outJsonPath, JSON.stringify(output, null, 2));
console.log(
  `[lsn-drive-analyzer] ${completed}/${total} completed (${output.summary.completionPercent}%), ${unimplementable} unimplementable, ${untested} untested -> ${path.relative(process.cwd(), outJsonPath)}`,
);