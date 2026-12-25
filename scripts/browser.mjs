// render.mjs と video.mjs が使う、Chrome の開き方。
// CDN（rough.js・zukai.js・zukai-icons.js・Yusei Magic）への読み込みは、このリポジトリと node_modules の
// ローカルファイルに差し替える。ネットワークが無い環境でも、チャット用と同じ HTML をそのまま開ける。
import puppeteer from 'puppeteer-core';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

export const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const nm = path.join(root, 'node_modules');

// Playwright が入れた Chromium（/opt/pw-browsers、~/.cache/ms-playwright）も探す
const pw = [process.env.PLAYWRIGHT_BROWSERS_PATH, '/opt/pw-browsers', path.join(process.env.HOME || '', '.cache/ms-playwright')].filter(Boolean)
  .flatMap(d => (fs.existsSync(d) ? fs.readdirSync(d).filter(n => /^chromium-\d+$/.test(n)).sort().reverse().flatMap(n => ['chrome-linux64/chrome', 'chrome-linux/chrome'].map(f => path.join(d, n, f))) : []));
export const chrome = [process.env.CHROME_PATH, '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser', ...pw,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  'C:/Program Files/Google/Chrome/Application/chrome.exe'].find(p => p && fs.existsSync(p));

const fontDir = path.join(nm, '@fontsource/yusei-magic');
const FAKE = 'https://zukai.local/fonts/';
const local = url => {
  if (/cdn\.jsdelivr\.net\/npm\/roughjs/.test(url)) return { file: path.join(nm, 'roughjs/bundled/rough.js'), type: 'text/javascript' };
  const own = /cdn\.jsdelivr\.net\/gh\/m0rio\/zukai[^/]*\/(zukai(?:-icons)?\.js)/i.exec(url);
  if (own) return { file: path.join(root, own[1].toLowerCase()), type: 'text/javascript' };
  if (/fonts\.googleapis\.com\/css.*Yusei\+Magic/.test(url)) {
    const css = fs.readFileSync(path.join(fontDir, '400.css'), 'utf8').replace(/url\(\.\/files\//g, `url(${FAKE}`);
    return { body: css, type: 'text/css' };
  }
  if (url.startsWith(FAKE)) return { file: path.join(fontDir, 'files', path.basename(url)), type: url.endsWith('.woff2') ? 'font/woff2' : 'font/woff' };
  return null;
};

// Chrome を起動する。Chrome が無ければ、案内を出して終わる
export async function launch() {
  if (!chrome) { console.error('Chrome が見つからない。CHROME_PATH を指定する'); process.exit(2); }
  return puppeteer.launch({ executablePath: chrome, args: ['--no-sandbox', '--allow-file-access-from-files'] });
}

// HTML を開き、書体が読み込まれるまで待つ。→ { page, errors, hand }（hand: Yusei Magic で描けたか）
export async function open(browser, src, { width = 1200, height = 630, scale = 2 } = {}) {
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(String(e)));
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.setRequestInterception(true);
  page.on('request', req => {
    const hit = local(req.url());
    if (!hit) return req.continue();
    const body = hit.body ?? (fs.existsSync(hit.file) ? fs.readFileSync(hit.file) : null);
    if (body == null) return req.respond({ status: 404, body: '' });
    req.respond({ status: 200, contentType: hit.type, headers: { 'access-control-allow-origin': '*' }, body });
  });
  await page.setViewport({ width, height, deviceScaleFactor: scale });
  await page.goto(pathToFileURL(path.resolve(src)).href, { waitUntil: 'networkidle0', timeout: 30000 });
  await page.evaluate(async () => { await document.fonts.ready; await new Promise(r => setTimeout(r, 200)); await document.fonts.ready; });
  const hand = await page.evaluate(() => [...document.fonts].some(f => /Yusei Magic/.test(f.family) && f.status === 'loaded'));
  return { page, errors, hand };
}
