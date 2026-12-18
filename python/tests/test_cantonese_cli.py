import json

from cantonese_ukrainian.cli import main


def test_cantonese_cli_outputs_ukrainian_proposal(capsys):
    assert main(["香港人講廣東話。"]) == 0
    output = capsys.readouterr().out
    assert output.strip()


def test_cantonese_cli_can_show_jyutping_and_ipa(capsys):
    assert main(["--show-intermediates", "香港人講廣東話。"]) == 0
    output = capsys.readouterr().out
    assert "Jyutping:" in output
    assert "IPA:" in output
    assert "Українська пропозиція:" in output


def test_cantonese_cli_json_preserves_pipeline_and_source(capsys):
    assert main(["--json", "香港人講廣東話。"]) == 0
    result = json.loads(capsys.readouterr().out)
    assert result["source"] == "香港人講廣東話。"
    assert result["pipeline"] == "han-to-jyutping-to-ipa-to-ukrainian-v1"
    assert result["jyutping"]
    assert result["ipa"]


def test_cantonese_cli_reads_stdin(monkeypatch, capsys):
    from io import StringIO
    monkeypatch.setattr("sys.stdin", StringIO("香港人講廣東話。"))
    assert main([]) == 0
    assert capsys.readouterr().out.strip()
