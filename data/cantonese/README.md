# Cantonese source data

## LSHK Jyutping attested syllable inventory

`lshk-attested-jyutping-syllables.json` is derived from the `list.tsv` character table in the LSHK Jyutping Table repository.

- Upstream: https://github.com/lshk-org/jyutping-table
- Pinned upstream commit: `dad2dd6d6f02fc51138ecc6818f7b38eba5c2ad3`
- Source blob (`list.tsv`): `522f41701dd10c4da08d82923ef7ae40d14b9ffb`
- License: CC BY 4.0 — https://creativecommons.org/licenses/by/4.0/
- Derived output: 2,336 unique Jyutping syllable forms, including tone digits, extracted from the character table's `JP` column.

Attribution: Linguistic Society of Hong Kong, *Jyutping Table*. The project extracts and deduplicates Jyutping forms from the pinned `list.tsv`; it does not redistribute the complete character-to-pronunciation table.

**Scope warning:** this is an attested character-table inventory, not a complete theoretical syllable grammar, word list, or colloquial vocabulary. A structurally valid Jyutping form absent from this file is reported as not attested in this particular source; it is not automatically rejected as invalid.

## IPA adapter reference

The initial Jyutping-to-IPA mapping convention is based on Matthews & Yip (2011: 461–463), following the inspectable implementation in PyCantonese 5.0.0:

- Upstream: https://github.com/jacksonllee/pycantonese
- Pinned source commit: `3d729c01e53f6056cb1c6c527953837e9a106147`
- Relevant upstream source: `src/pycantonese/jyutping/ipa.py`
- Upstream code license: MIT.

The Cantonese repository implements its own small adapter and does not copy the upstream module wholesale. Context-conditioned nucleus/coda realizations and the tone contour table are attributed in the adapter documentation. The IPA convention is an initial broad convention, not a claim of narrow phonetic coverage for every Hong Kong speaker.


## Official LSHK rime-to-IPA reference matrix

`lshk-rime-ipa-reference.json` records the 60 rimes listed in the current LSHK Jyutping scheme and their broad segmental IPA values under the pinned PyCantonese/Matthews–Yip convention. The two syllabic nasal forms `m` and `ng` are listed separately because LSHK describes them as syllabic nasals, not ordinary nucleus+coda rimes.

The current scheme page notes that rimes `a` and `oet` were added in 2018. The LSHK character-table snapshot attests `oet` but not `a`; the matrix retains `a` because it belongs to the scheme, and marks its character-table attestation as false.

The pinned character table also contains one form with rime `oei` (`穗`, `soei2`) that is not listed in the current scheme's rime table. It is explicitly recorded as REVIEW_REQUIRED and excluded from the canonical 60-rime matrix pending source clarification. This is not silently normalized to `eoi`.


## Ukrainian practical transcription proposal data

- `ukrainian-rime-proposal.json`: proposed IPA-rime → Ukrainian orthographic mapping for all 60 official scheme rimes and the two syllabic nasal forms. The mappings are project-authored proposals, not upstream source data or a validated standard.
- `ukrainian-onset-proposal.json`: proposed IPA-onset → Ukrainian practical spelling table, including explicit REVIEW_REQUIRED aspiration and velar-nasal cases.

The proposal uses the six-vowel Ukrainian inventory and the absence of contrastive vowel length described in Pompino-Marschall, Steriopolo & Żygis (2017), “Ukrainian”, Journal of the IPA, DOI 10.1017/S0025100316000372. Source: https://www.cambridge.org/core/journals/journal-of-the-international-phonetic-association/article/ukrainian/D20ECF62B57E4162670BD938A4B8EA33.

These files are project decisions and carry no claim of external expert approval. REVIEW_REQUIRED rows must not be promoted to verified mappings without native-reader/specialist evaluation.
