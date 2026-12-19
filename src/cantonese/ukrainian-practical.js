import rimeProposal from "../../data/cantonese/ukrainian-rime-proposal.json" with { type: "json" };
import { jyutpingSyllableToIpa } from "./jyutping-ipa.js";
import onsetProposal from "../../data/cantonese/ukrainian-onset-proposal.json" with { type: "json" };

const RIMES = new Map(rimeProposal.rows.map((row) => [row.ipa, row]));
const SYLLABIC_NASALS = new Map(rimeProposal.syllabicNasals.map((row) => [row.ipa, row]));
const ONSETS = new Map(onsetProposal.rows.map((row) => [row.ipa, row]));

// Ukrainian orthography writes /j/ + a, u, ɛ, i with я, ю, є, ї
// at syllable onset. This is intentionally syllable-local: the current text
// product separates syllables and does not claim lexical word segmentation.
const IOTATED_ONSET_VOWELS = [
  ["aː", "я"], ["ɐ", "я"], ["ɛ", "є"], ["e", "є"], ["œ", "є"], ["i", "ї"], ["y", "ї"], ["u", "ю"]
];

/**
 * Convert an IPA-keyed syllable to the proposed Ukrainian practical spelling.
 * This is deliberately an IPA boundary: raw Jyutping or Han text is not accepted.
 * Tone is preserved as metadata but omitted from default orthographic output.
 */
export function transcribeIpaSyllable({ onsetIpa = "", rimeIpa, lexicalTone = null } = {}) {
  if (typeof onsetIpa !== "string" || typeof rimeIpa !== "string" || !rimeIpa) {
    throw new TypeError("Expected IPA onsetIpa and non-empty rimeIpa strings");
  }

  const onset = onsetIpa ? ONSETS.get(onsetIpa) : { ukrainian: "", status: "PROPOSED", rationale: "Zero onset." };
  const rime = RIMES.get(rimeIpa) ?? SYLLABIC_NASALS.get(rimeIpa);
  if (!onset || !rime) {
    return {
      status: "UNSUPPORTED",
      output: null,
      sourceIPA: onsetIpa + rimeIpa,
      lexicalTone,
      tonePolicy: "omitted-from-orthographic-output",
      issue: !onset ? `Unsupported IPA onset: ${onsetIpa}` : `Unsupported IPA rime: ${rimeIpa}`
    };
  }

  const status = onset.status === "REVIEW_REQUIRED" || rime.status === "REVIEW_REQUIRED"
    ? "REVIEW_REQUIRED"
    : "PROPOSED";
  const neutralizations = [
    ...(onset.status === "REVIEW_REQUIRED" ? [onset.rationale] : []),
    ...(rime.neutralizes ?? [])
  ];

  let output = onset.ukrainian + rime.ukrainian;
  let orthographyRule = "segmental-concatenation";
  if (onsetIpa === "j") {
    const iotated = IOTATED_ONSET_VOWELS.find(([ipa]) => rimeIpa.startsWith(ipa));
    if (iotated) {
      output = iotated[1] + rime.ukrainian.slice(1);
      orthographyRule = "syllable-initial-j-plus-vowel";
    }
  }

  return {
    status,
    output,
    orthographyRule,
    sourceIPA: onsetIpa + rimeIpa,
    onsetIpa,
    rimeIpa,
    lexicalTone,
    tonePolicy: "lexical-tone-retained-as-metadata; omitted-from-orthographic-output",
    neutralizations,
    systemVersion: "uk-cantonese-practical-proposal-v1"
  };
}

export const ukrainianRimeProposalCount = rimeProposal.count;


/**
 * Run the explicit Jyutping -> IPA -> Ukrainian proposal path for one syllable.
 * The Ukrainian adapter receives only the IPA fields, never Jyutping graphemes.
 */
export function transcribeJyutpingSyllable(input) {
  const ipa = jyutpingSyllableToIpa(input);
  const ukrainian = transcribeIpaSyllable({
    onsetIpa: ipa.onsetIpa,
    rimeIpa: ipa.rimeIpa,
    lexicalTone: ipa.lexicalTone
  });
  return { ...ipa, ukrainian, pipeline: "jyutping-to-ipa-to-ukrainian-practical-v1" };
}
