// code の見本。HTML 側に <svg id="s"> を置き、rough.js と zukai.js の後に読み込む。
// 印刷した紙のコードに、ペンで書き込む。色は構文ではなく意味に付ける（青＝注目、赤＝消す、緑＝足す）。
document.getElementById('s').setAttribute('aria-label', '振込のコードの3つの見せ方。注目する行は青のマーカーで「不正なら、ここで止まる」。変える行は赤で消し、緑で足して「同じ依頼を、二重に記帳しない」。図とつなぐときは、不正を確かめる行が不正検知へ、記帳する行が勘定系へつながる。');
const z = Zukai.create(document.getElementById('s'), { width: 1200, height: 1000 }), C = z.C;
z.heading(60, 56, 'コードは、印刷した紙にペンで書き込む');
const X = 60, W = 540, NOTE = 700;

// 注目する行：青のマーカーと、手書きの一言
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
const a4 = a.line(4);
z.arrow([[NOTE - 12, a4.y + 34], [NOTE - 80, a4.y + 22], [a4.r, a4.y + 2]], { strokeWidth: 2, head: 11 });
z.T(NOTE, a4.y + 36, '不正なら、ここで止まる', { size: 21 });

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
const b4 = b.line(4);
z.arrow([[NOTE - 12, b4.y + 40], [NOTE - 70, b4.y + 30], [b4.r, b4.y + 4]], { strokeWidth: 2, head: 11 });
z.T(NOTE, b4.y + 42, '同じ依頼を、二重に記帳しない', { size: 21 });

// 図とつなぐ：つなぐ行だけ黒にして、行から図の形へ矢印を引く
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
const c2 = c.line(2), c4 = c.line(4), bx = 800, by = c2.y - 70, cy = c4.y + 8;
z.arrow([[c2.r, c2.y], [(c2.r + bx) / 2, c2.y - 6], [bx - 12, by + 34]], { stroke: C.blue, head: 12 });
z.arrow([[c4.r, c4.y], [(c4.r + bx) / 2 + 20, c4.y + 26], [bx + 18, cy + 46]], { stroke: C.blue, head: 12 });
z.box(bx, by, 180, 64, '不正検知', { role: 'main' });
z.cylinder(bx + 30, cy, 120, 84, '勘定系');
