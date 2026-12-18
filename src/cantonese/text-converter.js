import ToJyutping from "to-jyutping";
import { transcribeJyutpingSyllable } from "./ukrainian-practical.js";

const HAN = /\p{Script=Han}/u;
const PUNCT_OR_SPACE = /^[\s\p{P}\p{S}]+$/u;

function splitReadings(value) {
  return typeof value === "string" && value.trim()
    ? value.trim().split(/\s+/u)
    : [];
}

/**
 * Han-text → ToJyutping primary/candidate readings → typed IPA → Ukrainian proposal.
 * The primary reading is an engine selection, not independently adjudicated gold;
 * candidate alternatives remain available to downstream review.
 */
export function transcribeCantoneseText(source) {
  if (typeof source !== "string") throw new TypeError("Cantonese input must be a string");
  const chars = Array.from(source);
  if (!source.length) {
    return { source, jyutping: "", ipa: "", ukrainian: "", tokens: [], issues: [], engine: "to-jyutping@3.1.1", pipeline: "han-to-jyutping-to-ipa-to-ukrainian-v1", selectionPolicy: "ToJyutping primary reading; alternatives are engine candidates, not adjudicated gold", segmentation: "syllable-spaced; lexical word boundaries are not asserted" };
  }

  const readings = ToJyutping.getJyutpingList(source);
  const candidates = ToJyutping.getJyutpingCandidates(source);
  if (readings.length !== chars.length) {
    throw new Error(`Engine alignment mismatch: ${readings.length} reading rows for ${chars.length} Unicode code points`);
  }

  let utf16Offset = 0;
  const tokens = [];
  const issues = [];
  const jyutpingParts = [];
  const ipaParts = [];
  const ukrainianParts = [];

  for (let i = 0; i < chars.length; i += 1) {
    const character = chars[i];
    const [engineCharacter, rawReading] = readings[i] ?? [];
    if (engineCharacter !== character) {
      throw new Error(`Engine source alignment mismatch at code-point ${i}`);
    }
    const candidateRow = candidates[i];
    const alternatives = candidateRow?.[0] === character && Array.isArray(candidateRow[1]) ? candidateRow[1] : [];
    const syllables = splitReadings(rawReading);
    const token = {
      source: character,
      codePointStart: i,
      codePointEnd: i + 1,
      utf16Start: utf16Offset,
      utf16End: utf16Offset + character.length,
      jyutping: syllables,
      candidates: alternatives,
      ipa: [],
      ipaSegmental: [],
      lexicalTones: [],
      toneContours: [],
      ukrainian: [],
      status: "PASSTHROUGH"
    };
    utf16Offset += character.length;

    if (syllables.length) {
      token.status = "RESOLVED";
      for (const syllable of syllables) {
        try {
          const converted = transcribeJyutpingSyllable(syllable);
          token.ipa.push(converted.ipa);
          token.ipaSegmental.push(converted.segmentalIpa);
          token.lexicalTones.push(converted.lexicalTone);
          token.toneContours.push(converted.toneContour);
          token.ukrainian.push(converted.ukrainian);
          if (converted.ukrainian.status === "UNSUPPORTED") {
            token.status = "UNSUPPORTED_IPA";
            issues.push({ type: "unsupported-ipa", source: character, jyutping: syllable, ipa: converted.segmentalIpa, issue: converted.ukrainian.issue });
          } else if (converted.ukrainian.status === "REVIEW_REQUIRED" && token.status === "RESOLVED") {
            token.status = "REVIEW_REQUIRED";
          }
        } catch (error) {
          token.status = "UNSUPPORTED_JYUTPING";
          token.ipa.push(null);
          token.ipaSegmental.push(null);
          token.lexicalTones.push(null);
          token.toneContours.push(null);
          token.ukrainian.push(null);
          issues.push({ type: "unsupported-jyutping", source: character, jyutping: syllable, issue: String(error) });
        }
      }
      jyutpingParts.push(...syllables.map((value) => ({ kind: "syllable", value })));
      ipaParts.push(...token.ipa.map((value) => ({ kind: "syllable", value: value ?? "⟦IPA?⟧" })));
      ukrainianParts.push(...token.ukrainian.map((value) => ({ kind: "syllable", value: value?.output ?? character })));
    } else {
      const passthrough = character;
      if (HAN.test(character)) {
        token.status = "UNRESOLVED";
        issues.push({ type: "unresolved-character", source: character, codePoint: character.codePointAt(0) });
      } else if (!PUNCT_OR_SPACE.test(character) && /[\p{L}\p{N}]/u.test(character)) {
        token.status = "NON_CANTONESE_TEXT";
      }
      jyutpingParts.push({ kind: "literal", value: passthrough });
      ipaParts.push({ kind: "literal", value: passthrough });
      ukrainianParts.push({ kind: "literal", value: passthrough });
    }
    tokens.push(token);
  }

  return {
    source,
    jyutping: render(jyutpingParts),
    ipa: render(ipaParts),
    ukrainian: render(ukrainianParts),
    tokens,
    issues,
    engine: "to-jyutping@3.1.1",
    pipeline: "han-to-jyutping-to-ipa-to-ukrainian-v1",
    selectionPolicy: "ToJyutping primary reading; alternatives are engine candidates, not adjudicated gold",
    segmentation: "syllable-spaced; lexical word boundaries are not asserted",
    tonePolicy: "lexical tone retained in Jyutping and IPA; omitted from Ukrainian spelling"
  };
}

function render(parts) {
  let output = "";
  let previous = null;
  for (const part of parts) {
    if (part.kind === "literal") {
      output += part.value;
      previous = /[\s\p{P}\p{S}]/u.test(part.value) ? "boundary" : "literal";
    } else {
      if (output && previous === "syllable") output += " ";
      output += part.value;
      previous = "syllable";
    }
  }
  return output;
}
