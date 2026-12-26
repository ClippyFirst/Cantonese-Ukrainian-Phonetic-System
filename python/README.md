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

## Archived legacy Mandarin source

The old `python/src/zhua/` code and its tests are preserved in the repository only for historical reference. They are excluded from the Cantonese wheel, source distribution and active test suite; the distribution exposes no Mandarin CLI. Do not import or use this code for Cantonese. Archived tests and fixtures live under `python/legacy_tests/` and can be run manually only after separately installing `pypinyin`.

## Data, licensing and provenance

The Cantonese adapter datasets under `cantonese_ukrainian/data/` are generated or source-attested project assets; see the root third-party notices and Cantonese source-research documents for exact licenses and provenance. The project MIT code license does not automatically relicense third-party datasets or the owner's original Mandarin CSV. The Python package is not a validated pronunciation release.

## Batch processing — 2022 administrative archive

Place `full_admin_final_2022-compressed.zip` in the repository root. From the repository root, install the Python engine and optional archive-format readers:

```powershell
cd python
python -m pip install -e ".[batch]"
cd ..
python scripts/batch_cantonese_admin.py
```

The runner scans every supported text attribute and writes UTF-8 CSV, JSONL and a manifest to `output/admin-batch/`. It uses a bounded exact-text transcription cache (up to 8,192 distinct strings), streams completed rows directly to both output files instead of retaining the full result set in RAM, and parses XML-family files incrementally. The manifest reports `transcription_cache_misses` and `duplicate_transcriptions_reused` so cache effectiveness can be measured on the real archive. It preserves the source file, record, field and archive SHA-256. Supported inputs include CSV/TSV/TXT, JSON/GeoJSON/JSONL/NDJSON, XML/KML/GML/OSM, SHP/DBF, XLSX and SQLite/GeoPackage. SHP/DBF and XLSX readers are optional dependencies installed by the `batch` extra. Unsupported file formats and per-file/per-field failures are listed in the manifest; review it before treating the export as complete. The output is a transcription dataset, not a translation or an adjudicated gazetteer.


### Batch CSV columns

The batch CSV is intentionally compact and contains only these columns, in this exact order:

`record_index,field,source_text,jyutping,ipa,ukrainian_practical`.

Source-file provenance, archive SHA-256, record identifiers, romanization metadata, tokens, issue diagnostics and pipeline metadata remain available in the JSONL output and manifest; they are not duplicated into the CSV.
