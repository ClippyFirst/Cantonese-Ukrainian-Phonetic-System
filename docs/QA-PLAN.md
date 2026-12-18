# Cantonese QA plan

This plan defines verification for the active Hong Kong Cantonese product. A test result is valid only for the exact commit and workflow run that executed it.

## Required engineering checks

```bash
npm ci
npm run validate:third-party-notices
npm run generate:data
git diff --exit-code -- src/generated/transcription-map.js python/src/zhua/data/zh-in-ua.csv python/src/cantonese_ukrainian/data
python -m pip install -e "python[test]"
python -m pytest -q python/tests
npm test
npm run test:cantonese-ipa
npm run test:cantonese-rimes
npm run test:cantonese-ukrainian
npm run test:cantonese-text
npm run validate:benchmark-corpus
npm run build
npm run check:release
npm run benchmark
npm run test:browser
```

## Cantonese coverage

- Han input, source spans, Unicode code-point/UTF-16 alignment and punctuation preservation.
- ToJyutping primary/candidate readings and explicit unresolved states.
- Jyutping structural parsing, all documented rimes and syllabic nasals.
- Typed IPA output with segmental form and lexical tone retained.
- IPA-keyed Ukrainian proposal, unsupported IPA abstention and REVIEW_REQUIRED status.
- Browser/Python schema parity on explicitly identified fixtures.
- Cantonese-only Playwright suite: homepage, methodology route, mobile layout, keyboard access, copy behavior, contrast and large-text zoom.
- Mandarin browser suites are archived outside the active Playwright test directory.
- Production bundle contains only Cantonese pages and does not ship the legacy Mandarin HTML routes or Pinyin engine dependencies.

## Evidence boundaries

- Unit tests and fixture parity establish implementation behavior, not pronunciation accuracy.
- ToJyutping candidate ordering is not independent gold.
- PyCantonese or another engine is a comparator, not an adjudicator.
- No accuracy score is permitted until rights-cleared Cantonese audio/text, two independent qualified IPA annotators, adjudication and leakage-safe splits exist.
- Ukrainian output remains a proposal until Cantonese phonetic specialists, Ukrainian orthographic specialists and native readers review it.
- Lexical segmentation, tone sandhi and sentence prosody require separate evidence.

## Manual acceptance

After successful Pages deployment, inspect the actual published Cantonese homepage and methodology page at desktop and 320/360/390/430 px widths; exercise input, example, conversion, copy and clear; record screenshots and browser console status. CI deployment success alone is not manual visual QA.

The exact current pass/fail/blocker ledger is maintained in [the Cantonese handoff](./audits/current/CANTONESE-POST-MERGE-HANDOFF-2026-12-18.md).
