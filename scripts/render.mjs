// HTML の図を PNG に書き出す。
//   node scripts/render.mjs <入力.html> <出力.png> [幅] [高さ] [--no-text] [--at=<秒>]
// --no-text は、SVG の文字をすべて消して書き出す（文字抜きテスト用。SKILL.md 7章）。
// 結果の texts は文字の個数、chars は文字数（空白を除く）。
// 書き出すたびに、SVG を検査する（SKILL.md 7章「機械の検査」）。結果の check に、見つけた場所を返す。
//   overlap 文字どうしの重なり / clip 画面からのはみ出し / small 15px より小さい文字 → 失敗で終わる
//   through 線が文字を貫いている疑い → 警告（失敗にしない。目で確かめる）
// CDN（rough.js・zukai.js・zukai-icons.js・Yusei Magic）への読み込みは、このリポジトリと node_modules の
// ローカルファイルに差し替える。ネットワークが無い環境でも、チャット用と同じ HTML をそのまま書き出せる。
import puppeteer from 'puppeteer-core';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const nm = path.join(root, 'node_modules');
const noText = process.argv.includes('--no-text');
const atArg = process.argv.find(a => a.startsWith('--at='));
const [src, out, argW, argH] = process.argv.slice(2).filter(a => a !== '--no-text' && a !== atArg);
if (!src || !out) { console.error('usage: node scripts/render.mjs <in.html> <out.png> [width] [height] [--no-text]'); process.exit(2); }

const chrome = [process.env.CHROME_PATH, '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  'C:/Program Files/Google/Chrome/Application/chrome.exe'].find(p => p && fs.existsSync(p));
if (!chrome) { console.error('Chrome が見つからない。CHROME_PATH を指定する'); process.exit(2); }

const fontDir = path.join(nm, '@fontsource/yusei-magic');
const FAKE = 'https://zukai.local/fonts/';
const local = url => {
  if (/cdn\.jsdelivr\.net\/npm\/roughjs/.test(url)) return { file: path.join(nm, 'roughjs/bundled/rough.js'), type: 'text/javascript' };
  if (/cdn\.jsdelivr\.net\/gh\/m0rio\/zukai[^/]*\/zukai\.js/i.test(url)) return { file: path.join(root, 'zukai.js'), type: 'text/javascript' };
  if (/cdn\.jsdelivr\.net\/gh\/m0rio\/zukai[^/]*\/zukai-icons\.js/i.test(url)) return { file: path.join(root, 'zukai-icons.js'), type: 'text/javascript' };
  if (/fonts\.googleapis\.com\/css.*Yusei\+Magic/.test(url)) {
    const css = fs.readFileSync(path.join(fontDir, '400.css'), 'utf8').replace(/url\(\.\/files\//g, `url(${FAKE}`);
    return { body: css, type: 'text/css' };
  }
  if (url.startsWith(FAKE)) return { file: path.join(fontDir, 'files', path.basename(url)), type: url.endsWith('.woff2') ? 'font/woff2' : 'font/woff' };
  return null;
};

const browser = await puppeteer.launch({ executablePath: chrome, args: ['--no-sandbox', '--allow-file-access-from-files'] });
const page = await browser.newPage();
const errors = [];
page.on('pageerror', e => errors.push(String(e)));
page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
await page.setRequestInterception(true);
page.on('request', req => {
  const hit = local(req.url());
  if (!hit) return req.continue();
  const headers = { 'access-control-allow-origin': '*' };
  if (hit.body != null) return req.respond({ status: 200, contentType: hit.type, headers, body: hit.body });
  if (!fs.existsSync(hit.file)) return req.respond({ status: 404, body: '' });
  req.respond({ status: 200, contentType: hit.type, headers, body: fs.readFileSync(hit.file) });
});
await page.setViewport({ width: +(argW || 1200), height: +(argH || 630), deviceScaleFactor: 2 });
await page.goto(pathToFileURL(path.resolve(src)).href, { waitUntil: 'networkidle0', timeout: 30000 });
await page.evaluate(async () => { await document.fonts.ready; await new Promise(r => setTimeout(r, 200)); await document.fonts.ready; });
const box = await page.evaluate(() => { const v = document.querySelector('svg')?.viewBox?.baseVal; return v && v.width ? { w: v.width, h: v.height } : null; });
const w = +(argW || box?.w || 1200), h = +(argH || box?.h || 630);
await page.setViewport({ width: w, height: h, deviceScaleFactor: 2 });
const hand = await page.evaluate(() => [...document.fonts].some(f => /Yusei Magic/.test(f.family) && f.status === 'loaded'));
const count = await page.evaluate(() => { const t = [...document.querySelectorAll('svg text')].map(e => e.textContent.replace(/\s/g, '')).filter(Boolean); return { texts: t.length, chars: t.join('').length }; });
// 機械の検査。座標は SVG の viewBox の単位
const check = await page.evaluate(() => {
  const svg = document.querySelector('svg');
  if (!svg) return null;
  const vb = svg.viewBox.baseVal, W = vb.width || svg.clientWidth, H = vb.height || svg.clientHeight;
  const r1 = n => Math.round(n);
  const texts = [...svg.querySelectorAll('text')].filter(t => t.textContent.trim()).map(t => {
    const b = t.getBBox();
    return { el: t, text: t.textContent.trim().slice(0, 24), x: b.x, y: b.y, w: b.width, h: b.height,
      size: parseFloat(t.getAttribute('font-size') || getComputedStyle(t).fontSize), halo: t.hasAttribute('paint-order') };
  });
  const at = t => ({ text: t.text, x: r1(t.x), y: r1(t.y + t.h / 2) });
  // 字の上下の空きを除いた箱（getBBox は行の高さで返すので、縦を 18% ずつ詰める）
  const core = t => ({ x1: t.x + 1, x2: t.x + t.w - 1, y1: t.y + t.h * 0.18, y2: t.y + t.h * 0.82 });
  const small = texts.filter(t => t.size < 15).map(t => Object.assign(at(t), { size: t.size }));
  const overlap = [];
  texts.forEach((a, i) => texts.slice(i + 1).forEach(b => {
    const p = core(a), q = core(b);
    if (Math.min(p.x2, q.x2) - Math.max(p.x1, q.x1) > 1 && Math.min(p.y2, q.y2) - Math.max(p.y1, q.y1) > 1) overlap.push({ a: at(a), b: at(b) });
  }));
  const clip = [], out = b => b.x < -3 || b.y < -3 || b.x + b.width > W + 3 || b.y + b.height > H + 3;
  texts.forEach(t => { if (out({ x: t.x, y: t.y, width: t.w, height: t.h })) clip.push(at(t)); });
  [...svg.children].forEach(el => {
    if (el.tagName === 'text' || el.classList.contains('zukai-move') || !el.getBBox) return;
    const b = el.getBBox();
    if (b.width + b.height > 0 && out(b)) clip.push({ shape: el.tagName, x: r1(b.x), y: r1(b.y), w: r1(b.width), h: r1(b.height) });
  });
  // 線が文字を貫く疑い。白い縁取り（halo）の付いた文字は、線の上に置くための文字なので見ない。
  // 線が、後から描いた塗りの下に隠れている所は数えない
  const through = [], painted = el => { const c = getComputedStyle(el); return c.fill !== 'none' && c.fillOpacity !== '0'; };
  const plain = texts.filter(t => !t.halo);
  for (const path of svg.querySelectorAll('path')) {
    const cs = getComputedStyle(path);
    if (cs.stroke === 'none' || path.closest('.zukai-move')) continue;
    const pb = path.getBBox(), hit = plain.filter(t => { const c = core(t); return pb.x < c.x2 && pb.x + pb.width > c.x1 && pb.y < c.y2 && pb.y + pb.height > c.y1; });
    if (!hit.length) continue;
    const len = path.getTotalLength(), m = path.getScreenCTM(), done = new Set();
    for (let d = 0; d <= len; d += 3) {
      const p = path.getPointAtLength(d);
      for (const t of hit) {
        const c = core(t);
        if (done.has(t) || p.x < c.x1 + 2 || p.x > c.x2 - 2 || p.y < c.y1 || p.y > c.y2) continue;
        const sp = new DOMPoint(p.x, p.y).matrixTransform(m), stack = document.elementsFromPoint(sp.x, sp.y), k = stack.indexOf(path);
        if (k < 0 || stack.slice(0, k).some(el => el !== t.el && el.tagName !== 'text' && painted(el))) continue;
        done.add(t); through.push(Object.assign(at(t), { line: { x: r1(p.x), y: r1(p.y) } }));
      }
    }
  }
  const seen = new Set();
  return { overlap, clip, small, through: through.filter(w => !seen.has(w.text + w.x + w.y) && seen.add(w.text + w.x + w.y)) };
});
// 動く図は、印を消した静止図で書き出す。--at=<秒> で、その時刻の絵にする
await page.evaluate(t => { if (window.Zukai?.seek) t == null ? window.Zukai.still() : window.Zukai.seek(t); }, atArg ? +atArg.slice(5) : null);
if (noText) await page.addStyleTag({ content: 'svg text{visibility:hidden}' });
await page.screenshot({ path: out, clip: { x: 0, y: 0, width: w, height: h } });
await browser.close();
const bad = check ? check.overlap.length + check.clip.length + check.small.length : 0;
console.log(JSON.stringify({ out, width: w, height: h, yuseiMagic: hand, texts: count.texts, chars: count.chars, noText, errors, check }));
if (bad) console.error(`検査で ${bad} 件の不具合（overlap 文字の重なり / clip はみ出し / small 小さい文字）。check の場所を直す`);
if (check && check.through.length) console.error(`警告：線が文字を貫いている疑いが ${check.through.length} 件（through）。PNG を目で確かめる`);
if (errors.length || !hand || bad) process.exit(1);
