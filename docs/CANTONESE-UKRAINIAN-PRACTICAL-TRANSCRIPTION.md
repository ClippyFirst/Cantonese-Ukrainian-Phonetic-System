# Ukrainian practical transcription for Hong Kong Cantonese

**Status:** research specification; first implementation decisions proposed, not a validated or published standard.  
**Target:** Hong Kong Cantonese, LSHK Jyutping input, IPA-backed Ukrainian output.

## Correction to inherited project description

The copied Mandarin repository contains three named output columns (Кірносова, Кірносова—Цісар, НАНУ). They are not three Ukrainian systems for Cantonese. The requested Cantonese target is **one new Ukrainian practical transcription system**, developed from the published Cantonese–Russian practical transcription as a comparative source and adapted to Ukrainian phonetics and orthography. Do not expose the inherited Mandarin columns as Cantonese alternatives or treat their rules as validated Ukrainian rules.

## Design principles

1. Resolve Cantonese pronunciation first: Han text → contextual Jyutping → typed syllable → documented IPA → Ukrainian practical form.
2. Use IPA values and articulatory properties as the actual mapping keys. Never transliterate Jyutping letters mechanically.
3. Preserve contrasts Ukrainian can represent distinctly: /ts/ vs /tɕ~tʃ/, /s/ vs /ʃ/, /h/ vs /x/, and /d͡z/ vs /d͡ʒ/ where they occur in the source pronunciation.
4. Do not turn Cantonese unaspirated voiceless stops /p t k/ into Ukrainian voiced /б д ґ/. Cantonese aspiration is a contrast in voice-onset timing, not a voiced/voiceless opposition.
5. Keep syllable-final /p t k m n ŋ/ distinct. In particular, do not collapse /n/ and /ŋ/.
6. Keep vowel quality and length separate internally. Any neutralization in Ukrainian spelling must be documented.
7. Tone is not automatically rendered as a Ukrainian accent mark. The default practical spelling is segmental; optional tone annotation is a separate display layer.
8. Every output row carries source IPA, Ukrainian spelling, rationale, evidence, status and uncertainty. Unsupported cases abstain.

## Comparative source and limits

The Russian Wikipedia article [Кантонско-русская практическая транскрипция](https://ru.wikipedia.org/wiki/Кантонско-русская_практическая_транскрипция) compares Yale, Jyutping and Cantonese Pinyin forms with IPA and Russian spellings. It gives, among other examples, Russian ч for /ts/ and чх for /tsʰ/, х for /h/, нг for /ŋ/, and uses Russian orthographic conventions for finals. These are evidence about the source system, not Ukrainian rules to copy literally.

The [Lingvarium Cantonese transcription page](https://www.lingvarium.org/scripts/canton.shtml) gives a fuller phonological discussion: it distinguishes /ts/ and /tsʰ/, describes [tɕ], [tɕʰ], [ɕ] as conditioned variants before high/front vowels (with [tʃ]-like realizations also reported), and lists the coda and vowel inventory. It also notes syllabic [m̩] and [ŋ̩]. This supports keeping phonemic category and context-conditioned phonetic realization separate.

## Initial Ukrainian correspondence proposal

These are implementation hypotheses, not final gold mappings. The IPA environment and allophonic context must be retained.

| Cantonese value | Proposed Ukrainian form | Rationale / status |
|---|---|---|
| /p t k/ (voiceless unaspirated) | п, т, к | Ukrainian voiceless stops are closer than б, д, ґ. PROPOSED |
| /pʰ tʰ kʰ/ | пх, тх, кх | Practical digraph approximation to aspiration; not literal IPA and may be read as stop + /x/. REVIEW_REQUIRED |
| /m n l f s/ | м, н, л, ф, с | Broad direct approximations. PROPOSED |
| /ŋ/ (onset or coda) | нґ | Candidate spelling to distinguish velar nasal from /n/ and from /n+g/. Nonstandard and needs usability review. Alternative нг is more familiar but risks a two-segment reading. REVIEW_REQUIRED |
| /ts/ | ц | Preserve the alveolar affricate; do not inherit Russian ч. PROPOSED |
| [tɕ] / [tʃ] | ч | Ukrainian ч is the practical postalveolar affricate approximation; document conditioning. PROPOSED |
| /tsʰ/ | цх | Candidate aspiration-marked counterpart to ц; reader testing required. REVIEW_REQUIRED |
| /tsʰ/ realized [tɕʰ] | чх | Only with evidence for the palatalized realization in that environment. REVIEW_REQUIRED |
| /j/ | й | Direct glide approximation. PROPOSED |
| /w/ | в or у | Context-dependent onset vs vocalic/offglide spelling. REVIEW_REQUIRED |
| /h/ | г | Ukrainian г [ɦ] is closer to glottal [h] than х [x], though not identical. PROPOSED |
| /x/ | х | Direct Ukrainian phoneme approximation. PROPOSED |
| /d͡z/ | дз | Only where this value is present in the source pronunciation. PROPOSED |
| /d͡ʒ/ | дж | Only where supported by source IPA; do not invent it as a Cantonese phoneme. PROPOSED |
| /g/ | ґ | Only for a genuinely voiced velar stop /g/, not Cantonese unaspirated /k/. PROPOSED |

### Important distinctions

- Jyutping z normally represents the Cantonese alveolar affricate /ts/, so the baseline Ukrainian form is **ц**, not ч or дз.
- Jyutping c represents its aspirated counterpart /tsʰ/. Whether to write цх, a modified letter, or another convention is unresolved; plain ц would lose aspiration.
- The [tɕ]-like realization before high/front vowels is a contextual phonetic realization described by phonological sources. It must not be globally substituted for /ts/ without conditioning.
- The Cantonese onset inventory does not contain a general /d͡ʒ/ phoneme. Ukrainian дж remains available for a source-backed [d͡ʒ] in a loan/name or other attested case, not as a default mapping.
- Ukrainian ґ is /g/, not /ŋ/ and not unaspirated Cantonese /k/.

## Vowels and rimes

Do not copy Russian vowel spellings as if Ukrainian phonetics were identical. The Lingvarium table reports quality/length distinctions including [aː] vs [ɐ], [ɛː] vs [e], [iː] vs [ɪ], [ɔː] vs [o], [uː] vs [ʊ], [œː] vs [ɵ], and [yː]. The practical layer needs a deliberate Ukrainian orthographic neutralization policy.

Keep a complete IPA-level rime table. Do not publish a Ukrainian output for a rime until its vowel nucleus is identified under the selected Hong Kong Cantonese IPA convention, its offglide and coda are separately parsed, length/quality contrasts are recorded, and the proposed spelling is checked against native Ukrainian reading. Do not create Russian-style а(а) notation in Ukrainian output. Select one Ukrainian spelling for each accepted practical category and record any neutralized contrast in metadata.

## Codas and syllabic nasals

| IPA/coda | Draft Ukrainian rendering | Status |
|---|---|---|
| /-p/ | -п | PROPOSED |
| /-t/ | -т | PROPOSED |
| /-k/ | -к | PROPOSED |
| /-m/ | -м | PROPOSED |
| /-n/ | -нь only if palatalization is genuinely present; otherwise -н | REVIEW_REQUIRED |
| /-ŋ/ | -нґ (or separately approved digraph) | REVIEW_REQUIRED |
| syllabic /m̩/ | м | PROPOSED; syllabic status retained internally |
| syllabic /ŋ̩/ | нґ | REVIEW_REQUIRED |

Coda spellings must not add a vowel. The final stop remains a stop, and checkedness remains available to tone/phonetic processing.

## Tone policy

LSHK Jyutping lexical tone digits 1–6 remain in the internal token and debug/phonetic view. The default Ukrainian practical form does not append tone numerals or invent Ukrainian stress marks. A future optional tone display may use explicit superscript numerals or another clearly non-orthographic notation, but it must not be confused with standard Ukrainian spelling or lexical stress.

## Data model for the Ukrainian layer

Each mapping row includes a stable row ID, normalized IPA key and typed segment features, context condition (if allophonic), Ukrainian output, transcription level, source citation and scope, rationale, rejected alternatives, status (PROPOSED / REVIEW_REQUIRED / VERIFIED / UNSUPPORTED), reviewer/date when checked, and known neutralized distinctions.

No row becomes VERIFIED solely because it appears in the Russian article, a romanization table, or an engine's output.

## Acceptance tests

1. /ts/ → ц and never silently → ч.
2. /tsʰ/ remains distinguishable from /ts/ internally and in the chosen output policy.
3. /tɕ/ or /tʃ/ → ч only under the documented context condition.
4. /h/ → г and /x/ → х remain distinct.
5. /ŋ/ remains distinct from /n/; ґ is not used for /ŋ/.
6. /g/ → ґ only when IPA is genuinely [g].
7. Cantonese /p t k/ are not rendered as б д ґ merely because they are unaspirated.
8. /d͡z/ and /d͡ʒ/ use дз and дж only when present in the source analysis.
9. Stop/nasal codas and syllabic nasals are preserved.
10. All vowel/rime mappings are tested against the full LSHK legal inventory; unsupported rimes abstain.
11. Tone digits remain metadata and do not become Ukrainian stress marks.
12. Browser and Python outputs match on the same typed IPA fixtures.

## Open decisions

- Native-reader evaluation of пх/тх/кх and цх/чх as aspiration notation.
- Whether нґ is acceptable, or a dedicated digraph/diacritic should represent /ŋ/.
- Context rule for /w/ → в vs у.
- Complete Ukrainian vowel/rime mapping and length-neutralization policy.
- Whether the published system is for names only or a general word/sentence converter.
- Independent Cantonese phonetic review and Ukrainian phonological/orthographic review.

## References

- LSHK Jyutping scheme: https://lshk.org/jyutping-scheme/
- LSHK Jyutping character table (CC BY 4.0): https://github.com/lshk-org/jyutping-table
- Cantonese–Russian practical transcription: https://ru.wikipedia.org/wiki/Кантонско-русская_практическая_транскрипция
- Lingvarium, Практическая транскрипция с кантонского диалекта языка юэ: https://www.lingvarium.org/scripts/canton.shtml
