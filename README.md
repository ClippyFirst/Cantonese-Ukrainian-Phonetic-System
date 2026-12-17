# Cantonese for Ukrainians

**Гонконгська кантонська вимова → LSHK Jyutping → IPA → українська практична транскрипція.**

**Статус: research baseline; Cantonese converter is not implemented.** This repository currently contains a mirrored Mandarin implementation. It must not be used or presented as a Cantonese converter: its current runtime resolves Mandarin Pinyin and its existing three output methods are Mandarin-specific.

## Product target

- Variety: Hong Kong Cantonese.
- Romanization: official LSHK Jyutping.
- Pronunciation pipeline: Cantonese text → contextual Jyutping → structured syllable analysis → documented IPA → **one new Ukrainian practical transcription system**.
- Comparative starting point for the Ukrainian output: [Кантонско-русская практическая транскрипция](https://ru.wikipedia.org/wiki/Кантонско-русская_практическая_транскрипция), adapted to Ukrainian phonetics and orthography rather than copied literally.

The inherited Mandarin methods Кірносова, Кірносова—Цісар and НАНУ are not three Ukrainian Cantonese systems. Their CSV and generated mappings are quarantined from Cantonese output development.

## Experimental Cantonese component

A standalone experimental LSHK Jyutping syllable parser and broad IPA adapter now exists at `src/cantonese/jyutping-ipa.js`. A separate reference file covers all 60 scheme-listed rimes plus the two syllabic nasals, with explicit character-table attestation and a flagged `oei` source discrepancy. A matching experimental Python adapter lives in `python/src/cantonese_ukrainian/ipa.py`; both adapters distinguish official scheme membership from character-table attestation. An IPA-first Ukrainian practical adapter proposal is also implemented in `src/cantonese/ukrainian-practical.js` and mirrored in Python; its 60-rime outputs are proposals, with aspiration and front-rounded vowels still under review. Its 2,336-form attestation list is pinned to the LSHK character table; its IPA convention is based on Matthews & Yip (2011: 461–463), following PyCantonese 5.0.0. Run `npm run test:cantonese-ipa` for its focused regression tests. This component does **not** perform contextual Han-to-Jyutping conversion and is not connected to the inherited Mandarin UI or Python runtime. It is not a Cantonese converter.

## Current research and specifications

- [Adaptation audit](./docs/CANTONESE-ADAPTATION-AUDIT.md)
- [Cantonese engine/source research](./docs/CANTONESE-ENGINE-SOURCE-RESEARCH.md)
- [Cantonese phonological token contract](./docs/CANTONESE-PHONOLOGICAL-TOKEN-CONTRACT.md)
- [Ukrainian practical transcription proposal](./docs/CANTONESE-UKRAINIAN-PRACTICAL-TRANSCRIPTION.md)

The Ukrainian proposal explicitly distinguishes /ts/ → ц from [tɕ]/[tʃ] → ч; /h/ from /x/ (proposed г vs х); /ŋ/ from /n/; and reserves дз, дж and ґ for source-backed /d͡z/, /d͡ʒ/ and /g/. Aspiration notation and several vowel/rime choices remain under review. Proposed mappings are not validated gold.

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

**Not release-ready; not yet a functioning Cantonese prototype.** Engine selection, Cantonese data provenance, contextual gold fixtures, the Ukrainian vowel/rime table, aspiration and velar-nasal spelling decisions, independent review, and runtime implementation remain open.
