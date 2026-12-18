#!/usr/bin/env python3
"""Validate gold-corpus provenance, annotation independence and split leakage.

Uses only the Python standard library. It does not judge linguistic correctness.
"""
from __future__ import annotations

import json
import re
import sys
from pathlib import Path

SPLITS = {"train", "validation", "test", "challenge"}
STATUSES = {"DRAFT", "PROVISIONAL", "ADJUDICATED"}
REDISTRIBUTION = {"allowed_with_attribution", "restricted", "permission_required", "not_redistributable"}
KINDS = {"recorded_audio", "published_corpus", "native_speaker_elicitation", "lexicographic_reference"}

TOP_LEVEL_KEYS = {"schema_version", "corpus_id", "purpose", "records"}
RECORD_KEYS = {"id", "text", "context", "interpretation", "language_variant", "split", "status", "source", "annotations", "adjudication"}
SOURCE_KEYS = {"source_id", "kind", "citation", "locator", "license", "redistribution", "artifact_sha256", "leakage_groups"}
ANNOTATION_KEYS = {"annotator_id", "jyutping", "segmentation"}
ADJUDICATION_KEYS = {"adjudicator_id", "rationale", "jyutping", "ipa", "ipa_convention"}


def _unknown_keys(value: dict, allowed: set[str], prefix: str) -> list[str]:
    return [f"{prefix} contains unknown field {key!r}" for key in sorted(set(value) - allowed)]


def validate(data: dict) -> list[str]:
    if not isinstance(data, dict):
        return ["corpus document must be an object"]
    errors: list[str] = _unknown_keys(data, TOP_LEVEL_KEYS, "corpus document")
    if type(data.get("schema_version")) is not int or data["schema_version"] != 1:
        errors.append("schema_version must be the integer 1")
    if not isinstance(data.get("corpus_id"), str) or not data["corpus_id"].strip():
        errors.append("corpus_id must be a non-empty string")
    purpose = data.get("purpose")
    if purpose is not None and (not isinstance(purpose, str) or not purpose.strip()):
        errors.append("purpose must be a non-empty string when provided")
    records = data.get("records")
    if not isinstance(records, list):
        return errors + ["records must be an array"]

    seen_ids: set[str] = set()
    source_splits: dict[str, str] = {}
    group_splits: dict[str, str] = {}
    for index, row in enumerate(records):
        prefix = f"records[{index}]"
        if not isinstance(row, dict):
            errors.append(f"{prefix} must be an object")
            continue
        errors.extend(_unknown_keys(row, RECORD_KEYS, prefix))
        for field in ("id", "text", "context", "interpretation", "language_variant", "split", "status", "source", "annotations"):
            if field not in row:
                errors.append(f"{prefix}.{field} is required")

        rid = row.get("id")
        if not isinstance(rid, str) or not re.fullmatch(r"[a-z0-9][a-z0-9-]{2,79}", rid):
            errors.append(f"{prefix}.id must be a lowercase slug of 3–80 characters")
        elif rid in seen_ids:
            errors.append(f"{prefix}.id duplicates {rid}")
        else:
            seen_ids.add(rid)

        for field in ("text", "context", "interpretation"):
            if not isinstance(row.get(field), str) or not row[field].strip():
                errors.append(f"{prefix}.{field} must be non-empty")
        if row.get("language_variant") != "yue-HK":
            errors.append(f"{prefix}.language_variant must be yue-HK")
        split = row.get("split")
        if not isinstance(split, str) or split not in SPLITS:
            errors.append(f"{prefix}.split must be one of {sorted(SPLITS)}")

        source = row.get("source")
        if not isinstance(source, dict):
            errors.append(f"{prefix}.source must be an object")
            source = {}
        errors.extend(_unknown_keys(source, SOURCE_KEYS, f"{prefix}.source"))
        for field in ("source_id", "citation", "locator", "license"):
            if not isinstance(source.get(field), str) or not source[field].strip():
                errors.append(f"{prefix}.source.{field} must be non-empty")
        if not isinstance(source.get("kind"), str) or source.get("kind") not in KINDS:
            errors.append(f"{prefix}.source.kind is invalid")
        if not isinstance(source.get("redistribution"), str) or source.get("redistribution") not in REDISTRIBUTION:
            errors.append(f"{prefix}.source.redistribution is invalid")
        digest = source.get("artifact_sha256")
        if digest is not None and (not isinstance(digest, str) or not re.fullmatch(r"[a-f0-9]{64}", digest)):
            errors.append(f"{prefix}.source.artifact_sha256 must be 64 lowercase hex characters")

        leakage_groups = source.get("leakage_groups")
        valid_groups: list[str] = []
        if not isinstance(leakage_groups, list) or not leakage_groups:
            errors.append(f"{prefix}.source.leakage_groups must be a non-empty array")
        else:
            for group_index, group_id in enumerate(leakage_groups):
                if not isinstance(group_id, str) or not group_id.strip():
                    errors.append(f"{prefix}.source.leakage_groups[{group_index}] must be a non-empty string")
                else:
                    valid_groups.append(group_id)
            if len(valid_groups) != len(set(valid_groups)):
                errors.append(f"{prefix}.source.leakage_groups must not contain duplicates")

        source_id = source.get("source_id")
        if isinstance(source_id, str) and source_id.strip() and isinstance(split, str) and split in SPLITS:
            prior = source_splits.setdefault(source_id, split)
            if prior != split:
                errors.append(f"{prefix}.source.source_id {source_id!r} leaks across {prior!r} and {split!r} splits")
        if isinstance(split, str) and split in SPLITS:
            for group_id in valid_groups:
                prior = group_splits.setdefault(group_id, split)
                if prior != split:
                    errors.append(f"{prefix}.source.leakage_groups {group_id!r} leaks across {prior!r} and {split!r} splits")

        status = row.get("status")
        if not isinstance(status, str) or status not in STATUSES:
            errors.append(f"{prefix}.status is invalid")
        annotations = row.get("annotations")
        if not isinstance(annotations, list):
            errors.append(f"{prefix}.annotations must be an array")
            annotations = []
        annotator_ids: list[str] = []
        for a_index, annotation in enumerate(annotations):
            ap = f"{prefix}.annotations[{a_index}]"
            if not isinstance(annotation, dict):
                errors.append(f"{ap} must be an object")
                continue
            errors.extend(_unknown_keys(annotation, ANNOTATION_KEYS, ap))
            for field in ANNOTATION_KEYS:
                if field not in annotation:
                    errors.append(f"{ap}.{field} is required")
            aid = annotation.get("annotator_id")
            if not isinstance(aid, str) or not aid.strip():
                errors.append(f"{ap}.annotator_id must be non-empty")
            else:
                annotator_ids.append(aid)
            if not isinstance(annotation.get("jyutping"), str) or not annotation["jyutping"].strip():
                errors.append(f"{ap}.jyutping must be non-empty")
            seg = annotation.get("segmentation")
            if not isinstance(seg, list) or not seg or any(not isinstance(x, str) or not x.strip() for x in seg):
                errors.append(f"{ap}.segmentation must be a non-empty array of non-empty strings")
        if len(annotator_ids) != len(set(annotator_ids)):
            errors.append(f"{prefix}.annotations must use distinct annotator IDs")

        adjudication = row.get("adjudication")
        if status == "ADJUDICATED":
            if len(annotator_ids) < 2:
                errors.append(f"{prefix} ADJUDICATED requires at least two independent annotations")
            if not isinstance(adjudication, dict):
                errors.append(f"{prefix} ADJUDICATED requires adjudication metadata")
            else:
                errors.extend(_unknown_keys(adjudication, ADJUDICATION_KEYS, f"{prefix}.adjudication"))
                for field in ADJUDICATION_KEYS:
                    if not isinstance(adjudication.get(field), str) or not adjudication[field].strip():
                        errors.append(f"{prefix}.adjudication.{field} must be non-empty")
                if isinstance(adjudication.get("adjudicator_id"), str) and adjudication["adjudicator_id"] in annotator_ids:
                    errors.append(f"{prefix}.adjudication.adjudicator_id must be distinct from annotators")
        elif adjudication is not None:
            errors.append(f"{prefix} must not publish adjudication while status is {status!r}")
    return errors


def main() -> None:
    if len(sys.argv) != 2:
        raise SystemExit("usage: validate_gold_corpus.py CORPUS.json")
    path = Path(sys.argv[1])
    data = json.loads(path.read_text(encoding="utf-8"))
    errors = validate(data)
    if errors:
        for error in errors:
            print(f"ERROR: {error}", file=sys.stderr)
        raise SystemExit(1)
    count = len(data["records"])
    print(f"PASS: {count} corpus records satisfy provenance, annotation, adjudication and split checks.")


if __name__ == "__main__":
    main()
