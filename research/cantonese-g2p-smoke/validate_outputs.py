#!/usr/bin/env python3
"""Validate smoke artifact shape and Python/JS ToJyutping parity; no gold scoring."""
from __future__ import annotations

import json
import sys
from pathlib import Path


def load(path: str) -> dict:
    data = json.loads(Path(path).read_text(encoding="utf-8"))
    assert data["classification"] == "NON_GOLD_SMOKE_ONLY"
    assert data["scoring_performed"] is False
    assert all(row["gold_status"] == "NOT_GOLD" for row in data["fixtures"])
    return data


def main() -> None:
    if len(sys.argv) != 3:
        raise SystemExit("usage: validate_outputs.py PYTHON_JSON JAVASCRIPT_JSON")
    py = load(sys.argv[1])
    js = load(sys.argv[2])
    py_rows = {row["id"]: row for row in py["fixtures"]}
    js_rows = {row["id"]: row for row in js["fixtures"]}
    assert py_rows.keys() == js_rows.keys(), "fixture ID sets differ"
    fields = ("jyutping", "jyutping_candidates", "ipa", "ipa_candidates")
    for fixture_id in py_rows:
        left = py_rows[fixture_id]["ToJyutping_python"]
        right = js_rows[fixture_id]["ToJyutping_javascript"]
        assert left["status"] == right["status"] == "ok", fixture_id
        for field in fields:
            assert left[field] == right[field], (fixture_id, field, left[field], right[field])
    assert len(py_rows) == 6
    print(f"PASS: ToJyutping Python/JS raw outputs match on {len(py_rows)} NOT_GOLD fixtures.")
    print("No accuracy, linguistic correctness, or PyCantonese agreement score was computed.")


if __name__ == "__main__":
    main()
