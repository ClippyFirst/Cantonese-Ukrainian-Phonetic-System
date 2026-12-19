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

The Russian Wikipedia article [Кантонско-русская практическая транскрипция](https://ru.wikipedia.org/wiki/Кантонско-русская_практическая_транскрипция) compares Yale, Jyutping and Cantonese Pinyin forms with IPA and Russian spellings. It gives, among other examples, Russian ч for /ts/ and ч' for /tsʰ/, х for /h/, нг for /ŋ/, and uses Russian orthographic conventions for finals. These are evidence about the source system, not Ukrainian rules to copy literally.

The [Lingvarium Cantonese transcription page](https://www.lingvarium.org/scripts/canton.shtml) gives a fuller phonological discussion: it distinguishes /ts/ and /tsʰ/, describes [tɕ], [tɕʰ], [ɕ] as conditioned variants before high/front vowels (with [tʃ]-like realizations also reported), and lists the coda and vowel inventory. It also notes syllabic [m̩] and [ŋ̩]. This supports keeping phonemic category and context-conditioned phonetic realization separate.

## Initial Ukrainian correspondence proposal

These are implementation hypotheses, not final gold mappings. The IPA environment and allophonic context must be retained.

| Cantonese value | Proposed Ukrainian form | Rationale / status |
|---|---|---|
| /p t k/ (voiceless unaspirated) | п, т, к | Ukrainian voiceless stops are closer than б, д, ґ. PROPOSED |
| /pʰ tʰ kʰ/ | п', т', к' | Owner-selected apostrophe marks aspiration; readability remains under empirical review. REVIEW_REQUIRED |
| /m n l f s/ | м, н, л, ф, с | Broad direct approximations. PROPOSED |
| /ŋ/ (onset or coda) | нг | Candidate conventional digraph, distinct from н and from the separately written sequence нґ; not a native Ukrainian phoneme and requires reader evaluation. REVIEW_REQUIRED |
| /ts/ | ц | Preserve the alveolar affricate; do not inherit Russian ч. PROPOSED |
| [tɕ] / [tʃ] | ч | Ukrainian ч is the practical postalveolar affricate approximation; document conditioning. PROPOSED |
| /tsʰ/ | ц' | Owner-selected apostrophe-marked counterpart to ц; reader testing required. REVIEW_REQUIRED |
| /tsʰ/ realized [tɕʰ] | ч' | Only with evidence for the palatalized realization in that environment. REVIEW_REQUIRED |
| /j/ | й | Direct glide approximation. PROPOSED |
| /w/ | в or у | Context-dependent onset vs vocalic/offglide spelling. REVIEW_REQUIRED |
| /h/ | г | Ukrainian г [ɦ] is closer to glottal [h] than х [x], though not identical. PROPOSED |
| /x/ | х | Direct Ukrainian phoneme approximation. PROPOSED |
| /d͡z/ | дз | Only where this value is present in the source pronunciation. PROPOSED |
| /d͡ʒ/ | дж | Only where supported by source IPA; do not invent it as a Cantonese phoneme. PROPOSED |
| /g/ | ґ | Only for a genuinely voiced velar stop /g/, not Cantonese unaspirated /k/. PROPOSED |

### Important distinctions

- Jyutping z normally represents the Cantonese alveolar affricate /ts/, so the baseline Ukrainian form is **ц**, not ч or дз.
- Jyutping c represents its aspirated counterpart /tsʰ/. Write aspirated /tsʰ/ as ц'. The owner-selected marker is fixed; plain ц would lose aspiration.
- The [tɕ]-like realization before high/front vowels is a contextual phonetic realization described by phonological sources. It must not be globally substituted for /ts/ without conditioning.
- The Cantonese onset inventory does not contain a general /d͡ʒ/ phoneme. Ukrainian дж remains available for a source-backed [d͡ʒ] in a loan/name or other attested case, not as a default mapping.
- Ukrainian ґ is /g/, not /ŋ/ and not unaspirated Cantonese /k/.

## Vowels and rimes

Do not copy Russian vowel spellings as if Ukrainian phonetics were identical. The Lingvarium table reports quality/length distinctions including [aː] vs [ɐ], [ɛː] vs [e], [iː] vs [ɪ], [ɔː] vs [o], [uː] vs [ʊ], [œː] vs [ɵ], and [yː]. The practical layer needs a deliberate Ukrainian orthographic neutralization policy.

The repository now contains a proposal-level IPA-to-Ukrainian output row for all 60 official LSHK rimes in data/cantonese/ukrainian-rime-proposal.json. Do not promote any row to VERIFIED until its IPA input, offglide and coda are checked, length/quality neutralizations are documented, and the spelling is evaluated by Ukrainian readers. Do not create Russian-style а(а) notation in Ukrainian output.

## Codas and syllabic nasals

| IPA/coda | Draft Ukrainian rendering | Status |
|---|---|---|
| /-p/ | -п | PROPOSED |
| /-t/ | -т | PROPOSED |
| /-k/ | -к | PROPOSED |
| /-m/ | -м | PROPOSED |
| /-n/ | -нь only if palatalization is genuinely present; otherwise -н | REVIEW_REQUIRED |
| /-ŋ/ | -нг (or separately approved digraph) | REVIEW_REQUIRED |
| syllabic /m̩/ | м | PROPOSED; syllabic status retained internally |
| syllabic /ŋ̩/ | нг | REVIEW_REQUIRED |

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

- Native-reader evaluation of п'/т'/к' and ц' as aspiration notation.
- Whether нг is acceptable, or a dedicated digraph/diacritic should represent /ŋ/.
- Context rule for /w/ → в vs у.
- Independent validation of the completed 60-rime Ukrainian proposal, especially /y œ ɵ/, offglides, /ŋ/ and syllabic nasal spellings.
- Whether the published system is for names only or a general word/sentence converter.
- Independent Cantonese phonetic review and Ukrainian phonological/orthographic review.

## References

- LSHK Jyutping scheme: https://lshk.org/jyutping-scheme/
- LSHK Jyutping character table (CC BY 4.0): https://github.com/lshk-org/jyutping-table
- Cantonese–Russian practical transcription: https://ru.wikipedia.org/wiki/Кантонско-русская_практическая_транскрипция
- Lingvarium, Практическая транскрипция с кантонского диалекта языка юэ: https://www.lingvarium.org/scripts/canton.shtml


## Ukrainian vowel and rime proposal (new evidence-based draft)

The Ukrainian IPA illustration by Pompino-Marschall, Steriopolo & Żygis describes six vowel phonemes /i ɪ ɛ a ɔ u/ and explicitly states that vowel length is not contrastive. It also describes Ukrainian /p t k/ as voiceless unaspirated, /b d ɡ/ as voiced, and distinguishes the glottal fricative /ɦ/ from velar /x/. This is the phonetic basis for the following first-pass adaptation rather than Russian vowel spellings.

| Cantonese broad IPA | Proposed Ukrainian letter | Decision |
|---|---|---|
| /aː/, /ɐ/ | а | Length and centralization neutralized |
| /i/ | і | Direct high-front approximation |
| /ɪ/ | и | Direct near-close/central approximation |
| /ɛ/, /e/ | е | Height difference neutralized |
| /ɔ/, /o/ | о | Height difference neutralized |
| /u/, /ʊ/ | у | Quality difference neutralized |
| /y/ | і | Front roundedness neutralized; REVIEW_REQUIRED |
| /œ/ | е | Front roundedness neutralized; REVIEW_REQUIRED |
| /ɵ/ | и | Central rounding/height approximated; REVIEW_REQUIRED |

Coda adaptation in the rime table:
- /p̚ t̚ k̚/ → п, т, к (place/manner retained; unreleased detail is not written).
- /m n ŋ/ → м, н, нг. The digraph нг is a conventional candidate for the velar nasal, not a literal sequence /n+ɡ/; reader testing is required.
- coda /i̯/ → й; coda /u̯/ → у.
- syllabic /m̩/ → м and /ŋ̍/ → нг. Syllabicity is retained in the internal token but not represented in the default Ukrainian spelling.

The full 60-rime draft table is generated in `data/cantonese/ukrainian-rime-proposal.json`. It is keyed by broad IPA rime strings, not Jyutping spellings, and every row records neutralized distinctions and review status. The consonant proposal is in `data/cantonese/ukrainian-onset-proposal.json`. An IPA-first implementation exists in `src/cantonese/ukrainian-practical.js`; the matching Python implementation is `python/src/cantonese_ukrainian/ukrainian.py`.

## Consonant and vowel implementation decisions

- Jyutping b/d/g are [p/t/k] and map to п/т/к. Jyutping p/t/k are [pʰ/tʰ/kʰ]; provisional outputs п'/т'/к' use the owner-selected apostrophe to retain aspiration; reader interpretation remains REVIEW_REQUIRED.
- Jyutping z/c are [ts]/[tsʰ]; provisional outputs ц/ц'. Do not use ч for /ts/.
- gw/kw are [kʷ]/[kʷʰ]; provisional outputs кв/кв' remain REVIEW_REQUIRED because Ukrainian в is /ʋ/, not a dedicated /w/ phoneme.
- /h/ → г and /x/ → х; /ɡ/ → ґ only when the source IPA is genuinely voiced [ɡ].
- /ŋ/ → нг (not нґ); ґ is reserved for /ɡ/.
- [tɕ]/[tʃ] → ч only if that exact allophonic/phonetic value is present in the IPA input.
- /d͡z/ → дз and /d͡ʒ/ → дж only for source-backed IPA values.

## Evidence and review limits

The IPA-first mapping data are proposals, not a validated standard. The direct vowel categories are grounded in the six-vowel Ukrainian phoneme inventory; mappings for Cantonese front-rounded vowels, apostrophe-marked aspiration, /ŋ/ as нг, glide spellings, and syllabic nasal orthography still require native-reader and specialist review. The default spelling omits Cantonese tone; lexical tone remains metadata and is never converted into Ukrainian word stress.

References:
- Pompino-Marschall, Bernd, Elena Steriopolo & Marzena Żygis (2017), “Ukrainian”, Journal of the International Phonetic Association, DOI: https://doi.org/10.1017/S0025100316000372. https://www.cambridge.org/core/journals/journal-of-the-international-phonetic-association/article/ukrainian/D20ECF62B57E4162670BD938A4B8EA33


## End-to-end text implementation — 2026-12-18

The separate experimental browser page is `cantonese.html`; its implementation is `src/cantonese/text-converter.js` and `src/cantonese/text-ui.js`. It uses ToJyutping to provide an engine-primary Jyutping reading plus alternative candidates; the primary reading is not independently adjudicated. Every selected syllable then passes through the repository's own Jyutping parser → IPA adapter → IPA-keyed Ukrainian proposal. The UI displays Jyutping, IPA, Ukrainian, candidate readings, per-code-point spans, and unresolved/review statuses. Python exposes the same conceptual operation as `cantonese_ukrainian.transcribe_cantonese_text()`.

The first implementation is deliberately conservative: it preserves unknown Han characters, punctuation and non-Han text; retains multiple syllables for a single character; rejects engine/source alignment mismatch; and does not invent a Ukrainian output for unsupported IPA. Its display uses syllable spacing because ToJyutping's character-level API does not expose validated lexical word boundaries. Do not call that output natural orthographic word segmentation.

The IPA-first mapping remains a proposal. The new full-text runtime does not upgrade any Ukrainian mapping row to VERIFIED. Native-reader evaluation of aspiration notation, velar nasal, front-rounded vowels, glide spelling, and tone display is still required.



## Full-text IPA-first integration status — 2026-12-18

The browser and Python text APIs now route contextual ToJyutping readings through the repository-owned Jyutping parser and IPA adapter before Ukrainian adaptation. Per-character source spans, multiple syllables per character, candidate readings, segmental IPA and lexical tone/contour are preserved. The Ukrainian table remains a practical proposal: unsupported forms abstain, REVIEW_REQUIRED rows remain visibly uncertain, and no expert/native-reader validation is claimed.


## Reading-selection and segmentation disclosure — 2026-12-18

The text API and UI now identify the ToJyutping result as the engine-primary reading, not an adjudicated contextual pronunciation, and preserve alternative candidates. A six-fixture NOT_GOLD smoke comparison showed parity between JS 3.1.1 and Python 3.2.0 on those fixtures only. The `分數` probe returns primary `fan1` with `fan6` among alternatives, while PyCantonese's own segmentation/mapping baseline returns `分數 fan6 sou3`; neither output is gold. The current output remains syllable-spaced and does not claim lexical word segmentation or phrase prosody.


## Ukrainian orthographic layer review — 2026-12-19

The implementation now applies a syllable-local orthographic rule after IPA-to-segmental approximation: supported onset /j/ + /a, ɛ, e, i, u/ (and the /y, œ/ approximations already marked REVIEW_REQUIRED) uses я, є, ї, ю rather than literal йа, йе, йі, йу. This follows the grapheme functions in Ukrainian Orthography (2019), §§ 3–4. Because the product currently emits syllable-spaced output and does not identify lexical word boundaries, this is explicitly a syllable-onset rule, not a general word-context orthography engine.

The rime spellings for /uy/, /ɵy/ and /ɔy/ now preserve their first vowel as уй, ий and ой respectively. The rounded-vowel approximation remains REVIEW_REQUIRED; this correction prevents the prior loss of the initial nucleus but does not claim that й is a phonetically exact rendering of final [y].

JavaScript and Python implement the same rule and expose orthographyRule. See [the 2026-12-19 philological review](./CANTONESE-UKRAINIAN-PHILOLOGICAL-REVIEW-2026-12-19.md) for evidence, scope, tests and unresolved decisions.


## Owner decision: aspiration marker — 2026-12-19

The project owner has selected the ASCII apostrophe `'` as the sole practical-orthography marker for Cantonese aspiration. Use `п'`, `т'`, `к'`, `ц'` and `кв'` for the corresponding aspirated onset proposals. The marker is not the Ukrainian letter `х`: do not use `х` in place of the apostrophe in aspirated outputs. Ukrainian `х` remains a genuine segmental mapping for IPA /x/ only. This is a project-level orthographic convention; its reader usability still requires empirical evaluation, but the choice of marker itself is no longer open.
