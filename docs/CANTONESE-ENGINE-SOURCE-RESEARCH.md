# Cantonese engine and data-source research

**Date:** 2026-12-17  
**Status:** source discovery, not a selected implementation or accuracy claim.

## Shortlist

| Candidate | What it provides | Declared license / data boundary | Initial assessment |
|---|---|---|---|
| [ToJyutping](https://github.com/CanCLID/ToJyutping) | Context-aware Cantonese character-to-Jyutping, candidate readings, IPA output; Python package and a JavaScript/TypeScript port are linked from the project. | BSD-2-Clause code. Its exact bundled dictionary/model data provenance must still be checked file-by-file. | Strong first candidate for a browser + Python spike. Compare its phrase behavior and IPA against independent gold; its own README's 99% figure is not an independently reproduced benchmark. |
| [PyCantonese](https://github.com/jacksonllee/pycantonese) | Word-segmented character-to-Jyutping; Jyutping parser; Jyutping-to-IPA; contextual examples such as 蛋 vs 蛋糕. | MIT code, but bundled data are mixed: HKCanCor CC BY, Rime CC BY 4.0, CantoMap GPL-3.0, Common Voice MPL 2.0, Cantonese-Traditional Chinese Parallel Corpus CC0. | Excellent Python research/reference engine. Audit which exact modules/data files the G2P path uses before making it a runtime dependency or redistributing its data. |
| [Rime Cantonese](https://github.com/rime/rime-cantonese) | Large LSHK-Jyutping character/word dictionaries and input-method resources. | Main dictionary portion CC BY 4.0; `jyut6ping3.maps` is separately ODbL 1.0. | Strong source lexicon. Pin exact upstream commit and include only individually license-cleared files; do not bundle the ODbL map by accident. |
| [LSHK Jyutping character table](https://github.com/lshk-org/jyutping-table) | More than 29,000 character readings in machine-friendly TSV/JSON, based on the official LSHK scheme. | CC BY 4.0. | Good base character inventory; not enough by itself for phrase-sensitive polyphony. |
| [ToJyutping word list](https://github.com/CanCLID/ToJyutping) | Word-level overrides and reading candidates that help choose among character readings. | BSD-2-Clause. | Potentially useful to supplement a character lexicon, subject to inspection of the actual data and version. |
| [CC-Canto](https://www.cc-canto.org/download.html) | Cantonese word readings in CC-CEDICT-style format. | CC BY-SA 3.0. | Do not import into a permissively licensed data package until share-alike implications are explicitly accepted. |
| [Words.hk / 粵典](https://jyutpi.ng/about) | Large manually edited Cantonese lexical resource; the published research describes over 53,000 entries and detailed Jyutping. | Dataset access/terms are distinct from the research paper. Public data notices identify Words.hk dictionary content as NC Open Data License 1.0. | Valuable linguistic reference, but do not redistribute or train on its dataset for an unrestricted product without confirming the exact terms and obtaining permission if needed. |
| [xjyutping](https://github.com/Beyond3345/xjyutping-tex) | Context-aware character/word pronunciation, with reported corpus evaluation and detailed source build pipeline. | Its generated data are CC BY-SA 4.0 and combine sources with different licenses, including NC and data without a clear license statement. | Useful research comparator and source-map reference; not a clean drop-in data dependency for a permissively licensed application. |

## Evidence from inspected documentation

### ToJyutping

The project documents:

- Character-by-character Jyutping output and IPA output.
- Multiple candidate readings per character, sorted by its internal likelihood ordering.
- A JavaScript/TypeScript implementation in addition to Python.
- Custom phrase/character overrides and exclusion of built-in entries.
- An explicit warning that context can distinguish homographs; examples include different readings for 分數 and 上堂.
- A BSD-2-Clause repository license.

This matches the inherited project's dual-runtime shape better than a Python-only package. However, the project README's stated accuracy figure is a project claim; no result from this repository has independently reproduced it. The exact npm package version, model files, embedded dictionaries and their provenance remain to be checked before adoption.

### PyCantonese

The official documentation describes `characters_to_jyutping()` as word-segmented, with a phrase-aware example: 蛋 is `daan2` in isolation but `daan6` in 蛋糕. It also provides structured Jyutping parsing into onset, nucleus, coda and tone, plus an IPA conversion API. This is a particularly useful reference for defining the internal phonological token schema.

The project is MIT-licensed, but its package includes multiple separately licensed corpora. The G2P documentation specifically attributes character-to-Jyutping to HKCanCor and Rime-Cantonese; the exact dependency path and data actually loaded must be inspected before the package is used in production. Do not treat the package's MIT code license as a blanket MIT license for every bundled corpus.

### Rime Cantonese and character tables

Rime-Cantonese's README says the main body is CC BY 4.0 and explicitly separates `jyut6ping3.maps` under ODbL 1.0. The LSHK character table independently declares CC BY 4.0 and is maintained by the LSHK Jyutping Workgroup. Both are plausible source inputs if the project pins exact commits, retains attribution and does not accidentally mix the ODbL file into the redistributable dataset.

### Corpus and dictionary restrictions

- The Words.hk research paper itself is CC BY-NC 4.0; that does not automatically license the dictionary database for unrestricted redistribution. Public data notices identify Words.hk content as NC Open Data License 1.0.
- CC-Canto and CC-CEDICT Cantonese readings are CC BY-SA 3.0.
- CantoMap is GPL-3.0.
- xjyutping's derived data are CC BY-SA 4.0 and its source inventory includes WenetSpeech-Yue CC BY-NC 4.0 counts and 640 readings from a source with no stated license.

These are not necessarily unusable, but they are not interchangeable with the target repository's MIT code license. Keep source files, generated derivative datasets, model weights and code under separate provenance/license records.

## Candidate decision to test, not yet approved

For a first engineering spike, compare:

1. **ToJyutping** as a shared JS/Python candidate for context-aware Jyutping and candidate readings.
2. **PyCantonese** as an independent reference for segmentation, contextual readings, Jyutping parsing and IPA conventions.
3. **Rime-Cantonese + LSHK character table** as the inspectable source lexicon baseline, with exact source files and licenses pinned.

The spike should use a small source-linked set that deliberately includes:
- phrase-sensitive readings (including the documented 蛋 / 蛋糕 contrast);
- homographs and lexicalized compounds;
- checked syllables with `-p/-t/-k` codas;
- syllabic `m/ng`;
- nasal and vocalic codas;
- Traditional and Simplified character variants;
- colloquial Cantonese characters, punctuation and mixed-script input.

Compare per-token Jyutping, parsed onset/nucleus/coda/tone, IPA, abstention and runtime latency. Do not compare only final Ukrainian strings, because that would conflate pronunciation resolution with Ukrainian adaptation.

No dataset, model, or code from these candidate projects has been copied into this repository in this audit.


## Confirmed language contract and source-code inspection (2026-12-17)

The maintainer confirmed **Hong Kong Cantonese + official LSHK Jyutping** as the initial target. This is now a project decision, not a provisional suggestion. It does not claim coverage of every Hong Kong speaker, colloquial variant, literary reading, or tone sandhi environment.

Primary standard:
- LSHK's official page lists the onset inventory, nuclei, codas, syllabic nasals and six Jyutping tone digits. Tone digits are written after each syllable. The scheme also documents additions made in 2018, so the implementation must follow the current page rather than a frozen older inventory.
- The character table maintained by the LSHK Jyutping Workgroup contains over 29,000 character readings and explicitly declares CC BY 4.0. It is a character pronunciation reference, not a context resolver.

### Important refinement: ToJyutping is not automatically a context-aware sentence disambiguator

Inspection of its current Python README shows:
- It exposes character-level top readings and ordered candidate readings.
- It supports user-supplied phrase/character overrides and exclusion of built-in entries.
- It explicitly demonstrates homographs in 上堂終於講到分數 and explains how the default phrase override can be removed/replaced.
- Its README says the first candidate is ranked as most likely in a sentence and claims 99% accuracy, but the repository's README does not provide a sufficiently inspectable, independently reproducible held-out benchmark protocol for that number.
- Python package source declares version 3.2.0 in `src/ToJyutping/version.py`; the separately maintained npm package manifest declares version 3.1.1. Do not assume the two versions have identical dictionaries or behavior; pin and test them separately.
- Both repositories declare BSD-2-Clause. The Python package bundles `trie.txt`; its exact data provenance should be reviewed before redistribution or treating it as a clean-room dataset.

Therefore ToJyutping is a candidate generator / baseline with phrase overrides, not yet an accepted contextual G2P authority. Its candidate output is useful for ambiguity reporting and for a comparison harness.

### Important refinement: PyCantonese's G2P provenance is inspectable

The current PyCantonese 5.0.0 documentation and source describe:
- `characters_to_jyutping()` uses word segmentation and maps segmented words to Jyutping.
- Its mapping is built from HKCanCor token frequencies plus Rime-Cantonese word/character entries; the Rime entries override conflicting HKCanCor entries.
- Unknown characters and punctuation return `None`, which is a useful explicit abstention behavior.
- `parse_jyutping()` exposes onset, nucleus, coda and tone as structured fields.
- `jyutping_to_ipa()` is an inspectable, configurable component; the documented default maps stop codas to unreleased `p̚/t̚/k̚` and tone digits to contour values.
- Its G2P helper composes character-to-Jyutping and Jyutping-to-IPA, making the IPA boundary explicit.

The exact source README for the bundled Rime-derived mapping says it is based on pinned upstream commits and is CC BY 4.0. HKCanCor data are CC BY. PyCantonese's package-level license is MIT, but package data are separately licensed. Its package documentation also lists CantoMap (GPL-3.0), Common Voice (MPL 2.0) and a CC0 parallel corpus; those unrelated corpora must not be assumed to be part of the Jyutping G2P data path. The current G2P mapping path inspected here specifically uses HKCanCor and Rime-Cantonese. Record each included artifact's actual lineage, not the entire package's license as a single label.

### IPA convention is a separate acceptance decision

PyCantonese's default IPA adapter and ToJyutping's IPA output are not identical representations. For example, their handling of stop release, vowel length, diphthongs, affricate notation and tone notation differs. Do not silently select one as the project's target. The Cantonese IPA contract must state:
- phonemic vs narrow phonetic level;
- onset and coda symbols, including unreleased checked stops;
- vowel length and diphthong conventions;
- tone representation (lexical tone digits retained as metadata; surface contour rendered separately);
- syllable boundaries and syllabic nasals;
- provenance and uncertainty for every mapped token.

For the single Ukrainian practical adaptation system, use a stable normalized phonological/IPA token schema with tone as a separate typed feature, rather than making tone diacritics part of a lossy string key. Preserve the full IPA string for audit and display. The Russian practical-transcription table is comparative evidence only; Ukrainian mappings are separately specified in docs/CANTONESE-UKRAINIAN-PRACTICAL-TRANSCRIPTION.md.

## Reproducible spike acceptance plan

Do not install both engines into production yet. First create a small, pinned comparison harness with these adapters:

1. Python ToJyutping 3.2.0.
2. JavaScript ToJyutping 3.1.1.
3. PyCantonese 5.0.0.
4. LSHK Jyutping character table (exact upstream commit pinned; CC BY 4.0).

For each fixture, capture raw input, expected segmentation (if adjudicated), engine output, candidate list, parsed onset/nucleus/coda/tone, IPA, unknown/abstention status, engine version, source artifact/version, and license/provenance. Never convert an engine's top-ranked guess into gold truth.

Fixture classes:
- common Hong Kong Cantonese sentences and multi-character lexical items;
- phrase-sensitive/polyphonic characters and changed-tone cases, including the published 蛋 / 蛋糕 contrast;
- stop codas `-p/-t/-k`, nasal codas `-m/-n/-ng`, vocalic codas `-i/-u`;
- syllabic `m` and `ng`;
- all six tone categories, with checked syllables explicitly stratified;
- characters absent from a given lexicon, mixed Traditional/Simplified input and colloquial characters;
- punctuation, Latin text, digits and mixed-script spans.

Report exact-match Jyutping accuracy only against reviewed gold; separately report character coverage, word segmentation, candidate recall, tone errors, coda errors, IPA agreement, abstention rate, and latency. Split by lexical item/source so the same word or source-derived entries cannot leak from development into held-out evaluation. The corpus must remain small until licensing and independent adjudication are complete.

### Current gate status

| Gate | Status |
|---|---|
| Hong Kong Cantonese + LSHK Jyutping target | DONE_VERIFIED — maintainer confirmation |
| Official Jyutping inventory and LSHK character-table license inspected | DONE_VERIFIED |
| ToJyutping Python/JS package versions and declared code licenses inspected | PARTIAL — data lineage and package parity remain |
| ToJyutping phrase ambiguity behavior inspected | DONE_VERIFIED — not enough to certify accuracy |
| PyCantonese G2P source path, parser and IPA implementation inspected | DONE_VERIFIED |
| Per-file dataset provenance / licensing register | PARTIAL |
| Independent IPA convention and phonetic adjudication | TODO / BLOCKED on expert review |
| Cross-engine fixture harness and held-out benchmark | TODO |
| Production engine selection | TODO — evidence-gated |


## Maintainer correction — target orthography (2026-12-17)

The Cantonese repository is to deliver **one** Ukrainian practical transcription system, not three. The three methods in the inherited Mandarin code/data are Mandarin-specific and must not be treated as Cantonese target alternatives.

The owner supplied the Cantonese–Russian practical transcription table as a comparative starting point. The new Ukrainian adaptation is documented in docs/CANTONESE-UKRAINIAN-PRACTICAL-TRANSCRIPTION.md. Key distinctions include /ts/ → ц (not Russian ч), contextual [tɕ]/[tʃ] → ч, /h/ vs /x/ (proposed г vs х), /ŋ/ vs /n/, and reserving дз, дж and ґ for source-backed /d͡z/, /d͡ʒ/ and /g/. These are proposals with review status, not validated mappings. Aspiration spelling, /ŋ/ orthography and the complete vowel/rime table remain open.


## Pinned LSHK inventory and IPA reference (implementation evidence, 2026-12-17)

### LSHK character-table snapshot

Pinned `lshk-org/jyutping-table` commit `dad2dd6d6f02fc51138ecc6818f7b38eba5c2ad3`, source file `list.tsv` blob `522f41701dd10c4da08d82923ef7ae40d14b9ffb`. The `JP` column contains 38,306 rows and 2,336 distinct Jyutping syllable strings after splitting multi-reading cells and deduplicating. The repository now includes the derived list at `data/cantonese/lshk-attested-jyutping-syllables.json`, with attribution and CC BY 4.0 recorded in `data/cantonese/README.md`.

**Interpretation boundary:** this is the set attested in that character table, not the complete theoretical syllable grammar, a phrase dictionary, or colloquial vocabulary. Runtime structural parsing and character-table attestation are separate statuses. An absent form is not automatically invalid.

### PyCantonese IPA convention snapshot

Pinned PyCantonese source commit `3d729c01e53f6056cb1c6c527953837e9a106147` (project version 5.0.0), specifically `src/pycantonese/jyutping/ipa.py`. The implementation explicitly attributes its Jyutping-to-IPA mapping to Matthews & Yip (2011: 461–463). The project has implemented a small independent adapter at `src/cantonese/jyutping-ipa.js`, not imported/copied the upstream module.

The adapter currently covers:
- LSHK onsets, nuclei, codas and tone digits 1–6;
- contextual [ɪ]/[ʊ] before velar codas, [e] before /i/, [o] before /u/, and [y] as the offglide after /eo, u, o/;
- unreleased checked stops [p̚ t̚ k̚];
- syllabic /m/ and /ŋ/ as typed tokens with syllabicity marks in the returned segmental IPA;
- separate lexical tone and Chao-style contour metadata (1=55, 2=25, 3=33, 4=21, 5=23, 6=22).

This is a broad reference convention, not a claim of narrow IPA or speaker-complete acoustic realization. The tone contours are the PyCantonese/Matthews–Yip reference values; do not present them as a measured speaker's surface F0 track.

### New implementation status

- `src/cantonese/jyutping-ipa.js`: experimental structural parser and IPA adapter.
- `tests/cantonese-ipa.test.mjs`: regression tests for representative onsets, contextual nuclei, checked codas, syllabic nasals, tone and attestation handling.
- `npm run test:cantonese-ipa`: dedicated test command.
- `.github/workflows/quality.yml`: new CI step runs the dedicated adapter tests.

The adapter is a conformance/reference component only. It is not wired into the copied Mandarin runtime, and no Han-text G2P, word segmentation, contextual reading engine, or Ukrainian output conversion is claimed.


## Complete scheme-listed rime matrix and source discrepancy

A separate reference matrix now records all **60 rimes listed in the current official LSHK Jyutping scheme** with broad segmental IPA, using the pinned PyCantonese/Matthews–Yip mapping convention. The two syllabic nasal forms `m` and `ng` are represented separately. See `data/cantonese/lshk-rime-ipa-reference.json`.

The matrix deliberately retains the 2018-added rime `a` even though it is not attested in the pinned character table. The official LSHK scheme page identifies both `a` and `oet` as additions in 2018; the character table attests `oet` but not `a`. This demonstrates why the character table must be treated as an attestation source, not as the authoritative complete scheme inventory.

A source discrepancy was found: the pinned character table contains `soei2` for 穗, with final `oei`, but `oei` does not occur in the current official scheme's rime list. It is recorded separately as REVIEW_REQUIRED and excluded from the canonical 60-rime table. Do not silently rewrite it to `eoi` or assume it is an accepted variant without LSHK clarification.

A regression test now checks all 60 scheme-listed rimes against the adapter's computed IPA, verifies the unattested-but-scheme-listed `a`, and protects the `oei` discrepancy from accidental normalization. CI runs this test via `npm run test:cantonese-rimes`.


## Python parity implementation

A parallel experimental adapter now exists at `python/src/cantonese_ukrainian/ipa.py`, exposed from the separate `cantonese_ukrainian` package rather than mixed into the inherited Mandarin `zhua` package. It implements the same structural parsing, LSHK character-table attestation status, broad segmental IPA, checkedness, syllabic nasal handling and separate lexical tone/contour fields as the JavaScript adapter.

The existing `scripts/generate-mappings.mjs` now synchronizes the two canonical Cantonese JSON reference files into the Python package data directory. The Python wheel packaging assertions and generated-file drift checks were extended accordingly. Python regression tests compare the same representative Jyutping→IPA examples and all 60 official LSHK rimes.

This establishes a first cross-runtime parity boundary for the **Jyutping syllable → IPA** adapter only. It does not establish parity for Han-text segmentation, contextual pronunciation resolution, or the final Ukrainian practical transcription.


### Scheme membership vs character-table attestation

Both JS and Python adapters now expose separate `rimeStatus` and `inventoryStatus` fields. This avoids treating a character-table gap as an illegal Jyutping rime, and also exposes the `soei2` / `oei` source discrepancy even though that form appears in the character table. Conformance cases include:
- `a1`: official scheme rime, not attested in the character table;
- `zi5`: official scheme rime, but this exact syllable+tone form is not attested;
- `soei2`: attested in the character table, but rime `oei` is not listed in the current official scheme.


## Exact ToJyutping candidate pins and distribution boundary

Direct repository inspection confirms the following current source revisions and package versions:

| Runtime | Package version | Repository commit | Dictionary artifact |
|---|---:|---|---|
| Python | ToJyutping 3.2.0 | CanCLID/ToJyutping `a692787e9af65b27310580604b1d69b96b2165be` | `src/ToJyutping/trie.txt`, blob `2f72975ced950786bf97e5edaea5f6f49379fefb` |
| JavaScript | to-jyutping 3.1.1 | CanCLID/to-jyutping `d0e1df1eb2c4e0d9002c6d5e26e30fa4141d00b8` | `src/trie.txt`, same blob `2f72975ced950786bf97e5edaea5f6f49379fefb` |

Both repositories declare BSD-2-Clause and bundle byte-identical trie files. However, the README/package metadata inspected in this pass does not provide a distinct upstream source lineage or a separate data-license statement for the trie. The code repositories' BSD-2-Clause declarations are recorded, but the bundled dictionary's original source/provenance should be confirmed before redistributing it as our own packaged runtime data.

ToJyutping README documents ranked candidate readings, custom phrase overrides, IPA output and context-sensitive homographs. Its 99% accuracy claim is self-reported in the project README; no independently reproducible held-out evaluation protocol was located during this pass. The Python and JS package versions are not numerically identical, even though the trie blob is identical, so parity must be measured rather than assumed.

PyCantonese 5.0.0 is pinned for independent Python comparison at commit `3d729c01e53f6056cb1c6c527953837e9a106147`. Its current package metadata requires `rustling >=0.8.0`, which introduces a Rust extension/build consideration for Python integration. Its documented character-to-Jyutping path uses HKCanCor and Rime-derived data and returns None for unknown/unmapped items; its IPA converter is separately inspectable. Its mixed bundled data licenses still require per-file scope review before redistribution.

**Research decision:** ToJyutping remains the best first candidate for a same-family Python/JS engine spike; PyCantonese remains the independent Python G2P/IPA comparator; LSHK table remains the official character-level attestation reference. No engine is selected as production default, no benchmark accuracy is claimed, and no bundled dictionary is redistributed in this branch.


## Evidence update — upstream G2P behavior and data licensing (2026-12-18)

### ToJyutping: phrase dictionary behavior is not unrestricted contextual inference

The upstream README documents two distinct mechanisms:

- Per-character pronunciation candidates are returned in an order described by the project as likely in a sentence.
- Phrase-level pronunciations are supplied through built-in entries and can be overridden or excluded by the caller.

The documented example `上堂終於講到分數` shows that the default output selects a built-in `上堂` phrase reading, while `分數` is not special-cased by default and must be explicitly added to obtain the alternate `fan6 sou3` reading. The README also documents a limitation: customization of a shorter entry does not override a longer built-in phrase entry. This is evidence of a phrase-aware dictionary / candidate-ranking system, not evidence of a general semantic model that resolves every homograph from sentence meaning.

The same README's “99%” figure remains an unverified project claim. The README does not provide a reproducible, independently held-out test protocol, gold corpus, split policy, or confidence interval. Do not quote it as benchmark performance.

Primary evidence: [ToJyutping README, phrase customization and limitations](https://github.com/CanCLID/ToJyutping#custom-entries--existing-entries-overriding-or-exclusion), especially its examples for `上堂終於講到分數` and `好學生`.

### PyCantonese: scope of the G2P data path

The current PyCantonese 5.0.0 API documentation states that `characters_to_jyutping()` uses word segmentation and a mapping based on HKCanCor and rime-cantonese data; unseen characters and punctuation return `None`. It demonstrates the contextual contrast `蛋 → daan2` vs `蛋糕 → daan6 gou1`.

The separate corpus documentation lists the built-in HKCanCor corpus as CC BY and CantoMap as GPL-3.0. The package-level project page also lists additional bundled datasets with their own licenses. These facts must not be collapsed into a single “MIT data” statement. For the specific character-to-Jyutping path, the documented source lineage is HKCanCor + rime-cantonese; CantoMap's presence in the overall package is not evidence that it supplies the G2P lookup. Before using PyCantonese in production, inspect the exact pinned implementation and runtime-loaded files, then retain the upstream attribution and license notices applicable to those files.

Primary evidence:
- [PyCantonese characters_to_jyutping API](https://docs.pycantonese.org/stable/generated/pycantonese.characters_to_jyutping.html)
- [PyCantonese corpus data and license descriptions](https://docs.pycantonese.org/stable/data.html)
- [PyCantonese Jyutping overview and contextual example](https://docs.pycantonese.org/stable/jyutping.html)

### Updated engine acceptance criteria

The first comparison must explicitly separate:
1. **Lexicon lookup:** character-level candidate coverage and readings.
2. **Segmentation / phrase matching:** segmentation boundaries and phrase dictionary matches.
3. **Context resolution:** exact readings selected in context, only scored against independently adjudicated examples.
4. **IPA adapter:** segmental IPA and tone metadata after the Jyutping result has been fixed.
5. **Abstention:** unknown characters, punctuation, unsupported dialect forms and ambiguous outputs that should be flagged rather than guessed.

Add these contrastive fixtures to the non-gold smoke set (they are examples, not gold labels):
- `蛋` and `蛋糕` (PyCantonese documentation's changed-tone contrast);
- `上堂終於講到分數` with multiple plausible readings documented by ToJyutping;
- `好學生` and the documented customization behavior;
- an unknown character and punctuation to verify explicit abstention.

Do not score the examples as gold until the intended Hong Kong reading and context are independently reviewed. Do not let a ToJyutping phrase override or a PyCantonese output become its own reference answer.

### Gate update

| Gate | Status | Evidence / remaining acceptance |
|---|---|---|
| Final documentation-head Quality workflow | DONE_VERIFIED | Run [50170535587](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/actions/runs/50170535587), conclusion `success` on final documentation head `8a313486ba53ab77db94678eced0e3f2e72ea0cc`. |
| ToJyutping phrase matching and customization behavior | DONE_VERIFIED (behavior inspected) | Upstream README examples; does not validate accuracy or general semantic disambiguation. |
| ToJyutping trie data origin and separate data license | PARTIAL | The historical pre-trie script traces a Rime CC BY 4.0 input and OpenCC t2s transform; later updates to the current trie lack source snapshots and a generator. Complete current-trie provenance, file-level data terms and byte-reproducible rebuild remain unresolved. |
| PyCantonese G2P data-source description | DONE_VERIFIED (documented scope) | Official API docs identify HKCanCor + rime-cantonese; exact pinned runtime file-use audit and redistribution notice still required. |
| Independent contextual G2P benchmark | TODO | Needs reviewed gold, controlled split, pinned engines, raw outputs, environment manifest, metrics and CI artifact. |
| Production engine choice | TODO | Requires benchmark, source-data rights review and abstention policy. |

No engine dependency, external dictionary, or source data was added to the runtime in this update.


## Non-gold cross-runtime smoke harness — verified 2026-12-18

A reproducible smoke harness now lives in `research/cantonese-g2p-smoke/`:

- `fixtures.json`: six explicitly `NOT_GOLD` inputs, including `蛋`, `蛋糕`, `上堂終於講到分數`, `好學生`, `香港人講廣東話。` and unknown-character/punctuation probes.
- `requirements.txt`: ToJyutping Python 3.2.0 and PyCantonese 5.0.0.
- `package.json`: ToJyutping JavaScript 3.1.1, isolated from the production application dependencies.
- Python and JavaScript runners capture raw Jyutping, candidate lists, IPA, segmentation, environment versions and elapsed times. They separately record first-call initialization time from warmed per-fixture calls.
- `validate_outputs.py` asserts exact ToJyutping Python/JS parity over the six non-gold fixtures. It explicitly does not score linguistic accuracy or PyCantonese agreement.
- `.github/workflows/cantonese-g2p-smoke.yml` installs the pinned research-only engines, captures outputs, validates the non-gold guard and cross-runtime parity, then uploads the raw JSON artifacts.

### Verified execution

- Smoke workflow [50173783194](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/actions/runs/50173783194): **success**. All six fixtures were captured for ToJyutping Python, ToJyutping JavaScript and PyCantonese; artifact `cantonese-g2p-non-gold-smoke` uploaded. The parity validator passed for ToJyutping Python vs JavaScript across Jyutping, candidate readings, IPA and IPA candidates.
- Full Quality workflow [50173783182](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/actions/runs/50173783182): **success, 5/5 jobs**, on the same code/test head `0035e34847465c1b1870d008718d301d4dfaa079`.

### Observations from raw outputs — not correctness judgments

1. ToJyutping Python 3.2.0 and JavaScript 3.1.1 returned identical Jyutping, candidate lists, IPA and IPA-candidate outputs on all six fixtures. This is a six-case smoke parity result, not exhaustive package parity or linguistic validation.
2. Both ToJyutping and PyCantonese returned `蛋 → daan2` and `蛋糕 → daan6 gou1` in these fixtures.
3. For `上堂終於講到分數`, ToJyutping's default output gave character-level `分 fan1`; PyCantonese segmented `分數` as a phrase and returned `fan6 sou3`. This is a real engine disagreement captured for adjudication, not evidence that either engine is correct for an intended interpretation.
4. For `好學生`, ToJyutping returned character-level items while PyCantonese segmented `學生` as a word. Segmentation is therefore a separate comparison target, not a formatting detail.
5. All three engine paths abstained on the test unknown character `𠮷` and punctuation, returning `None`/empty candidates rather than inventing a reading.
6. The IPA strings are not directly comparable as identical output conventions: ToJyutping emits contour diacritics while PyCantonese's documented default uses Chao-style tone digits. Normalize only after an explicit IPA contract is adopted.
7. The first PyCantonese call on the CI runner included about 1.16 seconds of initialization; later fixture calls were warm. These six fixture timings are diagnostics only, not a performance benchmark or a basis for engine selection.

### Updated gate status

| Gate | Status | Evidence / next acceptance |
|---|---|---|
| Pinned Python/JS/PyCantonese smoke runners | DONE_VERIFIED | Smoke workflow 50173783194, raw JSON artifact uploaded. |
| ToJyutping Python/JS parity | DONE_VERIFIED (six non-gold fixtures only) | Exact output parity validated for Jyutping, candidates and IPA fields. |
| Unknown/punctuation abstention smoke | DONE_VERIFIED (fixture scope only) | All candidate paths returned null/None for `𠮷` and punctuation. |
| Contextual reading and segmentation correctness | TODO | Independently adjudicate `分數` and other polyphonic compounds with documented context and source-backed gold. |
| Held-out benchmark and accuracy metrics | TODO | Expand to independent reviewed gold with lexical/source split, confidence intervals, tone/coda and segmentation metrics. |
| ToJyutping trie redistribution rights | BLOCKED | Smoke use via pinned package install does not grant redistribution rights; obtain upstream provenance and terms. |
| Production engine selection | TODO | Do not choose based on non-gold smoke parity or anecdotal disagreement. |

The smoke workflow is a research-only optional CI job. No ToJyutping trie, PyCantonese corpus or other third-party dictionary was copied into the runtime package or repository data. No benchmark accuracy score was calculated.


## Follow-up source and license inspection — 2026-12-18

### ToJyutping: code license versus dictionary provenance

The upstream [CanCLID/ToJyutping repository](https://github.com/CanCLID/ToJyutping) contains `src/ToJyutping/trie.txt` (about 370 KB in the inspected GitHub tree) and declares BSD-2-Clause at repository level. The license expressly permits source and binary redistribution subject to its notice/disclaimer conditions. Thus the earlier wording that redistribution terms themselves were wholly unknown was too broad: **the repository-level code license is visible and permissive**.

What remains unresolved is the trie’s underlying data lineage: the inspected README and file listing do not identify a complete source inventory, per-source licenses, transformation history or a reproducible build recipe for the trie. A repository-level BSD notice does not let this project independently establish whether every embedded lexical datum was authored by CanCLID or derived from third-party resources. Therefore:
- BSD-2-Clause permission for upstream repository material is recorded;
- complete current-trie provenance and any upstream third-party data obligations remain **BLOCKED / clarification required**; the historical pre-trie source path is now partially traced.
- this project does not copy or redistribute the trie; smoke workflows install pinned packages only in ephemeral CI environments.

Sources: [ToJyutping README and examples](https://github.com/CanCLID/ToJyutping), [ToJyutping LICENSE](https://github.com/CanCLID/ToJyutping/blob/main/LICENSE), [trie.txt path](https://github.com/CanCLID/ToJyutping/blob/main/src/ToJyutping/trie.txt).

### Correct interpretation of the smoke disagreement

The initial smoke report described the `分數` output as a ToJyutping/PyCantonese disagreement. Upstream ToJyutping documentation clarifies the mechanism:
- its default does not special-case `分數`, so the default output falls back to character readings `fan1 sou3`;
- its README explicitly demonstrates adding a custom phrase entry `分數: fan6 sou3`;
- it documents multiple contextual interpretations involving `上`, `到` and `分`, with different readings depending on whether the intended meaning is scores or fractions;
- it also documents a built-in `上堂` phrase exception and character-level fallbacks for `好學生`.

PyCantonese's documentation explains that its string API performs segmentation to help resolve ambiguity and provides the `蛋` / `蛋糕` example. Therefore the observed `fan1` versus `fan6` result is best classified as **different phrase-lexicon/segmentation coverage and an underspecified test context**, not as evidence that either engine is wrong. Neither default output is an adjudicated answer for a context-free string. The smoke fixture remains `NOT_GOLD`.

Sources: [ToJyutping context and customization examples](https://github.com/CanCLID/ToJyutping), [PyCantonese characters-to-Jyutping API](https://docs.pycantonese.org/stable/generated/pycantonese.characters_to_jyutping.html).

### PyCantonese data boundary and benchmark leakage

PyCantonese's current G2P documentation says the character-to-Jyutping model is based on **HKCanCor and Rime-Cantonese**. The package also includes other separately licensed datasets, including CantoMap (GPL-3.0), Common Voice (MPL-2.0) and a CC0 parallel corpus. The presence of those other corpora in the distribution does not mean each one is used by the G2P mapping; the documented G2P sources are HKCanCor and Rime-Cantonese.

HKCanCor is CC BY and is word-segmented with Jyutping; Rime-Cantonese's main lexicon is CC BY 4.0, with a separately licensed ODbL mapping file. **Do not use HKCanCor or the Rime-derived entries as held-out gold to claim independent generalization of PyCantonese**: they are documented training/source material for that engine. They can support descriptive coverage audits with explicit leakage disclosure, but not an independent test score for PyCantonese. CantoMap and other packaged corpora require their own per-source analysis before use.

Sources: [PyCantonese corpus documentation](https://docs.pycantonese.org/stable/data.html), [HKCanCor provenance and CC BY notice](https://github.com/jacksonllee/pycantonese/blob/main/src/pycantonese/data/hkcancor/README.md), [PyCantonese G2P source statement](https://docs.pycantonese.org/stable/jyutping.html).

## Gold-corpus admission protocol

A new validator and template now live in `research/cantonese-g2p-smoke/`:
- `gold-corpus.schema.json` describes the record structure.
- `gold-corpus-template.json` is intentionally empty; no unreviewed examples are presented as gold.
- `validate_gold_corpus.py` enforces source citation/locator/license, Hong Kong language variant, context and intended interpretation, split membership, unique annotation identities, two independent annotations for adjudicated records, explicit adjudicator rationale and IPA convention, and prevents a single source ID from crossing train/validation/test/challenge splits.
- `test_gold_corpus.py` tests those gates using synthetic placeholders only; it asserts no Cantonese pronunciation.

The validator checks provenance and process, not phonetic truth. It cannot detect semantic leakage across distinct source IDs, validate a license legally, or adjudicate a pronunciation. Those remain human review tasks. The acceptance criterion for a real gold row is two independent qualified annotations plus documented adjudication, source rights, full context and a fixed IPA convention. A corpus assembled from HKCanCor/Rime must not be used as independent PyCantonese test evidence.

### Updated licensing and evidence ledger

| Item | Status | Evidence / remaining action |
|---|---|---|
| ToJyutping repository BSD-2-Clause code license | DONE_VERIFIED (repository notice) | Upstream LICENSE inspected; retain notice and disclaimer if redistributed. |
| ToJyutping trie source lineage | PARTIAL | Historical pre-trie Rime/OpenCC inputs are traced; later trie updates lack source snapshots and a generator. Obtain complete current-trie inventory/build provenance and data-rights clarification before bundling. |
| PyCantonese G2P source boundary | DONE_VERIFIED (documented source statement) | G2P mapping uses HKCanCor + Rime-Cantonese; package contains additional separately licensed datasets. |
| Independent PyCantonese benchmark use of HKCanCor/Rime | DEFERRED / NOT VALID | These are documented G2P source/training materials; do not treat them as held-out evidence. |
| Gold-corpus metadata/provenance validator | DONE_VERIFIED only after CI | Empty template and synthetic unit tests are implemented; no gold rows have been admitted. |
| Independent gold corpus | TODO | Collect rights-cleared, contextual material not sourced from either evaluated engine's documented training lexicons; obtain two independent annotations and adjudication. |
| Smoke examples | NOT_GOLD | Preserve raw engine output only; no accuracy metrics. |


### Additional contextual baseline: xjyutping 1.5.0

The September 2026 xjyutping documentation provides a useful independent description of a context-sensitive Jyutping pipeline and a more detailed source map:
- it segments character runs into words using a list of about 104,000 Cantonese words;
- word readings take priority over character defaults, and polyphones not settled by a known word are explicitly described as guesses;
- its source inventory identifies LSHK character readings and Rime-Cantonese (both CC BY 4.0), the ToJyutping word list (BSD-2-Clause) which selects among Rime readings and adds 512 words, CC-Canto/CC-CEDICT-derived additions (CC BY-SA 3.0), book data with no stated license, and OpenCC variant tables (Apache-2.0);
- its derived data are released CC BY-SA 4.0. The paper/documentation reports 95.6% character accuracy on the half of HKCanCor files held out from tuning, and 91.7% adjudicated correctness on cases where systems disagreed in fresh SpiCE, MagicHub and WenetSpeech-Yue sentences. These are the authors' reported results, not reproduced by this repository.

This is a valuable **algorithmic and provenance comparator**, but not a clean drop-in package for this project's dual-runtime pipeline. The data license is CC BY-SA 4.0, and its source inventory includes material with no stated license. Do not copy its generated dictionaries. Its HKCanCor evaluation is not independent evidence for PyCantonese because HKCanCor is also a documented PyCantonese G2P source; the other reported evaluation material requires exact split/source audit before reuse.

The xjyutping source map also refines the ToJyutping lineage finding: an independent downstream project says the ToJyutping word list is used to choose among Rime readings and adds 512 words. This is **partial lineage evidence**, not proof that every entry in the 370 KB ToJyutping trie is derived from Rime or that the trie is a complete verbatim copy. Keep the upstream BSD-2-Clause notice and do not strip any applicable Rime CC BY 4.0 attribution if that data is redistributed. Request a file-level inventory/build recipe from upstream before bundling the trie.

Sources: [xjyutping 1.5.0 documentation, §§3 and 9](https://mirror.truenetwork.ru/CTAN/macros/latex/contrib/xjyutping/xjyutping-doc.pdf), [CTAN xjyutping package](https://www.ctan.org/pkg/xjyutping).


## Independent corpus candidates and licensing screen — 2026-12-18

### SpiCE: best candidate for a manually re-annotated external test subset

The SpiCE corpus is released under CC BY 4.0 and contains 34 Cantonese-English bilingual participants from Metro Vancouver, with audio and Praat TextGrid tiers. Its orthographic transcripts were hand-corrected by bilingual research assistants. However, the existing Jyutping pronunciation dictionary was generated using PyCantonese plus manual entries, and its phone tiers were force-aligned and only coarsely inspected, not manually corrected. Thus:
- **Do not use SpiCE's existing Jyutping dictionary or phone tiers as independent gold for PyCantonese.**
- A rights-cleared, independently annotated subset may be built from its audio and hand-corrected orthographic transcripts, with two qualified annotators and adjudication from the audio.
- Treat it as a Metro Vancouver bilingual-community / external-domain evaluation set, not as a representative sample of all Hong Kong speakers. Record speaker background and code-switching context; split by participant/session, not by utterance.
- Preserve CC BY 4.0 attribution and citation; do not add extra restrictions to a redistributed adaptation.

This is the strongest currently identified **candidate source** for a manually re-annotated, openly shareable subset, but the corpus has not been downloaded or annotated in this task.

Sources: [SpiCE download and CC BY 4.0 terms](https://spice-corpus.readthedocs.io/en/latest/download/), [design and participant community](https://spice-corpus.readthedocs.io/en/latest/design/), [transcription and PyCantonese provenance](https://spice-corpus.readthedocs.io/en/latest/transcription/).

### WenetSpeech-Yue: large-scale error mining only, not gold

The ASLP-lab WenetSpeech-Yue dataset page declares CC BY-NC 4.0. Its project documentation describes a large Cantonese speech collection and metadata fields including ASR transcript outputs, confidence, Jyutping confidence, timestamps and speaker attributes. This is useful for discovering candidate hard cases and domain coverage, but:
- its non-commercial license is not suitable for an unrestricted commercial product/data release;
- confidence-bearing automatic transcripts are not independent gold;
- any evaluation subset requires manual review against audio and a separate license/source-rights check for the underlying recordings;
- do not redistribute its source audio or metadata in this repository.

Sources: [WenetSpeech-Yue dataset and license](https://huggingface.co/datasets/ASLP-lab/WenetSpeech-Yue), [official project repository](https://github.com/ASLP-lab/WenetSpeech-Yue).

### Magic Data Cantonese datasets: not a primary HK-standard gold source

The inspected MagicHub Cantonese TTS Lite and ASR-CCantCSC listings identify Guangzhou Cantonese and CC BY-NC-ND 4.0. TTS Lite is about 10 minutes from one speaker; ASR-CCantCSC is a 4.25-hour spontaneous conversational corpus from ten speaker pairs. These may help a separately scoped Guangzhou-variant robustness study, but non-commercial/no-derivatives terms constrain redistribution and derivative annotations, and Guangzhou variety is not the selected Hong Kong target. Do not use them as the primary HK Cantonese gold set or copy their audio/transcripts.

Sources: [MagicData Cantonese TTS Lite](https://magichub.com/datasets/magicdata-dialect-cantonese-tts-lite/), [MagicData ASR-CCantCSC](https://magichub.com/datasets/guangzhou-cantonese-conversational-speech-corpus/).

### Corpus decision

1. Prioritize a small SpiCE subset for a new audio-based, manually adjudicated test set, with participant-level split and an explicit Metro Vancouver bilingual-domain label.
2. Keep the existing PyCantonese-derived SpiCE pronunciation dictionary and force-aligned phone tier out of gold annotation.
3. Use WenetSpeech-Yue only as a non-commercial error-mining candidate after rights review; do not call automatic confidence labels gold.
4. Keep MagicHub Guangzhou datasets as a separate, license-restricted regional robustness lead, not the Hong Kong core.
5. No dataset was downloaded, transformed, or copied into the repository in this pass; this is a source-screening decision, not a completed corpus build.


## Additional source verification — 2026-12-18

### ToJyutping lineage: partial evidence refined, not closed

The xjyutping 1.5.0 documentation explicitly says its source pipeline uses the ToJyutping word list to choose among Rime-Cantonese readings and add 512 words. This strengthens the earlier hypothesis that at least part of the ToJyutping word list has a Rime relationship. It does not prove that every entry in the bundled src/ToJyutping/trie.txt is copied from Rime, nor does it provide a complete ToJyutping trie build recipe or per-file rights inventory. Keep the upstream BSD-2-Clause notice and preserve any applicable third-party attribution if data are ever redistributed. Trie redistribution remains BLOCKED pending upstream clarification.

The inspected ToJyutping Python source loads trie.txt directly at runtime; the repository tree inspected here did not expose a source-generation script alongside that file. The BSD code license is verified; historical Rime/OpenCC data lineage is partially traced, while the complete current-trie data provenance and applicable terms remain unresolved.

Sources: [xjyutping 1.5.0 data/licence section](https://ftp.fsid.cvut.cz/CTAN/macros/latex/contrib/xjyutping/xjyutping-doc.pdf#page=8), [ToJyutping Trie.py](https://github.com/CanCLID/ToJyutping/blob/main/src/ToJyutping/Trie.py), [ToJyutping LICENSE](https://github.com/CanCLID/ToJyutping/blob/main/LICENSE).

### SpiCE: published reuse terms confirmed

The official SpiCE download documentation states CC BY 4.0, permits use/copy/sharing/adaptation subject to attribution and no additional restrictions, gives the preferred Dataverse citation and DOI 10.5683/SP2/MJOXP3, lists 34 Cantonese/English talkers with WAV and TextGrid assets, and identifies UBC Behavioural Research Ethics Board protocol H18-02017. This resolves the previously vague question of whether the corpus is openly licensed: the published corpus license is explicit. It does not remove the need to respect the corpus's consent/ethics scope, preserve attribution, keep any redistributed adaptation under compatible terms, or avoid misrepresenting the participant population.

SpiCE remains a suitable source for a small independently re-annotated external-domain set, not a representative Hong Kong population sample. Its existing Jyutping was generated using PyCantonese and its phone tiers were force-aligned/coarsely inspected; neither is independent PyCantonese gold. Use audio and corrected orthographic transcripts only as inputs to fresh annotation, subject to the corpus documentation and ethics scope. No audio has been downloaded and no record has been admitted.

Sources: [SpiCE download, license, citation and ethics](https://spice-corpus.readthedocs.io/en/latest/download/), [SpiCE corpus overview](https://spice-corpus.readthedocs.io/en/stable/).


## ToJyutping source lineage audit and integration decision — 2026-12-18

### Exact upstream artifacts

- Python upstream: [CanCLID/ToJyutping](https://github.com/CanCLID/ToJyutping), inspected at current default branch; current Python package version is 3.2.0.
- Browser upstream: [CanCLID/to-jyutping](https://github.com/CanCLID/to-jyutping), npm package 3.1.1, BSD-2-Clause. The root app pins npm tarball integrity in `package-lock.json`.
- Python upstream `src/ToJyutping/trie.txt` current blob: `2f72975ced950786bf97e5edaea5f6f49379fefb`.
- The trie replacement commit is `ed3630e9c1f62bd19f6bb38bdb52e9d92d3fadc1`; its parent is `2e6544cbe387c91f6badfc05a095354d06058bfe`.
- The pre-trie `preprocess.py` at that parent explicitly downloads Rime's `jyut6ping3.dict.yaml` at commit `5b6d334a878af8cdb180bb48408fae7cf839da1c`. The Rime file blob is `129d1e937a332192858a9b88604b36d585619614`; its adjacent `LICENSE-CC-BY` blob is `f987f3daa1f8637793144323bcd10e330b8db97c` (CC BY 4.0).
- That preprocessing script parses tab-separated entries, uses a default frequency of 0.07 when missing, selects the higher-frequency reading, breaks equal-frequency ties in favor of tone 2, and creates Simplified forms via OpenCC `t2s`. This is a concrete, source-backed lineage for the dictionary before trie encoding.
- The trie replacement commit removed the preprocessing script and added an encoded `trie.txt`; the decoder is inspectable in `Trie.py` and the JavaScript port's `src/Trie.ts`. However, upstream subsequently changed the trie data in dictionary-update commits `448624d6092d4573e0b8d252152d550727e56441` (2024-08-16) and `9b1a4a1977286228f5ebdae595fed656b0b7ee20` (2024-09-24). The latter contains the current trie blob `2f72975ced950786bf97e5edaea5f6f49379fefb`; neither update publishes the source snapshot or the builder used to produce it.

### Licensing decision

The ToJyutping code repository now declares BSD-2-Clause. The pre-trie dictionary path is demonstrably derived from the pinned Rime dictionary (CC BY 4.0), but later upstream dictionary-data commits changed the current trie without publishing corresponding source snapshots or a build recipe. Treat code and data separately: retain the Rime attribution for the known historical derivation, but do not claim that the complete current trie has a fully verified file-level provenance or that BSD-2-Clause alone settles its data rights. The project does not copy the trie into its own source tree.

### What is still not fully reproducible

The upstream tree no longer contains the complete trie serialization/build script. The historical dictionary preprocessor is recoverable from Git history, but the exact encoder, a pinned OpenCC version, and the input snapshots for later dictionary updates are absent. The current `trie.txt` was modified after the initial trie replacement, so the initial Rime source pin cannot by itself establish the provenance of the final blob. A complete reproducible build chain is **PARTIAL**, not DONE_VERIFIED. Upstream maintainer confirmation or an independently reconstructed, source-backed build that reproduces the exact current hash is still required before claiming full provenance.

### Runtime selection and limits

The browser uses ToJyutping JS 3.1.1; Python uses ToJyutping 3.2.0. They are pinned independently, expose character-level candidates and multi-syllable readings, and may differ. The application does not use ToJyutping's own IPA output as its IPA authority: it passes Jyutping through the repository's own typed parser and IPA-first bridge. The selected first candidate remains a baseline choice, not a certainty estimate. Candidate lists and abstentions are surfaced.

No Words.hk, WenetSpeech-Yue, CantoMap, CC-Canto or unlicensed dictionary files were copied into this repository.


## IPA benchmark additions — 2026-12-18

- [CJKI Yue Phonetic Database](https://www.cjk.org/data/chinese/nlp/yue-phonetic-database/) reports 300,000 compound entries and ~80,000 readings/variants for ~13,000 Traditional characters, with accurate IPA/SAMPA transcription available and specialist proofreading. It is a high-value licensed reference lexicon, not an open corpus; seek an evaluation license before use.
- [PyCantonese 5.x `g2p()`](https://docs.pycantonese.org/stable/g2p.html) is a direct Han→IPA baseline with internal segmentation. Compare it as an independent implementation, but do not call it gold: it has its own lexicon and segmentation errors and shares the same broad IPA convention lineage.
- [HKCAC] (Leung & Law, 2001; see the [thesis description](https://etd.ohiolink.edu/acprod/odb_etd/ws/send_file/send?accession=osu1143227948&disposition=attachment#page=112)) is described as eight hours of spontaneous radio speech, ~170,000 characters and 56 Excel files with orthographic and IPA phonetic transcription. The historical HKU download page no longer establishes current availability; rights and data access remain blocked.



## Historical license transition and reproducibility caveat — 2026-12-18

At pre-trie parent `2e6544cbe387c91f6badfc05a095354d06058bfe`, the ToJyutping repository's own `LICENSE` was CC BY 4.0. Trie replacement commit `ed3630e9c1f62bd19f6bb38bdb52e9d92d3fadc1` changed the repository license to BSD-2-Clause while replacing the readable dictionary with generated trie data and deleting the preprocessing script. This does not erase the pinned Rime source dictionary's CC BY 4.0 terms. The historical preprocessor invokes `OpenCC('t2s')`; OpenCC is Apache-2.0, but the exact historical Python distribution/version was not pinned. Later commits `448624d6092d4573e0b8d252152d550727e56441` and `9b1a4a1977286228f5ebdae595fed656b0b7ee20` then modified the trie data again without committing source inputs or a generator. Preserve attribution for the known Rime/OpenCC derivation, but do not infer that it fully describes the current trie; keep data licensing separate from code licensing.

The current Python and JavaScript upstream source trees expose the same trie blob `2f72975ced950786bf97e5edaea5f6f49379fefb`; the exact encoder and later update inputs needed to regenerate it are absent. The project pins the browser npm tarball integrity and Python package version but does not redistribute or modify the trie. This is partial historical source tracing, not a byte-reproducible source build.


## Candidate-selection and segmentation evidence — 2026-12-18

The browser and Python text APIs now expose a top-level `selectionPolicy` stating that ToJyutping's first reading is an engine-primary candidate, while alternatives are engine candidates rather than adjudicated gold. The Cantonese UI labels this as a primary reading plus alternatives; it no longer calls the output a fully context-resolved reading. The IPA card now identifies the project's own Matthews & Yip-based adapter rather than implying that PyCantonese is the runtime implementation.

A captured six-fixture NOT_GOLD smoke run demonstrates why this distinction matters:
- ToJyutping JavaScript 3.1.1 and Python 3.2.0 returned identical Jyutping rows and candidate lists on all six fixed fixtures in the smoke run. This verifies only those fixtures, not full dictionary/corpus parity.
- On `上堂終於講到分數`, ToJyutping's primary result selected `fan1` for `分`, while its candidate list also included `fan6`. PyCantonese 5.0.0 segmented the phrase as `分數` and returned `fan6 sou3`. This is an engine disagreement on a NOT_GOLD example, not evidence that either output is correct.
- The artifact is a smoke capture only. No accuracy score, gold label, or engine winner is inferred.

PyCantonese documents word segmentation for raw strings and optional character offsets; its segmenter is a DAG+HMM hybrid trained from HKCanCor, Rime-Cantonese, Common Voice Cantonese and the Cantonese-Traditional Chinese Parallel Corpus. Its mapping path also uses HKCanCor and Rime-Cantonese. It is therefore a useful differential research baseline, but not gold and not a clean data dependency without file-level license review. The browser/Python product runtime does not currently include this segmenter.

Sources: [PyCantonese character-to-Jyutping](https://docs.pycantonese.org/stable/generated/pycantonese.characters_to_jyutping.html), [word segmentation and offsets](https://docs.pycantonese.org/stable/word_segmentation.html), [G2P composition](https://docs.pycantonese.org/stable/g2p.html).


## Six-fixture differential smoke observation — 2026-12-18

The latest captured NOT_GOLD artifact contains 25 character-aligned reading rows across six curated strings. ToJyutping JavaScript 3.1.1 and Python 3.2.0 agree on all 25 rows. Flattening PyCantonese 5.0.0's word-segmented readings to the same character sequence gives 24/25 reading agreement with ToJyutping; the sole difference is `分` in `上堂終於講到分數` (`fan1` selected by ToJyutping, `fan6` returned by PyCantonese). This is a tiny curated differential smoke sample, not a representative test set, not independent gold, and not an accuracy estimate. The discrepancy is retained as an ambiguity probe rather than resolved by choosing one engine.

## Current-trie provenance re-audit — 2026-12-18

A second pass over the upstream Git history narrows the earlier lineage statement:

- The exact pre-trie preprocess.py at parent 2e6544cbe387c91f6badfc05a095354d06058bfe is blob 0d5a7e417b783c1f1b1120d9a078ad8cb0105cee. It references Rime commit 5b6d334, performs frequency selection (default 0.07; equal-frequency tie favors tone 2), and applies OpenCC t2s.
- The initial trie replacement is commit ed3630e9c1f62bd19f6bb38bdb52e9d92d3fadc1. The current trie.txt was later modified in commit 448624d6092d4573e0b8d252152d550727e56441 (2024-08-16; trie blob 38b00205c6034f57f00c255ffeacae99280c16f5) and again in 9b1a4a1977286228f5ebdae595fed656b0b7ee20 (2024-09-24; current trie blob 2f72975ced950786bf97e5edaea5f6f49379fefb). Both are dictionary-update commits; neither supplies the corresponding input snapshot or generator.
- The separate upstream legacy branch has a different preprocessor revision (blob f4fc48bf86dfdb65f2357ac5f304ed59e019330a) referencing Rime commit 8b65e0f9428398ac32f1d8de3c966ecfe6c8db0d. It is not the direct-parent script for the trie replacement and must not be conflated with the 5b6d334 source path.
- The current Python and JavaScript distributions expose the same trie blob, but identical blob contents do not establish the provenance of the data inside it. The code license remains BSD-2-Clause; the complete current-trie data license/source inventory remains unresolved.

**Decision:** YUE-011 stays **PARTIAL**. Do not redistribute or independently repackage the trie. To close it, obtain upstream file-level source snapshots and the exact generator/OpenCC version, or reconstruct the complete build and reproduce current blob 2f72975 byte-for-byte with all source licenses documented.
## Dual-runtime word-segmentation candidate review — 2026-12-18

PyCantonese 4.2.0 is a real candidate for the structural segmentation stage:

- Its public `segment(text, offsets=True)` API returns each word with exclusive character offsets into the original source string. The documented example and API contract are at https://docs.pycantonese.org/stable/generated/pycantonese.segment.html.
- The 4.2.0 package is MIT-licensed, requires Python >=3.10, and depends on Rustling >=0.8.0. Its training script shows supervised training from HKCanCor and Rime-Cantonese, then unsupervised EM refinement from Common Voice Cantonese and CTCPC. The corresponding source README files identify HKCanCor as CC BY, Rime as CC BY 4.0, Common Voice as MPL 2.0, and CTCPC as CC0. The model itself has no separate model-weight license statement in the inspected package.
- The PyCantonese package also bundles CantoMap data under GPL-3.0, but CantoMap is not imported by the segmenter training script. A package-level integration still needs a file-level data inventory; do not describe the whole wheel as MIT-only.
- A compiler-version-matched WebAssembly pair exists in upstream releases: PyCantonese 4.2.0 wheel `pycantonese-4.2.0-cp310-abi3-emscripten_4_0_9_wasm32.whl` (41,244,134 bytes) and Rustling 0.8.0 wheel `rustling-0.8.0-cp310-abi3-emscripten_4_0_9_wasm32.whl` (1,694,642 bytes). Pyodide 0.29.x uses Emscripten 4.0.9, and micropip 0.11.1 retains legacy Emscripten wheel tags while adding the PEP 783 platform tags. This is a technically plausible pair, but the project has not run an actual browser install. PyCantonese 4.2.0 also has native wheels for the Python versions used by this project.
- Do not substitute the latest PyCantonese 5.0.0 wheel without a new compatibility check: its published WASM asset is tagged Emscripten 4.0.19, while Rustling 0.8/0.9 assets are tagged 4.0.9 and Rustling 0.10.0 is tagged 6.0.1. The official PyCantonese quickstart still shows Pyodide 0.27.5 (Emscripten 3.1.58) with a 4.0.9 wheel tag; that example is not a matching ABI set. Pyodide requires extension wheels to match its ABI.
- Payload is substantial: the PyCantonese 4.2.0 wheel is about 41.2 MB, its compressed segmenter model file is 34,037,187 bytes, and the Rustling WASM wheel is about 1.7 MB, before the Pyodide runtime itself.
- The current `cantonese.html` deliberately declares `script-src 'self'` and `connect-src 'none'`, and the page describes itself as local/offline. Loading Pyodide and GitHub-hosted wheels remotely would require weakening that CSP and introducing network access. Preserving the current offline contract would require vendoring roughly 43 MB of wheels (the wheel already contains the 34 MB model) plus the Pyodide runtime assets.
- The segmenter uses Rime-Cantonese data, so it is a useful structural model but not an independent pronunciation adjudicator for the existing Rime-derived ToJyutping path. No independent segmentation gold benchmark or sentence-prosody/tone-sandhi validation is supplied by this package.

**Decision:** YUE-016 advances from BLOCKED to **PARTIAL**: a plausible dual-runtime candidate and compatible version pair are identified, but the project does not integrate or download it. Acceptance requires a deliberate product decision between a large local/offline bundle and external network loading/CSP changes, followed by actual Pyodide browser installation, Python/browser offset-parity tests, payload/latency measurement, and file-level license review. Sentence prosody remains a separate unresolved task. No dependency, runtime code, CSP, or external network behavior was changed in this audit.