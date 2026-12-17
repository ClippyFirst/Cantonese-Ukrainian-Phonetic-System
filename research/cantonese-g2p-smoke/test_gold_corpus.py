"""Tests for the gold-corpus metadata gate; no linguistic judgments are encoded."""
import unittest

from validate_gold_corpus import validate


def base_record():
    return {
        "id": "test-synthetic-record",
        "text": "SYNTHETIC-TEST-TOKEN",
        "context": "Synthetic unit-test context; no linguistic annotation is asserted.",
        "interpretation": "validator fixture only",
        "language_variant": "yue-HK",
        "split": "test",
        "status": "ADJUDICATED",
        "source": {
            "source_id": "elicitation-session-001",
            "kind": "native_speaker_elicitation",
            "citation": "Consented elicitation session; anonymized record",
            "locator": "turn-014",
            "license": "Project-owned annotation; source audio access restricted",
            "redistribution": "not_redistributable",
        },
        "annotations": [
            {"annotator_id": "annotator-a", "jyutping": "SYNTHETIC-PLACEHOLDER", "segmentation": ["SYNTHETIC-TEST-TOKEN"]},
            {"annotator_id": "annotator-b", "jyutping": "SYNTHETIC-PLACEHOLDER", "segmentation": ["SYNTHETIC-TEST-TOKEN"]},
        ],
        "adjudication": {
            "adjudicator_id": "adjudicator-a",
            "rationale": "Synthetic validator test; not a linguistic annotation.",
            "jyutping": "SYNTHETIC-PLACEHOLDER",
            "ipa": "SYNTHETIC-PLACEHOLDER",
            "ipa_convention": "Synthetic placeholder; no IPA convention asserted.",
        },
    }


class GoldCorpusValidationTests(unittest.TestCase):
    def test_empty_template_is_valid(self):
        self.assertEqual(validate({"schema_version": 1, "corpus_id": "empty-template", "records": []}), [])

    def test_adjudicated_record_requires_two_annotators(self):
        row = base_record()
        row["annotations"] = row["annotations"][:1]
        errors = validate({"schema_version": 1, "corpus_id": "x", "records": [row]})
        self.assertTrue(any("at least two independent annotations" in e for e in errors))

    def test_adjudicator_must_be_distinct_from_annotators(self):
        row = base_record()
        row["adjudication"]["adjudicator_id"] = "annotator-a"
        errors = validate({"schema_version": 1, "corpus_id": "x", "records": [row]})
        self.assertTrue(any("adjudicator_id must be distinct from annotators" in e for e in errors))

    def test_same_source_cannot_leak_across_splits(self):
        first = base_record()
        second = base_record()
        second["id"] = "same-source-train"
        second["split"] = "train"
        errors = validate({"schema_version": 1, "corpus_id": "x", "records": [first, second]})
        self.assertTrue(any("leaks across" in e for e in errors))

    def test_non_adjudicated_record_cannot_claim_gold_target(self):
        row = base_record()
        row["status"] = "PROVISIONAL"
        errors = validate({"schema_version": 1, "corpus_id": "x", "records": [row]})
        self.assertTrue(any("must not publish adjudication" in e for e in errors))

    def test_malformed_types_return_errors_not_exceptions(self):
        row = base_record()
        row["split"] = ["test"]
        row["status"] = ["ADJUDICATED"]
        row["source"]["kind"] = ["native_speaker_elicitation"]
        row["source"]["redistribution"] = ["not_redistributable"]
        errors = validate({"schema_version": 1, "corpus_id": "x", "records": [row]})
        self.assertTrue(any(".split must be one of" in e for e in errors))
        self.assertTrue(any(".status is invalid" in e for e in errors))
        self.assertTrue(any(".source.kind is invalid" in e for e in errors))
        self.assertTrue(any(".source.redistribution is invalid" in e for e in errors))

    def test_missing_context_and_license_are_rejected(self):
        row = base_record()
        row["context"] = ""
        row["source"]["license"] = ""
        errors = validate({"schema_version": 1, "corpus_id": "x", "records": [row]})
        self.assertTrue(any(".context must be non-empty" in e for e in errors))
        self.assertTrue(any(".source.license must be non-empty" in e for e in errors))


if __name__ == "__main__":
    unittest.main()
