"""Tests for the gold-corpus metadata gate; no linguistic judgments are encoded."""
import json
import unittest
from pathlib import Path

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
            "leakage_groups": ["speaker:anon-001", "session:anon-session-001"],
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
    def test_json_schema_describes_corpus_envelope_and_record_items(self):
        schema_path = Path(__file__).with_name("gold-corpus.schema.json")
        schema = json.loads(schema_path.read_text(encoding="utf-8"))
        self.assertEqual(schema["$schema"], "https://json-schema.org/draft/2020-12/schema")
        self.assertEqual(schema["type"], "object")
        self.assertEqual(schema["required"], ["schema_version", "corpus_id", "records"])
        self.assertEqual(schema["properties"]["schema_version"], {"type": "integer", "const": 1})
        self.assertEqual(schema["properties"]["records"]["items"]["$ref"], "#/$defs/record")
        record_schema = schema["$defs"]["record"]
        self.assertEqual(record_schema["type"], "object")
        self.assertFalse(record_schema["additionalProperties"])
        self.assertIn("leakage_groups", record_schema["properties"]["source"]["required"])
    def test_boolean_schema_version_is_rejected(self):
        errors = validate({"schema_version": True, "corpus_id": "x", "records": []})
        self.assertTrue(any("schema_version must be the integer 1" in error for error in errors))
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
        self.assertTrue(any("source_id" in e and "leaks across" in e for e in errors))

    def test_related_speaker_or_session_cannot_leak_across_splits(self):
        first = base_record()
        second = base_record()
        second["id"] = "related-speaker-record"
        second["source"]["source_id"] = "different-recording-id"
        second["source"]["leakage_groups"] = ["speaker:anon-001", "session:anon-session-002"]
        second["split"] = "train"
        errors = validate({"schema_version": 1, "corpus_id": "x", "records": [first, second]})
        self.assertTrue(any("speaker:anon-001" in e and "leaks across" in e for e in errors))

    def test_missing_leakage_groups_are_rejected(self):
        row = base_record()
        row["source"].pop("leakage_groups")
        errors = validate({"schema_version": 1, "corpus_id": "x", "records": [row]})
        self.assertTrue(any("leakage_groups must be a non-empty array" in e for e in errors))

    def test_unknown_fields_are_rejected(self):
        row = base_record()
        row["source"]["license_guess"] = "MIT"
        errors = validate({"schema_version": 1, "corpus_id": "x", "records": [row]})
        self.assertTrue(any("unknown field 'license_guess'" in e for e in errors))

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
