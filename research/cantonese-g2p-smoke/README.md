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

`gold-corpus-template.json` is intentionally empty. The JSON Schema in `gold-corpus.schema.json` describes the complete corpus document (`schema_version`, `corpus_id`, optional `purpose`, and `records`) and defines each record under `$defs/record`. The executable process gate is `validate_gold_corpus.py`; it additionally enforces cross-record source/leakage-group split isolation and distinct annotator/adjudicator identities, which ordinary JSON Schema cannot express portably.

A record may be marked `ADJUDICATED` only when it has:
- the exact Hong Kong Cantonese text, enough surrounding context, and an explicit intended interpretation;
- source citation, stable locator, declared license/rights status, and source artifact SHA-256 where available;
- two independent annotations with distinct anonymized annotator IDs;
- a named adjudicator, a rationale, adjudicated Jyutping and IPA, and an explicit IPA convention;
- one fixed split assignment;
- one or more anonymized `source.leakage_groups` identifiers for every related speaker, recording session, transcript lineage, or derived excerpt.

A source ID must not cross train/validation/test/challenge splits. Nor may any leakage-group ID cross those splits: for example, two different recordings from the same participant must remain in one split. Use stable anonymized group IDs such as `speaker:participant-001`, `session:session-014`, or `transcript:source-document-02`. Add all applicable groups to each record. This prevents obvious participant/session/source leakage when identifiers are supplied; it cannot detect semantic overlap if the curator fails to link related records. This validator does not certify a license or linguistic correctness.

Use source material independent of the engines under evaluation. In particular, HKCanCor and Rime-Cantonese are documented sources for PyCantonese's G2P mapping and must not be presented as independent held-out PyCantonese test data. Keep any restricted audio/transcripts outside the public repository; publish only metadata or derived annotations when the applicable rights permit it.

The unit tests use synthetic placeholders and make no Cantonese pronunciation claims:

```sh
python research/cantonese-g2p-smoke/validate_gold_corpus.py research/cantonese-g2p-smoke/gold-corpus-template.json
python -m unittest discover -s research/cantonese-g2p-smoke -p 'test_*.py' -v
```
