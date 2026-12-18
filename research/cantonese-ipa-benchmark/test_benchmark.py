import unittest
from validate import validate
from score import ipa_segments, edit_distance, score


def base_record():
    return {
        "id": "rec-1", "text": "香港", "context": "香港人", "split": "test",
        "source": {"name": "licensed corpus", "locator": "file:1", "license_or_rights": "CC BY 4.0", "artifact_sha256": "a" * 64},
        "leakage_groups": ["speaker:1", "session:1"], "gold_status": "ADJUDICATED",
        "ipa_convention": "broad-v1",
        "annotations": [
            {"annotator_id": "a1", "ipa_segmental": "hœŋ", "tone": "55"},
            {"annotator_id": "a2", "ipa_segmental": "hœŋ", "tone": "55"}
        ],
        "adjudication": {"adjudicator_id": "judge", "ipa_segmental": "hœŋ", "tone": "55", "rationale": "agreement"}
    }


class BenchmarkTests(unittest.TestCase):
    def test_empty_template_is_valid_but_not_scorable(self):
        gold = {"schema_version": 1, "ipa_convention": "broad-v1", "records": []}
        self.assertEqual(validate(gold), [])
        with self.assertRaisesRegex(ValueError, "No ADJUDICATED"):
            score(gold, {}, "test")

    def test_two_annotators_and_adjudicator_are_required(self):
        row = base_record()
        row["annotations"][1]["annotator_id"] = "a1"
        gold = {"schema_version": 1, "ipa_convention": "broad-v1", "records": [row]}
        self.assertTrue(any("distinct" in error for error in validate(gold)))

    def test_leakage_groups_cannot_cross_splits(self):
        first = base_record()
        second = base_record()
        second["id"] = "rec-2"
        second["split"] = "train"
        gold = {"schema_version": 1, "ipa_convention": "broad-v1", "records": [first, second]}
        self.assertTrue(any("crosses" in error for error in validate(gold)))

    def test_ipa_segment_tokenization_groups_tie_bar_and_diacritics(self):
        self.assertEqual(ipa_segments("t͡sʰaː"), ["t͡sʰ", "aː"])
        self.assertEqual(ipa_segments("kʷɔŋ"), ["kʷ", "ɔ", "ŋ"])

    def test_score_reports_separate_segmental_tone_and_coverage(self):
        row = base_record()
        gold = {"schema_version": 1, "ipa_convention": "broad-v1", "records": [row]}
        result = score(gold, {"rec-1": {"ipa_segmental": "hœŋ", "tone": "55", "status": "OK"}}, "test")
        self.assertEqual(result["segmental_PER"], 0)
        self.assertEqual(result["tone_accuracy_on_covered"], 1)
        self.assertEqual(result["coverage"], 1)


    def test_malformed_annotation_objects_fail_validation_without_crashing(self):
        row = base_record()
        row["annotations"] = ["not-an-object", {}]
        gold = {"schema_version": 1, "ipa_convention": "broad-v1", "records": [row]}
        self.assertTrue(any("annotations must be objects" in error for error in validate(gold)))

    def test_non_string_split_fails_validation_without_hash_error(self):
        row = base_record()
        row["split"] = []
        gold = {"schema_version": 1, "ipa_convention": "broad-v1", "records": [row]}
        self.assertTrue(any(".split must be one of" in error for error in validate(gold)))
    def test_score_rejects_non_object_prediction_with_clear_error(self):
        row = base_record()
        gold = {"schema_version": 1, "ipa_convention": "broad-v1", "records": [row]}
        with self.assertRaisesRegex(ValueError, "prediction for rec-1 must be an object"):
            score(gold, {"rec-1": "not-an-object"}, "test")

    def test_score_rejects_non_string_ipa_prediction_with_clear_error(self):
        row = base_record()
        gold = {"schema_version": 1, "ipa_convention": "broad-v1", "records": [row]}
        with self.assertRaisesRegex(ValueError, "ipa_segmental must be a string"):
            score(gold, {"rec-1": {"ipa_segmental": ["h", "œ", "ŋ"], "tone": "55"}}, "test")



if __name__ == "__main__":
    unittest.main()
