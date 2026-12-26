// 図の入ったページ（HTML の資料、操作できるページ）の、図の外を検査する。
//   node scripts/page.mjs <ページ.html か URL> [幅]
// 図（SVG）の中は render.mjs が見る。ここでは、図の外に足した文と部品を見る（SKILL.md 7章「ページの検査」）。
// 見つけた物は、すべて警告（目で確かめて、消すと誤読する物だけ残す）。失敗では終わらない。
//   legend 図の読み方を説明する文 / twice 同じ数字の二度書き / preset つまみと同じ値に飛ぶボタン / long 長い文
// 結果の outside は図の外の文字数、inside は図の中の文字数（空白を除く）。畳んだ所（details）は数えない。
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { launch } from './browser.mjs';

const [src, argW] = process.argv.slice(2).filter(a => !a.startsWith('--'));
if (!src) { console.error('usage: node scripts/page.mjs <page.html|url> [width]'); process.exit(2); }
const url = /^(https?|file):/.test(src) ? src : pathToFileURL(path.resolve(src.split('#')[0])).href + (src.includes('#') ? '#' + src.split('#')[1] : '');
const WARN = { legend: '図の読み方を説明する文（線・色・印の意味は、図に直接書く）', twice: '同じ数字の二度書き（1か所に寄せる）', preset: 'つまみと同じ値に飛ぶボタン（つまみだけで足りる）', long: '長い文（図か表に移すか、畳む）' };

const browser = await launch();
const page = await browser.newPage();
const errors = [];
page.on('pageerror', e => errors.push(e.message));
await page.setViewport({ width: +(argW || 1200), height: 900, deviceScaleFactor: 1 });
await page.goto(url, { waitUntil: 'networkidle0' });
await page.evaluate(() => document.fonts.ready);
await new Promise(r => setTimeout(r, 400));

const found = await page.evaluate(() => {
  // 見えている物だけを数える。畳んだ details の中は、見出し（summary）のほかは数えない
  const shown = el => {
    for (let e = el; e && e !== document.body; e = e.parentElement) {
      const s = getComputedStyle(e); if (s.display === 'none' || s.visibility === 'hidden') return false;
      const d = e.parentElement; if (d && d.tagName === 'DETAILS' && !d.open && e.tagName !== 'SUMMARY') return false;
    }
    return el.getClientRects().length > 0;
  };
  const BLOCK = 'p,li,td,th,dt,dd,h1,h2,h3,h4,h5,h6,label,button,summary,figcaption,output,legend,a';
  const blocks = new Map(), walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let n = walker.nextNode(); n; n = walker.nextNode()) {
    const el = n.parentElement, text = n.textContent.replace(/\s+/g, ' ').trim();
    if (!text || !el || el.closest('svg,script,style,noscript,template') || !shown(el)) continue;
    const b = el.closest(BLOCK) || el;
    blocks.set(b, (blocks.get(b) || '') + text);
  }
  const tables = [...document.querySelectorAll('table')];
  const outside = [...blocks].map(([el, text]) => ({ tag: el.tagName.toLowerCase(), text, table: tables.indexOf(el.closest('table')), control: !!el.closest('button,output,label,legend,summary,nav') }));
  const inside = [...document.querySelectorAll('svg text')].filter(shown).map(t => t.textContent.trim()).filter(Boolean);
  const sliders = [...document.querySelectorAll('input[type="range"],input[type="number"],select')].filter(shown).length;
  const buttons = [...document.querySelectorAll('button')].filter(shown).map(b => b.textContent.trim());
  return { outside, inside, sliders, buttons };
});
await browser.close();

const len = s => s.replace(/\s/g, '').length, cut = s => (s.length > 40 ? s.slice(0, 40) + '…' : s);
const prose = found.outside.filter(b => !b.control);
// 図の読み方の説明：「黒い線が、…」「青い帯は、…」「丸が、…」のように、印を主語にした文
const MARK = /(線|破線|点線|縦線|横線|帯|丸|点|棒|矢印|色|印|枠|斜線|網目)(が|は)[、 ]/;
const legend = prose.filter(b => MARK.test(b.text)).map(b => cut(b.text));
// 同じ数字の二度書き：単位の付いた数字が、図の外の2か所以上に出る（つまみの値・ボタン・見出しの語は除く）。1つの表は1か所と数える（別の行に同じ値が並ぶのは、データ）
const NUM = /\d[\d,]*(?:\.\d+)?(?:億[\d,]*)?(?:万円|円|ドル|%|％)/g;
const where = new Map();
prose.forEach((b, i) => new Set(b.text.match(NUM) || []).forEach(t => where.set(t, [...(where.get(t) || []), i])));
const twice = [...where].filter(([t, at]) => new Set(at.map(i => (prose[i].table < 0 ? 'b' + i : 't' + prose[i].table))).size > 1 && /\d{2}/.test(t)).map(([t, at]) => ({ text: t, at: at.map(i => cut(prose[i].text)) }));
// つまみがあるのに、数字の入ったボタンがある
const preset = found.sliders ? found.buttons.filter(t => /\d/.test(t)) : [];
// 長い文：図の外の、60字を超える文
const long = prose.filter(b => len(b.text) > 60).map(b => cut(b.text));

const check = { legend, twice, preset, long };
const warn = Object.values(check).reduce((a, v) => a + v.length, 0);
console.log(JSON.stringify({ url, outside: found.outside.reduce((a, b) => a + len(b.text), 0), inside: found.inside.reduce((a, t) => a + len(t), 0), buttons: found.buttons.length, errors, check, warn }, null, 1));
if (warn) console.error(Object.entries(check).filter(([, v]) => v.length).map(([k, v]) => `${k}（${WARN[k]}）：${v.length}件`).join('\n'));
