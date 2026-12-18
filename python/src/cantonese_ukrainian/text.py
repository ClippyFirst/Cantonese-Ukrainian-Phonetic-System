from __future__ import annotations

from typing import Any

import ToJyutping

from .ukrainian import transcribe_jyutping_syllable

def _is_han(value: str) -> bool:
    code = ord(value)
    return (
        0x3400 <= code <= 0x4DBF
        or 0x4E00 <= code <= 0x9FFF
        or 0xF900 <= code <= 0xFAFF
        or 0x20000 <= code <= 0x2FA1F
        or 0x30000 <= code <= 0x323AF
    )


def transcribe_cantonese_text(source: str) -> dict[str, Any]:
    """Han text → ToJyutping primary/candidate readings → IPA → Ukrainian proposal.

    The primary reading is an engine selection, not independently adjudicated
    gold; candidate alternatives remain available for downstream review.
    """
    if not isinstance(source, str):
        raise TypeError("Cantonese input must be a string")
    chars = list(source)
    if not source:
        return {
            "source": source, "jyutping": "", "ipa": "", "ukrainian": "",
            "tokens": [], "issues": [], "engine": "ToJyutping==3.2.0",
            "pipeline": "han-to-jyutping-to-ipa-to-ukrainian-v1",
            "selectionPolicy": "ToJyutping primary reading; alternatives are engine candidates, not adjudicated gold",
            "segmentation": "syllable-spaced; lexical word boundaries are not asserted",
        }

    readings = ToJyutping.get_jyutping_list(source)
    candidates = ToJyutping.get_jyutping_candidates(source)
    if len(readings) != len(chars):
        raise ValueError(f"Engine alignment mismatch: {len(readings)} rows for {len(chars)} Unicode code points")

    tokens: list[dict[str, Any]] = []
    issues: list[dict[str, Any]] = []
    jp_parts: list[tuple[str, str]] = []
    ipa_parts: list[tuple[str, str]] = []
    uk_parts: list[tuple[str, str]] = []
    utf16_offset = 0

    for index, character in enumerate(chars):
        engine_character, raw_reading = readings[index]
        if engine_character != character:
            raise ValueError(f"Engine source alignment mismatch at code-point {index}")
        candidate_row = candidates[index] if index < len(candidates) else None
        alternatives = candidate_row[1] if candidate_row and candidate_row[0] == character else []
        syllables = str(raw_reading).split() if raw_reading else []
        token: dict[str, Any] = {
            "source": character,
            "codePointStart": index,
            "codePointEnd": index + 1,
            "utf16Start": utf16_offset,
            "utf16End": utf16_offset + len(character.encode("utf-16-le")) // 2,
            "jyutping": syllables,
            "candidates": [str(value) for value in alternatives],
            "ipa": [],
            "ipaSegmental": [],
            "lexicalTones": [],
            "toneContours": [],
            "ukrainian": [],
            "status": "PASSTHROUGH",
        }
        utf16_offset = token["utf16End"]

        if syllables:
            token["status"] = "RESOLVED"
            for syllable in syllables:
                try:
                    converted = transcribe_jyutping_syllable(syllable)
                    token["ipa"].append(converted["ipa"])
                    token["ipaSegmental"].append(converted["segmentalIpa"])
                    token["lexicalTones"].append(converted["lexicalTone"])
                    token["toneContours"].append(converted["toneContour"])
                    token["ukrainian"].append(converted["ukrainian"])
                    status = converted["ukrainian"]["status"]
                    if status == "UNSUPPORTED":
                        token["status"] = "UNSUPPORTED_IPA"
                        issues.append({"type": "unsupported-ipa", "source": character, "jyutping": syllable, "issue": converted["ukrainian"]["issue"]})
                    elif status == "REVIEW_REQUIRED" and token["status"] == "RESOLVED":
                        token["status"] = "REVIEW_REQUIRED"
                except (TypeError, ValueError) as error:
                    token["status"] = "UNSUPPORTED_JYUTPING"
                    token["ipa"].append(None)
                    token["ipaSegmental"].append(None)
                    token["lexicalTones"].append(None)
                    token["toneContours"].append(None)
                    token["ukrainian"].append(None)
                    issues.append({"type": "unsupported-jyutping", "source": character, "jyutping": syllable, "issue": str(error)})
            jp_parts.extend(("syllable", value) for value in syllables)
            ipa_parts.extend(("syllable", value or "⟦IPA?⟧") for value in token["ipa"])
            uk_parts.extend(("syllable", value["output"] if value and value["output"] else character) for value in token["ukrainian"])
        else:
            if _is_han(character):
                token["status"] = "UNRESOLVED"
                issues.append({"type": "unresolved-character", "source": character, "codePoint": ord(character)})
            elif character.isalnum() and character.isascii() is False:
                token["status"] = "NON_CANTONESE_TEXT"
            jp_parts.append(("literal", character))
            ipa_parts.append(("literal", character))
            uk_parts.append(("literal", character))
        tokens.append(token)

    return {
        "source": source,
        "jyutping": _render(jp_parts),
        "ipa": _render(ipa_parts),
        "ukrainian": _render(uk_parts),
        "tokens": tokens,
        "issues": issues,
        "engine": "ToJyutping==3.2.0",
        "pipeline": "han-to-jyutping-to-ipa-to-ukrainian-v1",
        "selectionPolicy": "ToJyutping primary reading; alternatives are engine candidates, not adjudicated gold",
        "segmentation": "syllable-spaced; lexical word boundaries are not asserted",
        "tonePolicy": "lexical tone retained in Jyutping and IPA; omitted from Ukrainian spelling",
    }


def _render(parts: list[tuple[str, str]]) -> str:
    output = ""
    previous = None
    for kind, value in parts:
        if kind == "literal":
            output += value
            previous = "boundary" if value.isspace() or not value.isalnum() else "literal"
        else:
            if output and previous == "syllable":
                output += " "
            output += value
            previous = "syllable"
    return output
