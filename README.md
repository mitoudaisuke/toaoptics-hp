# 東亜光学株式会社 公式サイト

[英語版](https://toaoptics.com/) と [日本語版](https://toaoptics.com/jp/) の公開表示をもとに、Astro 7・TypeScript・標準CSSで再構築した静的サイトです。記事、製品仕様、会社情報を編集すると、ビルド時に両言語のHTMLが生成されます。公開サーバーにNode.jsやデータベースは不要です。

**`source` は編集・プレビュー用、`main` はXServer Staticの公開用です。** `source` に変更を送ると [GitHub Actions](https://github.com/mitoudaisuke/toaoptics-hp/actions?query=branch%3Asource) が日英10ページと英語のソフトウェア配布ページ、更新情報JSONをビルド・テストし、ZIPを30日間保存します。ビルドだけで `main` は更新されません。

本番反映は、所有者から「公開して」と明示的に指示されたときだけ [公開手順](PUBLISHING.md) に従って行います。`source` を `main` に直接マージしないでください。

## 手元で開く

Node.js 24 と npm を推奨します。検証環境は Node.js 24.22.3、npm 11.19.1 です。新しく取得する場合は `git clone --branch source https://github.com/mitoudaisuke/toaoptics-hp.git` を使い、`package.json` があるディレクトリで実行します。

```sh
npm ci
npm run dev
```

開発サーバーが表示するアドレスをブラウザで開きます。通常は [英語版](http://localhost:4321/) と [日本語版](http://localhost:4321/jp/) です。編集を保存すると自動で反映されます。

[NIRFI配布ページ](http://localhost:4321/software.html) は公開中の構成と同じく、英語の専用URLから開きます。配布用リンクは公式GitHub Releaseの実ファイルを指します。ブラウザの自動テストでは、転送を模擬します。

ビルド済みのZIPだけを確認するときは、展開した `index.html` のあるディレクトリで `python3 -m http.server --bind 127.0.0.1 4321` などの静的サーバーを起動します。CSSと画像のパスはドメインのルートを基準にしています。HTMLをダブルクリックすると正しく表示されません。

## どこを編集するか

| 変更内容 | ファイル |
| --- | --- |
| ニュースの追加・修正 | `src/data/news.json` |
| ニュースの日付表示・並び順 | `src/data/news.ts` |
| NIRFI配布バージョン・サイズ・ダウンロード先 | `latest.json` |
| 配布画面とリリースノート | `src/pages/software.astro`、`src/i18n/en/software.ts`、`src/styles/software.css` |
| 更新情報の検証と表示 | `src/data/release.ts`、`src/scripts/release.ts`、`src/pages/latest.json.ts` |
| 重量・接続・ケーブル・OS・製品写真・動画 | `src/data/nirfi.ts` |
| 社名・住所・著作権年・返信目安・SNS | `src/data/company.ts` |
| 日本語の文章、各ページのタイトル、メタ説明 | `src/i18n/ja/` の各ページ |
| 英語の文章、各ページのタイトル、メタ説明 | `src/i18n/en/` の各ページ |
| 言語、URLの接頭辞、メニューの順序 | `src/i18n/index.ts` |
| URLとテンプレートの対応 | `src/pages/[...locale]/` |
| ページ構成・セクションの順序 | `src/views/` 内の5つのAstroファイル |
| 共通のHTML・ページのメタデータ出力 | `src/layouts/Layout.astro` |
| ナビ、フッター、製品特長、フォーム等 | `src/components/` |
| 色・書体・余白、幅ごとのレイアウト | `src/styles/base.css` と `src/styles/responsive.css` |
| ナビとフォームの動作 | `src/scripts/navigation.ts` と `src/scripts/contact.ts` |
| 写真・ロゴ、アイコン、フォント | `public/images/`、`src/icons/`、`public/fonts/` |
| テスト・比較ツール | `tests/` |
| GitHub Actionsでのビルド・検証 | `.github/workflows/build-source.yml` |
| 公開前の差分確認と手動反映 | [PUBLISHING.md](PUBLISHING.md)、`tools/publish.py` |
| ビルド成果物 | `dist/`。再ビルドで生成されます |

## ニュースを追加する

`src/data/news.json` の配列に、1記事につき1つのオブジェクトを追加します。次の例は書き方を示す架空のデータです。日付を実際の公開日に変え、文章を両言語で入力してください。配列内の隣り合う記事はカンマで区切ります。

```json
{
  "date": "2026-01-15",
  "category": "event",
  "en": {
    "tag": "Exhibition",
    "title": "Example exhibition in Tokyo",
    "homeTitle": "Example exhibition",
    "body": "Example description for the news page."
  },
  "ja": {
    "tag": "展示会",
    "title": "展示会出展のお知らせ（記入例）",
    "body": "一覧ページに表示する本文の記入例です。"
  }
}
```

- `date` は YYYY-MM-DD 形式です。日付の新しい順に並び、ホームに3件、一覧に全件を出力します。未来の日付もビルド時に掲載されます。予約公開の機能はありません。
- `homeTitle` は任意です。指定するとトップだけその見出しを使います。英語版の既存記事にある表記差もこれで維持しています。
- `category` が `event` のときは紫、`award` のときはオレンジ、それ以外はブランドカラーです。`tag` は実際に表示する文字です。
- `npm run build` 後に `npm test` で日英両方を確認します。記事の追加テストは `npm run test:news` で、プロジェクトを一時コピーして実行できます。

## 製品・写真・会社情報を変える

- 重量を変更するときは `src/data/nirfi.ts` の `weightKg` を変更します。例えば `0.5` を `0.6` にすると、日英のホームの特長・簡易仕様と製品の詳細仕様に反映されます。ケース込みは `totalKg` で別に指定します。ケーブルの長さは `cableM` と `maxCableM` です。数値は例示です。公開時は承認済みの仕様を使ってください。
- 項目を追加するには `src/i18n/ja/nirfi.ts` と `src/i18n/en/nirfi.ts` の `specs.items` へ `{ name: '項目名', value: '値' }` を追加します。ホームでの短い表記は各言語の `home.ts` の `spotlight.specs` で管理します。
- 写真を差し替えるには `public/images/` に新しいファイルを置き、`src/data/nirfi.ts` の `hero` または `gallery` のパスを変えます。先頭の製品写真は製品ページの冒頭、最初の3枚はホームでも使います。画像の内容が変わるときは各言語の `hero.alt`、`spotlight.alt`、`gallery.alt` も更新します。会社概要の写真は `src/views/About.astro` の画像パスと `about.ts` の `mission.alt` で指定します。
- 動画を公開するには `public/videos/` にMP4を置き、`videoSrc` に `'/videos/demo.mp4'` を指定します。YouTubeでは `https://www.youtube.com/embed/` で始まる埋め込みURLを指定します。空欄なら現行の「近日公開」を表示します。
- 住所は `src/data/company.ts` 冒頭の郵便番号、番地、日英の地名を変更します。英語版は会社概要、フッター、問い合わせで区切り方が異なります。SNSは `social.facebook` と `social.instagram` の `#` を公式URLに差し替えます。
- 色の例として、`src/styles/base.css` の `--accent-rgb` は主要ボタンや見出し、背景の赤です。`--accent-hover` はホバー時の色です。公開CSSに残っていた旧色名を役割別に整理しました。

## NIRFI配布情報を更新する

`latest.json` は配布画面とPCアプリが参照する共通データです。ビルドで同じ内容の `dist/latest.json` と、リンクを埋め込んだ `dist/software.html` が生成されます。配布ページを開くと同じホストの `/latest.json` を再確認し、正しいデータだけを画面に反映します。通信断や形式エラーではビルド時の表示を維持します。JSON内の `downloadPageUrl` と `releaseNotesUrl` は従来どおり公開URLです。

1. 更新前に `git branch --show-current` で `source` を確認します。公開用リポジトリでリリース済みの [NIRFI-RELEASE](https://github.com/mitoudaisuke/NIRFI-RELEASE/releases) のタグ・配布ファイルを確認します。
2. 例として v0.3.2 を取得する場合は `node tools/update-latest-json.mjs --version 0.3.2` を実行します。このコマンドはローカルの `latest.json` と従来の更新処理との互換性を保つルートの `software.html` を更新します。Astroでの画面編集先は `src/pages/software.astro` です。ルートのHTMLは配信物にコピーされません。
3. `git diff -- latest.json software.html` で差分を確認します。macOS用の `NIRFI-Mac-arm64.dmg` とWindows用の `NIRFI-Windows-x64.zip` は、片方だけが新しいリリースに含まれるときはバージョンが別々になります。配布物のファイル名や署名状態が変わった場合は `src/data/release.ts`、画面の説明、更新スクリプトも確認します。
4. `npm run build` のあと `npm run test:software` で検証します。プレビューで配布先と `/software.html#nirfi-release-notes` を確認します。プレビュー用ビルドから本番への送信やリリース公開は行いません。

既存のNIRFI更新ワークフローと既定ブランチは維持しています。本番のリリース更新が先行した場合は、公開切り替え前に `main` 側の最新の配布情報を取り込んでから再ビルドしてください。

## お問い合わせの設定

日英の公開HTMLには Formspree の仮ID `YOUR_FORM_ID` が記載されていました。納品時のビルドは送信先未設定です。未設定時に必須項目を入力して送信すると、送信できないことを画面に表示します。外部送信と偽の成功表示は行いません。

1. `.env.example` を同じ階層の `.env` にコピーします。
2. `PUBLIC_FORMSPREE_ID=` の右辺に Formspree のフォームIDだけを入力します。URLが `https://formspree.io/f/abcdefgh` の場合は `abcdefgh` です。このIDは配信HTMLに含まれます。秘密鍵やログイン情報を入れないでください。
3. 開発サーバーを再起動し、公開用には再度 `npm run build` します。静的ファイルを配信した後にサーバーの環境変数だけを変えても反映されません。
4. 実送信の承認後、テストアドレスで日英の送信・受信と返信先、迷惑メール判定を確認します。今回のテストは通信を模擬したものです。

フォーム本体は `src/components/ContactForm.astro`、通信処理は `src/scripts/contact.ts` です。APIへの変更はこの2か所が起点です。秘密情報を要する処理には別途サーバー側の実装が必要です。

## URLとディレクトリ

| ページ | 英語版 | 日本語版 | テンプレート |
| --- | --- | --- | --- |
| ホーム | `/`, `/index.html` | `/jp/`, `/jp/index.html` | `Home.astro` |
| 製品 | `/nirfi.html` | `/jp/nirfi.html` | `Product.astro` |
| 会社概要 | `/about.html` | `/jp/about.html` | `About.astro` |
| ニュース | `/news.html` | `/jp/news.html` | `News.astro` |
| お問い合わせ | `/contact.html` | `/jp/contact.html` | `Contact.astro` |
| ソフトウェア配布 | `/software.html` | 英語のみ | `src/pages/software.astro` |
| 更新情報 | `/latest.json` | 共通 | `src/pages/latest.json.ts` |

製品ページは `#specs`、`#applications`、`#video` にも直接移動できます。日英のフッターにある言語切り替えは、現行版と同じく相手言語のホームが遷移先です。

### ページや製品を追加する

1. 例として `src/views/Product.astro` を参考に `src/views/NewProduct.astro` を用意し、製品データを `src/data/newproduct.ts`、翻訳を `src/i18n/{en,ja}/newproduct.ts` に置きます。翻訳は各言語の `index.ts` でインポートし、エクスポートするオブジェクトに追加します。
2. `src/i18n/index.ts` の `pages` に `'newproduct'`、各言語の `common.ts` の `navigation` に表示名を追加します。ここでの順番がPC版とスマホ版のメニューに反映されます。
3. `src/pages/[...locale]/[page].astro` で新しいテンプレートをインポートして `views` に登録します。ビルドすると `/newproduct.html` と `/jp/newproduct.html` が生成されます。関連するフッターやリンクも更新し、テストのページ一覧・期待件数を変更します。

### 言語を増やす

フランス語なら `src/i18n/en/` を `src/i18n/fr/` に複製し、文章・画像の代替テキスト・メタデータを翻訳します。`src/i18n/index.ts` で `import fr from './fr'` と `fr: { directory: 'fr', label: 'Français', text: fr }` を追加します。言語コードとURLは独立しており、日本語のコードは `ja`、公開パスは `jp/` です。

`src/data/company.ts` に住所と社名、`src/data/news.json` の各記事に `fr` の原稿を追加します。会社名の併記や他言語へのリンクも確認します。追加言語で使う文字がInterのLatinサブセットに含まれない場合は、必要なフォントとライセンスを同梱します。最後に `npm run check` と `npm run build` を実行し、追加言語をテスト対象に加えます。

## 動作確認

```sh
npm run check
npm run build
npx playwright install chromium
npm test
npm run test:news
npm run test:publish
```

- Chrome系のテスト用ブラウザがすでにある環境では、インストールに代えて `CHROMIUM_PATH` に実行ファイルを指定できます。Linuxなら `export CHROMIUM_PATH=/usr/bin/chromium` などです。
- `npm test` はビルド済みのサイトを一時起動して、ページとリンク、日英遷移、アンカー、メニュー、フォームの必須チェック、横スクロール、幅によるレイアウトを確認します。
- `npm run test:software` は `npm test` に含まれます。OS別のリンクと配布サイズ、リリースノート、15種類の幅、異なるバージョンの表示、JSONの障害時の動作を検証します。既存の更新スクリプトも一時コピーで実行します。
- `npm run test:news` は作業用の複製に架空の記事とテスト用フォームIDを加えます。追加記事、最新3件、一覧の件数、外部送信を模擬した成功・HTTPエラー・通信断を検証し、作業用の複製を終了時に取り除きます。
- `npm run test:publish` はPython 3.11以上とGitを使い、ビルド済みの `dist/` と一時リポジトリで公開前の検査と反映を試します。Gitの通信先はローカルファイルに限定します。

### 公開版とスクリーンショットを比較する

ビルド後に `npm run preview -- --host 127.0.0.1 --port 4321` を起動し、別のターミナルで次を実行します。開発サーバーが同じポートを使用している場合は先に停止するか、別のポートを選んで `LOCAL_URL` に指定します。

```sh
npm run qa:reference
npm run qa:local
npm run qa:compare
```

最初のコマンドは公開サイトを読み取り、比較基準を更新します。サイトが更新された場合も初回の記録を残せるよう、配布した比較ZIPは別に保管してください。`qa/reference` が手元にあれば公開版の再取得は省略できます。

最後のコマンドで `qa/index.html` と `qa/results.json` を生成します。比較用HTMLを開くと、言語・ページ・幅・状態を切り替えて左右表示や重ね合わせができます。比較にはシステムフォント、Chromiumのバージョン、デバイスの描画条件も影響します。1画素でも違えば終了コード1を返すため、今回の配布ページのボタン修正も検出します。比較時の条件と結果は [design-qa.md](design-qa.md) を参照してください。

## 別の検証用サーバーへの配置

1. 必要な環境変数を設定し、`npm run check` と `npm run build` を実行します。配布用のZIPは検証時の未設定ビルドです。送信を有効にするときはソースから再ビルドしてください。
2. 配信対象は `dist/` の**中身**です。ステージング環境のドキュメントルートに `index.html`、`jp/`、`_astro/`、`fonts/`、`images/`、各HTML、`latest.json` と `.htaccess` を同じ階層のまま置きます。サーバーのディレクトリインデックスを `index.html` にします。
3. `/jp/`、`/jp/index.html`、`/nirfi.html#specs` などを直接開き、相対リンク・表示・フォーム設定を検証します。すべてのURLをトップへ転送する設定や、拡張子を強制的に取り除く設定は不要です。
4. 本番への反映と復旧については [公開手順](PUBLISHING.md) を参照してください。

## 実装方針と素材

- 5種類のページを両言語で共有し、Astroが静的HTMLを生成します。`build.format: 'preserve'` により言語ごとのホームはディレクトリ内の `index.html`、下層は個別の `.html` として配信します。
- TypeScriptでページ名・ロケール・原稿と部品の受け渡しを検査します。ブラウザで動くスクリプトはメニュー、スクロール表示、問い合わせ、リリース情報の取得を担当します。ニュースをCMSに移す場合は `listNews` の入力を置き換えられます。
- ロゴ・写真・SVG・掲載文は東亜光学の公開版に由来します。元の利用条件が適用されます。Interの配信用WOFF2は公開版が読み込むGoogle FontsのLatinサブセットです。[SIL Open Font License](public/fonts/OFL.txt) を同梱しています。日本語の書体は現行と同様に端末の代替フォントに依存します。
