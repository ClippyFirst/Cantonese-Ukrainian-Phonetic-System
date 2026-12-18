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
