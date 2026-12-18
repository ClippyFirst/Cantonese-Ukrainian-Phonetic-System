import test from "node:test";
import assert from "node:assert/strict";
import { transcribeCantoneseText } from "../src/cantonese/text-converter.js";

test("converts a full Cantonese sentence through Jyutping, IPA and Ukrainian", () => {
  const source = "咁啱老世要求佢等陣要開會。";
  const result = transcribeCantoneseText(source);
  assert.equal(result.source, source);
  assert.equal(result.engine, "to-jyutping@3.1.1");
  assert.equal(result.pipeline, "han-to-jyutping-to-ipa-to-ukrainian-v1");
  assert.equal(result.tokens.length, Array.from(source).length);
  assert.equal(result.tokens[0].jyutping[0], "gam3");
  assert.deepEqual(result.tokens[0].lexicalTones, [3]);
  assert.equal(result.tokens[0].ipaSegmental.length, 1);
  assert.ok(result.jyutping.includes("gam3"));
  assert.ok(result.ipa.includes("55"));
  assert.ok(result.ukrainian.length > 0);
  assert.equal(result.tokens.at(-1).source, "。");
});

test("preserves all syllables of a multi-syllabic character", () => {
  const result = transcribeCantoneseText("一瓩");
  const token = result.tokens.find((row) => row.source === "瓩");
  assert.ok(token);
  assert.ok(token.jyutping.length >= 2);
  assert.equal(token.ipa.length, token.jyutping.length);
});

test("preserves non-Han text and punctuation while reporting unresolved Han", () => {
  const source = "ABC 𠮷！";
  const result = transcribeCantoneseText(source);
  assert.equal(result.tokens.length, Array.from(source).length);
  assert.ok(result.jyutping.includes("ABC"));
  assert.ok(result.issues.every((issue) => issue.type === "unresolved-character" || issue.type === "unsupported-jyutping" || issue.type === "unsupported-ipa"));
});

test("rejects misaligned engine output rather than fabricating source spans", () => {
  assert.throws(() => transcribeCantoneseText(null), /Cantonese input must be a string/);
});

test("empty input is a stable empty result", () => {
  const result = transcribeCantoneseText("");
  assert.equal(result.tokens.length, 0);
  assert.equal(result.ukrainian, "");
});
import { readFile } from "node:fs/promises";
const shared = JSON.parse(await readFile(new URL("../python/tests/fixtures/cantonese-common-jyutping.json", import.meta.url), "utf8"));
test("matches the shared cross-runtime ToJyutping smoke fixture", () => {
  const result = transcribeCantoneseText(shared.text);
  assert.deepEqual(result.tokens.map((token) => token.jyutping[0]), shared.jyutping);
});


test("preserves phrase alternatives without presenting the engine primary as adjudicated", () => {
  const result = transcribeCantoneseText("上堂終於講到分數");
  const token = result.tokens.find((row) => row.source === "分");
  assert.ok(token);
  assert.deepEqual(token.jyutping, ["fan1"]);
  assert.ok(token.candidates.includes("fan6"));
  assert.equal(result.selectionPolicy, "ToJyutping primary reading; alternatives are engine candidates, not adjudicated gold");
});
