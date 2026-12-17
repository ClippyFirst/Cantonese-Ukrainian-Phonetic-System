import inventory from "../../data/cantonese/lshk-attested-jyutping-syllables.json" with { type: "json" };
import rimeReference from "../../data/cantonese/lshk-rime-ipa-reference.json" with { type: "json" };

const ONSETS = ["gw", "kw", "ng", "b", "c", "d", "f", "g", "h", "j", "k", "l", "m", "n", "p", "s", "t", "w", "z", ""];
const NUCLEI = ["aa", "oe", "eo", "yu", "ng", "a", "e", "i", "o", "u", "m"];
const CODAS = ["ng", "p", "t", "k", "m", "n", "i", "u", ""];

const ONSET_IPA = {
  b: "p", d: "t", g: "k", gw: "kʷ", z: "ts",
  p: "pʰ", t: "tʰ", k: "kʰ", kw: "kʷʰ", c: "tsʰ",
  m: "m", n: "n", ng: "ŋ", f: "f", h: "h",
  s: "s", l: "l", w: "w", j: "j", "": ""
};
const NUCLEUS_IPA = {
  aa: "aː", a: "ɐ", i: "i", yu: "y", u: "u",
  oe: "œ", e: "ɛ", eo: "ɵ", o: "ɔ", m: "m", ng: "ŋ"
};
const CODA_IPA = {
  p: "p̚", t: "t̚", k: "k̚", m: "m", n: "n",
  ng: "ŋ", i: "i", u: "u", "": ""
};
const TONE_CONTOURS = { 1: "55", 2: "25", 3: "33", 4: "21", 5: "23", 6: "22" };
const ATTESTED = new Set(inventory.syllables);
const SCHEME_RIMES = new Set(rimeReference.rimes.map((row) => row.jyutpingFinal));

function matchPart(body, candidates) {
  return candidates.find((candidate) => body.startsWith(candidate));
}

/**
 * Parse one LSHK Jyutping syllable into its onset, nucleus, coda and lexical tone.
 * This validates structural composition; table attestation is reported separately.
 */
export function parseJyutpingSyllable(input) {
  if (typeof input !== "string") throw new TypeError("Jyutping syllable must be a string");
  const syllable = input.trim().toLowerCase();
  if (!syllable) throw new Error("Jyutping syllable is empty");
  const toneText = syllable.slice(-1);
  if (!/^[1-6]$/.test(toneText)) throw new Error(`Invalid or missing LSHK tone digit: ${input}`);

  const body = syllable.slice(0, -1);
  let parsed = null;
  for (const onset of ONSETS) {
    if (!body.startsWith(onset)) continue;
    const remainder = body.slice(onset.length);
    const nucleus = matchPart(remainder, NUCLEI);
    if (!nucleus) continue;
    const coda = remainder.slice(nucleus.length);
    if (!CODAS.includes(coda)) continue;
    parsed = { onset, nucleus, coda, lexicalTone: Number(toneText) };
    break;
  }
  if (!parsed) throw new Error(`Invalid Jyutping syllable structure: ${input}`);

  const normalized = `${parsed.onset}${parsed.nucleus}${parsed.coda}${parsed.lexicalTone}`;
  return {
    jyutping: normalized,
    ...parsed,
    checked: ["p", "t", "k"].includes(parsed.coda),
    syllableType: ["m", "ng"].includes(parsed.nucleus) && !parsed.onset && !parsed.coda
      ? "syllabic-nasal"
      : "ordinary",
    inventoryStatus: ATTESTED.has(normalized) ? "attested-in-lshk-character-table" : "not-attested-in-lshk-character-table",
    rimeStatus: ["m", "ng"].includes(parsed.nucleus) && !parsed.onset && !parsed.coda
      ? "scheme-listed-syllabic-nasal"
      : SCHEME_RIMES.has(parsed.nucleus + parsed.coda) ? "scheme-listed" : "not-in-current-lshk-scheme"
  };
}

/**
 * Convert a structurally parsed Jyutping syllable to the documented broad IPA
 * convention based on Matthews & Yip (2011: 461–463), as implemented by PyCantonese.
 * Lexical tone and segmental IPA remain separate in the returned record.
 */
export function jyutpingSyllableToIpa(input) {
  const token = parseJyutpingSyllable(input);
  let onset = ONSET_IPA[token.onset];
  let nucleus = NUCLEUS_IPA[token.nucleus];
  let coda = CODA_IPA[token.coda];

  if (token.nucleus === "i" && ["ng", "k"].includes(token.coda)) nucleus = "ɪ";
  else if (token.nucleus === "u" && ["ng", "k"].includes(token.coda)) nucleus = "ʊ";
  else if (token.nucleus === "e" && token.coda === "i") nucleus = "e";
  else if (token.nucleus === "o" && token.coda === "u") nucleus = "o";

  if (token.coda === "i" && ["eo", "u", "o"].includes(token.nucleus)) coda = "y";

  let rimeIpa = nucleus + coda;
  if (token.syllableType === "syllabic-nasal") {
    rimeIpa += token.nucleus === "m" ? "̩" : "̍";
  }
  const onsetIpa = onset;
  const segmentalIpa = onsetIpa + rimeIpa;
  const toneContour = TONE_CONTOURS[token.lexicalTone];

  return {
    ...token,
    onsetIpa,
    rimeIpa,
    segmentalIpa,
    toneContour,
    ipa: segmentalIpa + toneContour,
    ipaConvention: "pycantonese-matthews-yip-2011-461-463-adapted-v1"
  };
}

export const lshkAttestedSyllableCount = inventory.count;
