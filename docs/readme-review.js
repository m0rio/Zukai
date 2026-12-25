// README の図：確認の流れ（全体図）。同じ1枚の図が、描いた本人・機械・別の読み手の順に確かめられる。rough.js と zukai.js の後に読み込む。
const svg = document.getElementById('s');
svg.setAttribute('aria-label', '図を資料に入れるまでの確認の流れ。描いた本人が描いて削り、機械が検査と色覚の見え方を確かめ、文脈を知らない読み手が、文字抜きテスト・3秒テスト・事実の校正・前後の比べを行ってから、資料に入れる。指摘があれば直して、もう一度確かめる。');
const z = Zukai.create(svg, { width: 1280, height: 760 }), C = z.C;
z.heading(60, 56, '出す前に、機械と、文脈を知らない読み手が確かめる', { size: 30 });
const thin = { strokeWidth: 1.5, roughness: 0.6 }, H = 170;

// 確かめられる図。どの箱でも、同じ絵で描く（中身は、白い箱 → 黒い箱と、名前の行）
// extra: 'draft' は余分な箱のある下書き、'cut' はその箱を消す所
const fig = (x, y, noText, extra) => {
  z.RH(x - 38, y - 29, 76, 58, Object.assign(z.solid(C.raised), { strokeWidth: 2 }));
  if (extra) z.R(x - 7, y + 4, 14, 13, extra === 'cut' ? { stroke: C.grey, strokeWidth: 1.5, strokeLineDash: [4, 3], roughness: 0.5 } : thin);
  if (extra === 'cut') z.mark(x, y + 10, 'cross', { s: 0.42 });
  z.R(x - 28, y - 16, 18, 14, thin);
  z.L(x - 8, y - 9, x + 6, y - 9, thin);
  z.R(x + 8, y - 16, 20, 14, Object.assign(z.solid(C.ink), thin));
  if (!noText) for (const dx of [-28, 8]) z.L(x + dx, y + 12, x + dx + 19, y + 12, { stroke: C.grey, strokeWidth: 2, roughness: 0.5 });
};

// 面：確かめる人ごと。上の段は描いた本人と機械、下の段は文脈を知らない読み手
z.zone(110, 110, 516, 240, '描いた本人');
z.zone(704, 110, 516, 240, '機械');
z.zone(110, 420, 964, 250, '文脈を知らない読み手');
const c1 = ['描く', '削る'].map((s, i) => z.card(130 + i * 256, 158, 220, H, s));
const c2 = ['検査', '色の見え方'].map((s, i) => z.card(724 + i * 256, 158, 220, H, s));
const c3 = ['文字抜きテスト', '3秒テスト', '事実の校正', '前後の比べ'].map((s, i) => z.card(130 + i * 240, 478, 204, H, s));

// 進む向き：左 → 右、上の段 → 下の段
z.arrow([[357, 243], [378, 243]], { head: 10 }); z.arrow([[630, 243], [700, 243]]); z.arrow([[951, 243], [972, 243]], { head: 10 });
z.elbow([[962, 354], [962, 385], [232, 385], [232, 416]]);
for (let i = 0; i < 3; i++) z.arrow([[341 + i * 240, 563], [362 + i * 240, 563]], { head: 10 });
z.arrow([[1078, 563], [1108, 563]]);
z.box(1112, 531, 108, 64, '資料へ', { role: 'main', size: 20 });

// 指摘があれば、直してもう一度。戻りは、下側と左側を回す
z.elbow([[592, 674], [592, 708], [72, 708], [72, 243], [104, 243]]);
z.elbow([[962, 106], [962, 86], [368, 86], [368, 106]]);
z.T(330, 732, '指摘があれば直す', { size: 19, anchor: 'middle' });
z.T(1000, 86, '指摘があれば直す', { size: 19 });

// 描く：図と、鉛筆
let a = c1[0]; fig(a.cx - 16, a.cy, false, 'draft');
z.PG([[a.cx + 40, a.cy + 16], [a.cx + 48, a.cy + 20], [a.cx + 68, a.cy - 24], [a.cx + 60, a.cy - 28]], Object.assign(z.solid(C.gold), thin));
z.PG([[a.cx + 40, a.cy + 16], [a.cx + 48, a.cy + 20], [a.cx + 40, a.cy + 30]], Object.assign(z.solid(C.ink), thin));
// 削る：隠しても伝わる箱を、消す
a = c1[1]; fig(a.cx, a.cy, false, 'cut');
// 検査：図が、機械の関門を通る
a = c2[0]; fig(a.cx - 50, a.cy + 12); z.gate(a.cx + 48, a.cy + 52, { w: 54, h: 58 });
// 色の見え方（色覚）：赤と緑が同じ色に見えても、網目と斜線で見分けられる
a = c2[1];
z.box(a.cx - 84, a.cy - 13, 30, 26, '', { accent: 'red' }); z.box(a.cx - 46, a.cy - 13, 30, 26, '', { accent: 'green' });
z.arrow([[a.cx - 8, a.cy], [a.cx + 14, a.cy]], { strokeWidth: 2, head: 9 });
const dim = Zukai.create(svg, { colors: { red: '#8a7b2a', green: '#84794c' } });   // 赤と緑を見分けにくい色覚での見え方
dim.box(a.cx + 22, a.cy - 13, 30, 26, '', { accent: 'red' }); dim.box(a.cx + 60, a.cy - 13, 30, 26, '', { accent: 'green' });
// 文字抜きテスト：文字を消した絵だけを見せる
a = c3[0];
z.T(a.cx - 54, a.cy, 'あ', { size: 30, anchor: 'middle', fill: C.grey, halo: true });   // 消す線を上に引く文字
z.L(a.cx - 72, a.cy + 14, a.cx - 36, a.cy - 14, { strokeWidth: 2.5, roughness: 0.6 });
fig(a.cx + 32, a.cy, true);
// 3秒テスト：3秒で、何が読み取れたかを聞く
a = c3[1]; z.mark(a.cx - 52, a.cy, 'clock', { s: 1.05 }); fig(a.cx + 32, a.cy);
// 事実の校正：元の資料と、食い違いがないか
a = c3[2]; z.doc(a.cx - 84, a.cy - 30, 46, 60); z.mark(a.cx - 10, a.cy, 'check', { s: 0.55 }); fig(a.cx + 48, a.cy);
// 前後の比べ：直す前と後を並べ、どちらが速く読めるかを聞く
a = c3[3]; fig(a.cx - 46, a.cy - 10, false, 'draft'); fig(a.cx + 46, a.cy - 10);
z.T(a.cx - 46, a.cy + 40, 'A', { size: 17, anchor: 'middle' }); z.T(a.cx + 46, a.cy + 40, 'B', { size: 17, anchor: 'middle' });
