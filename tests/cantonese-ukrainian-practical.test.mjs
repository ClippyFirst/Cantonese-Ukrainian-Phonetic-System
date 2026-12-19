import assert from "node:assert/strict";
import { jyutpingSyllableToIpa } from "../src/cantonese/jyutping-ipa.js";
import { transcribeIpaSyllable, transcribeJyutpingSyllable, ukrainianRimeProposalCount } from "../src/cantonese/ukrainian-practical.js";
import rimeProposal from "../data/cantonese/ukrainian-rime-proposal.json" with { type: "json" };
import onsetProposal from "../data/cantonese/ukrainian-onset-proposal.json" with { type: "json" };

assert.equal(ukrainianRimeProposalCount, 60);
assert.equal(rimeProposal.rows.length, 60);

for (const row of rimeProposal.rows) {
  const token = jyutpingSyllableToIpa(row.jyutpingFinal + "1");
  const result = transcribeIpaSyllable({ onsetIpa: token.onsetIpa, rimeIpa: token.rimeIpa, lexicalTone: token.lexicalTone });
  assert.equal(result.output, row.ukrainian, `Ukrainian rime mismatch for ${row.jyutpingFinal}`);
  const bridged = transcribeJyutpingSyllable(row.jyutpingFinal + "1");
  assert.equal(bridged.ipa, token.ipa, `Bridge IPA mismatch for ${row.jyutpingFinal}`);
  assert.equal(bridged.ukrainian.output, row.ukrainian, `Bridge Ukrainian mismatch for ${row.jyutpingFinal}`);
}

const consonants = [
  ["p", "aː", "па"],
  ["pʰ", "aː", "п'а"],
  ["t", "aː", "та"],
  ["tʰ", "aː", "т'а"],
  ["k", "aː", "ка"],
  ["kʰ", "aː", "к'а"],
  ["kʷ", "aː", "ква"],
  ["kʷʰ", "aː", "кв'а"],
  ["ts", "aː", "ца"],
  ["tsʰ", "aː", "ц'а"],
  ["h", "aː", "га"],
  ["x", "aː", "ха"],
  ["ŋ", "aː", "нга"],
  ["ɡ", "aː", "ґа"],
  ["tɕ", "aː", "ча"],
  ["tʃ", "aː", "ча"],
  ["d͡z", "aː", "дза"],
  ["d͡ʒ", "aː", "джа"]
];
for (const [onsetIpa, rimeIpa, expected] of consonants) {
  assert.equal(transcribeIpaSyllable({ onsetIpa, rimeIpa }).output, expected);
}

assert.equal(onsetProposal.rows.find((row) => row.ipa === "kʷ").status, "REVIEW_REQUIRED");
assert.equal(onsetProposal.rows.find((row) => row.ipa === "w").status, "REVIEW_REQUIRED");

for (const row of onsetProposal.rows) {
  assert.equal(transcribeIpaSyllable({ onsetIpa: row.ipa, rimeIpa: "aː" }).output, row.ipa === "j" ? "я" : row.ukrainian + "а", `Onset mapping mismatch for ${row.ipa}`);
}

const tone = transcribeIpaSyllable({ onsetIpa: "ts", rimeIpa: "aː", lexicalTone: 2 });
assert.equal(tone.output, "ца");
assert.equal(tone.lexicalTone, 2);
assert.equal(tone.tonePolicy, "lexical-tone-retained-as-metadata; omitted-from-orthographic-output");

assert.equal(transcribeIpaSyllable({ onsetIpa: "q", rimeIpa: "aː" }).status, "UNSUPPORTED");
assert.equal(transcribeIpaSyllable({ onsetIpa: "", rimeIpa: "unknown" }).status, "UNSUPPORTED");
assert.equal(transcribeIpaSyllable({ rimeIpa: "m̩" }).output, "м");
assert.equal(transcribeIpaSyllable({ rimeIpa: "ŋ̍" }).output, "нг");
assert.equal(transcribeIpaSyllable({ rimeIpa: "uy" }).output, "уй");
assert.equal(transcribeIpaSyllable({ rimeIpa: "ɵy" }).output, "ий");
assert.equal(transcribeIpaSyllable({ rimeIpa: "ɔy" }).output, "ой");
assert.equal(transcribeIpaSyllable({ onsetIpa: "tsʰ", rimeIpa: "aː" }).status, "REVIEW_REQUIRED");

// Ukrainian orthographic layer: /j/ + vowel at a syllable onset uses я/є/ї/ю.
for (const [rimeIpa, expected] of [["aː", "я"], ["ɐ", "я"], ["ɛ", "є"], ["ei", "єй"], ["œ", "є"], ["i", "ї"], ["y", "ї"], ["u", "ю"]]) {
  const result = transcribeIpaSyllable({ onsetIpa: "j", rimeIpa });
  assert.equal(result.output, expected);
  assert.equal(result.orthographyRule, "syllable-initial-j-plus-vowel");
}
assert.equal(transcribeIpaSyllable({ onsetIpa: "j", rimeIpa: "aːp̚" }).output, "яп");
assert.equal(transcribeIpaSyllable({ onsetIpa: "j", rimeIpa: "ɪŋ" }).output, "йинг");

console.log("Ukrainian Cantonese IPA-to-practical proposal tests passed.");


const endToEnd = transcribeJyutpingSyllable("zi1");
assert.equal(endToEnd.jyutping, "zi1");
assert.equal(endToEnd.ipa, "tsi55");
assert.equal(endToEnd.ukrainian.output, "ці");
assert.equal(endToEnd.ukrainian.lexicalTone, 1);
assert.equal(endToEnd.pipeline, "jyutping-to-ipa-to-ukrainian-practical-v1");
assert.equal(transcribeJyutpingSyllable("soei2").ukrainian.status, "UNSUPPORTED");

console.log("End-to-end Jyutping -> IPA -> Ukrainian syllable bridge tests passed.");

// Owner-selected aspiration notation: ASCII apostrophe, never х.
for (const [onsetIpa, expected] of [["pʰ", "п'а"], ["tʰ", "т'а"], ["kʰ", "к'а"], ["tsʰ", "ц'а"], ["kʷʰ", "кв'а"]]) {
  assert.equal(transcribeIpaSyllable({ onsetIpa, rimeIpa: "aː" }).output, expected);
  assert.equal(expected.includes("х"), false);
}
