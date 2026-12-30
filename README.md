# www.biomod.jp

CBI研究機構 生体分子デザイン研究所のウェブサイトです．[Astro](https://astro.build/) と [AstroWind](https://github.com/arthelokyo/astrowind)（MIT License）で作っています．
`main` に push すると，GitHub Actions がサイトを作成し，GitHub Pages に公開します．

## 内容の更新

`.md` ファイルを追加・編集して `main` に push するだけです．GitHub の画面上でも編集できます．

| 更新するもの                     | 場所                                              |
| -------------------------------- | ------------------------------------------------- |
| ニュース                         | `src/content/news/`                               |
| シンポジウム                     | `src/content/symposium/`（1回につき1ファイル）    |
| コンペティションの開催記録       | `src/content/competition/`（1年につき1ファイル）  |
| 実験拠点の設備・サービス         | `src/content/facilities/`                         |
| 出版物                           | `src/content/publications/`（1点につき1ファイル） |
| Japan Open の記録                | `src/content/japan-open.md`                       |
| メンバー                         | `src/content/members.ts`                          |
| 各ページの説明文（日本語・英語） | `src/components/site/views/`                      |

### 英語の書き方（ニュース・シンポジウム・拠点で共通）

本文の最後に `---` の行を置き，その下に英語を書きます．

```md
日本語の本文

---

English text
```

- `---` の前後には，空の行を入れてください．
- 本文に `---` を複数書いたときは，最後の `---` より下が英語になります．
- 英語版のページには，英語の部分だけが出ます．英語の部分がないときは，日本語の本文が出ます．
- 日本語版のページには，シンポジウムと拠点では日本語の部分だけが，ニュースでは両方が出ます．
- 日本語を直したら，英語も合わせて直してください．

### ニュース

ファイル名は `20270115_example.md` のように，日付と半角英数字にします．ファイル名がそのままURLになります（`/news/20270115_example/`）．

```md
---
publishDate: 2027-01-15T09:00:00+09:00
title: 記事のタイトル
excerpt: 一覧に出る短い説明
image: ~/assets/images/news/example.jpg
tags:
  - お知らせ
---

本文
```

- `image` は省略できます．画像は `src/assets/images/` に置きます．撮影場所などの情報（EXIF）は，置く前に消してください．
- `draft: true` を書くと公開されません．
- 英語版にも載せるときは，`titleEn`（題名）と `excerptEn`（短い説明）を書き，本文に英語を併記します（上の「英語の書き方」）．`titleEn` がない記事は，英語版には出ません．
- 書式は浜田研究室サイトの記事と同じです．

### シンポジウム

`src/content/symposium/2027-hakone.md` を見本にしてください．

- `organizer` は，研究所の主催なら `institute`，CBI研究機構全体の主催なら `cbi` です．共同で主催する団体は `coOrganizer` と `coOrganizerEn` に，そのサイトのURLは `coOrganizerUrl` に書きます．その団体を先に並べるときは `coOrganizerFirst: true` を付けます．
- `startDate` を書かない間は「日程調整中」と表示されます．
- 仮の日程には `tentative: true` を付けると「（予定）」と表示されます．確定したら行を消してください．
- 個別ページの本文（プログラムなど）は，設定欄の下に，日本語と英語を併記します（上の「英語の書き方」）．
- `draft: true` を付けたものはサイトに出ません．
- 「開催予定」と「過去の開催」は，サイト作成時の日付で分かれます．サイトは毎日0時すぎに自動で作り直されるので，開催後は自動で切り替わります．
- 自動の作り直しは，リポジトリに60日間更新がないと GitHub が止めます．止まったときは，Actions の「Deploy to GitHub Pages」を開いて再び有効にしてください．

## 手元での確認

Node.js 22 が必要です．

```sh
npm ci
npm run dev     # http://localhost:4321
npm run check   # 型と書式の検査
npm run build
```

## サイトの構成

| アドレス        | 置き場所                       | 役割                                                                          |
| --------------- | ------------------------------ | ----------------------------------------------------------------------------- |
| `www.biomod.jp` | GitHub Pages（このリポジトリ） | サイト本体                                                                    |
| `biomod.jp`     | さくらのサーバー               | `/competition/briefing/` の動画・PDFを配信．それ以外は `www.biomod.jp` へ転送 |

動画などの大きなファイルは，このリポジトリではなく，さくらの `competition/briefing/` に置きます．`https://biomod.jp/competition/briefing/…` のURLで公開されます（`www` は付けません）．

## 公開までの手順（初回のみ）

順番どおりに進めてください．

1. さくらの `biomod.jp` の公開フォルダーを，`.htaccess` も含めて丸ごと手元に保存する．動画や設定は GitHub に入っていません．
2. このリポジトリの Settings → Pages → Source を「GitHub Actions」にする．
3. 新しいサイトを `main` に取り込み，Actions の「Deploy to GitHub Pages」が成功したことを確かめる．仮アドレス <https://shogohamada.github.io/biomod-jp/> で表示を確認できる（検索結果には出ない）．
4. Settings → Pages → Custom domain に `www.biomod.jp` を設定する．**設定したら，Actions の「Deploy to GitHub Pages」を手動で実行する**（Run workflow）．仮アドレス用のURLが `www.biomod.jp` 用に切り替わる．
5. DNS で，`www` の CNAME を `shogohamada.github.io` にする．`www` に別のレコードがあれば置き換える．`biomod.jp` 自体，メール（MX），`portal` のレコードは変えない．
6. `www.biomod.jp` で新しいサイトが表示されたら，Settings → Pages の「Enforce HTTPS」を有効にする．証明書の発行に最大24時間ほどかかることがある．
7. さくらの管理画面で，www の有無を統一する転送を使っていれば外す．SSL証明書は `biomod.jp` 用を有効なままにする（`www` を含む証明書は，自動更新に失敗することがある）．
8. さくらの公開フォルダーの `.htaccess` に，次を追記する．

   ```apache
   RewriteEngine On
   RewriteCond %{HTTP_HOST} ^biomod\.jp$ [NC]
   RewriteCond %{REQUEST_URI} !^/competition/briefing/
   RewriteCond %{REQUEST_URI} !^/\.well-known/
   RewriteRule ^(.*)$ https://www.biomod.jp/$1 [R=302,L]
   ```

9. 次を確かめる．
   - `https://biomod.jp/` → `https://www.biomod.jp/` に移る
   - `https://biomod.jp/winners.html` → Japan Open の結果ページが開く
   - `https://biomod.jp/en/` → 英語版が開く
   - `https://biomod.jp/competition/briefing/2026/2026.mp4` → 移らずに再生できる
   - `portal.biomod.jp` とメールが，これまでどおり使える
10. 問題がなければ，`R=302` を `R=301`（恒久的な転送）に変える．

元に戻すときは，`.htaccess` に追記した行を消します．さくらの契約は続ける必要があります．

## 残している旧URL

biomod.net などからリンクされているため，消さないでください．

- このリポジトリ：`/winners.html`，`/japanopen/`（`public/` に転送ページと2022年の要項PDFがあります），`/en/`
- さくら：`/competition/briefing/`
