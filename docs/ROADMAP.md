# Cantonese roadmap

This is a scope summary, not a second task register. Exact statuses and evidence are maintained in [the canonical Cantonese handoff](./audits/current/CANTONESE-POST-MERGE-HANDOFF-2026-12-18.md).

## Implemented engineering surface

- Cantonese default browser page and compatibility route.
- Cantonese-specific methodology page.
- Browser ToJyutping → Jyutping parser → typed IPA → IPA-keyed Ukrainian proposal pipeline.
- Python Cantonese API and Cantonese-first CLI.
- Source spans, candidate readings, tone metadata, unresolved and unsupported states.
- LSHK rime/character references and explicit source/license notices.
- Dedicated Cantonese unit, integration, Python, browser and research-protocol tests.
- Production build limited to Cantonese pages; inherited Mandarin pages and Pinyin engine dependencies are not shipped.

## Remaining work in dependency order

1. Verify current PR CI, merge normally only after all required jobs pass, then verify post-merge CI and Pages deployment.
2. Complete source inventory and reproducible rebuild of the currently shipped ToJyutping trie.
3. Expand JS/Python parity across a rights-cleared and linguistically reviewed corpus.
4. Recruit two qualified independent annotators; create adjudicated IPA gold and leakage-safe evaluation splits.
5. Obtain Cantonese phonetic, Ukrainian orthographic and native-reader review of the Ukrainian proposal.
6. Evaluate licensed lexical segmentation and validate source-offset parity; separately investigate tone sandhi and sentence prosody.
7. Perform manual visual/accessibility QA against the deployed site.

Do not infer linguistic accuracy from passing software tests or agreement between engines.
