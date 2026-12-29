# 東亜光学サイトの公開手順

通常は「修正してプレビューを見せて」で確認まで進めます。確認した版を反映するときは、所有者が「この版を公開して」と指示してください。Codex が指示を確認し、下記の操作を行います。GitHub がチャットを監視する仕組みはありません。

## 1. 自動ビルド

`source` への push で [Build Astro site](https://github.com/mitoudaisuke/toaoptics-hp/actions?query=branch%3Asource) が実行されます。再実行もビルドと検証までです。リポジトリ権限は `contents: read` で、公開用トークンやFTP情報は使いません。

- Node.js 24で依存関係を固定してインストールし、型チェック、ビルド、ブラウザテスト、ニュース追加・フォームの模擬送信、一時リポジトリでの公開テストを実行します。
- 問い合わせを有効にする場合だけ、公開可能なフォームIDをリポジトリ変数 `PUBLIC_FORMSPREE_ID` に指定し、再ビルドします。未設定時は送信できません。
- 成功すると `dist/` の中身をZIPで30日間保存します。名前は `site-<sourceのSHA>-<ビルド開始時のmainのSHA>-<実行回数>` です。リポジトリは公開されているので、未公開情報や秘密鍵は含めないでください。

## 2. 公開候補の確認

Git、Python 3.11以上、GitHub CLI（`gh`）を使います。GitHubのActionsの閲覧権限と、公開時にはGitの書き込み権限が必要です。最新の `source` で、実行ページのURL末尾の数字を `RUN_ID` に指定します。

```sh
gh run list --repo mitoudaisuke/toaoptics-hp --branch source --event push --limit 5
python3 tools/publish.py RUN_ID
```

この操作では差分を表示するだけです。ZIPの直接ダウンロードが制限された環境では、GitHub連携または実行ページから対象の成果物を取得し、同じコマンドに `--zip /path/to/site.zip` を加えます。未展開のまま使い、再圧縮はしません。

- 対象リポジトリ・ワークフロー・成功状態・現在の両ブランチ・実行回数・有効期限を照合します。手元のZIPにもGitHubが記録したSHA-256との一致を求めます。
- HTML、配信素材、`latest.json`、`.htaccess` のみを対象とします。サーバー設定の違い、NIRFIの旧版への巻き戻し、対象外のファイルがあれば停止します。新しいページや配信形式を追加するときは `tools/publish.py` の `PAGES`、`REQUIRED`、`ASSET` とテストも更新します。
- 表示された `source` のSHAが確認した版と一致することを確認します。変更一覧、フォームの状態、日英のトップ、配布リンク、JSONを確認し、復旧用に `main` のSHAを控えます。期限切れなら現在の `source` の実行ページで全ジョブを再実行します。`main` が変わった場合は手作業の修正や配布情報の差分を確認し、必要な変更を `source` に取り込んで再ビルドします。

## 3. 所有者の公開指示を受けた場合のみ

確認した実行IDと、事前確認で表示された成果物のIDを指定します。ZIPを手元から読み込んだ場合は同じ `--zip` も指定します。

```sh
python3 tools/publish.py RUN_ID --artifact-id ARTIFACT_ID --confirm '公開して'
```

一時リポジトリで現行の `main` に配信ファイルを重ね、送信直前に両ブランチを再確認します。差分がある場合だけ、`main` を親とする1件のコミットを通常の push で追加します。既存ファイルは削除しません。旧CSSや画像の整理が必要な場合は別途確認します。コミットには実行URL、元のSHA、成果物ID、SHA-256を記録します。

この手順での確認語は誤操作を防ぐためのものです。GitHubの書き込み権限を持つ人による直接更新や、既存のNIRFI更新ワークフローの再有効化を制限するものではありません。

## 4. XServer Staticの反映確認と復旧

XServer Staticの連携先は `main` の `/` です。GitHubの更新後、[英語トップ](https://toaoptics.com/)、[日本語トップ](https://toaoptics.com/jp/)、[配布ページ](https://toaoptics.com/software.html)、[更新情報](https://toaoptics.com/latest.json) を読み取り、成果物と比較します。同期が遅れている場合は管理画面の履歴を確認してください。手動同期が必要な場合も、対象の `main` が意図したコミットであることを確認します。

復旧も本番の変更です。所有者の復旧指示を受けたら、対象の公開コミットとその後の更新を確認し、独立した作業コピーで `git revert` します。配布情報を含む差分を検証してから通常の push で戻し、公開URLを再確認します。履歴は書き換えません。
