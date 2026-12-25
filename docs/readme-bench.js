// README の図：情景図ベンチ（全体図・流れ）。描く役・読む役・判定の役を分け、同じ1文と同じ絵が順に渡る。rough.js と zukai.js の後に読み込む。
const svg = document.getElementById('s');
svg.setAttribute('aria-label', '情景図ベンチの流れ。描く役が、狙いの1文から情景図を描く。読む役は、狙いを知らされず、文字を消した絵だけを見て1文を書く。判定の役は、絵を見ず、狙いの要点ごとに、読み手の1文が言えているかを判定する。結果を、回ごとの点として記録する。');
const z = Zukai.create(svg, { width: 1400, height: 400 }), C = z.C;
z.heading(60, 56, '文字を消した絵だけで、狙いの1文が伝わるかを測る', { size: 30 });
const thin = { strokeWidth: 1.5, roughness: 0.6 }, H = 170, Y = 158, M = Y + 42 + (H - 42) / 2;

// 1文の紙。狙いは黒い行、読み手の書いた文は灰の行。どの箱でも同じ絵で描く
const line = (x, y, w, mine) => {
  z.RH(x - w / 2, y - 13, w, 26, Object.assign(z.solid(C.raised), { strokeWidth: 2 }));
  z.L(x - w / 2 + 9, y, x + w / 2 - 9, y, { stroke: mine ? C.grey : C.ink, strokeWidth: 4, roughness: 0.5 });
};
// 情景図。人と、流れる箱。noText で、見出しの行を消す
const fig = (x, y, noText) => {
  z.RH(x - 46, y - 34, 92, 68, Object.assign(z.solid(C.raised), { strokeWidth: 2 }));
  if (!noText) z.L(x - 36, y - 22, x + 4, y - 22, { stroke: C.grey, strokeWidth: 2, roughness: 0.5 });
  z.L(x - 38, y + 22, x + 38, y + 22, { stroke: C.grey, strokeWidth: 1.5, roughness: 0.5 });
  for (const dx of [-32, -14]) z.R(x + dx, y + 9, 13, 13, Object.assign(z.solid(C.cardboard), thin));
  z.person(x + 22, y + 22, { s: 0.36 });
};

// 面：役ごと。面の名前が、その役の知らないこと
z.zone(60, 110, 340, 250, '描く役');
z.zone(440, 110, 340, 250, '読む役は、狙いを知らない');
z.zone(820, 110, 300, 250, '判定の役は、絵を見ない');
const a = z.card(80, Y, 300, H, '描く'), b = z.card(460, Y, 300, H, '読む', { main: true }), c = z.card(840, Y, 260, H, '判定する');
const d = z.card(1180, Y, 160, H, '点を記録する');
z.arrow([[404, M], [436, M]]); z.arrow([[784, M], [816, M]]); z.arrow([[1124, M], [1174, M]]);

// 描く：狙いの1文から、情景図を1枚
line(a.cx - 82, a.cy - 6, 96); z.T(a.cx - 82, a.cy + 34, '狙いの1文', { size: 16, anchor: 'middle' });
z.arrow([[a.cx - 22, a.cy - 6], [a.cx + 6, a.cy - 6]], { strokeWidth: 2, head: 9 });
fig(a.cx + 72, a.cy - 6);
// 読む：文字を消した絵だけを見て、1文を書く
z.T(b.cx - 124, b.cy - 6, 'あ', { size: 26, anchor: 'middle', fill: C.grey, halo: true });   // 消す線を上に引く文字
z.L(b.cx - 140, b.cy + 6, b.cx - 108, b.cy - 18, { strokeWidth: 2.5, roughness: 0.6 });
fig(b.cx - 46, b.cy - 6, true);
z.arrow([[b.cx + 12, b.cy - 6], [b.cx + 40, b.cy - 6]], { strokeWidth: 2, head: 9 });
line(b.cx + 94, b.cy - 6, 96, true); z.T(b.cx + 94, b.cy + 34, '読み手の1文', { size: 16, anchor: 'middle' });
// 判定する：狙いの要点ごとに、読み手の1文が言えているか
[['check', -24], ['cross', 24]].forEach(([m, dy]) => {
  line(c.cx - 74, c.cy + dy, 64); line(c.cx + 6, c.cy + dy, 64, true);
  z.mark(c.cx + 76, c.cy + dy, m, { s: 0.5 });
});
// 点を記録する：回ごとの点を並べる
z.bars(d.cx - 55, d.cy + 44, [46, 58, 74], { main: 2, base: true });   // x は左端。棒3本の幅は 110
