# Cantonese for Ukrainians — Python engines

The primary Python interface in this distribution is **Hong Kong Cantonese → Jyutping → IPA → Ukrainian practical proposal**. It is an offline research implementation and is not yet published to PyPI.

Install from the repository:

```bash
python -m pip install ./python
```

## Primary Cantonese API

```python
from cantonese_ukrainian import transcribe_cantonese_text

result = transcribe_cantonese_text("香港人講廣東話。")
print(result["jyutping"])
print(result["ipa"])
print(result["ukrainian"])
```

The full-text engine uses pinned `ToJyutping==3.2.0` for primary and candidate readings, preserves Unicode code-point and UTF-16 source spans, then calls the repository's Jyutping parser, broad IPA adapter and IPA-keyed Ukrainian proposal. Candidate ordering is engine evidence, not independently adjudicated gold. Syllable spacing is not validated lexical word segmentation. Tone sandhi and sentence prosody are not implemented.

## Cantonese CLI

```bash
cantonese-ukrainian "香港人講廣東話。"
cantonese-ukrainian --show-intermediates "香港人講廣東話。"
cantonese-ukrainian --json "香港人講廣東話。"
printf '香港人講廣東話。' | cantonese-ukrainian --show-intermediates
```

The default output is the Ukrainian practical proposal. Use `--show-intermediates` to inspect Jyutping and IPA, or `--json` to retain tokens, source spans, candidates, tones and issue states.

## Cantonese syllable adapters

- `parse_jyutping_syllable(value)` and `jyutping_syllable_to_ipa(value)`: structural Jyutping parsing and broad IPA.
- `transcribe_ipa_syllable(onset_ipa=..., rime_ipa=..., lexical_tone=...)`: IPA-first Ukrainian proposal.
- `transcribe_jyutping_syllable(value)`: inspectable syllable-level bridge.

Unsupported IPA remains explicit; Ukrainian outputs are proposals, not validated orthography. See `docs/CANTONESE-PHONOLOGICAL-TOKEN-CONTRACT.md`, `docs/CANTONESE-ADAPTATION-AUDIT.md` and `docs/CANTONESE-UKRAINIAN-PRACTICAL-TRANSCRIPTION.md`.

## Isolated legacy Mandarin compatibility package

The `zhua` import and `chuktrans` command are retained solely for compatibility with the repository's inherited Mandarin research/tests. They are **not used by the Cantonese browser route, Cantonese Python API or Cantonese CLI**. They implement Putonghua/Pinyin and three Mandarin-specific Ukrainian transcription systems; do not use them for Cantonese. Their dependency `pypinyin` is an optional extra: run `python -m pip install '.[legacy-mandarin]'` from this directory only when you explicitly need the legacy API. The default installation contains only the Cantonese runtime dependency.

## Data, licensing and provenance

The Cantonese adapter datasets under `cantonese_ukrainian/data/` are generated or source-attested project assets; see the root third-party notices and Cantonese source-research documents for exact licenses and provenance. The project MIT code license does not automatically relicense third-party datasets or the owner's original Mandarin CSV. The Python package is not a validated pronunciation release.
