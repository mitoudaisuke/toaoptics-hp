"""End-to-end rehearsal with a local Git remote. The only inputs are dist/ and fixtures."""

import hashlib
import io
import json
import os
import subprocess
import tempfile
import unittest
import zipfile
from contextlib import redirect_stderr, redirect_stdout
from pathlib import Path
from unittest.mock import patch

from tools import publish


class Publication(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.repo = Path(tmp.name)
        self.dist = Path(__file__).resolve().parents[1] / "dist"
        self.files = {
            p.relative_to(self.dist).as_posix(): p.read_bytes()
            for p in self.dist.rglob("*")
            if p.is_file()
        }
        self.assertIn("software.html", self.files, "Run npm run build first")
        self.enterContext(
            patch.dict(
                os.environ,
                {
                    "GIT_ALLOW_PROTOCOL": "file",
                    "GIT_CONFIG_NOSYSTEM": "1",
                    "GIT_CONFIG_GLOBAL": os.devnull,
                    "GIT_AUTHOR_NAME": "Rehearsal",
                    "GIT_AUTHOR_EMAIL": "test@example.org",
                    "GIT_COMMITTER_NAME": "Rehearsal",
                    "GIT_COMMITTER_EMAIL": "test@example.org",
                    "GITHUB_ACTIONS": "",
                },
            )
        )
        self.enterContext(patch.object(publish, "REMOTE", str(self.repo)))
        self.enterContext(patch.object(publish, "api", side_effect=self.api))
        self.enterContext(redirect_stdout(io.StringIO()))

        self.git("init", "-q", "-b", "main")
        for path in (".htaccess", "latest.json"):
            (self.repo / path).write_bytes(self.files[path])
        self.protected = [".github/workflows/legacy.yml", "tools/update.mjs", "other/keep.pdf"]
        for path in self.protected + ["index.html"]:
            (self.repo / path).parent.mkdir(parents=True, exist_ok=True)
            (self.repo / path).write_bytes(b"original")
        self.git("add", ".")
        self.git("commit", "-qm", "live")
        self.before = self.git("rev-parse", "main")
        self.git("switch", "-qc", "source")
        (self.repo / "source.astro").write_text("private source")
        self.git("add", ".")
        self.git("commit", "-qm", "edit")
        self.head = self.git("rev-parse", "source")
        self.run = {
            "repository": {"full_name": publish.REPOSITORY},
            "head_repository": {"full_name": publish.REPOSITORY},
            "path": publish.WORKFLOW,
            "event": "push",
            "head_branch": "source",
            "head_sha": self.head,
            "status": "completed",
            "conclusion": "success",
            "run_attempt": 1,
        }
        self.artifact = {
            "id": 42,
            "name": f"site-{self.head}-{self.before}-1",
            "expired": False,
        }
        self.pack()
        self.confirmed = ["7", "--artifact-id", "42", "--confirm", "公開して"]

    def git(self, *parts):
        return subprocess.check_output(["git", *parts], cwd=self.repo).decode().strip()

    def pack(self):
        stream = io.BytesIO()
        with zipfile.ZipFile(stream, "w") as archive:
            for name, data in self.files.items():
                archive.writestr(name, data)
        self.zip = stream.getvalue()
        self.artifact["digest"] = "sha256:" + hashlib.sha256(self.zip).hexdigest()

    def api(self, path):
        return {
            "runs/7": json.dumps(self.run),
            "runs/7/artifacts?per_page=100": json.dumps({"artifacts": [self.artifact]}),
            "artifacts/42/zip": self.zip,
        }[path]

    def test_plan_and_confirmed_release(self):
        publish.main(["7"])
        self.assertEqual(self.git("rev-parse", "main"), self.before)
        publish.main(self.confirmed)
        self.assertEqual(self.git("rev-parse", "main^"), self.before)
        self.assertEqual(self.git("rev-parse", "source"), self.head)
        paths = set(self.git("ls-tree", "-r", "--name-only", "main").splitlines())
        self.assertEqual(paths, self.files.keys() | set(self.protected))
        for name in self.protected:
            self.assertEqual(self.git("show", "main:" + name), "original")
        for name, data in self.files.items():
            self.assertEqual(
                subprocess.check_output(["git", "show", "main:" + name], cwd=self.repo), data, name
            )
        with self.assertRaises(ValueError):  # Reject a repeated release on a changed main.
            publish.main(self.confirmed)

    def test_explicit_confirmation_required(self):
        with redirect_stderr(io.StringIO()):
            for args in (
                ["7", "--confirm", "公開して"],
                ["7", "--artifact-id", "42"],
                self.confirmed[:-1] + ["まだ公開しない"],
            ):
                with self.assertRaises(SystemExit):
                    publish.main(args)
            with patch.dict(os.environ, {"GITHUB_ACTIONS": "true"}), self.assertRaises(SystemExit):
                publish.main(self.confirmed)
        with self.assertRaises(ValueError):
            publish.main(["7", "--artifact-id", "43", "--confirm", "公開して"])
        self.assertEqual(self.git("rev-parse", "main"), self.before)

    def test_only_current_successful_run(self):
        for key, value in [
            ("head_sha", "0" * 40),
            ("head_branch", "main"),
            ("event", "pull_request"),
            ("conclusion", "failure"),
            ("path", "other.yml"),
            ("run_attempt", 2),
            ("head_repository", {"full_name": "other/fork"}),
        ]:
            with (
                self.subTest(key=key),
                patch.dict(self.run, {key: value}),
                self.assertRaises(ValueError),
            ):
                publish.candidate(7, self.head, self.before)
        with patch.dict(self.artifact, {"expired": True}), self.assertRaises(ValueError):
            publish.candidate(7, self.head, self.before)
        self.git("commit", "--allow-empty", "-qm", "newer source")
        with self.assertRaises(ValueError):
            publish.main(self.confirmed)
        self.assertEqual(self.git("rev-parse", "main"), self.before)

    def test_race_during_preparation(self):
        original = publish.site_tree

        def concurrent_edit(git, files):
            self.git("commit", "--allow-empty", "-qm", "source changed during release")
            return original(git, files)

        with (
            patch.object(publish, "site_tree", concurrent_edit),
            self.assertRaisesRegex(ValueError, "準備中"),
        ):
            publish.main(self.confirmed)
        self.assertEqual(self.git("rev-parse", "main"), self.before)

    def test_zip_and_protected_files(self):
        alternate = self.repo / "saved.zip"
        alternate.write_bytes(self.zip + b"changed")
        with self.assertRaisesRegex(ValueError, "SHA-256"):
            publish.main(self.confirmed + ["--zip", str(alternate)])
        alternate.write_bytes(self.zip)
        publish.main(["7", "--zip", str(alternate)])
        for key in (
            "../index.html",
            ".github/workflows/change.yml",
            "tools/update.mjs",
            ".env",
            "images/../file.png",
        ):
            with self.subTest(path=key), patch.dict(self.files, {key: b"unexpected"}):
                self.pack()
                with self.assertRaises(ValueError):
                    publish.read_site(self.artifact)
        for key in (".htaccess", "latest.json"):
            with patch.dict(self.files, {key: b"changed"}):
                self.pack()
                with self.assertRaises(ValueError):
                    publish.main(self.confirmed)
        del self.files["software.html"]
        self.pack()
        with self.assertRaises(ValueError):
            publish.read_site(self.artifact)
        self.assertEqual(self.git("rev-parse", "main"), self.before)

    def test_nirfi_version_guard(self):
        def release(latest, mac, windows):
            return json.dumps(
                {
                    "latestVersion": latest,
                    "platforms": {
                        "darwin-arm64": {"version": mac},
                        "win32-x64": {"version": windows},
                    },
                }
            )

        current = release("0.3.9", "0.3.9", "0.3.8")
        publish.check_nirfi(current, release("0.3.10", "0.3.10", "0.3.8"))
        for older in [
            release("0.3.8", "0.3.9", "0.3.8"),
            release("0.4.0", "0.3.8", "0.4.0"),
            release("0.4.0", "0.4.0", "0.3.7"),
        ]:
            with self.assertRaises(ValueError):
                publish.check_nirfi(current, older)
