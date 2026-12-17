from cantonese_ukrainian import transcribe_ipa_syllable


def test_ipa_first_consonant_mappings():
    cases = [
        ("p", "aː", "па"), ("pʰ", "aː", "пха"),
        ("t", "aː", "та"), ("tʰ", "aː", "тха"),
        ("k", "aː", "ка"), ("kʰ", "aː", "кха"),
        ("kʷ", "aː", "ква"), ("kʷʰ", "aː", "квха"),
        ("ts", "aː", "ца"), ("tsʰ", "aː", "цха"),
        ("h", "aː", "га"), ("x", "aː", "ха"),
        ("ŋ", "aː", "нга"), ("ɡ", "aː", "ґа"),
        ("tɕ", "aː", "ча"), ("tʃ", "aː", "ча"),
        ("d͡z", "aː", "дза"), ("d͡ʒ", "aː", "джа"),
    ]
    for onset_ipa, rime_ipa, expected in cases:
        assert transcribe_ipa_syllable(onset_ipa=onset_ipa, rime_ipa=rime_ipa)["output"] == expected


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
