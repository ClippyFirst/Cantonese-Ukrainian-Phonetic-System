# Repository structure and documentation policy

This repository's active product is Hong Kong Cantonese → Jyutping → IPA → Ukrainian. This document distinguishes active Cantonese runtime from quarantined Mandarin legacy code and research-only evidence.

## Current runtime

Browser: index.html / cantonese.html → src/cantonese/text-ui.js → src/cantonese/text-converter.js → to-jyutping@3.1.1 → project Jyutping parser → typed IPA → IPA-keyed Ukrainian proposal.

Python: cantonese_ukrainian.transcribe_cantonese_text() → ToJyutping==3.2.0 → Python Jyutping / IPA / Ukrainian adapters → cantonese-ukrainian CLI.

## Key locations

- src/cantonese/ — active browser Cantonese engine and UI.
- src/styles/cantonese.css — Cantonese-specific layout and visual rules.
- cantonese-methodology.html — active user-facing Cantonese methodology.
- python/src/cantonese_ukrainian/ — active Python Cantonese API, adapters and CLI.
- python/src/cantonese_ukrainian/data/ — Cantonese reference and proposal datasets.
- tests/cantonese-*.test.mjs, tests/browser/cantonese.spec.js and python/tests/test_cantonese_*.py — Cantonese regression tests.
- research/ and docs/ — source provenance, benchmark protocols and acceptance registers.
- scripts/ — generators, validators, release checks and benchmarks.

## Quarantined legacy Mandarin implementation

- mandarin.html and methodology.html — repository-only legacy Mandarin pages; excluded from the production Vite build and public site.
- src/app/, src/data/, src/generated/ and src/main.js — inherited Pinyin and Mandarin transcription runtime.
- zh-in-ua.csv and python/src/zhua/ — inherited Mandarin mappings and source-only Python archive under python/src/zhua/; excluded from the Cantonese wheel/sdist.
- Mandarin Python tests and fixtures are archived under python/legacy_tests/; Mandarin Playwright suites are archived under tests/legacy-mandarin-browser/. Neither archive is part of active CI.

Never import legacy Pinyin modules, Mandarin mappings or the three inherited Ukrainian systems into src/cantonese/ or cantonese_ukrainian. Never use Mandarin fixtures as Cantonese gold.

## Source-of-truth and generated files

- Cantonese phonological token contract and source ledgers define the typed adapter boundary.
- Cantonese LSHK reference/proposal JSON files are source-attested or generated assets; regenerate through documented scripts and verify drift.
- The legacy zh-in-ua.csv is not a Cantonese mapping source.
- Do not hand-edit generated artifacts or invent source evidence.
- Keep source-code licensing distinct from dataset licenses and attribution.

## Documentation layers

1. README — current product identity, quick start and blockers.
2. User guide and Cantonese methodology — user-facing workflow and limits.
3. Product requirements and architecture — current Cantonese behavior only.
4. Source research, phonological contract and adaptation audit — evidence and linguistic scope.
5. Canonical handoff — task ledger, current CI evidence, blockers and branch status.
6. Dated Mandarin plans/audits — historical records only, not active product requirements.