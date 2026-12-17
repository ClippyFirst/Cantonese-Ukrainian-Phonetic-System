import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import ToJyutping from "to-jyutping";

const here = path.dirname(fileURLToPath(import.meta.url));
const fixtures = JSON.parse(fs.readFileSync(path.join(here, "fixtures.json"), "utf8")).fixtures;

function capture(text) {
  const started = process.hrtime.bigint();
  const result = {
    jyutping: ToJyutping.getJyutpingList(text),
    jyutping_candidates: ToJyutping.getJyutpingCandidates(text),
    ipa: ToJyutping.getIPAList(text),
    ipa_candidates: ToJyutping.getIPACandidates(text),
  };
  result.elapsed_ms = Number(process.hrtime.bigint() - started) / 1e6;
  result.elapsed_ms = Number(result.elapsed_ms.toFixed(3));
  return result;
}

const firstText = fixtures[0]?.text ?? "";
const startupStarted = process.hrtime.bigint();
if (firstText) capture(firstText);
const startupElapsedMs = Number((Number(process.hrtime.bigint() - startupStarted) / 1e6).toFixed(3));

const output = {
  schema_version: 1,
  engine_startup_elapsed_ms: { ToJyutping_javascript: startupElapsedMs },
  classification: "NON_GOLD_SMOKE_ONLY",
  scoring_performed: false,
  environment: {
    node: process.version,
    platform: process.platform,
    architecture: process.arch,
    to_jyutping: "3.1.1 (pinned package.json)",
  },
  fixtures: fixtures.map((fixture) => {
    if (fixture.gold_status !== "NOT_GOLD") {
      throw new Error(`Refusing non-NOT_GOLD fixture: ${fixture.id}`);
    }
    let engine;
    try {
      engine = { status: "ok", ...capture(fixture.text) };
    } catch (error) {
      engine = { status: "error", error_type: error?.name ?? "Error", error: String(error) };
    }
    return {
      id: fixture.id,
      text: fixture.text,
      gold_status: fixture.gold_status,
      note: fixture.note,
      ToJyutping_javascript: engine,
    };
  }),
};
const destination = process.argv[2] ?? path.join(here, "javascript-results.json");
fs.mkdirSync(path.dirname(destination), { recursive: true });
fs.writeFileSync(destination, JSON.stringify(output, null, 2) + "\n", "utf8");
console.log(`Wrote ${output.fixtures.length} non-gold fixture rows to ${destination}`);
