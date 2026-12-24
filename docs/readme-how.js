// README の図：図になるまでの仕組み（全体図）。上の面に手順、下の面にそれを支えるファイル。rough.js と zukai.js の後に読み込む。
document.getElementById('s').setAttribute('aria-label', 'Zukai が図を描く4つの手順と、それを支えるリポジトリの中身。4つの手順は SKILL.md の決まりが定め、型を選ぶのを examples の見本が、部品で描くのを zukai.js の部品が、確かめるのを render.mjs の検査が支える。');
const z = Zukai.create(document.getElementById('s'), { width: 1280, height: 700 }), C = z.C;
z.heading(60, 56, '決まりが手順を定め、見本・部品・検査が支える', { size: 30 });
const X = [140, 412, 684, 956], W = 225, thin = { strokeWidth: 2, roughness: 0.7 };

// 手順。4つとも、SKILL.md の決まりが定める。決まりは箱にせず、手順を囲む面の名前にする
z.zone(60, 110, 1160, 290, 'SKILL.md の決まりが定める手順');
const c = ['問いを1つ決める', '型を選ぶ', '部品で描く', '確かめる'].map((s, i) => z.card(X[i], 165, W, 210, s, { main: i === 0 }));
for (let i = 0; i < 3; i++) z.arrow([[X[i] + W + 8, 270], [X[i + 1] - 8, 270]]);

// ① いくつもある問いから、1つに絞る
z.mark(c[0].cx - 66, c[0].cy + 8, 'question', { s: 0.65, color: C.grey });
z.mark(c[0].cx + 66, c[0].cy + 8, 'question', { s: 0.65, color: C.grey });
z.mark(c[0].cx, c[0].cy, 'question', { s: 1.15 });

// ② 型の見本から、問いに合う1つを選ぶ（青＝選んだ型）
const thumb = (x, y, pick) => z.RH(x - 29, y - 25, 58, 50, Object.assign(z.solid(C.raised), pick ? { stroke: C.blue, strokeWidth: 3 } : { stroke: C.grey, strokeWidth: 1.5 }));
let x = c[1].cx - 68, y = c[1].cy;
thumb(x, y);                                                    // ツリー
z.R(x - 8, y - 16, 16, 10, thin); z.R(x - 20, y + 6, 14, 10, thin); z.R(x + 6, y + 6, 14, 10, thin);
z.L(x, y - 6, x, y, thin); z.L(x - 13, y, x + 13, y, thin); z.L(x - 13, y, x - 13, y + 6, thin); z.L(x + 13, y, x + 13, y + 6, thin);
x = c[1].cx; thumb(x, y, true);                                 // 流れ図
for (const dx of [-21, -5, 11]) z.R(x + dx, y - 6, 10, 12, thin);
z.L(x - 11, y, x - 5, y, thin); z.L(x + 5, y, x + 11, y, thin);
x = c[1].cx + 68; thumb(x, y);                                  // ピラミッド
z.PG([[x, y - 17], [x + 19, y + 15], [x - 19, y + 15]], thin); z.L(x - 10, y + 1, x + 10, y + 1, thin);

// ③ 骨組み（灰の破線）の上に、部品を置く
const dash = { stroke: C.grey, strokeWidth: 1.5, strokeLineDash: [7, 6], roughness: 0.5 };
const gx = [c[2].cx - 64, c[2].cx, c[2].cx + 64];
gx.forEach(x => z.L(x, c[2].cy - 62, x, c[2].cy + 62, dash));
z.person(gx[0], c[2].cy + 26, { s: 0.42 });
z.box(gx[1] - 23, c[2].cy - 16, 46, 32);
z.diamond(gx[2], c[2].cy, 52, 44);

// ④ 描いた図を、検査と読み手で確かめる
z.RH(c[3].cx - 78, c[3].cy - 34, 62, 68, z.solid(C.raised));
z.R(c[3].cx - 68, c[3].cy - 22, 18, 13, thin); z.R(c[3].cx - 44, c[3].cy + 9, 18, 13, thin);
z.PL([[c[3].cx - 59, c[3].cy - 9], [c[3].cx - 59, c[3].cy + 15], [c[3].cx - 44, c[3].cy + 15]], thin);
z.magnifier(c[3].cx - 8, c[3].cy + 8, { s: 0.95 });
z.mark(c[3].cx + 58, c[3].cy, 'check', { s: 0.9 });

// 手順を支えるもの。見本・部品・検査が、それぞれの手順を下から支える。問いを決める手順を支えるのは、決まりだけ
z.zone(320, 450, 900, 190, '手順を支えるもの');
[['見本', 'examples/'], ['部品', 'zukai.js'], ['検査', 'render.mjs']].forEach(([role, file], i) => {
  z.box(X[i + 1], 510, W, 84, role, { size: 22, sub: file });
  z.arrow([[X[i + 1] + W / 2, 502], [X[i + 1] + W / 2, 383]], { strokeWidth: 2, head: 11 });
});
