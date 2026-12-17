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
| [Words.hk / 粵典](https://www.cc-canto.org/download.html) | Large manually edited Cantonese lexical resource; the published research describes over 53,000 entries and detailed Jyutping. | Dataset access/terms are distinct from the research paper. The Words.hk dictionary content is identified as NC Open Data License 1.0 by its public data notices. | Valuable linguistic reference, but do not redistribute or train on its dataset for an unrestricted product without confirming the exact terms and obtaining permission if needed. |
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
