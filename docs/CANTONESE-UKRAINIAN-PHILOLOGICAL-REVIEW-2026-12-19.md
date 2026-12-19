# Ukrainian adapter philological review — 2026-12-19

**Scope:** Ukrainian target adaptation only. The Cantonese Jyutping parser and IPA convention are not re-adjudicated here.
**Status:** executable orthographic correction implemented; the overall practical transcription remains a proposal, not a validated standard.

## Evidence and boundaries

The target spelling is evaluated against:
- Ukrainian Orthography (2019), §§ 3–4: `ї` represents /j+i/; `я, ю, є` represent /j+a/, /j+u/, /j+ɛ/ at word onset, after a vowel or after the apostrophe. After a consonant, those letters can instead mark consonant softness. Official text: https://mova.gov.ua/storage/app/sites/19/pravopis.pdf
- Pompino-Marschall, Steriopolo & Żygis (2017), “Ukrainian”, *Journal of the International Phonetic Association* 47(3), DOI https://doi.org/10.1017/S0025100316000372. This supports the six-vowel phonological target model /i ɪ ɛ a ɔ u/ and non-contrastive vowel length; it does not itself prescribe foreign-name transcription.
- The source-language Jyutping/IPA evidence remains as documented in the rime/onset proposal files and their source ledger. A spelling proposal is not new evidence for Cantonese pronunciation.

The orthographic rule implemented here is deliberately **syllable-local** because the current product emits syllable-spaced results and does not claim lexical word segmentation. It must not be described as a general word-level Ukrainian orthography engine.

## Findings and changes

| Finding | Decision | Status |
|---|---|---|
| IPA /j/ was always concatenated as `й`, producing `йа/йе/йі/йу` even at isolated syllable onset | Apply Ukrainian iotated graphemes for supported onset-vowel pairs: `я, є, ї, ю`; retain `йи` where no iotated letter represents the target sequence | Implemented; regression-tested |
| Rimes `uy`, `ɵy`, `ɔy` were written `ій`, dropping their initial vowel | Preserve the first nucleus: `уй`, `ий`, `ой`; retain REVIEW_REQUIRED and document neutralization of front rounding | Implemented; regression-tested |
| Aspiration marker | Owner-selected ASCII apostrophe (`п'/т'/к'/ц'/кв'`) implemented; marker decision fixed | DONE_VERIFIED as project decision; reader-usability testing remains PARTIAL |
| Velar nasal `ŋ → нг` is not an unambiguous native Ukrainian grapheme | Keep REVIEW_REQUIRED; do not conflate with /n/ or /ɡ/ | Open |
| Labialized /kʷ/ → `кв` and /w/ → `в` are approximations, not guaranteed articulatory identities | Downgrade both mappings to REVIEW_REQUIRED; require specialist and reader review | Open |
| Tone and Cantonese vowel length are absent from default Ukrainian spelling | Keep tone and segmental details in structured IPA/metadata; document neutralization rather than adding Ukrainian stress marks | Preserved |

The orthographic layer is implemented in both JavaScript and Python. It returns `orthographyRule` so consumers can inspect whether syllable-initial iotation was applied. IPA remains the actual adapter boundary; no raw Jyutping-letter lookup was introduced.

## Relationship to the Chinese–Ukrainian repository

The inherited Mandarin systems (Кірносова, Кірносова—Цісар, НАНУ) are not Cantonese transcription systems. The source table does contain orthographic spellings such as Pinyin ya → я, ye → є, yi → ї, while yu differs by column (юй / ю / юй). These are useful comparative evidence that Ukrainian iotated letters have been used in practical transcription, but they are not transferable as Cantonese phonetic rules: Mandarin Pinyin y is an orthographic device, whereas Jyutping j is an actual Cantonese onset /j/ in the IPA pipeline. Reusable Ukrainian conventions are taken only where independently justified by Ukrainian orthography and phonology.

The project owner has explicitly selected the ASCII apostrophe `'` as the aspiration marker. This repository implements that project decision; it does not depend on the separate Ukrainian Phonetic Inventory PR #11. The marker choice is settled at project level, while reader-usability testing remains open.

## Task ledger

| Task | Status | Acceptance criterion |
|---|---|---|
| Correct syllable-initial /j/ orthography | DONE_VERIFIED after exact branch CI | JS/Python tests cover /ja, jɐ, jɛ, je, ji, jy, ju/ and coda-bearing forms |
| Preserve nuclei in `uy/ɵy/ɔy` | DONE_VERIFIED after exact branch CI | Both runtimes produce `уй/ий/ой`; all 60 rimes still map through IPA |
| Maintain JS/Python parity | PARTIAL | Exact-head CI and broader parity evidence required |
| Validate aspiration-marker usability | PARTIAL | Marker decision is fixed as ASCII apostrophe; qualified Ukrainian readers still need to test readability and ambiguity |
| Validate `нг` and labialization | BLOCKED | Ukrainian phonologist/native-reader review with source-backed Cantonese tokens |
| Validate complete practical system | BLOCKED | Independent Cantonese phonetic review, Ukrainian orthographic review, native-reader study and adjudicated examples |

## Verification boundary

The first PR workflow attempt on head 878bffc82ac99b4afe92e69fe25c6d0eef9f084d (run 50467118017) exposed a packaging-data synchronization defect: Python tests loaded the stale generated copy of the rime proposal. The canonical Python package copy was synchronized in commit 66541dc9d746725d075829a11f43591c9b0c6c77.

The final exact-head Quality CI run [50467327844](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/actions/runs/50467327844) passed **5/5 jobs** on `716ee172adf2b8cd3a6ef061e6e2d7795f87e1e9`. Python 3.10–3.13, JavaScript/integration, the IPA-first Ukrainian adapter, 60-rime matrix, data generation, wheel/sdist, production build, release checks and all 31 browser tests passed. This verifies software consistency and packaging, not native-reader acceptance or transcription accuracy. The repository remains a research prototype and is not release-ready as a validated transcription standard.


## Owner decision: aspiration marker — 2026-12-19

The project owner has selected the ASCII apostrophe `'` as the sole practical-orthography marker for Cantonese aspiration. Use `п'`, `т'`, `к'`, `ц'` and `кв'` for the corresponding aspirated onset proposals. The marker is not the Ukrainian letter `х`: do not use `х` in place of the apostrophe in aspirated outputs. Ukrainian `х` remains a genuine segmental mapping for IPA /x/ only. This is a project-level orthographic convention; its reader usability still requires empirical evaluation, but the choice of marker itself is no longer open.


## Documentary source-convention cross-check — 2026-12-19

A separate source/code audit is recorded in [Cantonese → Ukrainian linguistic evidence cross-check](./audits/current/CANTONESE-UKRAINIAN-LINGUISTIC-EVIDENCE-CROSSCHECK-2026-12-19.md). It confirms that the current JS/Python IPA adapter follows the pinned PyCantonese 5.0.0 mapping based on Matthews & Yip (2011: 461–463). It also records that Jyutping.org explicitly labels its own IPA as phonemic and uses [e]/[o] for conditioned finals, whereas the selected PyCantonese adapter uses [ɪ]/[ʊ]. These are different transcription conventions/levels; the current code is traceable to the declared PyCantonese convention, but the project still needs a qualified Cantonese phonetician to adjudicate the target level and all 60 rimes.

The broad adapter's [ts]/[tsʰ] baseline does not generate contextual [tɕ]/[tʃ] variants. This remains a documented limitation, not a universal claim about every speaker. No source mapping was changed during the documentary pass. The Ukrainian rows remain proposals and require independent Ukrainian specialist review and reader evaluation.
