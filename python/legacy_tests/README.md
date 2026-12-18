# Archived Mandarin Python tests

These tests cover the inherited Putonghua/Pinyin engine under python/src/zhua. They are not part of the Cantonese package, source distribution, or active CI acceptance suite.

To run them manually from the repository root, install pypinyin separately and set PYTHONPATH:

```bash
python -m pip install pypinyin==0.55.0 pytest
PYTHONPATH=python/src python -m pytest -q python/legacy_tests
```

Do not use these tests or fixtures as evidence for Cantonese pronunciation.
