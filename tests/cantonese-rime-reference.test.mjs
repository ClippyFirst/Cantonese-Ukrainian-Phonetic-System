import assert from "node:assert/strict";
import rimeReference from "../data/cantonese/lshk-rime-ipa-reference.json" with { type: "json" };
import { jyutpingSyllableToIpa } from "../src/cantonese/jyutping-ipa.js";

assert.equal(rimeReference.count, 60);
assert.equal(rimeReference.rimes.length, 60);
assert.equal(new Set(rimeReference.rimes.map((row) => row.jyutpingFinal)).size, 60);

for (const row of rimeReference.rimes) {
  const actual = jyutpingSyllableToIpa(row.jyutpingFinal + "1").segmentalIpa;
  assert.equal(actual, row.ipa, `IPA mismatch for Jyutping rime ${row.jyutpingFinal}`);
}

const added2018Rime = rimeReference.rimes.find((row) => row.jyutpingFinal === "a");
assert.ok(added2018Rime);
assert.equal(added2018Rime.ipa, "ɐ");
assert.equal(added2018Rime.characterTableAttested, false);

assert.ok(rimeReference.rimes.some((row) => row.jyutpingFinal === "oet"));
assert.ok(!rimeReference.rimes.some((row) => row.jyutpingFinal === "oei"));
assert.deepEqual(
  rimeReference.characterTableOutliers.map((row) => row.jyutpingFinal),
  ["oei"]
);

assert.deepEqual(
  rimeReference.syllabicNasals.map((row) => [row.jyutpingFinal, row.ipa]),
  [["m", "m̩"], ["ng", "ŋ̍"]]
);

console.log("LSHK rime/IPA reference matrix tests passed (60 scheme-listed rimes).");
