from __future__ import annotations

import json
from importlib.resources import files
from typing import Any

from .ipa import jyutping_syllable_to_ipa

_DATA = files("cantonese_ukrainian").joinpath("data")
with _DATA.joinpath("ukrainian-rime-proposal.json").open("r", encoding="utf-8") as stream:
    _RIME_DATA = json.load(stream)
    _RIMES = {row["ipa"]: row for row in _RIME_DATA["rows"]}
    _SYLLABIC_NASALS = {row["ipa"]: row for row in _RIME_DATA["syllabicNasals"]}
with _DATA.joinpath("ukrainian-onset-proposal.json").open("r", encoding="utf-8") as stream:
    _ONSETS = {row["ipa"]: row for row in json.load(stream)["rows"]}

# Syllable-local orthography: Ukrainian я, ю, є, ї encode /j/ + vowel.
# The text product currently separates syllables and does not claim word segmentation.
_IOTATED_ONSET_VOWELS = (("aː", "я"), ("ɐ", "я"), ("ɛ", "є"), ("e", "є"), ("œ", "є"), ("i", "ї"), ("y", "ї"), ("u", "ю"))


def transcribe_ipa_syllable(*, onset_ipa: str = "", rime_ipa: str, lexical_tone: int | None = None) -> dict[str, Any]:
    """Map typed IPA onset+rime to the proposed Ukrainian practical orthography."""
    if not isinstance(onset_ipa, str) or not isinstance(rime_ipa, str) or not rime_ipa:
        raise TypeError("Expected IPA onset_ipa and non-empty rime_ipa strings")
    onset = _ONSETS.get(onset_ipa) if onset_ipa else {"ukrainian": "", "status": "PROPOSED", "rationale": "Zero onset."}
    rime = _RIMES.get(rime_ipa) or _SYLLABIC_NASALS.get(rime_ipa)
    if onset is None or rime is None:
        issue = f"Unsupported IPA onset: {onset_ipa}" if onset is None else f"Unsupported IPA rime: {rime_ipa}"
        return {
            "status": "UNSUPPORTED",
            "output": None,
            "sourceIPA": onset_ipa + rime_ipa,
            "lexicalTone": lexical_tone,
            "tonePolicy": "omitted-from-orthographic-output",
            "issue": issue,
        }

    status = "REVIEW_REQUIRED" if onset["status"] == "REVIEW_REQUIRED" or rime["status"] == "REVIEW_REQUIRED" else "PROPOSED"
    neutralizations = []
    if onset["status"] == "REVIEW_REQUIRED":
        neutralizations.append(onset["rationale"])
    neutralizations.extend(rime.get("neutralizes", []))

    output = onset["ukrainian"] + rime["ukrainian"]
    orthography_rule = "segmental-concatenation"
    if onset_ipa == "j":
        iotated = next(((ipa, letter) for ipa, letter in _IOTATED_ONSET_VOWELS if rime_ipa.startswith(ipa)), None)
        if iotated is not None:
            output = iotated[1] + rime["ukrainian"][1:]
            orthography_rule = "syllable-initial-j-plus-vowel"

    return {
        "status": status,
        "output": output,
        "orthographyRule": orthography_rule,
        "sourceIPA": onset_ipa + rime_ipa,
        "onsetIpa": onset_ipa,
        "rimeIpa": rime_ipa,
        "lexicalTone": lexical_tone,
        "tonePolicy": "lexical-tone-retained-as-metadata; omitted-from-orthographic-output",
        "neutralizations": neutralizations,
        "systemVersion": "uk-cantonese-practical-proposal-v1",
    }


def transcribe_jyutping_syllable(value: str) -> dict[str, Any]:
    """Run the explicit Jyutping -> IPA -> Ukrainian proposal path for one syllable.

    The Ukrainian adapter receives only the IPA fields, never Jyutping graphemes.
    """
    ipa = jyutping_syllable_to_ipa(value)
    ukrainian = transcribe_ipa_syllable(
        onset_ipa=ipa["onsetIpa"],
        rime_ipa=ipa["rimeIpa"],
        lexical_tone=ipa["lexicalTone"],
    )
    return {**ipa, "ukrainian": ukrainian, "pipeline": "jyutping-to-ipa-to-ukrainian-practical-v1"}
