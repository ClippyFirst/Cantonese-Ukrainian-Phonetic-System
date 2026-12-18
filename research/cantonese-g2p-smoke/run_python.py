#!/usr/bin/env python3
"""Capture non-gold Cantonese G2P smoke outputs; never computes accuracy."""
from __future__ import annotations

import importlib.metadata
import json
import platform
import sys
import time
from pathlib import Path

import ToJyutping
import pycantonese

ROOT = Path(__file__).resolve().parent
FIXTURES = json.loads((ROOT / "fixtures.json").read_text(encoding="utf-8"))["fixtures"]


def capture_tjyutping(text: str) -> dict:
    started = time.perf_counter()
    result = {
        "jyutping": ToJyutping.get_jyutping_list(text),
        "jyutping_candidates": ToJyutping.get_jyutping_candidates(text),
        "ipa": ToJyutping.get_ipa_list(text),
        "ipa_candidates": ToJyutping.get_ipa_candidates(text),
    }
    result["elapsed_ms"] = round((time.perf_counter() - started) * 1000, 3)
    return result


def capture_pycantonese(text: str) -> dict:
    started = time.perf_counter()
    segmented = pycantonese.characters_to_jyutping(text)
    ipa = []
    for _word, reading in segmented:
        ipa.append(pycantonese.jyutping_to_ipa(reading) if reading is not None else None)
    result = {
        "segmented_jyutping": segmented,
        "ipa_by_segment": ipa,
    }
    result["elapsed_ms"] = round((time.perf_counter() - started) * 1000, 3)
    return result


def main() -> None:
    output = {
        "schema_version": 1,
        "classification": "NON_GOLD_SMOKE_ONLY",
        "scoring_performed": False,
        "environment": {
            "python": sys.version,
            "platform": platform.platform(),
            "ToJyutping": importlib.metadata.version("ToJyutping"),
            "pycantonese": importlib.metadata.version("pycantonese"),
        },
        "fixtures": [],
    }
    startup_ms = {}
    first_text = FIXTURES[0]["text"] if FIXTURES else ""
    for engine, fn in (("ToJyutping_python", capture_tjyutping), ("PyCantonese", capture_pycantonese)):
        started = time.perf_counter()
        fn(first_text)
        startup_ms[engine] = round((time.perf_counter() - started) * 1000, 3)
    output["engine_startup_elapsed_ms"] = startup_ms

    for fixture in FIXTURES:
        if fixture.get("gold_status") != "NOT_GOLD":
            raise SystemExit(f"Refusing non-NOT_GOLD fixture: {fixture.get('id')}")
        row = {
            "id": fixture["id"],
            "text": fixture["text"],
            "gold_status": fixture["gold_status"],
            "note": fixture["note"],
        }
        for engine, fn in (("ToJyutping_python", capture_tjyutping), ("PyCantonese", capture_pycantonese)):
            try:
                row[engine] = {"status": "ok", **fn(fixture["text"])}
            except Exception as exc:  # preserve per-engine failures as data
                row[engine] = {"status": "error", "error_type": type(exc).__name__, "error": str(exc)}
        output["fixtures"].append(row)
    destination = Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT / "python-results.json"
    destination.parent.mkdir(parents=True, exist_ok=True)
    destination.write_text(json.dumps(output, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"Wrote {len(output['fixtures'])} non-gold fixture rows to {destination}")


if __name__ == "__main__":
    main()
