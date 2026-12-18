import tempfile
import unittest
from pathlib import Path

from validate_pr_report import parse_task_ids, validate_report


class ValidatePrReportTests(unittest.TestCase):
    def setUp(self) -> None:
        self.temporary_directory = tempfile.TemporaryDirectory()
        self.repo_root = Path(self.temporary_directory.name)
        self.report_path = "docs/development/reports/AX-FOUND-006.md"
        report = self.repo_root / self.report_path
        report.parent.mkdir(parents=True)
        report.write_text("test report", encoding="utf-8")

    def tearDown(self) -> None:
        self.temporary_directory.cleanup()

    def test_extracts_task_id_from_pull_request_template(self) -> None:
        body = "- Task ID: `AX-FOUND-006`\n- Issue: #9\n"

        self.assertEqual(parse_task_ids(body), ["AX-FOUND-006"])

    def test_falls_back_to_github_issue_number(self) -> None:
        self.assertEqual(parse_task_ids("- Issue: #42\n"), ["GH-42"])

    def test_requires_matching_report_to_be_changed_and_present(self) -> None:
        self.assertEqual(
            validate_report(
                "AX-FOUND-006",
                {self.report_path},
                self.repo_root,
            ),
            self.report_path,
        )

    def test_rejects_missing_or_unchanged_report(self) -> None:
        with self.assertRaisesRegex(ValueError, "must be added or updated"):
            validate_report("AX-FOUND-006", set(), self.repo_root)

    def test_rejects_unsupported_task_id(self) -> None:
        with self.assertRaisesRegex(ValueError, "Unsupported Task ID"):
            validate_report("AX-...", set(), self.repo_root)

    def test_rejects_report_not_present_in_checkout(self) -> None:
        with self.assertRaisesRegex(ValueError, "not present"):
            validate_report(
                "AX-FOUND-007",
                {"docs/development/reports/AX-FOUND-007.md"},
                self.repo_root,
            )

    def test_extracts_every_task_from_a_multi_task_pr(self) -> None:
        body = "- Task ID: `AX-FOUND-006`\r\n- Task ID: AX-FOUND-007\r\n- Issue: #9"

        self.assertEqual(parse_task_ids(body), ["AX-FOUND-006", "AX-FOUND-007"])

    def test_rejects_invalid_task_even_if_an_issue_is_present(self) -> None:
        with self.assertRaisesRegex(ValueError, "Unsupported Task ID"):
            parse_task_ids("- Task ID: AX-FOUND-006\n- Task ID: INVALID\n- Issue: #9")

    def test_placeholder_uses_issue_fallback(self) -> None:
        self.assertEqual(parse_task_ids("- Task ID: `AX-...`\n- Issue: #42"), ["GH-42"])

    def test_fails_if_second_task_has_no_updated_report(self) -> None:
        body = "- Task ID: AX-FOUND-006\n- Task ID: AX-FOUND-007"
        with self.assertRaisesRegex(ValueError, "AX-FOUND-007.md must be added or updated"):
            for task_id in parse_task_ids(body):
                validate_report(task_id, {self.report_path}, self.repo_root)


    def test_requires_task_or_issue_identifier(self) -> None:
        with self.assertRaisesRegex(ValueError, "Task ID or a numbered Issue"):
            parse_task_ids("No task metadata.")


if __name__ == "__main__":
    unittest.main()
