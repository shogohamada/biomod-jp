# biomod.jp

CBI研究機構 生体分子デザイン研究所のウェブサイトです．[Astro](https://astro.build/) と [AstroWind](https://github.com/arthelokyo/astrowind)（MIT License）で作っています．
`main` に push すると，GitHub Actions がサイトを作成し，GitHub Pages に公開します．

## 内容の更新

`.md` ファイルを追加・編集して `main` に push するだけです．GitHub の画面上でも編集できます．

| 更新するもの                     | 場所                                             |
| -------------------------------- | ------------------------------------------------ |
| ニュース                         | `src/content/news/`                              |
| シンポジウム                     | `src/content/symposium/`（1回につき1ファイル）   |
| コンペティションの開催記録       | `src/content/competition/`（1年につき1ファイル） |
| 実験拠点の設備・サービス         | `src/content/facilities/`                        |
| Japan Open の記録                | `src/content/japan-open.md`                      |
| メンバー                         | `src/content/members.ts`                         |
| 各ページの説明文（日本語・英語） | `src/components/site/views/`                     |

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
- 書式は浜田研究室サイトの記事と同じです．

### シンポジウム

`src/content/symposium/2027.md` を見本にしてください．

- `organizer` は，研究所の主催なら `institute`，CBI研究機構全体の主催なら `cbi` です．
- `startDate` を書かない間は「日程調整中」と表示されます．
- 「開催予定」と「過去の開催」は，サイト作成時の日付で分かれます．開催後に更新がないときは，Actions の「Deploy to GitHub Pages」を手動で実行すると切り替わります．

## 手元での確認

Node.js 22 が必要です．

```sh
npm ci
npm run dev     # http://localhost:4321
npm run check   # 型と書式の検査
npm run build
```

## 公開前の設定（初回のみ）

2026年12月現在，公開中の biomod.jp はさくらのサーバーにあります．GitHub Pages へは次の順で移します．

1. さくらのサーバーにあるファイル一式を手元に保存する．
2. `competition/briefing/` の動画とPDFを，`public/competition/briefing/` に同じフォルダー名・ファイル名で置く（biomod.net からリンクされています）．GitHub に置けるのは1ファイル100MBまでなので，超える動画は圧縮する．
3. リポジトリの Settings → Pages → Source を「GitHub Actions」にしてから，`main` に取り込む．
4. メールの設定を確認する．DNS の MX レコードが `biomod.jp` 自身を指している場合，手順5で Web の向き先を変えるとメールも届かなくなる．先に MX をメールサーバーのホスト名（さくらの初期ドメインなど）に変え，送受信を確かめる．
5. Settings → Pages → Custom domain に `biomod.jp` を設定し，DNS の A レコードを GitHub Pages に向ける．`portal.biomod.jp` などのサブドメインは変えない．
6. 表示とメールを確かめる．メールをさくらで使っている間は，さくらの契約を解約しない．

## 残している旧URL

biomod.net などからリンクされているため，消さないでください．

- `/winners.html`，`/japanopen/`（`public/` に転送ページと2022年の要項PDFがあります）
- `/en/`
- `/competition/briefing/`
