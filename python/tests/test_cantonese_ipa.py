import json
from pathlib import Path

import pytest

from cantonese_ukrainian import jyutping_syllable_to_ipa, parse_jyutping_syllable


def test_cross_runtime_reference_examples():
    assert jyutping_syllable_to_ipa("gwong2")["ipa"] == "kʷɔŋ25"
    assert jyutping_syllable_to_ipa("dung1")["ipa"] == "tʊŋ55"
    assert jyutping_syllable_to_ipa("waa2")["ipa"] == "waː25"
    assert jyutping_syllable_to_ipa("zi1")["segmentalIpa"] == "tsi"
    assert jyutping_syllable_to_ipa("ci1")["segmentalIpa"] == "tsʰi"
    assert jyutping_syllable_to_ipa("sik6")["segmentalIpa"] == "sɪk̚"
    assert jyutping_syllable_to_ipa("zuk1")["segmentalIpa"] == "tsʊk̚"
    assert jyutping_syllable_to_ipa("m4")["segmentalIpa"] == "m̩"
    assert jyutping_syllable_to_ipa("ng4")["segmentalIpa"] == "ŋ̍"


def test_checkedness_and_attestation_are_separate():
    checked = parse_jyutping_syllable("baak3")
    assert checked["checked"] is True
    assert checked["coda"] == "k"
    assert checked["inventoryStatus"] == "attested-in-lshk-character-table"
    assert parse_jyutping_syllable("zi5")["inventoryStatus"] == "not-attested-in-lshk-character-table"
    assert parse_jyutping_syllable("zi5")["rimeStatus"] == "scheme-listed"
    assert parse_jyutping_syllable("a1")["rimeStatus"] == "scheme-listed"
    assert parse_jyutping_syllable("a1")["inventoryStatus"] == "not-attested-in-lshk-character-table"
    assert parse_jyutping_syllable("soei2")["inventoryStatus"] == "attested-in-lshk-character-table"
    assert parse_jyutping_syllable("soei2")["rimeStatus"] == "not-in-current-lshk-scheme"


def test_all_official_lshk_rimes_match_reference():
    path = Path(__file__).parents[1] / "src/cantonese_ukrainian/data/lshk-rime-ipa-reference.json"
    data = json.loads(path.read_text(encoding="utf-8"))
    assert data["count"] == 60
    for row in data["rimes"]:
        assert jyutping_syllable_to_ipa(row["jyutpingFinal"] + "1")["segmentalIpa"] == row["ipa"], row["jyutpingFinal"]
    assert [row["jyutpingFinal"] for row in data["characterTableOutliers"]] == ["oei"]


@pytest.mark.parametrize("value", ["zai7", "foo1", ""])
def test_rejects_invalid_jyutping(value):
    with pytest.raises(ValueError):
        parse_jyutping_syllable(value)


def test_every_lshk_character_table_form_parses_to_typed_ipa():
    path = Path(__file__).parents[1] / "src/cantonese_ukrainian/data/lshk-attested-jyutping-syllables.json"
    inventory = json.loads(path.read_text(encoding="utf-8"))
    assert inventory["count"] == 2336
    assert len(inventory["syllables"]) == inventory["count"]
    for syllable in inventory["syllables"]:
        token = jyutping_syllable_to_ipa(syllable)
        assert token["jyutping"] == syllable, syllable
        assert token["inventoryStatus"] == "attested-in-lshk-character-table", syllable
        assert token["toneContour"] in {"55", "25", "33", "21", "23", "22"}
        assert token["segmentalIpa"], syllable
        assert token["ipa"] == token["segmentalIpa"] + token["toneContour"], syllable
