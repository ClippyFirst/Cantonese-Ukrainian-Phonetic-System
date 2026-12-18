# Cantonese release checklist

**Current classification: engineering-verified research prototype; not a validated transcription release.**

## Product identity and packaging

- [x] Default browser route is Hong Kong Cantonese.
- [x] Public Cantonese navigation and methodology explain Jyutping → IPA → Ukrainian.
- [x] Cantonese browser runtime is isolated from Mandarin/Pinyin modules.
- [x] Production Vite entries are Cantonese only; release check rejects legacy Mandarin pages in dist/.
- [x] Pinyin packages are development-only and are not production runtime dependencies.
- [x] Python distribution/API/CLI identify Cantonese as the primary engine; The Pinyin Python namespace and its CLI are source-only and excluded from the wheel/sdist and active test suite.
- [ ] Manual production visual QA on the exact deployed SHA.

## Engineering gates

- [ ] npm ci and Python clean wheel/sdist install on exact candidate SHA.
- [ ] Third-party notice/license validator.
- [ ] Deterministic generated-data checks.
- [ ] JavaScript unit/integration and Cantonese-specific adapter tests.
- [ ] Python Cantonese tests and cross-runtime parity tests.
- [ ] Browser regression, keyboard/accessibility, responsive and large-text checks.
- [ ] Production build, bundle-content check and release security check.
- [ ] Benchmark execution and artifact review.

Mark these checked only when the exact current commit has successful workflow evidence; see the handoff.

## Linguistic and data acceptance blockers

- [ ] Complete current ToJyutping trie source inventory and byte-identical reproducible rebuild.
- [ ] Full-dictionary JS/Python parity beyond the limited NOT_GOLD smoke fixtures.
- [ ] Rights-cleared Cantonese speech/text corpus, two independent qualified IPA annotators, adjudication and leakage-safe split.
- [ ] Specialist review of the broad IPA convention and disputed phonological classes.
- [ ] Independent Cantonese phonetic and Ukrainian orthographic review of every proposed mapping class.
- [ ] Ukrainian native-reader evaluation.
- [ ] Licensed lexical segmenter evaluation with source-offset parity and measured browser payload.
- [ ] Separate evidence for tone sandhi and sentence prosody.

No release accuracy score or validated-standard claim is allowed before the corresponding evidence exists.
