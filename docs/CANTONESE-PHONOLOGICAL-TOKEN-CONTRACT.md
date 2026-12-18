# Cantonese phonological token contract

**Status:** proposed implementation contract for the confirmed Hong Kong Cantonese + LSHK Jyutping target. This defines the adapter boundary; it does not yet assert complete phonetic coverage.

## Pipeline

```text
Unicode input
  -> preserve source spans / non-Cantonese spans
  -> word segmentation and pronunciation resolution
  -> LSHK Jyutping syllable parsing
  -> normalized phonological token
  -> IPA realization adapter
  -> one Ukrainian practical adaptation system
  -> structured conversion result
```

Jyutping is the normalized lexical romanization. IPA is the inspectable phonetic adapter boundary. The single Ukrainian practical system must consume the normalized IPA/phonological token, not source Han characters or raw Jyutping. Its design is specified in docs/CANTONESE-UKRAINIAN-PRACTICAL-TRANSCRIPTION.md; it is a proposal, not yet validated. Retain Jyutping and source evidence for auditability.

## Per-syllable record

A resolved syllable should carry at least:

| Field | Type / meaning |
|---|---|
| `sourceSpan` | Exact Unicode source range and source text |
| `wordSpan` | Segmented lexical unit and range |
| `jyutping` | Normalized LSHK Jyutping syllable, including tone digit |
| `onset` | Parsed Jyutping onset; empty string means zero onset |
| `nucleus` | Parsed Jyutping nucleus |
| `coda` | Parsed Jyutping coda; preserve stop/nasal/vocalic distinctions |
| `lexicalTone` | One of `1`–`6`; never infer from IPA text |
| `checked` | Derived boolean: coda is `p`, `t`, or `k` |
| `ipa` | IPA segmental realization, with the chosen transcription convention |
| `toneContour` | Separate surface/phonetic contour if available; not conflated with lexical tone |
| `syllableType` | `ordinary`, `syllabic-nasal`, or explicitly typed special case |
| `status` | `resolved`, `ambiguous`, `unsupported`, or `invalid-input` |
| `inventoryStatus` | Whether the normalized syllable is attested in the pinned LSHK character table; this is not a complete phonotactic validity judgment |
| `rimeStatus` | Whether the parsed nucleus+coda is listed in the current official LSHK scheme, or is a separately listed syllabic nasal |
| `candidates` | Ranked candidate records with source and score semantics, if available |
| `provenance` | Engine, version, dictionary/source identifiers, source row or model artifact |
| `uncertainty` | Explicit reasons, confidence semantics, or abstention explanation |

The final TypeScript/Python schema may refine names and represent source spans in runtime-native structures, but it must not drop these distinctions.

## Invariants

1. Jyutping parsing is structural: onset + nucleus + coda + tone. Validate against the LSHK inventory; do not accept arbitrary regex-shaped syllables as valid.
2. Tone is a lexical category (1–6) and remains separately addressable after IPA generation.
3. Checked syllables retain their coda identity. Never rewrite `-p/-t/-k` as an ordinary open syllable or discard unreleased-stop detail from the IPA layer.
4. Syllabic `m` and `ng` are valid syllable forms, not missing onsets or malformed data.
5. Candidate ranking is not gold evidence. Preserve multiple readings and ambiguity when the source cannot resolve them.
6. Unknown characters, missing dictionary entries, unsupported colloquial spellings and unresolved context must be represented as abstentions/issues; no Mandarin Pinyin fallback and no guessed IPA.
7. Non-Cantonese spans and punctuation survive conversion unchanged.
8. The Ukrainian adaptation is one project-specific practical system. Its IPA-to-Ukrainian mapping is independent of the Cantonese G2P engine. Missing values remain missing; unsupported values abstain.
9. Provenance follows each resolved reading and each Ukrainian mapping row through generated files and final results.
10. IPA convention changes are versioned data/adapter changes and require fixture updates, not silent string substitutions.

## Tone and checked-syllable handling

The LSHK romanization writes tone digits 1–6 after syllables. Keep the digit as `lexicalTone`. A checked syllable is identified by its stop coda, not by tone alone. Traditional entering-tone categories are associated with checked syllables, but the actual LSHK tone number and the coda must both be retained. Surface contour, duration and any speaker/style-conditioned realization are separate phonetic observations and must not be fabricated from a lexical tone digit.

Tone sandhi / changed-tone readings are lexical/contextual pronunciation resolution. Where an engine returns a changed-tone form, record the selected Jyutping and its context/source; do not silently overwrite the dictionary citation form. If the engine cannot identify the context, return alternatives or abstain.

## Adapter contract

A pronunciation engine adapter should return:

- segmented words with exact source spans;
- one or more Jyutping candidates per syllable;
- explicit primary/alternative status and documented score semantics (or no score);
- source/version and dictionary/model provenance;
- explicit unknown/unsupported status.

A separate parser validates and decomposes Jyutping. A separate IPA adapter maps the parsed form to the project's chosen IPA convention. Keeping these boundaries independent lets the project compare ToJyutping and PyCantonese without confusing engine output with the gold phonological representation.

## Required conformance fixtures

- zero onset and all onset clusters (including `gw`, `kw`, `ng`);
- all LSHK nuclei and legal finals;
- `-p/-t/-k`, `-m/-n/-ng`, `-i/-u` codas;
- syllabic `m` and `ng`;
- tone 1–6 in legal syllable environments;
- checked syllables stratified by coda and tone;
- multi-syllable word boundaries;
- polyphonic characters and changed-tone cases;
- malformed Jyutping and unsupported characters;
- preservation of punctuation, Latin text, digits and mixed-script spans.

## Non-goals of this contract

This is not a claim that broad IPA captures every Hong Kong speaker's phonetic realization. It is not a commitment to a specific tone contour notation, narrow IPA, a single lexical engine, or a Ukrainian transliteration standard. Those choices require separate documented decisions and evidence.


## Implemented reference adapter (experimental)

An experimental JavaScript Jyutping parser/IPA adapter now exists at `src/cantonese/jyutping-ipa.js`, with tests in `tests/cantonese-ipa.test.mjs`.

The adapter:
- decomposes one Jyutping syllable into onset, nucleus, coda and lexical tone;
- reports checkedness from stop codas and identifies syllabic nasal syllables;
- separately reports whether the syllable occurs in the pinned LSHK character-table snapshot;
- returns segmental IPA, tone contour and lexical tone as separate fields.

The character-table set contains 2,336 distinct Jyutping forms from the pinned LSHK `list.tsv` snapshot. It is an attestation list, not a complete legal-syllable grammar. Therefore `not-attested-in-lshk-character-table` is informational and must not be treated as `invalid-input`.

The IPA adapter uses the broad Matthews & Yip (2011: 461–463) convention documented by PyCantonese 5.0.0. It preserves aspirated/unaspirated stop contrasts, the /ts/–/tsʰ/ contrast, unreleased checked stops, contextual vowel realizations, syllabic nasals and separate tone metadata. Exact source revisions and attribution are recorded in `data/cantonese/README.md`.

This paragraph records the original syllable-adapter scope. A separate contextual Han-text pipeline has since been implemented; see the dated section below.


## Complete scheme-listed rime reference

The official LSHK scheme's 60 listed rimes now have a corresponding broad IPA reference table in data/cantonese/lshk-rime-ipa-reference.json. The two syllabic nasals m and ng are represented separately. This table is a phonological reference layer, not a Ukrainian orthographic mapping.

Keep three facts separate:
- scheme membership (is this a rime in the current LSHK scheme?);
- character-table attestation (does the pinned LSHK character list contain an example?);
- runtime structural validity (does the input parse as a Jyutping syllable?).

For example, rime a is in the current scheme (added in 2018) but is not attested in the pinned character table. Conversely, the table has a form soei2 (穗) with rime oei, which is not listed in the current scheme; it is held for review, not silently normalized.


## Cross-runtime adapter boundary

The same experimental syllable parser and IPA contract now has two isolated implementations:
- JavaScript: src/cantonese/jyutping-ipa.js
- Python: python/src/cantonese_ukrainian/ipa.py

Both use the same pinned canonical JSON data, synchronized by scripts/generate-mappings.mjs. The Python implementation is packaged separately as cantonese_ukrainian and is not inserted into the inherited Mandarin zhua namespace. Tests cover shared examples and all 60 scheme-listed rimes.

The original parity gate was limited to Jyutping syllable → broad IPA. The text-level pipeline now exists in both JS and Python, but the ToJyutping versions differ (JS 3.1.1 vs Python 3.2.0); parity is demonstrated only on a shared smoke fixture, not the complete dictionary or contextual segmentation.


The adapters now report both statuses independently. For example:
- `a1`: scheme-listed rime, not attested in the pinned character table;
- `zi5`: scheme-listed rime, but this particular syllable+tone form is not attested in the character table;
- `soei2`: attested in the character table, but its `oei` rime is not listed in the current official scheme and is held for review.

These are not interchangeable states and none should be silently converted into another.


## IPA-first Ukrainian practical adapter

A proposal-level implementation now exists at src/cantonese/ukrainian-practical.js, with a Python counterpart at python/src/cantonese_ukrainian/ukrainian.py. The adapter accepts IPA onset and IPA rime fields only; it does not accept Jyutping or Han text as its mapping key. The Jyutping→IPA adapter exposes onsetIpa and rimeIpa explicitly for this boundary.

The proposal data are:
- data/cantonese/ukrainian-onset-proposal.json;
- data/cantonese/ukrainian-rime-proposal.json (all 60 official LSHK rimes plus separate syllabic nasal entries).

The output is segmental Ukrainian practical spelling. Lexical tone remains in the token metadata and is omitted from default spelling; it is not converted to Ukrainian stress. Unsupported IPA values abstain. Proposal/review status and neutralized contrasts are returned with each result.

The vowel choices are based on the six-vowel Ukrainian inventory /i ɪ ɛ a ɔ u/ and non-contrastive vowel length in the JIPA Ukrainian illustration. Mappings for front-rounded Cantonese vowels, aspiration digraphs, /ŋ/ as нг, glide rendering and syllabic nasals remain REVIEW_REQUIRED. This is an experimental system proposal, not an independently validated standard.


## Executable per-syllable bridge — 2026-12-18

The experimental JS and Python packages now expose a small, explicit per-syllable bridge:

- JavaScript: `transcribeJyutpingSyllable()` from `src/cantonese/ukrainian-practical.js`.
- Python: `transcribe_jyutping_syllable()` from `cantonese_ukrainian`.

The bridge calls the Jyutping parser/IPA adapter first, then passes only `onsetIpa`, `rimeIpa` and separate `lexicalTone` metadata to the Ukrainian adapter. It returns the inspectable IPA record and a nested Ukrainian proposal result. Unsupported IPA rimes remain explicit `UNSUPPORTED` results (for example the held-out `oei` table outlier); no fallback spelling is guessed. The result remains PROPOSED/REVIEW_REQUIRED according to the existing mapping table.

This closes the previously missing executable **syllable-level adapter connection**. The separate text-level pipeline is documented below. Neither bridge establishes validated Ukrainian orthography or a production-ready converter. No linguistic gold claim follows from adapter consistency.



## Experimental full-text path: engine-primary reading plus candidates — 2026-12-18

The experimental browser page `cantonese.html` and Python API `cantonese_ukrainian.transcribe_cantonese_text()` implement:

`Han text → ToJyutping engine-primary reading + candidate alternatives → per-syllable Jyutping parse → typed broad IPA (segmental IPA + lexical tone/contour) → IPA-keyed Ukrainian proposal`.

The text layer preserves Unicode code-point and UTF-16 source spans, candidate lists, multiple syllables assigned to one character, punctuation and unknown source characters. Unsupported Jyutping/IPA is surfaced rather than guessed. Tone is carried separately (`lexicalTones`, `toneContours`) and remains in IPA output; the Ukrainian proposal omits tone from orthographic output. Current rendering spaces syllables; it does not claim lexical word segmentation. Browser and Python engine package versions differ; shared fixture parity is not complete corpus parity.


## Text adapter conformance status — 2026-12-18

The current ToJyutping-backed text adapter is **not yet conformant** with the full adapter contract above: it supplies per-code-point reading rows and exact character spans, but it does not supply validated lexical word segments or word-level offsets. It chooses the engine-primary reading and preserves alternative candidates; that primary selection is not adjudicated. A six-fixture NOT_GOLD smoke run showed JS 3.1.1 and Python 3.2.0 parity on those fixtures only. It does not establish complete dictionary or corpus parity.

The product API reports this explicitly through `selectionPolicy` and `segmentation`; the browser UI shows the same policy. Do not silently promote the current per-character token stream to a word-segmented phonological representation. A future segmenter must return word spans, preserve character/syllable alignment, have source and training-data provenance, and pass a dual-runtime parity gate. Phrase-level tone sandhi/prosody remains outside the current implementation.
