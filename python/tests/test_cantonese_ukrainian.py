import json
from pathlib import Path

from cantonese_ukrainian import jyutping_syllable_to_ipa, transcribe_ipa_syllable


def test_ipa_first_consonant_mappings():
    cases = [
        ("p", "aː", "па"), ("pʰ", "aː", "п'а"),
        ("t", "aː", "та"), ("tʰ", "aː", "т'а"),
        ("k", "aː", "ка"), ("kʰ", "aː", "к'а"),
        ("kʷ", "aː", "ква"), ("kʷʰ", "aː", "кв'а"),
        ("ts", "aː", "ца"), ("tsʰ", "aː", "ц'а"),
        ("h", "aː", "га"), ("x", "aː", "ха"),
        ("ŋ", "aː", "нга"), ("ɡ", "aː", "ґа"),
        ("tɕ", "aː", "ча"), ("tʃ", "aː", "ча"),
        ("d͡z", "aː", "дза"), ("d͡ʒ", "aː", "джа"),
    ]
    for onset_ipa, rime_ipa, expected in cases:
        assert transcribe_ipa_syllable(onset_ipa=onset_ipa, rime_ipa=rime_ipa)["output"] == expected

    onset_data_path = Path(__file__).parents[1] / "src/cantonese_ukrainian/data/ukrainian-onset-proposal.json"
    onset_data = json.loads(onset_data_path.read_text(encoding="utf-8"))
    assert next(row for row in onset_data["rows"] if row["ipa"] == "kʷ")["status"] == "REVIEW_REQUIRED"
    assert next(row for row in onset_data["rows"] if row["ipa"] == "w")["status"] == "REVIEW_REQUIRED"

    for row in onset_data["rows"]:
        assert transcribe_ipa_syllable(onset_ipa=row["ipa"], rime_ipa="aː")["output"] == ("я" if row["ipa"] == "j" else row["ukrainian"] + "а")


def test_tone_is_metadata_not_orthographic_stress():
    result = transcribe_ipa_syllable(onset_ipa="ts", rime_ipa="aː", lexical_tone=2)
    assert result["output"] == "ца"
    assert result["lexicalTone"] == 2
    assert result["tonePolicy"] == "lexical-tone-retained-as-metadata; omitted-from-orthographic-output"


def test_syllabic_nasal_and_unsupported_ipa():
    assert transcribe_ipa_syllable(rime_ipa="m̩")["output"] == "м"
    assert transcribe_ipa_syllable(rime_ipa="ŋ̍")["output"] == "нг"
    assert transcribe_ipa_syllable(onset_ipa="q", rime_ipa="aː")["status"] == "UNSUPPORTED"
    assert transcribe_ipa_syllable(rime_ipa="unknown")["status"] == "UNSUPPORTED"


def test_all_sixty_rimes_match_ipa_first_ukrainian_table():
    data_path = Path(__file__).parents[1] / "src/cantonese_ukrainian/data/ukrainian-rime-proposal.json"
    data = json.loads(data_path.read_text(encoding="utf-8"))
    for row in data["rows"]:
        ipa = jyutping_syllable_to_ipa(row["jyutpingFinal"] + "1")
        result = transcribe_ipa_syllable(onset_ipa=ipa["onsetIpa"], rime_ipa=ipa["rimeIpa"])
        assert result["output"] == row["ukrainian"], row["jyutpingFinal"]
        from cantonese_ukrainian import transcribe_jyutping_syllable
        bridged = transcribe_jyutping_syllable(row["jyutpingFinal"] + "1")
        assert bridged["ipa"] == ipa["ipa"], row["jyutpingFinal"]
        assert bridged["ukrainian"]["output"] == row["ukrainian"], row["jyutpingFinal"]


def test_syllabic_nasal_and_aspiration_review_status():
    assert transcribe_ipa_syllable(rime_ipa="m̩")["output"] == "м"
    assert transcribe_ipa_syllable(rime_ipa="ŋ̍")["output"] == "нг"
    assert transcribe_ipa_syllable(onset_ipa="tsʰ", rime_ipa="aː")["status"] == "REVIEW_REQUIRED"

    # Ukrainian orthographic layer: /j/ + vowel at a syllable onset uses я/є/ї/ю.
    for rime_ipa, expected in [("aː", "я"), ("ɐ", "я"), ("ɛ", "є"), ("ei", "єй"), ("œ", "є"), ("i", "ї"), ("y", "ї"), ("u", "ю")]:
        result = transcribe_ipa_syllable(onset_ipa="j", rime_ipa=rime_ipa)
        assert result["output"] == expected
        assert result["orthographyRule"] == "syllable-initial-j-plus-vowel"
    assert transcribe_ipa_syllable(onset_ipa="j", rime_ipa="aːp̚")["output"] == "яп"
    assert transcribe_ipa_syllable(onset_ipa="j", rime_ipa="ɪŋ")["output"] == "йинг"
    assert transcribe_ipa_syllable(rime_ipa="uy")["output"] == "уй"
    assert transcribe_ipa_syllable(rime_ipa="ɵy")["output"] == "ий"
    assert transcribe_ipa_syllable(rime_ipa="ɔy")["output"] == "ой"


def test_explicit_jyutping_to_ipa_to_ukrainian_bridge():
    from cantonese_ukrainian import transcribe_jyutping_syllable

    result = transcribe_jyutping_syllable("zi1")
    assert result["jyutping"] == "zi1"
    assert result["ipa"] == "tsi55"
    assert result["ukrainian"]["output"] == "ці"
    assert result["ukrainian"]["lexicalTone"] == 1
    assert result["pipeline"] == "jyutping-to-ipa-to-ukrainian-practical-v1"
    assert transcribe_jyutping_syllable("soei2")["ukrainian"]["status"] == "UNSUPPORTED"


def test_aspiration_uses_ascii_apostrophe_not_ukrainian_ha():
    cases = [("pʰ", "п'а"), ("tʰ", "т'а"), ("kʰ", "к'а"), ("tsʰ", "ц'а"), ("kʷʰ", "кв'а")]
    for onset_ipa, expected in cases:
        assert transcribe_ipa_syllable(onset_ipa=onset_ipa, rime_ipa="aː")["output"] == expected
