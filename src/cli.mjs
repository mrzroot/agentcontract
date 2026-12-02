import fs from "node:fs";
import { checkTools, normalizeTools } from "./validator.mjs";
import { fuzzTool } from "./fuzzer.mjs";
import { diffContracts } from "./diff.mjs";

const VERSION = "1.0.0";

// Returns undefined (never a JSON.parse result) after printing why the file could not be loaded.
function readJson(file) {
  try {
    return JSON.parse(fs.readFileSync(file, "utf8"));
  } catch (err) {
    console.error(`${err instanceof SyntaxError ? "Invalid JSON in" : "Cannot read"} ${file}: ${err.message}`);
    return undefined;
  }
}

export async function runCli(argv) {
  const cmd = argv[0];
  const asJson = argv.includes("--json");
  const strict = argv.includes("--strict");
  if (!cmd || cmd === "--help" || cmd === "-h") {
    console.log("agentcontract <check|fuzz|diff> <file> [file2] [--strict] [--json]");
    return 0;
  }
  if (cmd === "--version" || cmd === "-v") {
    console.log(`agentcontract ${VERSION}`);
    return 0;
  }
  const files = argv.slice(1).filter((a) => !a.startsWith("-"));
  if (!files[0]) { console.error("Missing schema JSON file"); return 2; }
  const data = readJson(files[0]);
  if (data === undefined) return 2;

  if (cmd === "check") {
    const res = checkTools(data);
    console.log(asJson ? JSON.stringify(res, null, 2) : `${res.toolCount} tool(s), ${res.findings.length} finding(s)`);
    return (strict ? res.findings.length > 0 : !res.ok) ? 1 : 0;
  }
  if (cmd === "fuzz") {
    const cases = normalizeTools(data).flatMap((t) => fuzzTool(t).map((c) => ({ tool: t.name, ...c })));
    console.log(asJson ? JSON.stringify(cases, null, 2) : `Generated ${cases.length} fuzz cases`);
    return 0;
  }
  if (cmd === "diff") {
    if (!files[1]) { console.error("Need two schema files for diff"); return 2; }
    const next = readJson(files[1]);
    if (next === undefined) return 2;
    const res = diffContracts(data, next);
    console.log(asJson ? JSON.stringify(res, null, 2) : `breaking=${res.breaking}, changes=${res.changes.length}`);
    return res.breaking ? 1 : 0;
  }
  console.error(`Unknown subcommand: ${cmd}`);
  return 2;
}
