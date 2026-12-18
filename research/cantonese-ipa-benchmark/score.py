#!/usr/bin/env python3
"""Score IPA predictions against adjudicated IPA gold; never scores non-gold rows."""
from __future__ import annotations
import argparse
import json
import unicodedata
from pathlib import Path
from validate import validate


def ipa_segments(value: str) -> list[str]:
    """Group IPA bases with combining marks, length marks and tie-bar affricates."""
    result: list[str] = []
    join_next = False
    for char in unicodedata.normalize("NFD", value):
        if char.isspace():
            continue
        if char == "͡" or char == "͜":
            if result:
                result[-1] += char
            join_next = True
            continue
        if unicodedata.combining(char) or char in {"ː", "ˑ", "ʰ", "ʷ", "ʲ", "ˠ", "ˤ", "˞"}:
            if result:
                result[-1] += char
            continue
        if join_next and result:
            result[-1] += char
            join_next = False
        else:
            result.append(char)
    return result


def edit_distance(left: list[str], right: list[str]) -> int:
    previous = list(range(len(right) + 1))
    for i, a in enumerate(left, 1):
        current = [i]
        for j, b in enumerate(right, 1):
            current.append(min(current[-1] + 1, previous[j] + 1, previous[j - 1] + (a != b)))
        previous = current
    return previous[-1]


def score(gold: dict, predictions: dict, split: str) -> dict:
    errors = validate(gold)
    if errors:
        raise ValueError("Gold corpus failed validation: " + "; ".join(errors))
    if not isinstance(predictions, dict):
        raise ValueError("Predictions must be an object keyed by gold record id.")
    rows = {row["id"]: row for row in gold["records"] if row["split"] == split}
    if not rows:
        raise ValueError(f"No ADJUDICATED gold records in split {split!r}; refusing to report accuracy.")
    if set(predictions) != set(rows):
        raise ValueError("Prediction ids must exactly match the selected gold split.")
    total_distance = total_segments = exact = tone_correct = covered = 0
    for record_id, gold_row in rows.items():
        prediction = predictions[record_id]
        if not isinstance(prediction, dict):
            raise ValueError(f"Prediction for {record_id} must be an object.")
        ipa_value = prediction.get("ipa_segmental")
        if ipa_value is not None and not isinstance(ipa_value, str):
            raise ValueError(f"Prediction for {record_id}: ipa_segmental must be a string.")
        tone_value = prediction.get("tone")
        if tone_value is not None and (not isinstance(tone_value, (str, int)) or isinstance(tone_value, bool)):
            raise ValueError(f"Prediction for {record_id}: tone must be a string or integer.")
        if prediction.get("status") == "UNSUPPORTED" or not ipa_value:
            continue
        covered += 1
        reference = ipa_segments(gold_row["adjudication"]["ipa_segmental"])
        hypothesis = ipa_segments(ipa_value)
        total_distance += edit_distance(reference, hypothesis)
        total_segments += len(reference)
        exact += reference == hypothesis
        tone_correct += str(tone_value) == str(gold_row["adjudication"]["tone"])
    count = len(rows)
    return {
        "split": split,
        "records": count,
        "covered": covered,
        "coverage": covered / count,
        "segmental_PER": total_distance / total_segments if total_segments else None,
        "exact_segmental_syllable_accuracy_on_covered": exact / covered if covered else None,
        "tone_accuracy_on_covered": tone_correct / covered if covered else None,
        "scoring_unit": "IPA segments; tie-bar affricates grouped; tone scored separately",
        "ipa_convention": gold["ipa_convention"],
    }


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("gold")
    parser.add_argument("predictions")
    parser.add_argument("--split", default="test")
    args = parser.parse_args()
    gold = json.loads(Path(args.gold).read_text(encoding="utf-8"))
    predictions = json.loads(Path(args.predictions).read_text(encoding="utf-8"))
    print(json.dumps(score(gold, predictions, args.split), ensure_ascii=False, indent=2))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
