# Cantonese for Ukrainians — product requirements

## Product summary

A lightweight static browser and offline Python tool for **Hong Kong Cantonese pronunciation → LSHK Jyutping → broad IPA → Ukrainian practical transcription proposal**. It transcribes pronunciation; it does not translate meaning.

The product is Cantonese-first in its public entry point, UI labels, navigation, browser engine, Python API and CLI. Mandarin/Pinyin modules are isolated legacy compatibility code, not alternate Cantonese engines.

## Primary user outcome

A Ukrainian-speaking learner, translator, researcher, editor or reader can paste Hong Kong Cantonese text and inspect Jyutping, IPA and the proposed Ukrainian rendering, including candidates, source spans and unresolved states, without sending input to a server.

## Input requirements

- Accept multiline Unicode Cantonese text, including Traditional characters, colloquial Cantonese characters, punctuation, Latin text, numbers and emoji.
- Preserve original source text and source offsets.
- Preserve unknown Han characters and mark them unresolved rather than guessing a reading.
- Provide example, convert and clear actions.
- Do not infer that Han characters imply Mandarin or route Cantonese text through Pinyin.

## Processing contract

1. Resolve primary Jyutping readings and alternative candidates through the pinned Cantonese G2P engine.
2. Preserve character/source alignment and code-point plus UTF-16 offsets.
3. Parse Jyutping syllables structurally into the project's typed phonological representation.
4. Produce broad IPA with segmental and lexical-tone metadata.
5. Generate Ukrainian output only through the IPA-keyed Cantonese practical adapter.
6. Preserve uncertainty, unsupported forms, candidate readings and source spans in structured output.

The browser and Python implementations must maintain the same output schema and be compared on shared fixtures. Candidate agreement is not proof of correctness.

## Output requirements

- Jyutping is shown as the Cantonese romanization, not Hanyu Pinyin.
- IPA is an inspectable intermediate boundary, not a parallel audit-only result.
- Ukrainian output is a single experimental practical proposal, not the inherited Mandarin systems Кірносова, Кірносова—Цісар or НАНУ.
- Unsupported Jyutping/IPA and unresolved characters remain explicit.
- Current syllable spacing must not be described as validated lexical word segmentation.
- Tone sandhi and sentence prosody must not be claimed as implemented.

## Interface and accessibility

- Cantonese is the only default product experience and is named explicitly in title, brand, headings, field labels, navigation and help.
- No Pinyin, Simplified/Traditional Mandarin mode selector, or Mandarin speech voice may appear in the Cantonese UI.
- Controls must be semantic, keyboard-operable and visibly focused.
- Support narrow mobile and desktop viewports, text zoom, reduced motion and accessible contrast.
- Conversion remains local; no source text is transmitted to a server.

## Functional requirements

- **FR-01 Cantonese input:** accept arbitrary Unicode text and preserve source.
- **FR-02 Jyutping resolution:** expose primary reading and engine alternatives.
- **FR-03 IPA boundary:** render typed IPA derived from parsed Jyutping.
- **FR-04 Ukrainian adapter:** derive the proposal from IPA keys only.
- **FR-05 uncertainty:** expose unresolved, unsupported and review-required states.
- **FR-06 parity:** keep browser/Python schemas aligned and record exact parity scope.
- **FR-07 copy:** copy the exact visible result for each representation.
- **FR-08 privacy:** no network submission of user text during conversion.
- **FR-09 accessibility/responsiveness:** keyboard, focus, contrast, zoom, reduced motion and narrow layouts.
- **FR-10 release honesty:** no accuracy claim without independent rights-cleared gold and qualified adjudication.

## Data and evidence

LSHK scheme and character-table sources, ToJyutping package/trie provenance, IPA convention, and Ukrainian adaptation sources must remain separately recorded. Package/code licenses do not automatically license embedded data. Never fabricate IPA, corpus entries, license permissions, benchmark scores or expert sign-off.

## Non-goals

Mandarin/Pinyin conversion, translation, OCR, user accounts, server-side conversion, automatic rewriting of source characters, reverse conversion, unvalidated word segmentation, tone-sandhi prediction and narrow acoustic transcription.

## Acceptance

Engineering acceptance requires all relevant Python/JavaScript, generated-data, source-license, package wheel/sdist, browser, build, security and release checks to pass on the exact candidate commit. Linguistic release acceptance additionally requires reproducible engine data, independent IPA gold with adjudication, specialist review of Ukrainian mappings, native-reader evaluation and documented segmentation/prosody scope. Green CI alone is not linguistic validation.
