# Cantonese for Ukrainians

**Гонконгська кантонська вимова → LSHK Jyutping → IPA → українська практична транскрипція.**

**Статус: experimental Cantonese text converter is implemented; not release-ready.** The original home page remains the inherited Mandarin converter. A separate Cantonese page at [`cantonese.html`](./cantonese.html) now converts text through ToJyutping primary/candidate readings → project IPA adapter → Ukrainian proposal. It is a research prototype with unresolved data reproducibility, IPA gold, segmentation and expert-validation gates.

## Product target

- Variety: Hong Kong Cantonese.
- Romanization: official LSHK Jyutping.
- Pronunciation pipeline: Cantonese text → contextual Jyutping → structured syllable analysis → documented IPA → **one new Ukrainian practical transcription system**.
- Comparative starting point for the Ukrainian output: [Кантонско-русская практическая транскрипция](https://ru.wikipedia.org/wiki/Кантонско-русская_практическая_транскрипция), adapted to Ukrainian phonetics and orthography rather than copied literally.

The inherited Mandarin methods Кірносова, Кірносова—Цісар and НАНУ are not three Ukrainian Cantonese systems. Their CSV and generated mappings are quarantined from Cantonese output development.

## Experimental Cantonese component

A standalone experimental LSHK Jyutping syllable parser and broad IPA adapter now exists at `src/cantonese/jyutping-ipa.js`. A separate reference file covers all 60 scheme-listed rimes plus the two syllabic nasals, with explicit character-table attestation and a flagged `oei` source discrepancy. A matching experimental Python adapter lives in `python/src/cantonese_ukrainian/ipa.py`; both adapters distinguish official scheme membership from character-table attestation. An IPA-first Ukrainian practical adapter proposal is also implemented in `src/cantonese/ukrainian-practical.js` and mirrored in Python; its 60-rime outputs are proposals, with aspiration and front-rounded vowels still under review. Its 2,336-form attestation list is pinned to the LSHK character table; its IPA convention is based on Matthews & Yip (2011: 461–463), following PyCantonese 5.0.0. Run `npm run test:cantonese-ipa` for its focused regression tests. The separate Cantonese text path now uses pinned `to-jyutping@3.1.1` in the browser and `ToJyutping==3.2.0` in Python. It preserves per-code-point source spans, candidates, multiple syllables per character, punctuation, unresolved characters and typed IPA/Ukrainian statuses. It is linked from the main navigation. Its output is syllable-spaced; lexical word boundaries are not asserted. Python/JS engine package versions differ, so exact engine parity remains a verification task.

## Current research and specifications

- [Adaptation audit](./docs/CANTONESE-ADAPTATION-AUDIT.md)
- [Cantonese engine/source research](./docs/CANTONESE-ENGINE-SOURCE-RESEARCH.md)
- [Cantonese phonological token contract](./docs/CANTONESE-PHONOLOGICAL-TOKEN-CONTRACT.md)
- [Ukrainian practical transcription proposal](./docs/CANTONESE-UKRAINIAN-PRACTICAL-TRANSCRIPTION.md)

The Ukrainian proposal explicitly distinguishes /ts/ → ц from [tɕ]/[tʃ] → ч; /h/ from /x/ (proposed г vs х); /ŋ/ from /n/; and reserves дз, дж and ґ for source-backed /d͡z/, /d͡ʒ/ and /g/. Aspiration notation and several vowel/rime choices remain under review. Proposed mappings are not validated gold.

## Current Cantonese converter

Open [`Кантонський конвертер`](./cantonese.html). The browser page keeps the inherited Mandarin converter separate. The Python API is `cantonese_ukrainian.transcribe_cantonese_text()`.

- Engine reading selection: ToJyutping (contextual candidate trie; not accepted as gold).
- IPA: repository-owned Jyutping parser and broad IPA adapter, with lexical tone retained in the IPA output.
- Ukrainian: repository-owned IPA-keyed proposal; rows remain `PROPOSED` or `REVIEW_REQUIRED` and unsupported IPA abstains.
- Text output currently spaces syllables and preserves source punctuation; it does not claim validated lexical word segmentation.
- The pre-trie ToJyutping preprocessing path is traced to a pinned Rime dictionary and OpenCC conversion, but later upstream commits changed the shipped trie without publishing matching source snapshots or a builder. Complete current-trie provenance and byte-for-byte reproducibility remain unresolved. See the source research and third-party notices.
- IPA benchmark protocol and dataset assessment: [`research/cantonese-ipa-benchmark/`](./research/cantonese-ipa-benchmark/README.md). No independent IPA gold records have been admitted.

## Required engineering sequence

1. Select and benchmark a contextual Cantonese Jyutping engine against source-backed held-out fixtures.
2. Pin the exact LSHK inventory and all data sources with per-file provenance and licenses.
3. Implement a typed Jyutping parser and a versioned Cantonese IPA adapter.
4. Implement one separate Ukrainian mapping dataset, schema, validator and deterministic generator.
5. Port browser and Python runtimes to the same contract; verify parity and abstention behavior.
6. Obtain independent Cantonese phonetic and Ukrainian phonological/orthographic review.

## Inherited implementation (not Cantonese-capable)

The mirrored browser and Python code still uses Mandarin-specific engines, Pinyin-keyed data and Mandarin Pinyin-to-IPA rules. Its CI success only validates the inherited Mandarin baseline and repository mechanics. It is not evidence of Cantonese correctness.

Do not run a production build and infer that the product is Cantonese-ready. Do not add Cantonese entries to the inherited Mandarin CSV.

## Development environment

The inherited baseline expects Node.js >=22.12.0. Its original scripts include:

~~~bash
npm ci
npm test
npm run build
npm run check:release
~~~

These commands currently exercise the inherited Mandarin implementation. They do not validate the Cantonese research target until the runtime and test fixtures are replaced.

## Release status

**Not release-ready; an experimental end-to-end text path now exists.** Remaining gates include complete current-trie source provenance and reproducible rebuild, broader JS/Python engine parity, independent IPA gold data, licensed word segmentation and prosody, Ukrainian vowel/rime/aspiration/velar-nasal decisions, and specialist/native-reader validation.


## Independent Cantonese → IPA benchmark research

See [`research/cantonese-ipa-benchmark/README.md`](../research/cantonese-ipa-benchmark/README.md) for the source comparison, licensing limits and executable IPA-PER/tone/coverage scorer. The public yue-g2p-benchmark and xjyutping published scores evaluate Han-to-Jyutping, not direct IPA accuracy. SpiCE's existing phone tier is force-aligned from a PyCantonese-derived pronunciation dictionary and was not manually corrected; it is not independent IPA gold. HKCAC has historical IPA transcription and CUSYL is a strong syllable/acoustic candidate, but access, rights and label formats are not yet admitted.
