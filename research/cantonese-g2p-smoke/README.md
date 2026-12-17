# Cantonese G2P research harness

This directory is a research-only comparison harness. It is not a production dependency and its smoke fixtures are **NOT_GOLD**. Never calculate accuracy, select a winning engine, or promote a raw engine output to a reference reading from these fixtures.

## Run the non-gold smoke capture

From the repository root:

```sh
python -m pip install -r research/cantonese-g2p-smoke/requirements.txt
npm install --prefix research/cantonese-g2p-smoke --ignore-scripts --no-audit --no-fund
mkdir -p artifacts
python research/cantonese-g2p-smoke/run_python.py artifacts/cantonese-g2p-python.json
node research/cantonese-g2p-smoke/run_javascript.mjs artifacts/cantonese-g2p-javascript.json
python research/cantonese-g2p-smoke/validate_outputs.py artifacts/cantonese-g2p-python.json artifacts/cantonese-g2p-javascript.json
```

The capture runners retain raw outputs and environment/timing metadata. The parity validator checks only ToJyutping Python/JavaScript agreement on the six fixed examples. It does not measure correctness, compare PyCantonese accuracy, or resolve context-sensitive homographs.

## Gold corpus: admission requirements

`gold-corpus-template.json` is intentionally empty. The schema is in `gold-corpus.schema.json`; the executable process gate is `validate_gold_corpus.py`.

A record may be marked `ADJUDICATED` only when it has:
- the exact Hong Kong Cantonese text, enough surrounding context, and an explicit intended interpretation;
- source citation, stable locator, declared license/rights status, and source artifact SHA-256 where available;
- two independent annotations with distinct anonymized annotator IDs;
- a named adjudicator, a rationale, adjudicated Jyutping and IPA, and an explicit IPA convention;
- one fixed split assignment.

A source ID must not cross train/validation/test/challenge splits. For stronger leakage control, group related speakers, recordings, sessions, transcripts and derived excerpts under the same source ID. This validator checks only the ID-level rule; it cannot discover semantic overlap or certify a license.

Use source material independent of the engines under evaluation. In particular, HKCanCor and Rime-Cantonese are documented sources for PyCantonese's G2P mapping and must not be presented as independent held-out PyCantonese test data. Keep any restricted audio/transcripts outside the public repository; publish only metadata or derived annotations when the applicable rights permit it.

The unit tests use synthetic placeholders and make no Cantonese pronunciation claims:

```sh
python research/cantonese-g2p-smoke/validate_gold_corpus.py research/cantonese-g2p-smoke/gold-corpus-template.json
python -m unittest discover -s research/cantonese-g2p-smoke -p 'test_*.py' -v
```
