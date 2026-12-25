// code の見本。HTML 側に <svg id="s"> を置き、rough.js と zukai.js の後に読み込む。
// 印刷した紙のコードに、ペンで書き込む。色は構文ではなく意味に付ける（青＝注目、赤＝消す、緑＝足す）。
document.getElementById('s').setAttribute('aria-label', '振込のコードの3つの見せ方。注目する行は青のマーカーを引き、手書きで「不正なら、ここで止まる」と添える。変える行は赤で消し、緑で足して「同じ依頼を、二重に記帳しない」と添える。図とつなぐときは、不正を確かめる行を不正検知へ、記帳する行を勘定系へ、青い矢印でつなぐ。');
const z = Zukai.create(document.getElementById('s'), { width: 880, height: 1024 }), C = z.C;
z.heading(60, 56, 'コードは、印刷した紙にペンで書き込む');
const X = 60, W = 420, NOTE = 540;   // 紙の左端と幅、手書きの一言の左端

// 手書きの一言：紙の外に書き、行の右端へ、ペンで矢印を引く
const note = (p, s) => {
  z.arrow([[NOTE - 12, p.y + 30], [p.r + 50, p.y + 27], [p.r, p.y + 3]], { strokeWidth: 2, head: 11 });
  z.T(NOTE, p.y + 31, s, { size: 21 });
};

// 注目する行：青のマーカー
z.T(X, 112, '注目する行', { size: 20 });
const a = z.code(X, 134, [
  'async function transfer(req) {',
  '  // 記帳の前に確かめる',
  '  const risk = await fraud.check(req);',
  '  if (risk.high) return reject(req);',
  '  await ledger.post(req);',
  '  return receipt(req);',
  '}',
], { w: W, focus: [4] });
note(a.line(4), '不正なら、ここで止まる');

// 変える行：赤と − で消し、緑と + で足す
const y2 = a.bottom + 76;
z.T(X, y2 - 22, '変える行', { size: 20 });
const b = z.code(X, y2, [
  'async function transfer(req) {',
  '  const risk = await fraud.check(req);',
  '  await ledger.post(req);',
  '  await ledger.post(req, { key: req.id });',
  '  return receipt(req);',
  '}',
], { w: W, del: [3], add: [4] });
note(b.line(4), '同じ依頼を、二重に記帳しない');

// 図とつなぐ：つなぐ行だけ黒にして、行から図の形へ青い矢印を引く
const y3 = b.bottom + 76;
z.T(X, y3 - 22, '図とつなぐ', { size: 20 });
const c = z.code(X, y3, [
  'async function transfer(req) {',
  '  const risk = await fraud.check(req);',
  '  if (risk.high) return reject(req);',
  '  await ledger.post(req);',
  '  return receipt(req);',
  '}',
], { w: W, only: [2, 4] });
const BX = 640, c2 = c.line(2), c4 = c.line(4);              // 図は、紙の上端と下端にそろえて置く
z.box(BX, y3, 180, 60, '不正検知', { role: 'main' });
z.cylinder(BX + 30, c.bottom - 80, 120, 80, '勘定系');
z.arrow([[BX + 90, y3 + 68], [BX + 90, c.bottom - 88]]);
const link = (p, x, y) => z.arrow([[p.r, p.y], [(p.r + x) / 2, p.y], [x - 12, y]], { stroke: C.blue, head: 12 });
link(c2, BX, y3 + 30);
link(c4, BX + 30, c.bottom - 36);
