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
const getAllArgs = (flag) => {
  const values = [];
  for (let i = 0; i < args.length; i += 1) {
    if (args[i] === flag && args[i + 1]) {
      values.push(args[i + 1]);
      i += 1;
    }
  }
  return values;
};

const repoRoot = path.resolve(getArg("--root", path.resolve(__dirname, "..")));
const gristDir = path.resolve(
  getArg("--grist-dir", path.join(repoRoot, "src/support/grist")),
);
const sourceJsonPath = getArg(
  "--source",
  fs.existsSync(path.join(repoRoot, "gi.json"))
    ? path.join(repoRoot, "gi.json")
    : path.join(__dirname, "gi.json"),
);

const resolveTestFiles = () => {
  const explicitTests = getAllArgs("--tests")
    .flatMap((v) => v.split(","))
    .map((s) => s.trim())
    .filter(Boolean)
    .map((p) => path.resolve(p));

  if (explicitTests.length > 0) {
    return explicitTests;
  }

  const testDir = path.join(repoRoot, "test");
  if (fs.existsSync(testDir)) {
    const gristMatches = fs
      .readdirSync(testDir)
      .filter((name) => /^testlsn(sheets)?grist.*\.js$/i.test(name))
      .sort()
      .map((name) => path.join(testDir, name));

    if (gristMatches.length > 0) {
      return gristMatches;
    }
  }

  for (const candidate of [
    path.join(repoRoot, "test/testlsnspreadsheetgrist.js"),
    path.join(repoRoot, "test/testspreadsheet.js"),
  ]) {
    if (fs.existsSync(candidate)) {
      return [candidate];
    }
  }

  return [path.join(repoRoot, "test/testlsnsheetsgrist.js")];
};

const testsFiles = resolveTestFiles();
const testsPath = testsFiles[0];
const outJsonPath = path.resolve(
  getArg("--out", path.join(__dirname, "lsn-spreadsheet-grist-analyzed.json")),
);
const includeShared = hasFlag("--include-shared");

// Maps Google Apps Script Spreadsheet / Sheets classes to Grist & Spreadsheet service classes
const GAS_CLASS_TO_GRIST_CLASSES = {
  SpreadsheetApp: [
    "GristHandler",
    "GristClient",
    "GristRange",
    "FakeSpreadsheetApp",
  ],
  Spreadsheet: [
    "GristHandler",
    "GristClient",
    "GristRange",
    "FakeSpreadsheet",
  ],
  Sheet: [
    "GristHandler",
    "GristClient",
    "GristRange",
    "FakeSheet",
  ],
  Range: [
    "GristRange",
    "GristClient",
    "GristHandler",
    "FakeRange",
  ],
  NamedRange: ["FakeNamedRange", "GristRange"],
  DataValidation: ["FakeDataValidation"],
  TextFinder: ["FakeTextFinder", "GristRange"],
  SheetConditionalFormatRule: ["FakeConditionalFormatRule"],
  Color: ["FakeColor"],
  ColorBuilder: ["FakeColorBuilder"],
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
  if (!methodNode.value?.body) return false;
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
  if (!methodNode.value?.body) return false;
  let unimplementable = false;
  walk.simple(methodNode.value.body, {
    CallExpression(callNode) {
      const calleeName =
        callNode.callee?.name || callNode.callee?.property?.name || "";
      if (/^(lsnUnimplementable|gristUnimplementable)$/i.test(calleeName)) {
        unimplementable = true;
      }
    },
  });
  return unimplementable;
};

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

const getMappedTargets = (node, comments, sourceText) =>
  getTagTargets(
    node,
    comments,
    sourceText,
    /@(?:mapsTo|spreadsheetMethod|gristMethod)\s+([A-Za-z_$][\w$]*)/gi,
  );

const getUnimplementableTargets = (node, comments, sourceText) =>
  getTagTargets(
    node,
    comments,
    sourceText,
    /@(?:lsnUnimplementable|gristUnimplementable)\s+([A-Za-z_$][\w$]*)/gi,
  );

const parseClassMethods = (files) => {
  const byGristClass = new Map();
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
        `[lsn-spreadsheet-grist-analyzer] Failed to parse ${relPath}: ${err.message}`,
      );
      continue;
    }

    walk.simple(ast, {
      ClassDeclaration(classNode) {
        const clsName = classNode.id?.name;
        if (!clsName) return;
        if (!byGristClass.has(clsName)) {
          byGristClass.set(clsName, []);
        }
        const entries = byGristClass.get(clsName);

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

  return { byGristClass, scannedFiles };
};

const collectTestedSymbols = (testFilePaths) => {
  const tested = new Set();
  const list = Array.isArray(testFilePaths) ? testFilePaths : [testFilePaths];

  for (const testFilePath of list) {
    if (!fs.existsSync(testFilePath)) continue;

    const content = fs.readFileSync(testFilePath, "utf8");
    let ast = null;
    try {
      ast = acorn.parse(content, {
        ecmaVersion: "latest",
        sourceType: "module",
      });
    } catch (err) {
      console.warn(
        `[lsn-spreadsheet-grist-analyzer] Failed to parse test file ${testFilePath}: ${err.message}`,
      );
      continue;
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
  }

  return tested;
};

const findMatchInGristClasses = (
  targetMethodName,
  targetGristClasses,
  byGristClass,
  testedSymbols,
) => {
  if (!targetMethodName || !targetGristClasses?.length) {
    return {
      status: "not started",
      implementationLink: null,
      matchedSymbol: null,
      tested: false,
    };
  }

  for (const gristClassName of targetGristClasses) {
    const methods = byGristClass.get(gristClassName) || [];

    const direct = methods.find((m) => m.name === targetMethodName);
    const tagged =
      !direct && methods.find((m) => m.mappedTargets.includes(targetMethodName));
    const unimplTagged =
      !direct &&
      !tagged &&
      methods.find((m) =>
        m.unimplementableTargets.includes(targetMethodName),
      );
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
        matchedSymbol: `${gristClassName}.${match.name}`,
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
    `[lsn-spreadsheet-grist-analyzer] Source JSON not found at: ${sourceJsonPath}`,
  );
}

const rawData = JSON.parse(fs.readFileSync(sourceJsonPath, "utf8"));
const servicesArray = Array.isArray(rawData)
  ? rawData
  : Array.isArray(rawData.services)
    ? rawData.services
    : [rawData];

const spreadsheetService = servicesArray.find((s) => {
  const n = String(s?.serviceName || s?.name || "").toLowerCase();
  return n === "spreadsheet" || n === "sheets" || n === "spreadsheetapp";
});

if (!spreadsheetService) {
  throw new Error(
    `[lsn-spreadsheet-grist-analyzer] Could not find "Spreadsheet" service in ${sourceJsonPath}`,
  );
}

const filesToScan = collectJsFiles(gristDir);
const spreadsheetImplFiles = [
  path.join(repoRoot, "src/services/spreadsheetapp/fakespreadsheetapp.js"),
  path.join(repoRoot, "src/services/spreadsheetapp/fakespreadsheet.js"),
  path.join(repoRoot, "src/services/spreadsheetapp/fakesheet.js"),
  path.join(repoRoot, "src/services/spreadsheetapp/fakerange.js"),
];
for (const implFile of spreadsheetImplFiles) {
  if (fs.existsSync(implFile) && !filesToScan.includes(implFile)) {
    filesToScan.push(implFile);
  }
}

if (includeShared) {
  const sharedPaths = [
    path.join(repoRoot, "src/support/sheetutils.js"),
    path.join(repoRoot, "src/support/proxies.js"),
    path.join(repoRoot, "src/services/common/fakeuser.js"),
  ];
  for (const sharedPath of sharedPaths) {
    if (fs.existsSync(sharedPath) && !filesToScan.includes(sharedPath)) {
      filesToScan.push(sharedPath);
    }
  }
}

const { byGristClass, scannedFiles } = parseClassMethods(filesToScan);
const testedSymbols = collectTestedSymbols(testsFiles);

let total = 0;
let completed = 0;
let unimplementable = 0;
let untested = 0;
let inProgress = 0;
let notStarted = 0;

const analyzedClasses = (spreadsheetService.classes || []).map((cls) => {
  const mappedGristClasses = GAS_CLASS_TO_GRIST_CLASSES[cls.className] || [];

  const methods = (cls.methods || []).map((m) => {
    const methodName = extractMethodName(m.method || m.name || "");
    const { status, implementationLink, matchedSymbol, tested } =
      findMatchInGristClasses(
        methodName,
        mappedGristClasses,
        byGristClass,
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
      "lsn-spreadsheet-grist status": status,
      implementationLink,
    };
  });

  return {
    ...cls,
    summary: {
      total: methods.length,
      completed: methods.filter(
        (m) => m["lsn-spreadsheet-grist status"] === "completed",
      ).length,
      unimplementable: methods.filter(
        (m) => m["lsn-spreadsheet-grist status"] === "unimplementable",
      ).length,
      untested: methods.filter(
        (m) => m["lsn-spreadsheet-grist status"] === "untested",
      ).length,
      inProgress: methods.filter(
        (m) => m["lsn-spreadsheet-grist status"] === "in progress",
      ).length,
      notStarted: methods.filter(
        (m) => m["lsn-spreadsheet-grist status"] === "not started",
      ).length,
    },
    methods,
  };
});

const output = {
  serviceName: spreadsheetService.serviceName || "Spreadsheet",
  url: spreadsheetService.url || "",
  description: spreadsheetService.description || "",
  analyzedAt: new Date().toISOString(),
  repoRoot: path.relative(process.cwd(), repoRoot) || ".",
  gristDir: path.relative(repoRoot, gristDir).replace(/\\/g, "/"),
  testsFile: path.relative(repoRoot, testsPath).replace(/\\/g, "/"),
  testsFiles: testsFiles.map((f) =>
    path.relative(repoRoot, f).replace(/\\/g, "/"),
  ),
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
  `[lsn-spreadsheet-grist-analyzer] ${completed}/${total} completed (${output.summary.completionPercent}%), ${unimplementable} unimplementable, ${untested} untested -> ${path.relative(process.cwd(), outJsonPath)}`,
);