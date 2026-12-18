import assert from "node:assert/strict";
import inventory from "../data/cantonese/lshk-attested-jyutping-syllables.json" with { type: "json" };
import {
  parseJyutpingSyllable,
  jyutpingSyllableToIpa,
  lshkAttestedSyllableCount
} from "../src/cantonese/jyutping-ipa.js";

assert.equal(lshkAttestedSyllableCount, 2336);

assert.equal(inventory.syllables.length, lshkAttestedSyllableCount);
for (const syllable of inventory.syllables) {
  const token = jyutpingSyllableToIpa(syllable);
  assert.equal(token.jyutping, syllable, `Normalization mismatch for ${syllable}`);
  assert.equal(token.inventoryStatus, "attested-in-lshk-character-table", syllable);
  assert.match(token.toneContour, /^(55|25|33|21|23|22)$/);
  assert.ok(token.segmentalIpa.length > 0, `Missing segmental IPA for ${syllable}`);
  assert.equal(token.ipa, token.segmentalIpa + token.toneContour, syllable);
}

const gwong = jyutpingSyllableToIpa("gwong2");
assert.deepEqual(
  { onset: gwong.onset, nucleus: gwong.nucleus, coda: gwong.coda, tone: gwong.lexicalTone, ipa: gwong.ipa },
  { onset: "gw", nucleus: "o", coda: "ng", tone: 2, ipa: "kʷɔŋ25" }
);

assert.equal(jyutpingSyllableToIpa("dung1").ipa, "tʊŋ55");
assert.equal(jyutpingSyllableToIpa("waa2").ipa, "waː25");
assert.equal(jyutpingSyllableToIpa("zi1").segmentalIpa, "tsi");
assert.equal(jyutpingSyllableToIpa("ci1").segmentalIpa, "tsʰi");
assert.equal(jyutpingSyllableToIpa("sik6").segmentalIpa, "sɪk̚");
assert.equal(jyutpingSyllableToIpa("zuk1").segmentalIpa, "tsʊk̚");
assert.equal(jyutpingSyllableToIpa("m4").segmentalIpa, "m̩");
assert.equal(jyutpingSyllableToIpa("ng4").segmentalIpa, "ŋ̍");

const checked = parseJyutpingSyllable("baak3");
assert.equal(checked.onset, "b");
assert.equal(checked.nucleus, "aa");
assert.equal(checked.coda, "k");
assert.equal(checked.checked, true);
assert.equal(checked.inventoryStatus, "attested-in-lshk-character-table");

const notAttested = parseJyutpingSyllable("zi5");
assert.equal(notAttested.inventoryStatus, "not-attested-in-lshk-character-table");
assert.equal(notAttested.rimeStatus, "scheme-listed");

const schemeOnly = parseJyutpingSyllable("a1");
assert.equal(schemeOnly.rimeStatus, "scheme-listed");
assert.equal(schemeOnly.inventoryStatus, "not-attested-in-lshk-character-table");

const tableOutlier = parseJyutpingSyllable("soei2");
assert.equal(tableOutlier.inventoryStatus, "attested-in-lshk-character-table");
assert.equal(tableOutlier.rimeStatus, "not-in-current-lshk-scheme");
assert.equal(notAttested.checked, false);

assert.throws(() => parseJyutpingSyllable("zai7"), /tone digit/);
assert.throws(() => parseJyutpingSyllable("foo1"), /structure/);
assert.throws(() => parseJyutpingSyllable(""), /empty/);

console.log("Cantonese Jyutping/IPA adapter tests passed.");
