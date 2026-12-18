from __future__ import annotations

import json
from importlib.resources import files
from typing import Any

_ONSETS = ("gw", "kw", "ng", "b", "c", "d", "f", "g", "h", "j", "k", "l", "m", "n", "p", "s", "t", "w", "z", "")
_NUCLEI = ("aa", "oe", "eo", "yu", "ng", "a", "e", "i", "o", "u", "m")
_CODAS = ("ng", "p", "t", "k", "m", "n", "i", "u", "")
_ONSET_IPA = {
    "b": "p", "d": "t", "g": "k", "gw": "kʷ", "z": "ts",
    "p": "pʰ", "t": "tʰ", "k": "kʰ", "kw": "kʷʰ", "c": "tsʰ",
    "m": "m", "n": "n", "ng": "ŋ", "f": "f", "h": "h",
    "s": "s", "l": "l", "w": "w", "j": "j", "": "",
}
_NUCLEUS_IPA = {
    "aa": "aː", "a": "ɐ", "i": "i", "yu": "y", "u": "u",
    "oe": "œ", "e": "ɛ", "eo": "ɵ", "o": "ɔ", "m": "m", "ng": "ŋ",
}
_CODA_IPA = {
    "p": "p̚", "t": "t̚", "k": "k̚", "m": "m", "n": "n",
    "ng": "ŋ", "i": "i", "u": "u", "": "",
}
_TONE_CONTOURS = {1: "55", 2: "25", 3: "33", 4: "21", 5: "23", 6: "22"}


def _attested_syllables() -> set[str]:
    path = files("cantonese_ukrainian").joinpath("data/lshk-attested-jyutping-syllables.json")
    with path.open("r", encoding="utf-8") as stream:
        return set(json.load(stream)["syllables"])


_ATTESTED = _attested_syllables()
_RIME_REFERENCE_PATH = files("cantonese_ukrainian").joinpath("data/lshk-rime-ipa-reference.json")
with _RIME_REFERENCE_PATH.open("r", encoding="utf-8") as _stream:
    _SCHEME_RIMES = {row["jyutpingFinal"] for row in json.load(_stream)["rimes"]}


def parse_jyutping_syllable(value: str) -> dict[str, Any]:
    """Parse one LSHK Jyutping syllable; attestation is separate from structure."""
    if not isinstance(value, str):
        raise TypeError("Jyutping syllable must be a string")
    syllable = value.strip().lower()
    if not syllable:
        raise ValueError("Jyutping syllable is empty")
    tone_text = syllable[-1]
    if tone_text not in "123456":
        raise ValueError(f"Invalid or missing LSHK tone digit: {value}")
    body = syllable[:-1]
    parsed = None
    for onset in _ONSETS:
        if not body.startswith(onset):
            continue
        remainder = body[len(onset):]
        nucleus = next((candidate for candidate in _NUCLEI if remainder.startswith(candidate)), None)
        if nucleus is None:
            continue
        coda = remainder[len(nucleus):]
        if coda in _CODAS:
            parsed = {"onset": onset, "nucleus": nucleus, "coda": coda, "lexicalTone": int(tone_text)}
            break
    if parsed is None:
        raise ValueError(f"Invalid Jyutping syllable structure: {value}")
    normalized = f'{parsed["onset"]}{parsed["nucleus"]}{parsed["coda"]}{parsed["lexicalTone"]}'
    checked = parsed["coda"] in ("p", "t", "k")
    syllable_type = "syllabic-nasal" if not parsed["onset"] and not parsed["coda"] and parsed["nucleus"] in ("m", "ng") else "ordinary"
    return {
        "jyutping": normalized,
        **parsed,
        "checked": checked,
        "syllableType": syllable_type,
        "inventoryStatus": "attested-in-lshk-character-table" if normalized in _ATTESTED else "not-attested-in-lshk-character-table",
        "rimeStatus": "scheme-listed-syllabic-nasal" if syllable_type == "syllabic-nasal" else ("scheme-listed" if parsed["nucleus"] + parsed["coda"] in _SCHEME_RIMES else "not-in-current-lshk-scheme"),
    }


def jyutping_syllable_to_ipa(value: str) -> dict[str, Any]:
    """Convert a Jyutping syllable to broad IPA; lexical tone remains a separate field."""
    token = parse_jyutping_syllable(value)
    onset = _ONSET_IPA[token["onset"]]
    nucleus = _NUCLEUS_IPA[token["nucleus"]]
    coda = _CODA_IPA[token["coda"]]
    if token["nucleus"] == "i" and token["coda"] in ("ng", "k"):
        nucleus = "ɪ"
    elif token["nucleus"] == "u" and token["coda"] in ("ng", "k"):
        nucleus = "ʊ"
    elif token["nucleus"] == "e" and token["coda"] == "i":
        nucleus = "e"
    elif token["nucleus"] == "o" and token["coda"] == "u":
        nucleus = "o"
    if token["coda"] == "i" and token["nucleus"] in ("eo", "u", "o"):
        coda = "y"
    rime_ipa = nucleus + coda
    if token["syllableType"] == "syllabic-nasal":
        rime_ipa += "̩" if token["nucleus"] == "m" else "̍"
    onset_ipa = onset
    segmental = onset_ipa + rime_ipa
    contour = _TONE_CONTOURS[token["lexicalTone"]]
    return {
        **token,
        "onsetIpa": onset_ipa,
        "rimeIpa": rime_ipa,
        "segmentalIpa": segmental,
        "toneContour": contour,
        "ipa": segmental + contour,
        "ipaConvention": "pycantonese-matthews-yip-2011-461-463-adapted-v1",
    }
