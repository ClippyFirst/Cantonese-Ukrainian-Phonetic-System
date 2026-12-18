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
