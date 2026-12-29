"""Inspect one tested Astro artifact. Publishing needs a separate, explicit confirmation."""

import argparse
import hashlib
import io
import json
import os
import re
import stat
import subprocess
import sys
import tempfile
import zipfile
from pathlib import Path

REPOSITORY = "mitoudaisuke/toaoptics-hp"
REMOTE = f"https://github.com/{REPOSITORY}.git"
WORKFLOW = ".github/workflows/build-source.yml"
PAGES = {
    prefix + page + ".html"
    for prefix in ("", "jp/")
    for page in ("index", "about", "contact", "news", "nirfi")
} | {"software.html"}
REQUIRED = PAGES | {".htaccess", "latest.json", "fonts/inter-latin.woff2", "images/logo.png"}
ASSET = re.compile(
    r"(_astro|images|fonts)/[a-zA-Z0-9_-][a-zA-Z0-9._-]*\.(css|js|svg|png|jpe?g|webp|avif|woff2|txt)"
    r"|videos/[a-zA-Z0-9_-][a-zA-Z0-9._-]*\.mp4"
)


def require(condition, message):
    if not condition:
        raise ValueError(message)


def api(path):
    try:
        return subprocess.check_output(
            ["gh", "api", "--hostname", "github.com", f"repos/{REPOSITORY}/actions/{path}"],
            stderr=subprocess.PIPE,
        )
    except subprocess.CalledProcessError:
        # Redirect errors from gh may include a temporary download token.
        hint = " GitHubから取得したZIPを --zip で指定できます。" if path.endswith("/zip") else ""
        raise ValueError(
            f"GitHub API の取得失敗 ({path})。gh の認証を確認してください。{hint}"
        ) from None


def candidate(run_id, source, main):
    run = json.loads(api(f"runs/{run_id}"))
    require(
        run["repository"]["full_name"] == run["head_repository"]["full_name"] == REPOSITORY
        and run["event"] == "push"
        and run["head_branch"] == "source"
        and run["path"] == WORKFLOW
        and run["head_sha"] == source
        and run["status"] == "completed"
        and run["conclusion"] == "success",
        "現在の source で成功した Build Astro site の実行IDを指定してください。",
    )
    name = f"site-{source}-{main}-{run['run_attempt']}"
    artifacts = json.loads(api(f"runs/{run_id}/artifacts?per_page=100"))["artifacts"]
    items = [a for a in artifacts if a["name"] == name and not a["expired"]]
    require(len(items) == 1, "成果物が期限切れ、または main が変わっています。再ビルドしてください。")
    return items[0]


def read_site(artifact, path=None):
    data = path.read_bytes() if path else api(f"artifacts/{artifact['id']}/zip")
    require(
        artifact["digest"] == "sha256:" + hashlib.sha256(data).hexdigest(),
        "成果物の SHA-256 が一致しません。",
    )
    files = {}
    with zipfile.ZipFile(io.BytesIO(data)) as archive:
        require(
            sum(i.file_size for i in archive.infolist()) <= 100 * 1024**2,
            "展開サイズが上限の100 MiBを超えています。",
        )
        for item in archive.infolist():
            if item.is_dir():
                continue
            name = item.filename
            require(
                (name in REQUIRED or ASSET.fullmatch(name))
                and name not in files
                and not stat.S_ISLNK(item.external_attr >> 16)
                and item.file_size > 0,
                f"配信対象外のファイル {name!r}",
            )
            files[name] = archive.read(item)
    require(
        REQUIRED <= files.keys() and any(p.endswith(".css") for p in files),
        "必要なページまたはアセットが不足しています。",
    )
    return files


def check_nirfi(current, proposed):
    def check_version(before, after):
        if before == after:
            return

        def stable(version):
            require(re.fullmatch(r"\d+\.\d+\.\d+", version), "NIRFI のバージョンを自動比較できません。")
            return tuple(int(part) for part in version.split("."))

        require(stable(after) > stable(before), f"NIRFI の版が古くなります ({before} → {after})。")

    old, new = json.loads(current), json.loads(proposed)
    check_version(old["latestVersion"], new["latestVersion"])
    for system, previous in old["platforms"].items():
        if previous.get("supported", True):
            entry = new["platforms"][system]
            require(entry.get("supported", True), f"NIRFI {system} の配布が無効になります。")
            check_version(previous["version"], entry["version"])


def site_tree(git, files):
    """Overlay bytes on main in a temporary index. Never check out or execute the ZIP."""
    require(
        files[".htaccess"] == git("show", "main:.htaccess"),
        ".htaccess が main と異なります。サーバー設定を確認してください。",
    )
    require(
        files["latest.json"] == git("show", "source:latest.json"), "配布情報が source と一致しません。"
    )
    check_nirfi(git("show", "main:latest.json"), files["latest.json"])

    git("read-tree", "main")
    entries = []
    for path, content in sorted(files.items()):
        oid = git("hash-object", "-w", "--stdin", input=content).decode().strip()
        entries.append(f"100644 {oid}\t{path}\n")
    git("update-index", "--index-info", input="".join(entries).encode())
    tree = git("write-tree").decode().strip()
    require(
        not git("diff", "--diff-filter=D", "--name-only", "main", tree),
        "サイト外のファイル削除を検出しました。",
    )
    return tree


def prepare(args, directory):
    def git(*parts, input=None):
        return subprocess.check_output(["git", *parts], cwd=directory, input=input)

    git("init", "--bare", "--quiet", "--initial-branch=staging")
    git(
        "fetch",
        "--quiet",
        "--no-tags",
        "--depth=1",
        REMOTE,
        "refs/heads/main:refs/heads/main",
        "refs/heads/source:refs/heads/source",
    )
    source = git("rev-parse", "source").decode().strip()
    main = git("rev-parse", "main").decode().strip()
    artifact = candidate(args.run, source, main)
    print(f"source {source}\nmain   {main}\nRun {args.run} · Artifact {artifact['id']}")
    if args.confirm:
        require(args.artifact_id == artifact["id"], "確認した成果物とIDが異なります。")

    files = read_site(artifact, args.zip)
    tree = site_tree(git, files)
    diff = git("diff", "--stat", "main", tree).decode()
    print(f"{artifact['digest']}\n{len(files)} files · tree {tree}")
    if not diff:
        print("差分はありません。")
        return
    print(diff)
    if not args.confirm:
        print("事前確認のみ。GitHub には書き込みません。")
        return

    message = (
        f"Publish Astro site from source {source[:12]}\n\n"
        f"Source: {source}\nRun: https://github.com/{REPOSITORY}/actions/runs/{args.run}\n"
        f"Artifact: {artifact['id']} ({artifact['digest']})\n"
    )
    commit = git("commit-tree", tree, "-p", main, input=message.encode()).decode().strip()
    refs = git("ls-remote", "--heads", REMOTE, "refs/heads/source", "refs/heads/main").decode()
    require(
        set(refs.splitlines()) == {f"{main}\trefs/heads/main", f"{source}\trefs/heads/source"},
        "準備中にブランチが変更されました。再確認してください。",
    )
    # One new commit on main. A concurrent update is rejected by normal fast-forward rules.
    git("push", "--quiet", "--no-follow-tags", REMOTE, f"{commit}:refs/heads/main")
    actual = git("ls-remote", "--heads", REMOTE, "refs/heads/main").decode()
    require(actual.strip() == f"{commit}\trefs/heads/main", "送信後の main の状態を確認してください。")
    print(f"main を更新しました。XServer の同期と公開URLを確認してください。\n{commit}")


def main(argv=None):
    parser = argparse.ArgumentParser(
        allow_abbrev=False, description="GitHub Actions の公開候補を確認します。既定は差分表示のみ。"
    )
    parser.add_argument("run", type=int, help="Build Astro site の実行ID")
    parser.add_argument("--zip", type=Path, help="GitHub Actions から取得した未展開のZIP")
    parser.add_argument("--artifact-id", type=int, help="事前確認した成果物のID")
    parser.add_argument(
        "--confirm", choices=["公開して"], help="明示的な本番公開指示を受けた場合のみ指定"
    )
    args = parser.parse_args(argv)
    if (args.artifact_id is not None) != (args.confirm is not None):
        parser.error("--artifact-id と --confirm は公開時のみ一緒に指定してください。")
    if args.confirm and os.environ.get("GITHUB_ACTIONS"):
        parser.error("GitHub Actions からは公開できません。")
    with tempfile.TemporaryDirectory(prefix="toa-site-") as directory:
        prepare(args, directory)


if __name__ == "__main__":
    try:
        main()
    except (ValueError, KeyError, OSError, subprocess.CalledProcessError, zipfile.BadZipFile) as exc:
        sys.exit(f"処理を停止しました。{exc}")
