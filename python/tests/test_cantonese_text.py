from cantonese_ukrainian import transcribe_cantonese_text


def test_contextual_cantonese_text_pipeline_preserves_intermediate_representations():
    result = transcribe_cantonese_text("咁啱老世要求佢等陣要開會。")
    assert result["engine"] == "ToJyutping==3.2.0"
    assert result["pipeline"] == "han-to-jyutping-to-ipa-to-ukrainian-v1"
    assert len(result["tokens"]) == len("咁啱老世要求佢等陣要開會。")
    assert result["jyutping"]
    assert result["ipa"]
    assert result["ukrainian"]
    assert result["tokens"][0]["jyutping"] == ["gam3"]
    assert result["tokens"][0]["lexicalTones"] == [3]
    assert len(result["tokens"][0]["ipaSegmental"]) == 1
    assert "55" in result["ipa"]
    assert result["tokens"][-1]["source"] == "。"


def test_multi_syllable_character_is_not_silently_truncated():
    result = transcribe_cantonese_text("一瓩")
    token = next(row for row in result["tokens"] if row["source"] == "瓩")
    assert len(token["jyutping"]) >= 2
    assert len(token["ipa"]) == len(token["jyutping"])


def test_unknown_character_is_preserved_and_reported():
    result = transcribe_cantonese_text("𠮷")
    assert result["source"] == "𠮷"
    assert len(result["tokens"]) == 1
    assert result["tokens"][0]["status"] in {"UNRESOLVED", "RESOLVED"}
    assert result["ukrainian"]

import json
from pathlib import Path

from cantonese_ukrainian import transcribe_cantonese_text


def test_shared_cross_runtime_tojyutping_smoke_fixture():
    fixture_path = Path(__file__).parent / "fixtures/cantonese-common-jyutping.json"
    fixture = json.loads(fixture_path.read_text(encoding="utf-8"))
    result = transcribe_cantonese_text(fixture["text"])
    assert [token["jyutping"][0] for token in result["tokens"]] == fixture["jyutping"]


def test_phrase_candidates_are_preserved_without_claiming_adjudication():
    result = transcribe_cantonese_text("上堂終於講到分數")
    token = next(row for row in result["tokens"] if row["source"] == "分")
    assert token["jyutping"] == ["fan1"]
    assert "fan6" in token["candidates"]
    assert result["selectionPolicy"] == (
        "ToJyutping primary reading; alternatives are engine candidates, not adjudicated gold"
    )
