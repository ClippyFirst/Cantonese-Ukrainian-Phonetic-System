# Gold-corpus gate hardening — 2026-12-18

**Branch:** `research/gold-corpus-leakage-groups-2026-12-18`  
**Base:** `f11498a1342407e06a39672ab9de376c570f8402`  
**Scope:** process validation only; no Cantonese pronunciations, benchmark labels, corpus records, or licensing permissions were added.

## Change

The original validator prevented a single `source_id` from appearing in multiple splits. That is insufficient when distinct recordings/transcripts share a participant, recording session, or source-document lineage. Records now require `source.leakage_groups`, an array of stable anonymized grouping IDs. The validator rejects any group appearing across train/validation/test/challenge.

The validator also rejects unknown keys at document, record, source, annotation, and adjudication levels. This closes a mismatch where the JSON Schema declared `additionalProperties: false` but the executable validator silently accepted extra metadata (including misleading license-like fields).

## Acceptance / limitations

- Group IDs are curator-supplied; this gate cannot discover an omitted relationship or semantic duplicate.
- Use all applicable group IDs per record (participant, session, source document, and derived lineage).
- Empty corpus template remains valid. No record is promoted to gold.
- The change does not validate the legal effect of a license declaration or the linguistic correctness of Jyutping/IPA.

## Verification

Pending exact-HEAD GitHub Actions after commit.


## Schema/document contract correction — 2026-12-18

A consistency review found that the original JSON Schema described a single record at its root, while both `gold-corpus-template.json` and `validate_gold_corpus.py` operate on a corpus document envelope. This meant the published schema could not validate the actual empty template.

Corrected `gold-corpus.schema.json` to define the corpus envelope (`schema_version`, `corpus_id`, optional `purpose`, and `records`) and place the existing record contract under `$defs/record`. Updated the harness README to distinguish structural JSON Schema validation from semantic/cross-record checks performed by the Python validator. Added a regression test asserting that the schema root and record item reference match the template/validator contract.

This correction adds no corpus records, pronunciations, licenses or benchmark claims. Cross-record leakage and distinct-person constraints remain enforced by the executable validator because they are not expressible as portable basic JSON Schema constraints. Exact-head CI is required before marking this change verified.


## Schema version type guard — 2026-12-18

Python treats `True == 1`, so the previous validator accidentally accepted JSON `true` as `schema_version: 1`, while the schema intended the integer version literal. Tightened the executable gate to require `type(schema_version) is int` and value `1`; the JSON Schema now explicitly declares `type: integer` alongside `const: 1`. Added a synthetic regression test. The test suite now contains 12 tests. No corpus data or phonetic annotations were added; exact-head CI is pending.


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
