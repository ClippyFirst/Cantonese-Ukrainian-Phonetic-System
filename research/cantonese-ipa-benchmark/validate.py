#!/usr/bin/env python3
"""Evidence-gated validator for independent Cantonese IPA gold records."""
from __future__ import annotations
import json
import sys
from pathlib import Path

REQUIRED = {"id", "text", "context", "split", "source", "leakage_groups", "annotations", "adjudication", "ipa_convention"}
SPLITS = {"train", "validation", "test", "challenge"}


def validate(document: dict) -> list[str]:
    errors: list[str] = []
    if type(document.get("schema_version")) is not int or document.get("schema_version") != 1:
        errors.append("schema_version must be integer 1")
    if not isinstance(document.get("records"), list):
        return errors + ["records must be an array"]
    seen: set[str] = set()
    groups: dict[str, str] = {}
    for index, row in enumerate(document["records"]):
        where = f"records[{index}]"
        if not isinstance(row, dict):
            errors.append(f"{where} must be an object")
            continue
        missing = REQUIRED - row.keys()
        if missing:
            errors.append(f"{where} missing: {', '.join(sorted(missing))}")
            continue
        record_id = row.get("id")
        if not isinstance(record_id, str) or not record_id:
            errors.append(f"{where}.id must be a non-empty string")
        elif record_id in seen:
            errors.append(f"{where} duplicate id {record_id}")
        else:
            seen.add(record_id)
        if not isinstance(row.get("text"), str) or not row.get("text"):
            errors.append(f"{where}.text must be a non-empty string")
        if not isinstance(row.get("context"), str) or not row.get("context"):
            errors.append(f"{where}.context must be a non-empty string")
        if not isinstance(row.get("split"), str) or row.get("split") not in SPLITS:
            errors.append(f"{where}.split must be one of {sorted(SPLITS)}")
        if row.get("ipa_convention") != document.get("ipa_convention"):
            errors.append(f"{where}.ipa_convention differs from corpus convention")
        source = row.get("source", {})
        if not isinstance(source, dict) or not all(source.get(key) for key in ("name", "locator", "license_or_rights", "artifact_sha256")):
            errors.append(f"{where}.source needs name, locator, license_or_rights and artifact_sha256")
        leakage = row.get("leakage_groups")
        if not isinstance(leakage, list) or not leakage:
            errors.append(f"{where}.leakage_groups must be a non-empty array")
        else:
            for group in leakage:
                if not isinstance(group, str) or not group:
                    errors.append(f"{where}.leakage_groups contains an empty/non-string id")
                    continue
                previous = groups.setdefault(group, row["split"])
                if previous != row["split"]:
                    errors.append(f"leakage group {group!r} crosses {previous}/{row['split']}")
        annotations = row.get("annotations", [])
        if not isinstance(annotations, list) or len(annotations) != 2:
            errors.append(f"{where} requires exactly two independent annotations")
        else:
            if not all(isinstance(item, dict) for item in annotations):
                errors.append(f"{where} annotations must be objects")
            else:
                ids = [item.get("annotator_id") for item in annotations]
                if not all(ids) or len(set(ids)) != 2:
                    errors.append(f"{where} annotator ids must be distinct and non-empty")
                for item in annotations:
                    if not item.get("ipa_segmental") or not item.get("tone"):
                        errors.append(f"{where} annotations require ipa_segmental and tone")
        adjudication = row.get("adjudication", {})
        if not isinstance(adjudication, dict) or not all(adjudication.get(key) for key in ("adjudicator_id", "ipa_segmental", "tone", "rationale")):
            errors.append(f"{where}.adjudication requires adjudicator_id, ipa_segmental, tone and rationale")
        elif isinstance(annotations, list) and all(isinstance(a, dict) for a in annotations) and adjudication.get("adjudicator_id") in [a.get("annotator_id") for a in annotations]:
            errors.append(f"{where} adjudicator must be distinct from annotators")
        if row.get("gold_status") != "ADJUDICATED":
            errors.append(f"{where}.gold_status must be ADJUDICATED")
    return errors


def main() -> int:
    path = Path(sys.argv[1]) if len(sys.argv) > 1 else Path(__file__).with_name("gold-template.json")
    document = json.loads(path.read_text(encoding="utf-8"))
    errors = validate(document)
    if errors:
        print("\n".join(errors), file=sys.stderr)
        return 1
    print(f"Validated {len(document['records'])} adjudicated IPA gold records; no license or linguistic correctness is certified.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
