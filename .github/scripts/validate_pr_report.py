import os
import re
import subprocess
import sys
from pathlib import Path


TASK_ID_PATTERN = re.compile(r"(?:AX-[A-Z]+-[0-9]{3}|GH-[0-9]+)")
TASK_FIELD_PATTERN = re.compile(r"(?m)^[ \t]*-[ \t]*Task ID:[ \t]*([^\r\n]*)")
ISSUE_FIELD_PATTERN = re.compile(r"(?m)^[ \t]*-[ \t]*Issue:[ \t]*#([0-9]+)\b")
SHA_PATTERN = re.compile(r"[0-9a-fA-F]{40}")


def parse_task_ids(body: str) -> list[str]:
    task_ids = []
    task_fields = TASK_FIELD_PATTERN.findall(body)
    use_issue_fallback = not task_fields or (
        len(task_fields) == 1
        and task_fields[0].strip() in {"", "AX-...", "`AX-...`"}
    )
    if use_issue_fallback:
        issue_match = ISSUE_FIELD_PATTERN.search(body)
        if issue_match:
            return [f"GH-{issue_match.group(1)}"]
        raise ValueError("PR description must declare a Task ID or a numbered Issue.")

    for task_field in task_fields:
        task_id = task_field.strip()
        if task_id.startswith("`") and task_id.endswith("`"):
            task_id = task_id[1:-1]
        if not TASK_ID_PATTERN.fullmatch(task_id):
            raise ValueError(f"Unsupported Task ID: {task_id!r}")
        task_ids.append(task_id)

    return list(dict.fromkeys(task_ids))


def validate_report(task_id: str, changed_paths: set[str], repo_root: Path) -> str:
    if not TASK_ID_PATTERN.fullmatch(task_id):
        raise ValueError(f"Unsupported Task ID: {task_id}")

    report_path = f"docs/development/reports/{task_id}.md"
    if report_path not in changed_paths:
        raise ValueError(f"{report_path} must be added or updated in this PR.")
    report = repo_root / report_path
    if report.is_symlink() or not report.is_file():
        raise ValueError(f"{report_path} is not present as a regular file in the PR checkout.")

    return report_path


def changed_paths(base_sha: str, head_sha: str, repo_root: Path) -> set[str]:
    if not SHA_PATTERN.fullmatch(base_sha) or not SHA_PATTERN.fullmatch(head_sha):
        raise ValueError("Base and head must be full commit SHAs.")

    result = subprocess.run(
        [
            "git",
            "diff",
            "--name-only",
            "-z",
            "--diff-filter=ACMRT",
            f"{base_sha}...{head_sha}",
            "--",
        ],
        cwd=repo_root,
        capture_output=True,
        text=True,
        encoding="utf-8",
        errors="surrogateescape",
    )
    if result.returncode != 0:
        detail = result.stderr.strip() or f"exit code {result.returncode}"
        raise ValueError(f"git diff failed: {detail}")

    return set(result.stdout.rstrip("\0").split("\0")) if result.stdout else set()


def main() -> int:
    repo_root = Path.cwd()
    try:
        task_ids = parse_task_ids(os.environ.get("PR_BODY", ""))
        paths = changed_paths(
            os.environ.get("BASE_SHA", ""),
            os.environ.get("HEAD_SHA", ""),
            repo_root,
        )
        for task_id in task_ids:
            print(f"Validated task report: {validate_report(task_id, paths, repo_root)}")
    except ValueError as error:
        print(f"PR report validation failed: {error}", file=sys.stderr)
        return 1

    return 0


if __name__ == "__main__":
    raise SystemExit(main())
