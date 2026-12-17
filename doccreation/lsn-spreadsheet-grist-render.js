import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const args = process.argv.slice(2);
const getArg = (flag, fallback) => {
  const idx = args.indexOf(flag);
  return idx !== -1 && args[idx + 1] ? args[idx + 1] : fallback;
};

const repoRoot = path.resolve(getArg("--root", path.resolve(__dirname, "..")));
const progressDir = path.join(repoRoot, "progress");
const inputJsonPath = path.resolve(
  getArg(
    "--input",
    path.join(__dirname, "lsn-spreadsheet-grist-analyzed.json"),
  ),
);
const outMdPath = path.resolve(
  getArg("--out-md", path.join(progressDir, "lsn-spreadsheet-grist.md")),
);
const outSummaryPath = path.resolve(
  getArg(
    "--out-summary",
    path.join(progressDir, "lsn-spreadsheet-grist-summary.md"),
  ),
);

const clean = (val) => (val ? String(val).replace(/\s+/g, " ").trim() : "");
const escapePipes = (val) => (val ? String(val).replace(/\|/g, "\\|") : "");

const toMarkdownLink = (repoRelLink, mdFilePath) => {
  if (!repoRelLink) return "";
  const [relFile, hash] = repoRelLink.split("#");
  const absTarget = path.resolve(repoRoot, relFile);
  const relFromMd = path
    .relative(path.dirname(mdFilePath), absTarget)
    .replace(/\\/g, "/");
  return hash ? `${relFromMd}#${hash}` : relFromMd;
};

if (!fs.existsSync(inputJsonPath)) {
  throw new Error(
    `[lsn-spreadsheet-grist-render] Analyzed JSON not found at: ${inputJsonPath}`,
  );
}

const data = JSON.parse(fs.readFileSync(inputJsonPath, "utf8"));
const { summary, classes = [], scannedFiles = [] } = data;
const totalUntested = summary.untested ?? 0;
const totalUnimplementable = summary.unimplementable ?? 0;
const sourceDirLabel = data.gristDir || data.lsnDir || "src/support/grist";

const mdLines = [
  "# LSN Spreadsheet Grist Progress",
  "",
  data.description ? `${clean(data.description)}` : "",
  "",
  `**Overall Progress:** ${summary.completed}/${summary.total} completed (${summary.completionPercent}%) · ${totalUnimplementable} unimplementable · ${totalUntested} untested · ${summary.inProgress} in progress · ${summary.notStarted} not started`,
  "",
  `Scanned source files (\`${sourceDirLabel}\`): ${scannedFiles.map((f) => `\`${f}\``).join(", ") || "none"}`,
  "",
  "---",
  "",
];

for (const cls of classes) {
  const clsTitle = cls.classUrl
    ? `[${cls.className}](${cls.classUrl})`
    : cls.className;
  const clsSummary = cls.summary || {
    completed: 0,
    total: (cls.methods || []).length,
  };

  mdLines.push(`## ${cls.type || "Class"}: ${clsTitle}`);
  mdLines.push("");
  if (cls.description) {
    mdLines.push(clean(cls.description));
    mdLines.push("");
  }
  const unimplSuffix =
    clsSummary.unimplementable > 0
      ? ` · ${clsSummary.unimplementable} unimplementable`
      : "";
  mdLines.push(
    `**Class Progress:** ${clsSummary.completed}/${clsSummary.total} completed${unimplSuffix}`,
  );
  mdLines.push("");

  if (cls.type === "Enum") {
    mdLines.push("| Property | Description | Status | Implementation |");
    mdLines.push("| --- | --- | --- | --- |");
    for (const m of cls.methods || []) {
      const status =
        m["lsn-spreadsheet-grist status"] || m["lsn-drive status"] || "not started";
      const href = toMarkdownLink(m.implementationLink, outMdPath);
      const impl = href ? `[${m.matchedSymbol || "link"}](${href})` : "";
      mdLines.push(
        `| \`${escapePipes(clean(m.method))}\` | ${escapePipes(clean(m.description))} | ${status} | ${impl} |`,
      );
    }
  } else {
    mdLines.push("| Method | Description | Return Type | Status | Implementation |");
    mdLines.push("| --- | --- | --- | --- | --- |");
    for (const m of cls.methods || []) {
      const status =
        m["lsn-spreadsheet-grist status"] || m["lsn-drive status"] || "not started";
      const label = m.methodUrl
        ? `[${escapePipes(clean(m.method))}](${m.methodUrl})`
        : `\`${escapePipes(clean(m.method))}\``;
      const href = toMarkdownLink(m.implementationLink, outMdPath);
      const impl = href ? `[${m.matchedSymbol || "link"}](${href})` : "";
      mdLines.push(
        `| ${label} | ${escapePipes(clean(m.description))} | \`${escapePipes(clean(m.returnType))}\` | ${status} | ${impl} |`,
      );
    }
  }

  mdLines.push("");
}

fs.mkdirSync(path.dirname(outMdPath), { recursive: true });
fs.writeFileSync(outMdPath, mdLines.join("\n").trimEnd() + "\n");

const summaryLines = [
  "# LSN Spreadsheet Grist Summary",
  "",
  "| Metric | Count |",
  "| --- | ---: |",
  `| Completed | ${summary.completed} |`,
  `| Unimplementable | ${totalUnimplementable} |`,
  `| Untested | ${totalUntested} |`,
  `| In Progress | ${summary.inProgress} |`,
  `| Not Started | ${summary.notStarted} |`,
  `| Total | ${summary.total} |`,
  `| Completion (%) | ${summary.completionPercent}% |`,
  "",
  "## By Class",
  "",
  "| Class | Completed | Unimplementable | Untested | In Progress | Not Started | Total |",
  "| --- | ---: | ---: | ---: | ---: | ---: | ---: |",
];

for (const cls of classes) {
  const s = cls.summary || {
    completed: 0,
    unimplementable: 0,
    untested: 0,
    inProgress: 0,
    notStarted: 0,
    total: (cls.methods || []).length,
  };
  summaryLines.push(
    `| ${escapePipes(cls.className)} | ${s.completed} | ${s.unimplementable ?? 0} | ${s.untested ?? 0} | ${s.inProgress} | ${s.notStarted} | ${s.total} |`,
  );
}

fs.mkdirSync(path.dirname(outSummaryPath), { recursive: true });
fs.writeFileSync(outSummaryPath, summaryLines.join("\n").trimEnd() + "\n");

console.log(
  `[lsn-spreadsheet-grist-render] Wrote ${path.relative(process.cwd(), outMdPath)} and ${path.relative(process.cwd(), outSummaryPath)}`,
);