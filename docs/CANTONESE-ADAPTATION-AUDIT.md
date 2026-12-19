# Cantonese adaptation audit — inherited Chinese system

**Date:** 2026-12-17  
**Purpose:** inspect the copied implementation before adapting its language-specific components. This document records the inherited architecture and the Cantonese-specific replacement boundary; it does not claim a working Cantonese converter.

## Repository baseline and copy integrity

- Source: `ClippyFirst/Chinese-Ukrainian-Phonetic-System`, default branch `main`, source commit `9c7e665b48f317a03ffcebaaf25f4d7794536652`.
- Source root tree: `4c31978dd629583c6998f960b703650b2d5e3126`.
- Target: `ClippyFirst/Cantonese-Ukrainian-Phonetic-System`.
- Mirror branch: `chore/mirror-chinese-base-2026-12-17`.
- Mirror commit: `6005d29b9f776763f3a148a235233e96d02f2eba`; parent is the target's original initial commit `afb3501b9a07be1418713617a8c8b1a1512a37ee`.
- The source tree was reproduced byte-for-byte at Git object level: 147 blobs, 27 tree entries/directories, 174 recursive tree records; root tree SHA matches the source. The source MIT license was copied unchanged.
- The target's `main` was not changed. No source branches or PRs were modified. At inspection, source had no open PRs and only its `main` branch.

## What the inherited system actually does

### Browser runtime

The product is a static Vite application. Conversion runs in the browser; it has no application server, conversion API, database or account system.

Current JavaScript flow:

```text
Chinese source text
  -> Unicode Han/text span scanner
  -> Simplified/Traditional evidence detector
  -> pinyin-pro + Traditional dictionary adapter
  -> pronunciation resolver and normalized Pinyin tokens
  -> broad segmental IPA + separate tone metadata
  -> IPA-keyed, inherited Mandarin output methods (not Cantonese systems)
  -> ConversionResult -> DOM, copy and speech controls
```

Main implementation boundaries:

- `src/app/scanner.js`: preserves non-Han spans and source offsets.
- `src/app/detector.js`: infers script from a Mandarin Traditional-to-Simplified character map. Shared-only Han text remains undetermined.
- `src/app/pinyin-pro-adapter.js`: isolates the pinned `pinyin-pro@3.29.4` dependency and `@pinyin-pro/data@1.3.1`.
- `src/app/pronunciation.js`: resolves pronunciation, retains alternatives and marks unresolved tokens.
- `src/app/ipa.js`: finite Mandarin Pinyin-to-broad-IPA rules; it is not a general phonology engine.
- `src/data/ipa-transcription.js`: derives IPA-keyed maps from the canonical Pinyin-keyed source table, preserves source-row provenance and rejects IPA collisions.
- `src/app/transcribe.js`: looks up each inherited Mandarin output method independently; these are not Cantonese Ukrainian systems. Missing or unsupported entries do not borrow from another system and do not fall back to Pinyin.
- `src/app/convert.js`: orchestrates the stages and returns a structured result.
- `src/app/ui.js` and `src/main.js`: mount and render the browser interface.

The IPA boundary is real in the JavaScript path: the Ukrainian renderers consume `token.ipaBase`, not the original Pinyin spelling. Tone is carried separately and applied by the Ukrainian output renderer.

### Python runtime

The repository also contains a working alpha Python package, despite a stale paragraph in `docs/ARCHITECTURE.md` that still describes Python as planned:

- Import package: `zhua`; CLI: `chuktrans`.
- Runtime: `pypinyin==0.55.0`, not the browser's `pinyin-pro`.
- Python independently implements scanning, pronunciation resolution, Pinyin normalization, broad IPA mapping, IPA-keyed mapping lookup, structured issues and CLI output in `python/src/zhua/__init__.py`.
- It packages generated copies of the canonical CSV and character-variant map.
- A narrowly scoped Traditional-script phrase override exists for `銀行`; it is not a general Cantonese engine.
- JavaScript/Python parity is asserted only on a small shared reviewed fixture, not assumed for every word.

The two runtimes therefore share data and a declared contract, but do not share one pronunciation engine implementation. Their linguistic outputs can diverge outside reviewed fixtures.

## Data, provenance and verification inherited from Mandarin

- `zh-in-ua.csv` is the canonical table for three inherited Mandarin output methods: Кірносова, Кірносова—Цісар and НАНУ. Blank cells are meaningful gaps.
- `scripts/generate-mappings.mjs` generates the browser map and synchronizes Python package data. Generated artifacts must not be edited manually.
- The source project records owner confirmation that the CSV compilation is original work and that its inclusion is authorized. The root MIT license covers the project code within the owner's rights; it does not automatically relicense that CSV or upstream dictionaries.
- Source tests include JavaScript unit/integration tests, Python tests, Playwright browser tests, data validation, generated-file drift checks, release checks, a benchmark-corpus validator and an optional latency benchmark.
- The source quality workflow pins Node 22.12.0 and Python 3.12 and checks wheel/sdist packaging, clean installation, JS/Python tests, browser tests and release gates.
- Source `main` at `9c7e665b48f317a03ffcebaaf25f4d7794536652` had a successful Quality run `42496058168` and Pages deployment run `42496058181` (2026-11-08). These results validate the source revision, not the target mirror or Cantonese correctness.
- No local npm/Python/browser commands were executed in this environment. Target PR #1 triggered Quality run [50155094069](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/actions/runs/50155094069), which completed successfully on 2026-12-17. All 5 jobs passed: the main verify job plus Python 3.10, 3.11, 3.12 and 3.13. The verify job completed Python package tests, JS unit/integration tests, benchmark corpus and acoustic guard validators, production build, generated-map determinism, conversion benchmark, release constraints, and browser regression tests. This validates the inherited Mandarin baseline and repository reproducibility only; it does not validate Cantonese outputs. The target quality workflow is PR-enabled; Pages deployment remains main-only.

## Why this cannot be converted by renaming Mandarin labels

The copied language-specific path is Mandarin-specific end to end:

- Han text is sent to Mandarin Pinyin engines (`pinyin-pro` in JS, `pypinyin` in Python).
- The canonical table is keyed by Mandarin Pinyin aliases.
- IPA conversion is a Mandarin Pinyin-to-IPA ruleset.
- The script-variant dictionary and one phrase override are Mandarin data.
- The tests, golden fixtures, benchmark corpus, research ledger and most adjudication documents validate Mandarin readings and outputs.

Changing labels, the repository name or UI copy would leave the service producing Mandarin readings for Cantonese text. That would be a correctness failure, not a partial Cantonese implementation.

## Cantonese phonology and source direction

The maintainer-confirmed starting standard is Hong Kong Cantonese represented in the Linguistic Society of Hong Kong (LSHK) Jyutping scheme. This is a project decision, not a provisional suggestion; it does not imply that every regional, colloquial, literary or speaker-specific variant is covered.

Primary and candidate references inspected:

1. LSHK's official Jyutping scheme: https://lshk.org/jyutping-scheme/  
   Defines the onset, nucleus, coda and syllabic-nasal inventory; tones 1–6 are ASCII digits placed after the syllable. It explicitly includes stop codas `-p/-t/-k`, nasal codas `-m/-n/-ng`, vocalic codas `-i/-u`, and syllabic `m/ng`.
2. LSHK Jyutping character table: https://github.com/lshk-org/jyutping-table  
   The repository describes more than 29,000 character readings, uses LSHK Jyutping and publishes the table under CC BY 4.0. It is a promising character-level source, but it does not by itself solve contextual/phrase-level polyphony.
3. Jyutping phonemic chart and references: https://jyutping.org/en/jyutping/  
   Gives IPA correspondences, all major finals/codas and tone categories; its page states that IPA is phonemic and that the audio source is Words.hk. It cites Bauer & Benedict (2011), Mok & Wong (2010) and Zee (1991).
4. CC-Canto download page: https://www.cc-canto.org/download.html  
   Offers Cantonese readings in CC-CEDICT-style records, but declares CC BY-SA 3.0. Do not merge its data into a differently licensed corpus until the share-alike implications and intended distribution model are reviewed.
5. Mok & Wong (2020), *Perception of the merging tones in Hong Kong Cantonese*: https://doi.org/10.1044/2019_JSLHR-19-00152  
   Distinguishes six lexical tones in open/nasal-coda syllables and the three traditional entering-tone categories associated with unreleased stop codas. This supports keeping tone category, stop coda and duration/phonetic realization distinct in the model.

Implementation implications:

- Parse Jyutping structurally into onset + nucleus/rime + coda + tone; do not treat it as Mandarin Pinyin with a different dictionary.
- Represent tone 1–6 as lexical tone metadata. Checked syllables ending in `-p/-t/-k` need explicit treatment: traditional entering-tone categories correspond to high/mid/low stopped realizations and must not be flattened into a tone-only rule that ignores the coda.
- Preserve coda identity and syllable duration-related distinctions; stop-final syllables are not interchangeable with open or nasal-final syllables.
- Support syllabic `m` and `ng` as valid syllables.
- IPA must be a first-class adapter boundary. the Ukrainian practical system should consume a normalized Cantonese IPA/phonological representation with provenance, not Jyutping directly in a parallel path.
- Phrase-level pronunciation, colloquial/vernacular readings, literary readings, names and regional variation need explicit source-backed handling or abstention. A character table alone cannot guarantee contextual readings.
- The Mandarin character script detector cannot be reused as a Cantonese pronunciation resolver. Input-script detection may remain a UI concern, but the pronunciation engine and data contract must be Cantonese-specific.

## Task ledger

| Work item | Status | Evidence / acceptance criterion |
|---|---|---|
| Mirror source repository | DONE_VERIFIED | Target mirror commit `6005d29...`; exact root tree SHA `4c31978...`. |
| Inspect inherited JS and Python architecture | DONE_VERIFIED | Source modules and package metadata inspected; flow documented above. |
| Identify stale/conflicting source documentation | DONE_VERIFIED | The obsolete Python-not-implemented claim in `docs/ARCHITECTURE.md` was reconciled in the 2026-12-18 full-text integration update. |
| Establish Cantonese reference baseline | DONE_VERIFIED | Official LSHK scheme, CC BY 4.0 character table and core inventory inspected; maintainer confirmed Hong Kong Cantonese + LSHK Jyutping. Per-source lineage register remains PARTIAL. |
| Decide initial Cantonese variety and output contract | DONE_VERIFIED / PARTIAL | Hong Kong Cantonese + LSHK Jyutping confirmed by maintainer on 2026-12-17. IPA convention and phonetic realization policy remain TODO/BLOCKED on expert review. |
| Select phrase-level pronunciation source/engine | PARTIAL | ToJyutping 3.2.0 (Python) / 3.1.1 (JS) is integrated as the contextual baseline; PyCantonese 5.x remains a differential baseline. Production selection is not validated because full parity and independent held-out benchmark evidence are absent. |
| Define Cantonese phonological adapter boundary | DONE_VERIFIED (spec) | `docs/CANTONESE-PHONOLOGICAL-TOKEN-CONTRACT.md` defines typed Jyutping, IPA, lexical tone, coda, checkedness, candidates, provenance and abstention. Implementation and expert IPA convention remain TODO. |
| Build Cantonese Ukrainian mapping datasets | TODO | New source-backed rows, separate systems, row-level provenance and blank/missing policy; no Mandarin data reuse as Cantonese evidence. |
| Port browser and Python runtimes | TODO | Both must use the same declared Cantonese contract and pass cross-runtime fixtures. |
| Cantonese gold corpus and benchmarks | TODO | Locked, license-cleared and independently adjudicated train/dev/held-out/challenge partitions; report coverage/abstention as well as errors. |
| Human phonetic review | BLOCKED | Requires independent Cantonese linguistic adjudication for disputed IPA and Ukrainian adaptations. |

## Immediate next decision

**MAINTAINER CONFIRMED (2026-12-17): Hong Kong Cantonese + official LSHK Jyutping is the project's initial language variety and romanization standard.** This fixes the variety and romanization contract, but does not imply that every regional, colloquial, literary or speaker-specific variant is covered. Keep this decision separate from the IPA convention and Ukrainian output systems.

The official LSHK scheme defines the onset, nucleus, coda, syllabic-nasal and tone inventories. The implementation must preserve the checked-coda distinction (`-p/-t/-k`) alongside tone metadata and must parse Jyutping structurally. The LSHK character table is a licensed character-level baseline, not a contextual G2P solution.

Next research/engineering gate: run a pinned, reproducible JS/Python spike comparing ToJyutping 3.1.1 (Python package and npm package) with PyCantonese 5.0.0 plus the LSHK table. ToJyutping's README documents candidate rankings and custom phrase overrides, but also acknowledges context-dependent homographs; its self-reported 99% accuracy is not independently evidenced in this repository. PyCantonese's documented G2P path uses HKCanCor and Rime-derived data, and its Jyutping parser/IPA mapper are inspectable. Neither engine is accepted as the production default until source-linked gold fixtures and coverage/abstention comparisons are reviewed.


## Maintainer-confirmed standard and continuation

- Confirmed: Hong Kong Cantonese + official LSHK Jyutping.
- Research documents: `docs/CANTONESE-ENGINE-SOURCE-RESEARCH.md` and `docs/CANTONESE-PHONOLOGICAL-TOKEN-CONTRACT.md`.
- Next executable task: build a pinned cross-runtime engine spike with ToJyutping Python/JS and PyCantonese, using the LSHK table as a character-level baseline. Keep candidate rankings separate from adjudicated gold.
- Target CI run 50155094069: SUCCESS, all 5 jobs. Source Mandarin quality run 42496058168 also succeeded previously. Neither result constitutes Cantonese validation.
- Current state: an experimental full-text Cantonese prototype now exists in browser and Python; it is not release-ready or linguistically validated. See the 2026-12-18 end-to-end and benchmark closeout below.


## Additional implementation details from direct module inspection

- JavaScript `src/app/pronunciation.js` currently resolves each scanned Han character via an injected Pinyin engine and normalizes the returned Pinyin. `src/app/ipa.js` is explicitly Mandarin Pinyin → broad IPA; `src/app/transcribe.js` performs independent IPA-keyed lookups. Preserve the latter separation and replace the pronunciation/IPA adapters rather than rewriting the whole conversion pipeline.
- Python currently concentrates scanner, pronunciation resolution, Pinyin → IPA, IPA mapping and CLI in `python/src/zhua/__init__.py`. It is less modular than the browser path; a Cantonese adapter should be extracted into focused modules instead of adding a second large language implementation to this file.
- Generated mapping data are derived from the root CSV by `scripts/generate-mappings.mjs` and synchronized into the Python package. New Cantonese data must have its own canonical source file, schema validator and deterministic generator; do not mix Mandarin and Cantonese keys in the same canonical CSV.
- Repository metadata still contains Mandarin identity: npm package `chinese-for-ukrainians`, Python distribution `chinese-ukrainian-transcription`, project descriptions, UI labels and CLI name `chuktrans`. Rename only as part of the Cantonese product migration, with package/CLI compatibility decisions documented. Do not assume a repository rename updates installed package metadata.
- The inherited browser and Python implementations use separate Mandarin pronunciation libraries. For Cantonese, use the same pinned lexical source/engine behavior across runtimes where possible, or explicitly document and benchmark differences. A matching IPA boundary alone does not guarantee identical pronunciation resolution.
- The current Mandarin adapter carries tone in a dedicated field while IPA mapping uses a base representation. The Cantonese token contract expands this with explicit Jyutping onset/nucleus/coda, lexical tone, checkedness, candidates and provenance.


## Maintainer correction — Ukrainian output system (2026-12-17)

The inherited repository's three output methods (Кірносова, Кірносова—Цісар, НАНУ) are Mandarin-specific and must not be represented as three Ukrainian Cantonese systems. The requested deliverable is **one new Ukrainian practical transcription system**.

The owner supplied the Russian-language comparative reference: https://ru.wikipedia.org/wiki/Кантонско-русская_практическая_транскрипция. Its correspondences are a starting point only. The new system must be designed against Ukrainian phonetics and orthography, with IPA as the mapping boundary. In particular:
- /ts/ (Jyutping z) must not inherit Russian ч; the initial Ukrainian proposal is ц.
- /tsʰ/ (Jyutping c) remains distinct; aspiration spelling is unresolved and under review.
- [tɕ]/[tʃ] may use ч only where supported by the phonetic/context analysis.
- /h/ and /x/ must remain distinct (proposed г vs х).
- /ŋ/ must remain distinct from /n/; нґ is only a candidate pending native-reader review.
- Ukrainian дз, дж and ґ are reserved for source-backed /d͡z/, /d͡ʒ/ and /g/ respectively. ґ must not be used to represent Cantonese unaspirated /k/ or /ŋ/.
- Cantonese /p t k/ are voiceless unaspirated stops, not voiced /b d g/; do not map them to б д ґ.
- Vowel quality/length, codas, syllabic nasals and lexical tones remain typed in the intermediate representation. Tone digits are not automatically converted to Ukrainian stress marks.

The proposed correspondence table, open decisions and acceptance tests are documented in `docs/CANTONESE-UKRAINIAN-PRACTICAL-TRANSCRIPTION.md`. Its rows are PROPOSED or REVIEW_REQUIRED, not verified gold. The inherited Mandarin CSV, generated maps and three method labels remain quarantined from Cantonese production data.

Updated task ledger:
| Work item | Status | Acceptance criterion |
|---|---|---|
| Correct number/identity of Cantonese Ukrainian output systems | DONE_VERIFIED (documentation correction) | One new system specified; inherited Mandarin methods explicitly excluded. |
| Draft Ukrainian consonant correspondences | PARTIAL | Proposal documented for /ts tsʰ tɕ tʃ h x ŋ p t k/ and дз/дж/ґ; aspiration and /ŋ/ notation need native-reader review. |
| Complete Ukrainian vowel/rime mapping | TODO | Full LSHK rime coverage with documented neutralizations and IPA-backed tests. |
| Independent Ukrainian phonetic/orthographic review | BLOCKED | Requires qualified Ukrainian phonetics/orthography review and native-reader usability evaluation. |
| Implement the new Ukrainian mapping dataset and adapter | TODO | Separate Cantonese canonical data, schema, generator and tests; no reuse of Mandarin CSV as Cantonese evidence. |


## Experimental IPA adapter and pinned character-table inventory — 2026-12-17

A first executable Cantonese-only component has been added without wiring it into the inherited Mandarin product:
- `data/cantonese/lshk-attested-jyutping-syllables.json`: 2,336 unique Jyutping forms extracted from the LSHK character-table `list.tsv`, pinned to upstream commit `dad2dd6d6f02fc51138ecc6818f7b38eba5c2ad3` and blob `522f41701dd10c4da08d82923ef7ae40d14b9ffb`. CC BY 4.0 attribution is in `data/cantonese/README.md`.
- `src/cantonese/jyutping-ipa.js`: experimental structural syllable parser and broad IPA adapter based on Matthews & Yip (2011: 461–463), following the inspectable PyCantonese 5.0.0 mapping implementation pinned at `3d729c01e53f6056cb1c6c527953837e9a106147`.
- `tests/cantonese-ipa.test.mjs`: targeted fixtures for /ts/ vs /tsʰ/, onset aspiration, contextual vowels, checked stops, syllabic nasals, tone separation and LSHK character-table attestation.
- `npm run test:cantonese-ipa` and a dedicated step in `.github/workflows/quality.yml`.

The inventory is explicitly an **attested character-table set**, not the complete theoretical syllable grammar. The parser reports inventory membership separately from structural validity; an absent form is not automatically rejected. The IPA adapter uses a broad convention and is not an acoustic measurement.

### Updated ledger

| Work item | Status | Evidence / acceptance |
|---|---|---|
| Pin LSHK character-table source | DONE_VERIFIED (data provenance) | Exact commit/blob and CC BY 4.0 attribution; 2,336 deduplicated syllable forms. |
| Implement experimental Jyutping structural parser | PARTIAL | JS parser exists; needs independent parser comparison, full legal-syllable validation and Python parity. |
| Implement broad Jyutping → IPA adapter | PARTIAL | PyCantonese/Matthews–Yip-based adapter and focused fixtures exist; exact-head CI is pending. |
| Integrate contextual Han → Jyutping engine | TODO | Reproducible ToJyutping Python/JS vs PyCantonese comparison and source-backed held-out fixtures. |
| Implement Ukrainian vowel/rime mappings | TODO | Complete mapping and explicit neutralization policy; do not infer Ukrainian spellings from the IPA adapter alone. |
| Connect Cantonese browser/Python runtime | TODO | Separate Cantonese pipeline and parity; inherited Mandarin runtime remains untouched. |

Exact-head Quality run for the new adapter is `50167379892` on head `5b50b149eab6ebbc6ffe772af6a1bc055e5892f6`; it was queued when this entry was written. Its result must be checked before claiming CI success. A local clone/test run was attempted but blocked because this execution environment could not resolve `github.com`; no local tests are claimed.


## Complete LSHK rime-to-IPA reference matrix — 2026-12-17

Added data/cantonese/lshk-rime-ipa-reference.json with all 60 rimes listed in the current official LSHK Jyutping scheme, mapped to broad IPA under the pinned Matthews–Yip/PyCantonese convention. Syllabic m and ng are separate entries. The data intentionally distinguishes official scheme membership from character-table attestation:
- rime a is included because the official scheme notes its 2018 addition, although it is not attested in the pinned character table;
- oet is both scheme-listed and character-table-attested;
- the character table contains soei2 for 穗 with final oei, which is absent from the current official scheme's rime list. This outlier is marked REVIEW_REQUIRED and is not silently rewritten as eoi.

Added tests/cantonese-rime-reference.test.mjs, npm run test:cantonese-rimes, and a dedicated Quality workflow step. These tests compare all 60 rime IPA outputs against the reference matrix and protect the a/oet/oei distinctions.

The matrix is a complete transcription of the current scheme's listed rimes into this chosen broad IPA convention; it is not yet a Ukrainian vowel spelling table, and it does not establish speaker-level phonetic realizations.

Current exact-head Quality run must be checked after the final docs commit. The previously queued run 50167492485 was associated with an earlier head and was superseded by subsequent commits; do not treat a cancelled/superseded run as a pass.


## Python parity adapter added — 2026-12-17

A separate experimental Python package now mirrors the JavaScript Jyutping→IPA adapter:
- python/src/cantonese_ukrainian/ipa.py and package __init__.py;
- python/tests/test_cantonese_ipa.py;
- root canonical LSHK JSON data synchronized into Python package data by scripts/generate-mappings.mjs;
- pyproject package-data declaration extended for cantonese_ukrainian;
- CI wheel assertions and generated-file drift checks extended to include both Cantonese JSON files.

This is intentionally outside the inherited Mandarin zhua package. It provides parity only for syllable parsing and broad IPA conversion, not contextual Han-text G2P or Ukrainian output.

Updated status: JS and Python IPA adapters PARTIAL pending exact-head CI and broader parser review; 60-rime IPA reference DONE_VERIFIED as a documented data table, pending CI; full contextual engine and Ukrainian practical adaptation remain TODO/BLOCKED as previously recorded.


## Separate official-rime and character-table statuses

Both JS and Python adapters now expose rimeStatus and inventoryStatus separately. This prevents two common false inferences: absence from a character list does not invalidate an official scheme rime (e.g. a1), and presence in the character list does not automatically make a rime part of the current scheme (e.g. soei2 with oei). Regression tests cover these cases alongside an unattested tone form (zi5). The token contract now specifies both statuses.


## Engine candidate pin reconciliation — 2026-12-17

Pinned exact current ToJyutping repositories:
- Python 3.2.0, commit a692787e9af65b27310580604b1d69b96b2165be.
- JavaScript 3.1.1, commit d0e1df1eb2c4e0d9002c6d5e26e30fa4141d00b8.
- Both bundle byte-identical trie.txt blob 2f72975ced950786bf97e5edaea5f6f49379fefb and declare BSD-2-Clause at repository/package level.

The inspected README/package metadata does not identify a separate source lineage or data-license statement for the trie. Therefore the engine remains a benchmark candidate, not an accepted redistributed production dependency. PyCantonese 5.0.0 is pinned as an independent Python comparator; its G2P uses HKCanCor/Rime-derived data and current package metadata requires rustling >=0.8.0.

Updated status:
| Work item | Status | Acceptance |
|---|---|---|
| Pin ToJyutping Python/JS candidate versions | DONE_VERIFIED (source inspection) | Exact commits and identical trie blob recorded. |
| Verify bundled trie source/data redistribution provenance | BLOCKED | Obtain explicit data lineage/terms or independently clear the bundled data before shipping. |
| Benchmark ToJyutping against PyCantonese | TODO | Run on adjudicated, held-out, source-linked Cantonese fixtures; publish per-error-class results and abstention/coverage. |
| Select production G2P engine | TODO | Decide only after benchmark, licensing and browser/Python parity evidence. |

The self-reported 99% ToJyutping README figure is not adopted as a project benchmark.


## IPA-first Ukrainian rime adaptation proposal — 2026-12-17

A first complete Ukrainian practical rime proposal now exists for all 60 official LSHK rimes plus separate syllabic nasal cases:
- data/cantonese/ukrainian-rime-proposal.json;
- data/cantonese/ukrainian-onset-proposal.json;
- JS adapter src/cantonese/ukrainian-practical.js;
- Python counterpart python/src/cantonese_ukrainian/ukrainian.py;
- JS and Python tests compare the output for every official rime.

The vowel adaptation is based on the JIPA Ukrainian illustration (Pompino-Marschall, Steriopolo & Żygis 2017): six vowel phonemes /i ɪ ɛ a ɔ u/ and no contrastive vowel length. Proposed mappings: /aː,ɐ/→а; /i/→і; /ɪ/→и; /ɛ,e/→е; /ɔ,o/→о; /u,ʊ/→у; /y/→і, /œ/→е, /ɵ/→и (the last three REVIEW_REQUIRED because Ukrainian lacks corresponding front-rounded categories). Offglides /i̯/ and /u̯/ are proposed as й and у. Codas /p̚ t̚ k̚ m n ŋ/ become п т к м н нг, with /ŋ/ spelling still under review.

The IPA-first adapter consumes onsetIpa and rimeIpa, not Jyutping graphemes. Tone remains metadata and is omitted from orthographic output. Aspirated consonant digraphs п'/т'/к', ц' and кв' remain REVIEW_REQUIRED; they encode aspiration with the owner-selected apostrophe; empirical reader recognition remains to be checked. Syllabicity of m̩/ŋ̍ is retained internally but not represented in the proposed Ukrainian spelling.

Status: complete 60-rime output table PARTIAL (all rows proposed, not validated); JS/Python proposal parity PARTIAL pending exact-head CI; independent Ukrainian phonetic/orthographic review BLOCKED.


## Final verification — corrected implementation head

<badge>Quality run passed</badge>

The corrected implementation head `1f3978ec11dc45dedc5bb3f6e14b0f21dd984aca` passed Quality run [50169971034](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/actions/runs/50169971034), all **5/5 jobs**:
- `verify`: success;
- Python 3.10, 3.11, 3.12 and 3.13: all success.

The verify job passed: dependency installation; canonical data generation and drift checks; clean Python wheel build/install; source distribution content and tests; full Python tests; existing JS unit/integration suite; Cantonese Jyutping/IPA tests; 60-rime matrix tests; IPA-first Ukrainian proposal tests; benchmark corpus validators; acoustic input guards; production bundle build; deterministic generated mappings; conversion benchmark; release constraints; Playwright browser installation and Chromium/WebKit browser regression tests; artifact uploads.

One earlier Python run failed because a stale test expected zi5's rime to be outside the scheme. The implementation correctly reported scheme-listed rime i with an unattested exact syllable+tone form. The test expectation was corrected in the tested head, and the complete final run passed.

The local git clone remained blocked by DNS resolution of github.com; no local command results are claimed. CI is the executed verification evidence.

**Verified scope boundary:** these results verify the standalone Jyutping syllable→IPA adapters, the IPA-first Ukrainian proposal adapter, data generation/packaging and inherited regression gates. They do not verify contextual Han-to-Jyutping G2P, sentence segmentation, speaker-specific surface phonetics, or independent expert/native-reader approval. The repository remains a partial Cantonese prototype, not release-ready.


## Gold-corpus process gate update — 2026-12-18

The Cantonese corpus validator now checks not only repeated source_id values but also required anonymized source.leakage_groups for participant, session, source-document and derivative relationships. A group cannot appear in more than one split. Unknown keys are rejected to keep the executable validator aligned with the schema's closed-record intent. See [gold-corpus gate hardening](./CANTONESE-GOLD-CORPUS-GATE-2026-12-18.md).

This is a metadata/process control, not a linguistic or legal verifier. The curator must supply complete relationship groups; the code cannot discover omitted links or semantic duplicates. No SpiCE records were added. The 10 synthetic tests are not pronunciation evidence.


## Final verification closeout — 2026-12-18

The validator/code implementation commit is dbd5961f00fca641cf5b5e273d1fc37e35ff64ec; this audit closeout is a subsequent documentation-only update. The exact current PR head is recorded in the final GitHub PR state. Exact-head Quality workflow [50245307132](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/actions/runs/50245307132) passed all 5 jobs; exact-head non-gold smoke workflow [50245307056](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/actions/runs/50245307056) passed. This verifies the updated validator, Python package matrix, JS/Python tests, Cantonese adapters and matrix checks, production build, generated-data determinism, release constraints and browser regressions.

The gold-corpus process gate is DONE_VERIFIED as engineering. It still contains zero Cantonese gold records and makes no linguistic judgments. The repository remains a partial research prototype, not release-ready. An experimental end-to-end text path is now implemented; ToJyutping byte-reproducibility is PARTIAL, while independent IPA gold and expert review remain blocked.


## Gold-corpus schema contract correction — 2026-12-18

The corpus JSON Schema now validates the same document envelope consumed by `gold-corpus-template.json` and `validate_gold_corpus.py`: schema version, corpus ID, optional purpose and record array. The per-record schema is defined at `$defs/record`. The harness includes a regression test for this contract. The Python validator remains responsible for cross-record split leakage and annotator/adjudicator identity checks. No gold rows were added. See [the corpus gate update](./CANTONESE-GOLD-CORPUS-GATE-2026-12-18.md). Exact-head CI is pending.


## Corpus schema version strict typing — 2026-12-18

The executable corpus gate now rejects JSON boolean `true` as a schema version. This matters because Python considers `True == 1`; the contract requires the integer 1. The JSON Schema now explicitly specifies `type: integer` and `const: 1`, and a synthetic regression test covers the rejection. Exact-head CI is pending.


## Exact-head verification closeout — 2026-12-18

- Final verified implementation/documentation head at verification time: `43156af7cf0e8dbbe172e34ff0c0e86dce4cf95e`; branch `chore/mirror-chinese-base-2026-12-17`, 174 commits ahead and 0 behind `main` (base `afb3501b9a07be1418713617a8c8b1a1512a37ee`).
- [Quality workflow 50249238526](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/actions/runs/50249238526): **success, 5/5 jobs** on that exact SHA. This includes Python 3.10–3.13, package wheel/sdist checks, Python and JavaScript suites, Cantonese corpus protocol, Jyutping/IPA adapters, 60-rime matrix, IPA-first Ukrainian proposal, benchmark/acoustic validators, production build, generated-data determinism, conversion benchmark, release constraints, and browser regressions.
- [Cantonese G2P smoke workflow 50249238570](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/actions/runs/50249238570): **success** on the same SHA.
- The strict schema-version validator and regression test (12 synthetic corpus-validator tests total) are now `DONE_VERIFIED` as an engineering/process gate. The corpus still has zero real Cantonese gold records; tests do not establish pronunciation accuracy or legal clearance.
- PR #1 remains **open Draft**, mergeable but intentionally unmerged. No release, deployment, dataset import or license change was performed.

### Current Cantonese task ledger

| Work item | Status | Acceptance / evidence still required |
|---|---|---|
| Gold-corpus schema envelope, strict integer version, closed fields, leakage groups and synthetic regressions | DONE_VERIFIED | Quality 50249238526 and G2P smoke 50249238570 on exact SHA; process validation only. |
| Six-fixture ToJyutping/PyCantonese smoke capture and ToJyutping Python/JS parity | DONE_VERIFIED (limited smoke scope) | Smoke workflow; fixtures remain NOT_GOLD and do not establish engine accuracy. |
| Independent SpiCE-derived gold subset | TODO | Rights/ethics-safe selection, two independent qualified audio annotations, adjudication, explicit IPA convention and participant/session/source-lineage split isolation. |
| Full ToJyutping trie lineage | BLOCKED | Upstream file-level source inventory/build recipe and applicable third-party data obligations; repository BSD-2-Clause alone is insufficient to establish trie provenance. |
| Contextual G2P benchmark and production engine selection | TODO | Independent held-out gold; report segmentation, exact-match, candidate recall, tone/coda, coverage, abstention and latency. |
| Ukrainian practical spelling validation | BLOCKED | Independent Cantonese phonetics/Ukrainian orthography review and native-reader evaluation; current mappings remain proposals. |
| Full Cantonese browser/Python text converter | TODO | Contextual Han-to-Jyutping, segmentation, source-span preservation, IPA-first Ukrainian integration and cross-runtime/browser parity. Current copied application remains Mandarin-specific. |
| Merge/release/deployment | DEFERRED | PR remains Draft; no production release until linguistic, data-rights and runtime gates are met. |

The repository remains a **partial research prototype**, not a release-ready Cantonese converter. Green CI establishes engineering integrity only; it does not close linguistic, corpus, licensing or product-integration blockers.


## Executable Jyutping → IPA → Ukrainian syllable bridge — 2026-12-18

Implemented an explicit syllable-level bridge in both runtimes:
- JavaScript export: `transcribeJyutpingSyllable()` in `src/cantonese/ukrainian-practical.js`.
- Python export: `transcribe_jyutping_syllable()` from `cantonese_ukrainian`.

The bridge calls the structural Jyutping/IPA adapter first and passes only IPA onset/rime plus separate lexical-tone metadata to the Ukrainian practical adapter. It returns the full IPA token and a nested Ukrainian proposal result. Unsupported IPA remains `UNSUPPORTED`; mapping statuses remain `PROPOSED` or `REVIEW_REQUIRED`. No Han-text G2P, segmentation, source spans or linguistic gold were added.

### Ledger update

| ID | Task | Status | Acceptance / evidence |
|---|---|---|---|
| YUE-008 | Connect Jyutping parser/IPA adapter to Ukrainian proposal in JS and Python | DONE_VERIFIED (syllable-level only) | Exact-head Quality run 50251730164 passed 5/5 jobs, including Python 3.10–3.13, Python/JS suites, Cantonese adapters, 60-rime checks, build, generated-data determinism, release checks and browser regressions. Smoke run 50251730077 passed. |
| YUE-006 | Full contextual Han-text converter and runtime integration | TODO | Still requires an accepted contextual Han-to-Jyutping engine, segmentation, source-span preservation, sentence-level conversion, browser UI and cross-runtime parity. |

Regression examples include `zi1 → tsi55 → ці` and explicit `UNSUPPORTED` for the structurally parseable but unmapped `soei2` IPA rime. These tests verify adapter wiring and status propagation, not correctness of the proposed Ukrainian spelling.

### Exact-head verification

- Branch: `chore/mirror-chinese-base-2026-12-17`; verified code/documentation head: `e8f83775ea2b6d0b9d7484f6085093ddac6d25c3`.
- [Quality #144](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/actions/runs/50251730164): **success, 5/5 jobs**.
- [G2P smoke #47](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/actions/runs/50251730077): **success**.
- At this point the branch was 184 commits ahead and 0 behind `main` (base `afb3501b9a07be1418713617a8c8b1a1512a37ee`).
- PR #1 remains open Draft and unmerged. No release, deployment, dataset import or license change.

The repository remains a partial research prototype, not a release-ready or full end-to-end Cantonese converter. Independent gold annotation, complete ToJyutping trie lineage, engine selection and Ukrainian expert/native-reader review remain open.


## Exact-head verification closeout — 2026-12-18 (documentation HEAD 84d844e)

- Branch: `chore/mirror-chinese-base-2026-12-17`; PR #1 remains open Draft, mergeable and intentionally unmerged.
- The implementation plus prior documentation HEAD `84d844ef559da092c21f502ae02cf0982a9e5703` compares to `main` at `afb3501b9a07be1418713617a8c8b1a1512a37ee` as **188 commits ahead, 0 behind**.
- [Quality workflow #145](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/actions/runs/50252080762): **success, 5/5 jobs**, on exact SHA `84d844ef559da092c21f502ae02cf0982a9e5703`. The verify job completed package wheel/sdist checks, Python tests, corpus protocol validation, JS tests, Jyutping/IPA and 60-rime checks, IPA-first proposal tests, benchmark/acoustic validators, production build, generated-data determinism, conversion benchmark, release constraints, browser installation and browser regression tests. Python matrix jobs passed on 3.10, 3.11, 3.12 and 3.13.
- [Cantonese G2P smoke #48](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/actions/runs/50252080885): **success** on the same SHA.
- This closeout records engineering verification only. Six smoke fixtures remain `NOT_GOLD`; the gold corpus has zero real Cantonese gold records. The syllable bridge is not contextual Han-text G2P and does not validate the proposed Ukrainian spellings.
- Current task ledger remains: corpus process/schema gate and syllable-level Jyutping→IPA→Ukrainian bridge `DONE_VERIFIED`; independent SpiCE annotation and contextual G2P benchmark `TODO`; complete ToJyutping trie lineage and Ukrainian expert/native-reader validation `BLOCKED`; full contextual browser/Python text converter `TODO`; merge/release/deployment `DEFERRED`.
- No dataset/audio was imported, no third-party dictionary was redistributed, and no merge, release or deployment was performed.

The documentation update itself changes the branch SHA. Re-run and inspect Quality plus G2P smoke on the resulting final documentation HEAD before treating that new SHA as fully verified.


## 60-rime end-to-end IPA-first bridge regression — 2026-12-18

The JavaScript and Python integration suites now exercise every row in the existing 60-rime reference matrix through the combined Jyutping → IPA → Ukrainian syllable bridge, rather than validating the IPA and Ukrainian mapping layers only in separate tests. For each existing row, the regression asserts that the bridge's IPA equals the existing Jyutping→IPA adapter output and that its Ukrainian proposal equals the matrix's current proposal. This adds integration coverage only; it does not add or alter phonetic reference data, establish gold labels, or validate Ukrainian spelling with independent readers.

- Task YUE-009 — 60-rime cross-runtime bridge integration coverage: **DONE_VERIFIED**.
- [Quality workflow #149](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/actions/runs/50254367785): **success, 5/5 jobs**, exact tested code HEAD `d064e504de8005e1ec7b9235c35e6b93e362452f`. Python package tests passed on 3.10, 3.11, 3.12 and 3.13. The main verify job passed generated-data determinism, clean wheel/sdist checks, Python and JavaScript suites, corpus protocol, Jyutping/IPA adapters, full 60-rime matrix, IPA-first bridge, benchmark/acoustic validators, production build, conversion benchmark, release constraints and browser regression tests.
- [Cantonese G2P smoke #52](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/actions/runs/50254367835): **success**.
- The branch remains `chore/mirror-chinese-base-2026-12-17`; PR #1 remains open Draft and unmerged. No merge, release, deployment, corpus import or licensing change was made.
- Existing blockers are unchanged: no independently annotated Cantonese gold corpus; contextual Han-text G2P, segmentation and source-span pipeline remain unimplemented; full ToJyutping trie provenance remains unresolved; Ukrainian proposal still requires expert/native-reader validation. The 60-rime integration suite verifies adapter consistency, not those linguistic acceptance criteria.

The above exact-head CI evidence applies to code HEAD `d064e504...`; any subsequent documentation-only commit must receive its own exact-HEAD CI verification before that new SHA is called fully verified.


## Full LSHK character-table Jyutping inventory IPA parser coverage — 2026-12-18

The JavaScript and Python adapter suites now iterate over all 2,336 forms in the existing LSHK-attested Jyutping character-table inventory. For every form, tests verify normalization, the inventory provenance tag, a supported typed tone contour, a non-empty segmental IPA representation, and the complete IPA serialization. This is structural/parser coverage only: it does not add pronunciations, establish independent phonetic gold labels, or claim Ukrainian orthography validation.

- Task YUE-010 — exhaustive parser coverage for the existing 2,336-form LSHK inventory: **DONE_VERIFIED**.
- [Quality workflow #151](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/actions/runs/50266001397): **success, 5/5 jobs**, exact tested code HEAD `88616c1685e93b530eef0a07e60b3c3f447a3e65`. Main `verify` passed generated-data determinism, clean wheel/sdist checks, Python and JavaScript tests, corpus protocol, Jyutping/IPA adapters including all 2,336 forms, full LSHK rime/IPA matrix, IPA-first Ukrainian adapter, benchmark/acoustic validators, production build, conversion benchmark, release constraints and browser regression tests. Python package matrix passed on 3.10, 3.11, 3.12 and 3.13.
- [Cantonese G2P smoke #54](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/actions/runs/50266001090): **success**.
- The branch remains `chore/mirror-chinese-base-2026-12-17`; PR #1 remains open Draft and unmerged. No merge, release, deployment, dataset import or licensing change was made.
- Remaining acceptance blockers: independently annotated Cantonese gold corpus and expert review; contextual Han-text G2P with segmentation/source spans; verified full ToJyutping trie provenance; Ukrainian expert/native-reader validation. These are not satisfied by inventory parser coverage.



## Exhaustive LSHK Jyutping inventory parser coverage — 2026-12-18

The JavaScript and Python adapter test suites now iterate over every one of the 2,336 existing forms in the pinned LSHK character-table inventory. Each form is checked for normalization, the expected LSHK attestation status, a supported typed tone contour, a non-empty segmental IPA value and consistent IPA serialization. This is exhaustive structural/parser regression coverage for the inventory snapshot; it is not independent phonetic annotation, a claim that every character has one context-free reading, or validation of the proposed Ukrainian spelling.

- YUE-010 — exhaustive parser coverage for all 2,336 LSHK-attested forms: **DONE_VERIFIED**.
- Exact tested code HEAD: `88616c1685e93b530eef0a07e60b3c3f447a3e65`.
- [Quality workflow #151](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/actions/runs/50266001397): **success, 5/5 jobs**. The verify job passed generated-data determinism, clean wheel/sdist checks, Python and JavaScript suites, corpus protocol, all 2,336 Jyutping/IPA parser cases, the LSHK rime/IPA matrix, the IPA-first Ukrainian syllable adapter, benchmark/acoustic validators, production build, conversion benchmark, release constraints and browser regression tests. Python package jobs passed on 3.10, 3.11, 3.12 and 3.13.
- [Cantonese G2P smoke #54](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/actions/runs/50266001090): **success**.
- Current branch head at this audit refresh: `5462de29d1eee455826f077f5c4d6f30cdac9184`; PR #1 is open Draft, 201 commits ahead and 0 behind `main`. A subsequent documentation-only audit update requires its own exact-head CI check.

### Remaining acceptance gates

| Work item | Status | Acceptance evidence still required |
|---|---|---|
| Independent Cantonese gold corpus | TODO | Rights-cleared, context-preserving subset; two independent qualified audio annotations; documented adjudication; explicit IPA convention; participant/session/source-lineage split isolation. |
| Complete ToJyutping trie provenance | BLOCKED | Upstream file-level source inventory, reproducible build recipe and applicable third-party data obligations. The repository BSD-2-Clause notice alone does not establish data rights. |
| Contextual Han-to-Jyutping G2P and production selection | TODO | Independent held-out gold; measured segmentation, exact-match, candidate recall, tone/coda, coverage, abstention and latency; no selection based on six NOT_GOLD smoke fixtures. |
| Full browser/Python Cantonese text conversion | TODO | Accepted contextual G2P, segmentation, source-span preservation, sentence-level IPA-first conversion, UI integration and cross-runtime/browser parity. The inherited application runtime remains Mandarin-specific. |
| Ukrainian practical transcription validation | BLOCKED | Independent Cantonese phonetics and Ukrainian orthography review plus native-reader evaluation; aspiration and several vowel/rime conventions remain review-required. |
| Merge, release and deployment | DEFERRED | Keep PR #1 Draft until data-rights, linguistic, product-integration and review gates are met. |

**Readiness decision:** engineering-verified partial research prototype only. The successful CI establishes reproducible package/build/test integrity and adapter consistency; it does not establish contextual Cantonese text conversion, pronunciation accuracy, independent gold, redistribution rights for the trie, or acceptance of the Ukrainian orthography. No audio/corpus data were imported, no third-party trie was redistributed, and no merge, release or deployment was performed.



## Final exact-head verification closeout — 2026-12-18

- Audited branch head: `32d27f309900de8ea242f837d6af479febeb3d2a`; default branch `main` is `afb3501b9a07be1418713617a8c8b1a1512a37ee`. Compare: **202 commits ahead, 0 behind**, 183 changed files.
- [Quality workflow #155](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/actions/runs/50268695600): **success, 5/5 jobs** on exact SHA `32d27f309900de8ea242f837d6af479febeb3d2a`. The main `verify` job completed the clean Python wheel install, sdist tests/fixtures check, Python tests, corpus protocol, JavaScript unit/integration tests, Cantonese Jyutping/IPA adapter tests, complete LSHK rime/IPA matrix, IPA-first Ukrainian bridge tests, benchmark/acoustic guards, production build, deterministic generated data, conversion benchmark, release constraints, browser installation and browser regression tests. Python package matrix passed on 3.10, 3.11, 3.12 and 3.13.
- [Cantonese G2P smoke #55](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/actions/runs/50268695625): **success** on the same exact SHA. This remains a six-fixture NOT_GOLD smoke/parity test, not an accuracy benchmark.
- Quality artifacts include the built Python distributions and browser visual-QA evidence. They are CI artifacts, not a public release.
- YUE-010 — structural parser coverage of all 2,336 LSHK-attested forms in both JS and Python — is `DONE_VERIFIED`; Quality #151 passed on code HEAD `88616c1685e93b530eef0a07e60b3c3f447a3e65`, and the latest exact-head run #155 also passed.
- PR #1 remains **open Draft**, mergeable and unmerged; it contains 202 commits and 183 changed files. The preserved `research/gold-corpus-leakage-groups-2026-12-18` branch is an ancestor of the PR branch (PR branch 45 commits ahead, 0 behind); it was not deleted or rewritten. No review threads or additional PRs were found.
- No merge, release, deployment, external corpus import, audio import, third-party trie redistribution or license change was performed. Local tests are not claimed; the earlier local clone attempt was blocked by DNS, so GitHub Actions is the authoritative verification.

### Final ledger and readiness

| Work item | Status | Acceptance still outstanding |
|---|---|---|
| Corpus schema, strict typing, closed fields, leakage-group controls and synthetic tests | DONE_VERIFIED (process gate only) | Independent real gold records. |
| Six-fixture ToJyutping/PyCantonese smoke and JS/Python parity | DONE_VERIFIED (NOT_GOLD scope only) | Independent accuracy evaluation. |
| Jyutping → IPA → Ukrainian syllable bridge and 60-rime integration | DONE_VERIFIED (syllable-level proposal) | Independent linguistic validation. |
| All 2,336 LSHK inventory forms structurally parsed in JS/Python | DONE_VERIFIED | Does not establish independent phonetic truth. |
| Independent SpiCE-derived gold subset | TODO | Rights/ethics-safe subset, two independent qualified annotations, adjudication and leakage-safe splits. |
| Complete ToJyutping trie data lineage | PARTIAL | Rime source file, commit, CC BY 4.0 terms, frequency selection and OpenCC conversion are traced; exact trie serializer and OpenCC version remain unavailable. |
| Contextual G2P benchmark and production engine selection | TODO | Independent held-out gold and segmentation, tone/coda, candidate, coverage, abstention and latency metrics. |
| Full browser/Python Cantonese text converter | DONE_VERIFIED (experimental scope) | Contextual Han-to-Jyutping, per-code-point spans, candidate readings, IPA-first Ukrainian proposal and browser/Python APIs are implemented. Lexical word segmentation and complete cross-runtime parity remain TODO/PARTIAL. |
| Ukrainian practical spelling validation | BLOCKED | Independent Cantonese phonetics/Ukrainian orthography review and native-reader evaluation. |
| Merge/release/deployment | DEFERRED | Reassess only after research, licensing and product acceptance gates pass. |

**Readiness decision:** partial, engineering-verified Cantonese research prototype with an experimental end-to-end text path; not release-ready. Green CI verifies engineering reproducibility and adapter consistency, not linguistic accuracy, dataset rights or Ukrainian user acceptance.


## Text-converter integration pass — 2026-12-18

- Added a separate Cantonese browser page at `cantonese.html`; the inherited Mandarin home page remains separate and its three Mandarin output methods were not repurposed.
- Added `transcribeCantoneseText()` in `src/cantonese/text-converter.js`: ToJyutping JS 3.1.1 candidate resolution → repository Jyutping parser → IPA → Ukrainian proposal. Per-code-point spans, candidate lists, multi-syllabic character readings, punctuation passthrough, unknown-character preservation and unsupported statuses are retained.
- Added Python `transcribe_cantonese_text()` using ToJyutping 3.2.0 and the same local downstream IPA/Ukrainian adapters.
- Added JS/Python tests and browser regression test; final status awaits GitHub Actions on the candidate commit.
- The output is syllable-spaced and does not assert word segmentation. JS and Python ToJyutping package versions differ; cross-runtime engine-output parity must be checked and version alignment remains open.
- ToJyutping trie lineage now traced to Rime Cantonese dictionary commit `5b6d334a878af8cdb180bb48408fae7cf839da1c` (CC BY 4.0) and OpenCC traditional/simplified conversion, but the exact trie encoder/OpenCC version are not recoverable from current upstream source. Mark provenance `PARTIAL`, not complete.
- Added an IPA-specific benchmark protocol with an empty gold template, leakage/independent-annotation validator, segmental PER, exact syllable accuracy, tone accuracy and coverage scorer. It correctly refuses accuracy scoring when there are no adjudicated IPA gold records.

## Cantonese end-to-end and IPA benchmark closeout — 2026-12-18

Code head verified before this documentation update: `ac22d716f52e8eb66737fb8eef1fd41aeb6445a8`.
- Quality CI [run 50276355831](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/actions/runs/50276355831): **success, 5/5 jobs**, exact head above. Python 3.10, 3.11, 3.12 and 3.13 all pass. Clean wheel install, sdist install/tests, JS unit/integration, Python package tests, corpus/benchmark validators, Cantonese Jyutping/IPA adapter tests, full LSHK rime/IPA matrix, IPA-first Ukrainian adapter, full-text converter tests, build, browser regressions, visual-QA upload and release constraints all passed.
- Browser regression suite: **67 passed, 1 skipped**. The new Cantonese page conversion, clear/punctuation behavior and 320px no-overflow check passed. The single skip is an existing intentionally skipped visual test.
- G2P smoke [run 50276355698](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/actions/runs/50276355698): **success** on the same head. It remains a six-fixture NOT_GOLD smoke/parity test, not an accuracy benchmark.
- Release check: security and required-file checks passed; production `dist` was **912,402 bytes** against the 2,000,000-byte limit. Production source maps are disabled to keep deployable output below the existing budget; source remains versioned in Git.
- This pointer records the exact code/validator head and its successful Quality/G2P checks. The final pointer commit itself is also subjected to the same CI gates.

### Task ledger

| ID | Work item | Status | Evidence / remaining acceptance |
|---|---|---|---|
| YUE-011 | ToJyutping source-data lineage and license audit | PARTIAL | Historical pre-trie `preprocess.py` is recovered; Rime dictionary source commit and CC BY 4.0 license are pinned; frequency selection and OpenCC t2s transform are documented. The exact trie encoder and historical OpenCC package version are absent, so byte-for-byte trie reproduction is not yet verified. |
| YUE-012 | Contextual Cantonese text → Jyutping → IPA → Ukrainian proposal | DONE_VERIFIED (experimental scope) | Separate browser page and Python API; source code-point/UTF-16 spans, candidate readings, multi-syllable character readings, punctuation, unknown-character preservation, typed segmental IPA and lexical-tone arrays, Ukrainian statuses/abstention. Quality # run above. |
| YUE-013 | Independent Cantonese → IPA benchmark research and scoring protocol | DONE_VERIFIED (protocol only) | Source comparison, empty gold template, two-annotator/adjudication/leakage validator, segmental PER, exact syllable accuracy, tone accuracy and coverage scorer. No gold records have been admitted; no engine accuracy is claimed. |
| YUE-014 | Ukrainian practical transcription mapping | PARTIAL | IPA-first adapter is wired into the text runtime. Mapping rows remain PROPOSED/REVIEW_REQUIRED; independent Cantonese phonetics/Ukrainian orthography review and native-reader evaluation are still required. |
| YUE-015 | Browser/Python ToJyutping parity | PARTIAL | Shared smoke fixture `咁啱 → gam3 ngaam1` passes. Browser pins JS 3.1.1; Python pins 3.2.0. Full dictionary/corpus parity is not established. |
| YUE-016 | Lexical word segmentation and sentence-level prosody | TODO | Current output is syllable-spaced; no validated lexical word boundaries, tone-sandhi model or phrase prosody are asserted. |
| YUE-017 | Independent IPA gold acquisition and accuracy benchmark | BLOCKED | HKCAC access/rights are unresolved; CJKI requires paid licensing; CUSYL is paid and its IPA label format is unverified; SpiCE's existing phone tier is not independent gold. Requires rights-cleared material plus two qualified annotators and adjudication. |
| YUE-018 | Production release / merge / deployment | DEFERRED | Prototype is engineering-verified but not linguistically validated or product-approved. PR #1 remains Draft; no merge, release or deployment was performed. |

### Benchmark findings

- `xjyutping 1.5.2` reports 95.6% character accuracy on held-out HKCanCor (97.9% excluding sentence-final particles/interjections), 97.5% on CantoMap particles, and 95.3% human judgments on disagreement cases in fresh speech sentences; its ToJyutping 3.2.0 baseline is reported at 92.6%/96.1%, 83.0% and 60.7% respectively. These are maintainer-reported Jyutping results, not IPA accuracy and not independently reproduced here.
- `yue-g2p-benchmark` provides contextual Jyutping component scoring (onset/nucleus/coda/tone), not IPA gold. Its README warns about a model artifact with a reported backdoor; the model was not downloaded or executed.
- Direct IPA candidates: HKCAC (~170k characters, historical orthographic + IPA transcription, access/copyright constraints); CJKI Yue Phonetic Database (large licensed IPA/SAMPA-capable lexicon); CUSYL (~1,800 pitch-marked syllables/7,200 tokens, paid, IPA labels not confirmed).
- PyCantonese `g2p()` is an independent implementation baseline, not ground truth. SpiCE CC BY 4.0 audio is useful for reannotation, but its existing Cantonese phone tier was force-aligned from PyCantonese-derived pronunciations and not manually corrected.

**Readiness:** partial engineering-verified Cantonese research prototype. The text path is now executable end-to-end, but full ToJyutping build reproducibility, word segmentation, independent IPA gold, Ukrainian expert review and product licensing remain unresolved. Not release-ready.


## Continuation closeout — candidate selection and benchmark hardening (2026-12-18)

Starting code HEAD: `1cc0e59b5e87e3ce9c3ccd8df0461a4424ecc0bc`. Implementation remained on the existing PR #1 branch `chore/mirror-chinese-base-2026-12-17`; no default-branch changes, merge, release or deployment were made.

### Verified changes

- Added `selectionPolicy` to both JS and Python text API results (including empty input), explicitly distinguishing ToJyutping's primary engine candidate from adjudicated pronunciation. Added the corresponding UI disclosure and removed misleading "context-selected" phrasing.
- Updated the IPA result label to describe the project's own Matthews & Yip-based IPA adapter, not PyCantonese as the runtime implementation.
- Added cross-runtime regression coverage for `上堂終於講到分數`: the engine-primary reading for `分` is `fan1`, while `fan6` remains visible as an alternative. This fixture is NOT_GOLD and asserts engine behavior only.
- Inspected the actual six-fixture smoke artifact: JS 3.1.1 and Python 3.2.0 ToJyutping readings/candidate lists agree on all six fixed fixtures. This upgrades the narrow smoke-parity evidence, not full dictionary parity or pronunciation accuracy.
- Hardened the IPA benchmark scorer so malformed prediction rows and non-string IPA/tone fields fail with clear `ValueError` messages rather than raw `AttributeError`/`TypeError`. Regression tests first reproduced the malformed-input failures, then passed after the fix.
- Corrected benchmark documentation to state that ToJyutping supplies primary/candidate Jyutping, the repository owns the downstream IPA adapter, and PyCantonese is an external comparison baseline.

### Exact-head verification

- Quality CI [run #170](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/actions/runs/50286603266): success, all five jobs, exact HEAD `c78948e2ea2b89fc0ae7b5837029d9f31b745d7d`. This includes Python 3.10–3.13, wheel/sdist checks, JS/Python tests, benchmark validator/scorer tests, build/release checks and browser tests.
- G2P smoke [run #73](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/actions/runs/50286603261): success on `c78948e2...`; its six fixtures remain NOT_GOLD.
- Quality CI [run #173](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/actions/runs/50287527743): success, all five jobs, exact HEAD `04093c3db3b2aca65bc263b87f41d68b812eb787`, including the new JS/Python phrase-candidate regression tests and browser suite.
- G2P smoke [run #76](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/actions/runs/50287527852): success on `04093c3d...`.

### Reconciled task ledger

| ID | Work item | Status | Remaining acceptance |
|---|---|---|---|
| YUE-011 | ToJyutping source-data lineage | PARTIAL | Rime source commit/blob, CC BY 4.0, historical frequency selection and OpenCC t2s step are traced. Exact serializer/build recipe and historical OpenCC version still lack byte-for-byte reproduction. |
| YUE-012 | Browser/Python Han → Jyutping candidates → IPA → Ukrainian proposal | DONE_VERIFIED (experimental scope) | API/UI preserve per-character spans, candidates, multi-syllable characters, IPA-first adaptation, uncertainty and unsupported states. Primary reading is explicitly not adjudicated; lexical word segmentation remains outside scope. |
| YUE-013 | IPA benchmark protocol/scorer | DONE_VERIFIED (protocol only) | Validator, adjudication/leakage gates, segmental PER, exact syllable accuracy, tone accuracy, coverage and malformed-prediction guards are tested. Gold corpus remains empty; no IPA accuracy score exists. |
| YUE-014 | Ukrainian practical spelling | PARTIAL | IPA-first bridge is executable; mapping remains PROPOSED/REVIEW_REQUIRED pending independent Cantonese phonetic, Ukrainian orthographic and native-reader validation. |
| YUE-015 | JS/Python ToJyutping parity | DONE_VERIFIED (six NOT_GOLD smoke fixtures only) | Full dictionary/corpus parity remains unverified; JS 3.1.1 and Python 3.2.0 are different package releases. |
| YUE-016 | Lexical segmentation and sentence prosody | BLOCKED | No rights-cleared, dual-runtime-compatible segmenter has been selected; PyCantonese is a research comparator with mixed-source training data. Acceptance requires licensed model/data, word offsets, JS/Python parity, and separately evidenced tone-sandhi/prosody behavior. |
| YUE-017 | Independent IPA gold and accuracy benchmark | BLOCKED | Requires rights-cleared audio/transcripts, two qualified independent annotators, adjudication, explicit convention and leakage-safe splits. |
| YUE-018 | Merge/release/deployment | DEFERRED | PR #1 remains Draft; linguistic, data-rights and product acceptance gates are not met. |

**Readiness:** partial, engineering-verified research prototype; not release-ready. CI proves software/build integrity and narrow smoke parity, not independent pronunciation accuracy, full segmentation, licensing clearance or Ukrainian orthographic acceptance.


## Final exact-head closeout after localized uncertainty disclosure — 2026-12-18

- Final implementation HEAD before this documentation update: `02695075516ba57c08efcc5350a885a642b2c9a7`.
- Quality CI [run #178](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/actions/runs/50288860657): **success, all 5 jobs**, exact HEAD above. This includes Python 3.10–3.13, wheel/sdist reproducibility, package tests, JavaScript integration, Cantonese IPA scorer/validator, generated-data determinism, production build/release checks and browser regression tests. Browser regression now asserts that the selection/segmentation caveat is visible in Ukrainian.
- G2P smoke [run #81](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/actions/runs/50288860674): **success**, same exact HEAD. Six fixtures remain NOT_GOLD.
- On the six-fixture artifact (25 aligned character rows), ToJyutping JS/Python agree 25/25; PyCantonese/ToJyutping agree 24/25 after character alignment. The single difference is `分: fan1/fan6` in `分數`. This is differential smoke agreement only, not an accuracy score or adjudication.
- The API now returns `selectionPolicy` and `segmentation`; the browser renders a Ukrainian disclosure that the primary ToJyutping reading is not an independent gold label and word boundaries are not asserted.
- The scorer rejects malformed prediction objects and non-string IPA/scalar tone types with clear errors. Its synthetic tests pass; the adjudicated IPA gold template remains empty.

### Final task ledger

| ID | Work item | Status | Acceptance still outstanding |
|---|---|---|---|
| YUE-011 | ToJyutping data/source lineage | PARTIAL | Rime source and CC BY 4.0 lineage plus historical frequency/OpenCC transform traced; exact original encoder/build recipe and historical OpenCC version not byte-reproduced. |
| YUE-012 | Experimental browser/Python text path | DONE_VERIFIED (experimental scope) | Executable ToJyutping primary/candidates → local Jyutping parser → typed IPA → Ukrainian proposal; source spans, unknowns, alternatives and uncertainty are preserved. It is not a validated lexical segmenter or adjudicated G2P. |
| YUE-013 | IPA benchmark protocol and scorer | DONE_VERIFIED (protocol only) | Validation, adjudication/leakage gates, segmental PER, exact syllable accuracy, tone accuracy, coverage and malformed-input tests pass. No gold records and no IPA accuracy result. |
| YUE-014 | Ukrainian practical adaptation | PARTIAL | IPA-first runtime exists; independent phonetic/orthographic expert review and native-reader evaluation remain required. |
| YUE-015 | JS/Python engine parity | DONE_VERIFIED (six NOT_GOLD smoke fixtures only) | Full dictionary/corpus parity is unverified; versions remain JS 3.1.1 and Python 3.2.0. |
| YUE-016 | Lexical word segmentation and sentence prosody | BLOCKED | Requires a rights-cleared, dual-runtime-compatible segmenter with source spans and separate tone-sandhi/prosody evidence. PyCantonese is a comparison baseline, not yet a licensed product dependency. |
| YUE-017 | Independent IPA gold and accuracy benchmark | BLOCKED | Requires rights-cleared speech/text, two qualified independent annotators, adjudication, explicit convention and leakage-safe splits. |
| YUE-018 | Merge/release/deployment | DEFERRED | PR #1 remains Draft; linguistic, licensing and product acceptance gates are not satisfied. |

**Final readiness:** partial, engineering-verified research prototype; not release-ready. No accuracy, independent gold, full word segmentation, expert-validated Ukrainian spelling, or complete trie rebuild is claimed. No merge, release, deployment, corpus import or third-party trie redistribution occurred.

## Exact-head continuation closeout — 2026-12-18

- Verified code/documentation starting HEAD: fe29ee5ff34b341085b353937dc9985b0d222d00; active branch: chore/mirror-chinese-base-2026-12-17; base main: afb3501b9a07be1418713617a8c8b1a1512a37ee. The PR branch is 243 commits ahead and 0 behind main.
- Exact-head Quality CI [run #181](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/actions/runs/50289369272): **success, all 5 jobs** on fe29ee5ff34b341085b353937dc9985b0d222d00. The verify job completed dependency installation, deterministic generated-data checks, clean wheel/sdist builds and installs, Python tests, corpus/benchmark validators, JS tests, Cantonese IPA/rime/Ukrainian/text tests, production build, benchmark, release checks and browser regressions. Python 3.10, 3.11, 3.12 and 3.13 each report **32 passed**; browser regressions report **67 passed, 1 skipped**.
- Exact-head G2P smoke [run #84](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/actions/runs/50289369265): **success** on the same SHA. This is still six fixed NOT_GOLD fixtures / 25 aligned character rows, not an accuracy benchmark.
- PR #1 remains open Draft and unmerged. It is the only open/recent PR found; no review comments were present. The preserved feat/cantonese-end-to-end-benchmark-2026-12-18 and research/gold-corpus-leakage-groups-2026-12-18 branches remain ancestors of the active PR branch (30 and 86 commits behind it respectively); neither was deleted or rewritten.
- The latest source-history re-audit found two post-replacement upstream trie-data updates (2024-08-16 and 2024-09-24) with no source snapshots or generator. This strengthens the reason to keep YUE-011 PARTIAL and not redistribute the trie.
- No local test run is claimed; GitHub Actions is the available authoritative verification. This continuation changes documentation/provenance statements only; no runtime code or data were modified.

### Reconciled Cantonese task ledger

| ID | Work item | Status | Remaining acceptance |
|---|---|---|---|
| YUE-011 | ToJyutping source-data lineage and reproducible build | PARTIAL | Initial pre-trie Rime/OpenCC pipeline is traced; later trie-data updates lack source snapshots and generator. Need current trie source inventory, exact build inputs/encoder/OpenCC version, byte-identical rebuild, and file-level license review. |
| YUE-012 | Experimental browser/Python Han → Jyutping candidates → IPA → Ukrainian path | DONE_VERIFIED (experimental scope) | Runtime, source spans, candidates, IPA-first adaptation, uncertainty and abstention are implemented and CI-tested. Primary reading is not adjudicated; lexical word segmentation/prosody is not claimed. |
| YUE-013 | IPA benchmark protocol/scorer | DONE_VERIFIED (protocol only) | Validator, adjudication/leakage gates, segmental PER, exact syllable accuracy, tone accuracy, coverage and malformed-input guards are tested. Gold corpus remains empty; no IPA accuracy score exists. |
| YUE-014 | Ukrainian practical spelling | PARTIAL | IPA-first runtime is wired; independent Cantonese phonetics/Ukrainian orthography review and native-reader evaluation are still required. |
| YUE-015 | JS/Python ToJyutping parity | DONE_VERIFIED (six NOT_GOLD smoke fixtures only) | 25 aligned rows match in the fixed smoke artifact; full dictionary/corpus parity is not established. JS 3.1.1 and Python 3.2.0 are separate release lines. |
| YUE-016 | Lexical word segmentation and sentence prosody | PARTIAL | PyCantonese 4.2.0 + Rustling 0.8.0 is a plausible matched-WASM candidate with source offsets, but is not integrated: ~41.2 MB + 1.7 MB wheels plus Pyodide, and the current offline CSP blocks remote loading. Need a product decision on local bundling vs network/CSP changes, actual browser install and Python/browser parity tests, and file-level license review. Sentence prosody/tone sandhi remains unresolved. |
| YUE-017 | Independent IPA gold and accuracy benchmark | BLOCKED | Requires rights-cleared speech/text, two qualified independent annotators, adjudication, explicit IPA convention, and leakage-safe speaker/session/source splits. |
| YUE-018 | Merge/release/deployment | DEFERRED | PR #1 remains Draft; linguistic, data-rights and product acceptance gates are not met. |

**Readiness:** partial, engineering-verified research prototype; not release-ready. The green CI establishes software/build/test integrity and limited smoke parity, not independent pronunciation accuracy, complete trie provenance, lexical segmentation, expert-validated Ukrainian spelling, or legal clearance for third-party data.
### YUE-016 follow-up — segmentation candidate and product constraint

PyCantonese 4.2.0 exposes `segment(text, offsets=True)` and has a matching published WASM wheel pair with Rustling 0.8.0 for Emscripten 4.0.9. The model is trained on HKCanCor/Rime (supervised) and Common Voice/CTCPC (unsupervised refinement). This is a credible candidate, not a verified project integration.

The cost is not hypothetical: the PyCantonese wheel is 41,244,134 bytes, the Rustling wheel is 1,694,642 bytes, and the model file is 34,037,187 bytes. The current Cantonese page blocks remote scripts and all network connections through CSP (`script-src 'self'`, `connect-src 'none'`). A network-loaded Pyodide option would change the offline/privacy contract; a local option would add roughly 43 MB of wheels plus the Pyodide runtime. No such change was made without a product decision.

YUE-016 is therefore **PARTIAL**, not DONE_VERIFIED. Its remaining acceptance is: choose and document the payload/network policy; pin a matched Pyodide/PyCantonese/Rustling set; verify browser installation and Python/browser source-offset parity; measure cold-load size/latency; complete the model/data license inventory; and handle sentence prosody/tone sandhi as a separate evidence-backed work item.
## Final continuation verification — 2026-12-18

- Code/documentation head immediately before this final handoff refresh: `c4f9a59d49d92e30ff628f1ce8082a06a18bf5e5`; branch `chore/mirror-chinese-base-2026-12-17`; base `main` at `afb3501b9a07be1418713617a8c8b1a1512a37ee`; 246 commits ahead, 0 behind.
- Exact-head [Quality CI #184](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/actions/runs/50294097112) succeeded with **5/5 jobs**. Python 3.10, 3.11, 3.12 and 3.13 each passed 32 tests; browser regressions passed 67 with 1 skipped; the run also completed wheel/sdist builds, generated-data determinism, JS/Python suites, Cantonese adapters, benchmark/corpus validators, production build and release checks.
- Exact-head [Cantonese G2P smoke #87](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/actions/runs/50294097167) succeeded on the same SHA. Its six fixed fixtures remain NOT_GOLD; 25 aligned rows are smoke parity only.
- PR #1 title/body were refreshed to remove stale claims that the text converter and source spans were unfinished. PR #1 remains open Draft and unmerged. The active branch is the only open/recent PR branch; no review comments were found. The previously identified feature and research branches remain preserved.
- This final handoff refresh is documentation-only. No runtime code, data, CSP, dependencies, external network behavior, corpus imports, license selection, merge, release or deployment was changed.

### Final task ledger

| ID | Status | Genuine remaining acceptance |
|---|---|---|
| YUE-011 — ToJyutping current-trie provenance | PARTIAL | Initial Rime/OpenCC pre-trie path traced; later trie updates lack source snapshots/generator. Need current file-level inventory, exact build inputs/encoder/OpenCC version, byte-identical rebuild and data-rights review. Do not redistribute trie. |
| YUE-012 — Experimental Han → Jyutping candidates → IPA → Ukrainian path | DONE_VERIFIED (experimental scope) | Browser/Python APIs, source spans, candidates, IPA-first adaptation, unsupported states and abstention are implemented and CI-tested. No gold G2P or word-level accuracy claim. |
| YUE-013 — IPA benchmark protocol/scorer | DONE_VERIFIED (protocol only) | Validator/scorer and guardrails are tested; no independent gold records or IPA accuracy result. |
| YUE-014 — Ukrainian practical spelling | PARTIAL | Independent Cantonese phonetics/orthography expert review and native-reader evaluation remain required. |
| YUE-015 — JS/Python ToJyutping parity | DONE_VERIFIED (six NOT_GOLD fixtures only) | 25 smoke rows agree; full dictionary/corpus parity is unverified. |
| YUE-016 — Word segmentation and sentence prosody | PARTIAL | PyCantonese 4.2.0/Rustling 0.8.0 is a technically plausible offset segmenter candidate, but not integrated. Its wheels total ~43 MB plus Pyodide runtime; current offline CSP blocks remote loading. Need payload/network policy, actual browser install, cross-runtime offsets, performance and file-level license review. Prosody/tone sandhi remains separate and unresolved. |
| YUE-017 — Independent IPA gold | BLOCKED | Rights-cleared speech/text, two qualified independent annotators, adjudication, explicit IPA convention and leakage-safe splits are still missing. |
| YUE-018 — Merge/release/deployment | DEFERRED | PR remains Draft; linguistic, corpus, provenance and product acceptance gates are not met. |

**Final readiness:** partial, engineering-verified research prototype; **not release-ready**. Green CI proves software/build integrity and limited smoke parity, not independent pronunciation accuracy, complete current-trie provenance, lexical segmentation/prosody, expert-validated Ukrainian spelling or complete third-party data clearance.

## Deployment decision and exact-head continuation — 2026-12-18

- Rechecked repository default branch: `main` remains at `afb3501b9a07be1418713617a8c8b1a1512a37ee`. The implementation branch before this handoff update was `40a946549b0ac940089a3b4e2ed9eb241a073b13`, 247 commits ahead and 0 behind `main`.
- PR [#1](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/pull/1) is still open, Draft, mergeable, and unmerged. No PR reviews were present. The benchmark and leakage-group research branches remain preserved.
- Exact implementation-head Quality CI [run #185](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/actions/runs/50294822701) completed successfully: all 5 jobs, including the main verification job and Python 3.10–3.13 matrix. The verification job completed generated-data determinism, clean wheel/sdist build and install, Python and JavaScript tests, Cantonese corpus/IPA/rime/Ukrainian/text checks, benchmark/acoustic guards, production build, release checks, and browser regressions.
- Exact implementation-head Cantonese G2P smoke [run #88](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/actions/runs/50294822785) completed successfully. It remains six fixed NOT_GOLD fixtures / 25 aligned character rows: smoke parity only, not an accuracy benchmark.
- The implementation branch contains `.github/workflows/pages.yml`, `index.html`, and `cantonese.html`. The Pages workflow deploys only after a push to `main` (or manual dispatch). The current `main` does not contain `index.html`, `cantonese.html`, or that workflow; those paths return 404. No successful Pages deployment for this Cantonese implementation was found or verified.
- **Merge/deployment remains BLOCKED, not merely awaiting a button press.** The browser text converter imports `to-jyutping@3.1.1`; the shipped upstream trie has later data updates for which source snapshots and the generator are missing. The project has explicitly documented that current-trie provenance and file-level data rights are unresolved and that the trie must not be redistributed. A public Pages build would ship the browser dependency bundle, so deploying it before resolving that data-rights gate would be unsafe. This is separate from the green engineering CI.
- Other non-deploy blockers remain: no independent IPA gold corpus or pronunciation accuracy score; no independent specialist/native-reader approval of Ukrainian mappings; no full dictionary/corpus parity; no validated lexical segmentation or sentence prosody/tone-sandhi implementation.
- Therefore PR #1 remains Draft and unmerged, and no release or Pages deployment was triggered. This is intentional scope protection, not a failed build. The correct readiness label remains **engineering-verified partial research prototype; not release-ready**.

### Reconciled task ledger at implementation HEAD

| ID | Status | Evidence / remaining acceptance |
|---|---|---|
| YUE-011 — Current ToJyutping trie provenance and rights | BLOCKED for public redistribution (historical lineage PARTIAL) | Pre-trie Rime/OpenCC path traced; later trie snapshots and generator absent. Need source inventory, exact build recipe, byte-identical rebuild, and file-level rights review. Do not ship the current trie until cleared. |
| YUE-012 — Experimental Han → Jyutping candidates → IPA → Ukrainian path | DONE_VERIFIED (experimental scope) | Browser/Python APIs, source spans, alternatives, IPA-first adapter, uncertainty and abstention; covered by exact-head CI. Not a validated G2P gold result. |
| YUE-013 — IPA benchmark protocol/scorer | DONE_VERIFIED (protocol only) | Schema, validator, leakage/adjudication gates, metrics and malformed-input tests pass. Gold corpus remains empty. |
| YUE-014 — Ukrainian practical spelling | PARTIAL | Executable IPA-first proposal exists; independent Cantonese phonetic/Ukrainian orthographic review and native-reader evaluation are outstanding. |
| YUE-015 — JS/Python ToJyutping parity | DONE_VERIFIED (six NOT_GOLD fixtures only) | 25 aligned smoke rows agree; full dictionary/corpus parity remains unverified. |
| YUE-016 — Lexical segmentation and sentence prosody | PARTIAL | Candidate PyCantonese/Rustling integration not shipped; payload/network/CSP, licensing, browser/Python offsets and prosody evidence remain outstanding. |
| YUE-017 — Independent IPA gold | BLOCKED | Requires rights-cleared audio/text, two qualified independent annotators, adjudication, explicit IPA convention and leakage-safe splits. |
| YUE-018 — Merge/release/Pages deployment | BLOCKED | Public deployment is held until YUE-011 data-rights clearance; linguistic and product acceptance gates also remain open. |

No local tests are claimed. The two named GitHub Actions runs above are the available exact-head verification evidence. This handoff update changes documentation only; it does not alter runtime code, dependency behavior, data, licenses, CSP, or deployment settings.


## License and exact-head reassessment — 2026-12-18

This section supersedes the earlier blanket statement that the ToJyutping trie was categorically blocked from redistribution. The package and identified upstream sources have now been checked directly:

- The locked npm dependency is `to-jyutping@3.1.1`; `package-lock.json` records `BSD-2-Clause`. The upstream `CanCLID/to-jyutping` repository's `package.json` and root `LICENSE` both state BSD 2-Clause and identify the copyright holder as the Cantonese Computational Linguistics Infrastructure Development Workgroup (2024). The package includes its trie in the compiled distribution. BSD 2-Clause permits source and binary redistribution provided the required copyright, conditions and disclaimer are retained/reproduced.
- The known historical pre-trie data path is Rime Cantonese `jyut6ping3.dict.yaml` at pinned commit `5b6d334a878af8cdb180bb48408fae7cf839da1c`; Rime's main dictionary content is CC BY 4.0. CC BY 4.0 permits sharing/adaptation subject to attribution, license link and indication of changes. OpenCC is acknowledged for the historical Traditional-to-Simplified transformation under Apache-2.0. The LSHK Jyutping table is also CC BY 4.0.
- Added `THIRD_PARTY_NOTICES.md` with the BSD 2-Clause notice, upstream attribution, CC BY 4.0 / Apache-2.0 references, exact-provenance caveat, and a clear distinction between project code and third-party data. Both site footers now link to the notices; the Cantonese page identifies the relevant package and upstream licenses.
- The project's non-commercial research purpose is useful context, but it is not itself the source of permission. The relevant permission comes from the upstream licenses and is conditional on compliance with their notices/attribution. This is not a legal opinion.

**Remaining distinction:** the current upstream trie was updated in commits `448624d6092d4573e0b8d252152d550727e56441` and `9b1a4a1977286228f5ebdae595fed656b0b7ee20` without complete source snapshots/generator; the exact encoder and historical OpenCC version are also not pinned. Therefore exact entry-by-entry provenance and byte-identical rebuild remain PARTIAL. This is a reproducibility/provenance limitation; it is not evidence that the published BSD-licensed package is categorically forbidden to redistribute. The dependency can be used under its published terms with the added notices, while no claim is made that every trie entry has been independently traced.

### Updated task ledger interpretation

| ID | Status | Updated acceptance |
|---|---|---|
| YUE-011 — ToJyutping package licensing and current-trie provenance | PARTIAL | Published package license and known upstream license lineage are identified; notices are now included and linked from both pages. Exact later-trie source inventory, encoder/OpenCC version and byte-identical rebuild remain outstanding. |
| YUE-012 — Experimental Han → Jyutping candidates → IPA → Ukrainian path | DONE_VERIFIED (experimental scope) | Unchanged; exact-head Quality CI and smoke evidence remain narrow engineering checks, not G2P accuracy. |
| YUE-013 — IPA benchmark protocol/scorer | DONE_VERIFIED (protocol only) | Unchanged; no gold corpus or accuracy result. |
| YUE-014 — Ukrainian practical spelling | PARTIAL | Independent phonetics/orthography expert review and native-reader evaluation remain outstanding. |
| YUE-015 — JS/Python parity | DONE_VERIFIED (six NOT_GOLD fixtures only) | Unchanged; no full corpus parity claim. |
| YUE-016 — Segmentation and sentence prosody | PARTIAL | Candidate integration, payload policy, offsets/parity and prosody evidence remain outstanding. |
| YUE-017 — Independent IPA gold | BLOCKED | Requires rights-cleared recordings/transcripts, two qualified independent annotators, adjudication and leakage-safe splits. |
| YUE-018 — Merge/release/deployment | BLOCKED | No longer blocked by a blanket assumption that BSD/CC-BY data cannot be redistributed. Still blocked by missing independent linguistic acceptance, no gold accuracy evidence, and incomplete current-trie reproducibility/complete source inventory. |

### Verification at this documentation checkpoint

- Quality CI #186: **success, 5/5 jobs** on pre-notice head `5aee3d3527af0882942b18a38f4f1f6ebca4576d`. The verify job completed generated-data determinism, clean wheel/sdist build and install, Python tests, corpus/benchmark validators, JS tests, Cantonese IPA/rime/Ukrainian/text checks, production build, release checks and browser regressions; Python 3.10–3.13 matrix passed.
- Cantonese G2P smoke #89: **success** on the same pre-notice head. Six fixtures remain NOT_GOLD / 25 aligned rows; this is smoke parity only.
- The notice and HTML-footer changes are documentation/presentation only. A fresh CI run on the final post-notice head is required before claiming those latest changes verified.
- PR #1 remains open Draft and unmerged. No merge, release or Pages deployment is performed in this checkpoint. The product remains an engineering-verified partial research prototype, not a validated public service.



## Final verification after license-notice and README reconciliation — 2026-12-18

- Exact tested code/configuration HEAD: `11256af01fc8402430f164ccec352a5a2a86c1a5`.
- Quality CI [run #194](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/actions/runs/50343198001): **success, 5/5 jobs**. Python 3.10, 3.11, 3.12 and 3.13 each passed **32 tests**. The verify job passed clean wheel/sdist build and install, Python tests, corpus protocol/validator, JavaScript suite, Cantonese Jyutping/IPA, 60-rime reference matrix, IPA-first Ukrainian proposal, full-text converter, IPA benchmark guards, deterministic generation, production build, release checks and browser regressions (**67 passed, 1 skipped**).
- The newly added `validate:third-party-notices` check passed before build and after build: repository-root and `public/` notices match exactly; both HTML pages link to them; the production bundle contains the complete notice. The Python wheel also contains a third-party notice, as asserted by the clean-wheel CI check.
- Exact-head Cantonese G2P smoke [run #97](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/actions/runs/50343198179): **success**. Six fixed fixtures remain NOT_GOLD / 25 aligned rows; this is limited engine smoke parity, not pronunciation accuracy.
- The root README has now been reconciled: stale instructions claiming the test suite only validates Mandarin were removed; it now describes the separate Cantonese test coverage and the real remaining acceptance gates. It links the third-party notices.
- The tested head above includes the executable notice validator, npm script, CI checks, public notice copy and HTML links. Subsequent commits in this continuation are documentation-only (README and this handoff/audit refresh); a new exact-head CI run is expected for the final documentation SHA.
- PR #1 remains open Draft and unmerged. No local tests are claimed. No release, merge or Pages deployment was triggered.

### Final task ledger

| ID | Status | Evidence / remaining acceptance |
|---|---|---|
| YUE-011 — ToJyutping license and current-trie provenance | PARTIAL | The pinned `to-jyutping@3.1.1` BSD-2-Clause license and known Rime CC BY 4.0 / historical OpenCC Apache-2.0 lineage are recorded; notices are synchronized, linked and verified in the production bundle. Exact later-trie source inventory, encoder/OpenCC version and byte-identical rebuild remain incomplete. |
| YUE-012 — Experimental Han → Jyutping candidates → IPA → Ukrainian path | DONE_VERIFIED (experimental scope) | Browser/Python APIs, source spans, alternatives, IPA-first adapter, uncertainty and abstention pass exact-head CI. No independent G2P accuracy claim. |
| YUE-013 — IPA benchmark protocol/scorer | DONE_VERIFIED (protocol only) | Schema, validator, leakage/adjudication gates, metrics and malformed-input tests pass. Gold corpus remains empty. |
| YUE-014 — Ukrainian practical spelling | PARTIAL | Executable proposal exists; independent Cantonese phonetic/Ukrainian orthographic review and native-reader evaluation remain outstanding. |
| YUE-015 — JS/Python ToJyutping parity | DONE_VERIFIED (six NOT_GOLD fixtures only) | 25 aligned smoke rows agree in the fixed artifact; full dictionary/corpus parity is not established. |
| YUE-016 — Lexical segmentation and sentence prosody | PARTIAL | Candidate integration is not shipped; payload/network/CSP, cross-runtime offsets and prosody evidence remain outstanding. |
| YUE-017 — Independent IPA gold | BLOCKED | Requires rights-cleared speech/text, two qualified independent annotators, adjudication, explicit IPA convention and leakage-safe splits. |
| YUE-018 — Merge/release/Pages deployment | BLOCKED | Not blocked by a blanket claim that the identified BSD/CC-BY dependencies cannot be redistributed. Still blocked as a validated public service by absent independent IPA gold/accuracy, specialist Ukrainian acceptance, broader parity and unresolved complete trie reproducibility/product acceptance. |

**Readiness:** engineering-verified partial research prototype; not release-ready. The green CI proves the implemented code and build pipeline, not independent Cantonese pronunciation accuracy, lexical segmentation, sentence prosody or accepted Ukrainian orthography.


## Final branch closeout — 2026-12-18

- Final tested implementation/configuration HEAD: `501bdfcd9774e73c8243c2417d705cd8892fd5b0`.
- Exact-head Quality CI [run #197](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/actions/runs/50343907881): **success, 5/5 jobs**. Python 3.10–3.13 each passed 32 tests; the main verify job passed clean wheel/sdist, Python and JS suites, Cantonese adapter/rime/Ukrainian/text tests, corpus/benchmark validators, notice validation and production-bundle notice check, deterministic generation, production build, release constraints and browser regressions.
- Browser regression result on that head: **67 passed, 1 skipped**. Exact-head Cantonese G2P smoke [run #100](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/actions/runs/50343907883): **success**; six NOT_GOLD fixtures / 25 aligned rows, no accuracy scoring.
- PR [#1](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/pull/1) remains open Draft and unmerged. The branch is **267 commits ahead, 0 behind** `main`; no branches were deleted or rewritten.
- This closeout is documentation-only; the tested implementation/configuration head above is unchanged. No local tests are claimed, no merge/release was performed, and no Pages deployment is claimed.
- The next genuine blockers remain independent IPA gold/adjudication, expert/native-reader acceptance of Ukrainian mappings, broader JS/Python corpus parity, lexical segmentation/prosody, and complete current-trie source rebuild/provenance. The project remains an engineering-verified partial research prototype, not release-ready.



## Ukrainian adapter philological follow-up — 2026-12-19

This follow-up supersedes no source-language IPA decisions; it corrects only the target adaptation layer.

- The old Chinese–Ukrainian Pinyin table contains ya → я, ye → є, yi → ї, and variant yu spellings (юй/ю/юй). These are orthographic comparators, not Cantonese sound mappings: Pinyin y is not the same contract as Jyutping IPA /j/.
- The Cantonese adapter now applies syllable-local Ukrainian iotation for supported /j/ + vowel sequences, using я/є/ї/ю where § 3–4 of Ukrainian Orthography (2019) specify those grapheme functions. It explicitly does not claim word-context orthography because output remains syllable-spaced.
- The /uy/, /ɵy/, /ɔy/ rime spellings now retain their initial nucleus as уй/ий/ой; these rounded-vowel approximations remain REVIEW_REQUIRED.
- /kʷ/ → кв and /w/ → в are now REVIEW_REQUIRED rather than PROPOSED because Ukrainian /ʋ/ is not a dedicated /w/ phoneme and the approximation needs reader review.
- Aspirated stop notation and /ŋ/ → нг remain REVIEW_REQUIRED. The open draft shared target-policy PR #11 in Ukrainian-Phonetic-Inventory was inspected but not treated as merged or validated.
- Implementation and tests are in PR #9. The first CI attempt exposed a stale generated Python rime data copy; this was synchronized. Exact-head Quality CI [50467327844](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/actions/runs/50467327844) then passed 5/5 jobs on commit 716ee172adf2b8cd3a6ef061e6e2d7795f87e1e9, including all 31 browser tests. Software acceptance is verified; linguistic/native-reader acceptance remains open.

See [the detailed Ukrainian philological review](./CANTONESE-UKRAINIAN-PHILOLOGICAL-REVIEW-2026-12-19.md).


## Owner decision: aspiration marker — 2026-12-19

The project owner has selected the ASCII apostrophe `'` as the sole practical-orthography marker for Cantonese aspiration. Use `п'`, `т'`, `к'`, `ц'` and `кв'` for the corresponding aspirated onset proposals. The marker is not the Ukrainian letter `х`: do not use `х` in place of the apostrophe in aspirated outputs. Ukrainian `х` remains a genuine segmental mapping for IPA /x/ only. This is a project-level orthographic convention; its reader usability still requires empirical evaluation, but the choice of marker itself is no longer open.


## Ukrainian adapter merge and deployment closeout — 2026-12-19

- PR #9 was squash-merged into `main`: merge commit `c699ee01e03d8546690530e9cb77ba52ee9bccd7`. A subsequent documentation clarification is on `main` at `12f4d1986e2000f42d64c6e2c84ef8d4c7b1ff91`.
- The five aspiration-bearing IPA onset rows are verified in canonical `data/cantonese/ukrainian-onset-proposal.json`: /pʰ/ → `п'`, /tʰ/ → `т'`, /kʰ/ → `к'`, /tsʰ/ → `ц'`, /kʷʰ/ → `кв'`. The Python package data is synchronized. Genuine /x/ remains `х`; no aspirated output uses `х`.
- Exact code/test head `9e6756bf0e95b4ace9fc01a63dbc7795e2a9bae9` passed Quality CI run [50486042542](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/actions/runs/50486042542), 5/5 jobs (verification plus Python 3.10–3.13). This head contains the implementation and tests; later PR commits were documentation-only.
- GitHub Pages deployment for merge commit `c699ee01e03d8546690530e9cb77ba52ee9bccd7` succeeded in run [50486537113](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/actions/runs/50486537113). Published URL: https://clippyfirst.github.io/Cantonese-Ukrainian-Phonetic-System/ . The later `12f4d19` commit only clarifies documentation wording; deployed application code is unchanged.
- Research benchmark runner [50486537115](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/actions/runs/50486537115) completed its three jobs successfully. The post-merge Quality run [50486537154](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/actions/runs/50486537154) was cancelled during superseding documentation activity and is not counted as a pass; the exact implementation head CI above is the passing evidence.
- Status: aspiration marker decision and implementation DONE_VERIFIED; native-reader interpretation remains PARTIAL/REVIEW_REQUIRED. Overall product remains a research prototype, not release-ready.