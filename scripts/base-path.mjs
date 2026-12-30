// 独自ドメインを設定する前の仮アドレス（https://<ユーザー名>.github.io/<リポジトリ名>/）でも
// 正しく表示できるよう，dist/ の中の「/」で始まるURLに「/<リポジトリ名>」を付ける．
// 独自ドメインを設定した後は，BASE_PATH が空になるので何もしない．
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const base = (process.env.BASE_PATH ?? '').replace(/\/$/, '');
if (!base) {
  console.log('独自ドメイン用のため，URLは変更しません．');
  process.exit(0);
}

const css = (s) => s.replace(/(url\(\s*["']?)\/(?!\/)/g, `$1${base}/`);
const html = (s) =>
  css(s)
    .replace(/(\s(?:href|src|action|poster)=["'])\/(?!\/)/g, `$1${base}/`)
    .replace(/(\ssrcset=["'])([^"']*)/g, (_, a, v) => a + v.replace(/(^|,\s*)\/(?!\/)/g, `$1${base}/`))
    .replace(/(content=["']\d+;\s*url=)\/(?!\/)/gi, `$1${base}/`)
    .replace(/(location\.replace\(["'])\/(?!\/)/g, `$1${base}/`)
    // 仮アドレスのページは検索結果に出さない
    .replace(/<meta name="robots"[^>]*>/g, '')
    .replace('</title>', '</title><meta name="robots" content="noindex">');

let count = 0;
for (const entry of await readdir('dist', { recursive: true, withFileTypes: true })) {
  const convert = entry.name.endsWith('.html') ? html : entry.name.endsWith('.css') ? css : null;
  if (!entry.isFile() || !convert) continue;
  const file = join(entry.parentPath, entry.name);
  await writeFile(file, convert(await readFile(file, 'utf8')));
  count++;
}
console.log(`仮アドレス用に，${count} ファイルのURLへ ${base} を付けました．`);
