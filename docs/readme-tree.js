// README の図：リポジトリの構成。直下のファイルと、フォルダごとの中身。rough.js・zukai.js・zukai-icons.js の後に読み込む。
document.getElementById('s').setAttribute('aria-label', 'Zukai リポジトリの構成。正本は直下の SKILL.md（図解の決まり）と zukai.js（部品と骨組み）。直下にはほかに VIDEO.md、CLAUDE.md、icons.json と、そこから作る zukai-icons.js がある。フォルダは、型ごとの見本の examples、README の図の docs、情景図のひな形の templates、書き出す道具の scripts、情景図の出来を測る bench の5つ。');
const z = Zukai.create(document.getElementById('s'), { width: 1280, height: 1080 }), C = z.C;
z.heading(60, 56, '正本は直下の2つ。フォルダは、それを支える', { size: 30 });
const thin = { strokeWidth: 2, roughness: 0.7 }, grey = { stroke: C.grey, strokeWidth: 2, roughness: 0.6 };
const TX = 640, LX = 60, RX = 680, W = 540;                    // 幹の x、左右の列の左端、列の幅

// 物：足元 b の上に絵、下に名前と役割の2行
const item = (x, b, draw, a, r) => { draw(x, b); z.T(x, b + 28, a, { size: 17, anchor: 'middle' }); z.T(x, b + 52, r, { size: 16, anchor: 'middle', fill: C.grey }); };
// フォルダ：名前の耳が付いた枠。耳の右に役割。→ 幹とつなぐ y
const folder = (x, y, h, a, r) => {
  const tw = a.length * 11.5 + 26;
  z.PL([[x, y + 36], [x, y], [x + tw, y], [x + tw, y + 36]]);
  z.R(x, y + 36, W, h);
  z.T(x + 13, y + 19, a, { size: 19 }); z.T(x + tw + 14, y + 19, r, { size: 18 });
  return y + 18;
};
const twig = (y, x) => z.L(TX, y, x, y);

// 絵
const paper = (x, b) => z.doc(x - 24, b - 62, 48, 62);                         // 文書
const frame = (x, b) => z.RH(x - 34, b - 58, 68, 58, z.solid(C.raised));       // 図の紙
const fig = (x, b) => {                                                         // 図（箱と主役と線）
  frame(x, b);
  z.R(x - 24, b - 48, 20, 14, thin); z.R(x + 4, b - 22, 20, 14, Object.assign({ fill: C.ink, fillStyle: 'solid' }, thin));
  z.PL([[x - 14, b - 34], [x - 14, b - 15], [x + 4, b - 15]], thin);
};
const flow = (x, b) => { for (const dx of [-25, -6, 13]) z.R(x + dx, b - 36, 12, 14, thin); z.L(x - 13, b - 29, x - 6, b - 29, thin); z.L(x + 6, b - 29, x + 13, b - 29, thin); };
const kata = (x, b) => { frame(x, b); flow(x, b); };                           // 型の見本（流れ図）
const play = (x, b) => { frame(x, b); flow(x, b); z.O(x, b - 29, 9, z.solid(C.ink)); };          // 線の上を進む印
const film = (x, b) => { frame(x, b); z.R(x - 25, b - 36, 12, 14, thin); z.L(x - 13, b - 29, x - 6, b - 29, thin); z.R(x - 6, b - 36, 12, 14, grey); z.L(x + 6, b - 29, x + 13, b - 29, grey); z.R(x + 13, b - 36, 12, 14, grey); };   // 描きかけ
const parts = (x, b) => { z.person(x - 40, b - 2, { s: 0.42 }); z.box(x - 20, b - 44, 40, 28); z.diamond(x + 44, b - 30, 44, 38); };
const table = (x, b) => { z.RH(x - 30, b - 62, 60, 62, z.solid(C.raised)); [0, 1, 2].forEach(i => z.L(x - 20, b - 46 + i * 15, x + 20, b - 46 + i * 15, grey)); };
const movie = (x, b) => { frame(x, b); z.PG([[x - 9, b - 42], [x - 9, b - 16], [x + 14, b - 29]], Object.assign({ fill: C.ink, fillStyle: 'solid' }, thin)); };
const frames = (x, b) => { z.RH(x - 24, b - 58, 58, 44, z.solid(C.raised)); z.RH(x - 34, b - 46, 58, 46, z.solid(C.raised)); z.L(x - 22, b - 23, x + 12, b - 23, thin); z.O(x - 5, b - 23, 9, z.solid(C.ink)); };
const win = (x, b) => { frame(x, b); z.L(x - 34, b - 42, x + 34, b - 42, thin); [0, 1, 2].forEach(i => z.O(x - 25 + i * 9, b - 50, 4, z.solid(C.ink))); };
const blank = (x, b) => { frame(x, b); z.R(x - 25, b - 49, 50, 40, { stroke: C.grey, strokeWidth: 1.5, strokeLineDash: [6, 5], roughness: 0.5 }); };
const mini = (x, b) => { z.PH(`M${x - 30} ${b} L${x - 30} ${b - 50} L${x - 6} ${b - 50} L${x} ${b - 42} L${x + 30} ${b - 42} L${x + 30} ${b} Z`, z.solid(C.raised)); };   // 下のフォルダ

// 幹：リポジトリの根から、直下のファイルと5つのフォルダへ
z.T(TX, 104, 'Zukai/', { size: 20, anchor: 'middle' });
z.L(TX, 116, TX, 844);

// ── 左の列 ──
// 直下のファイル。正本の2つだけ、黒の帯で囲む
z.box(LX, 130, W, 430, '直下のファイル', { role: 'scope', size: 19 });
twig(147, LX + W);
const c = z.card(LX + 24, 176, W - 48, 216, '正本', { main: true });
item(c.cx - 123, c.y + c.h - 76, paper, 'SKILL.md', '図解の決まり');
item(c.cx + 123, c.y + c.h - 76, parts, 'zukai.js', '部品と骨組み');
const X4 = [0, 1, 2, 3].map(i => LX + 68 + i * 135), B2 = 482;
item(X4[0], B2, paper, 'VIDEO.md', '動画の決まり');
item(X4[1], B2, paper, 'CLAUDE.md', '開発の決まり');
item(X4[2], B2, table, 'icons.json', 'アイコンの表');
item(X4[3], B2, (x, b) => z.icon(x, b - 32, 'aws-lambda', { size: 60 }), 'zukai-icons.js', '公式アイコン');
z.arrow([[X4[2] + 40, B2 - 31], [X4[3] - 40, B2 - 31]], { strokeWidth: 2, head: 11 });

twig(folder(LX, 590, 170, 'examples/', '型ごとの見本'), LX + W);
item(X4[0], 718, kata, '<型>.js .html', '見本のコード');
item(X4[1], 718, fig, '<型>.png', '書き出した図');
item(X4[2], 718, play, '<型>-play', '動く見本');
item(X4[3], 718, film, '<型>-film', '描き足す見本');

twig(folder(LX, 826, 170, 'docs/', 'この README の図'), LX + W);
item(X4[0] + 67, 954, fig, 'readme-*.js .html .png', '図のコードと画像');
item(X4[2] + 67, 954, frames, 'readme-*.gif', '動く図の GIF');

// ── 右の列 ──
const X3 = [0, 1, 2].map(i => RX + 90 + i * 180);
twig(folder(RX, 130, 394, 'scripts/', '書き出す・作る・測る道具'), RX);
item(X3[0], 286, (x, b) => z.gate(x, b, { w: 56, h: 62 }), 'render.mjs', '検査して PNG に');
item(X3[1], 286, movie, 'video.mjs', '声を付けて mp4 に');
item(X3[2], 286, frames, 'gif.sh', '動く図を GIF に');
item(X3[0], 462, win, 'browser.mjs', 'Chrome を開く');
item(X3[1], 462, (x, b) => z.robot(x, b, { s: 0.75 }), 'build-icons.mjs', 'アイコンをまとめる');
item(X3[2], 462, (x, b) => z.magnifier(x, b - 30, { s: 0.95 }), 'bench.mjs', 'ベンチを回す');

twig(folder(RX, 590, 170, 'bench/', '情景図の出来を測る'), RX);
item(X3[0], 718, mini, 'prompts/', '描く・読む・判定の指示');
item(X3[1], 718, mini, 'sets/', '題の組');
item(X3[2], 718, (x, b) => z.bars(x - 48, b, [22, 34, 48], { main: 2 }), 'history.jsonl', '点の記録');

twig(folder(RX, 826, 170, 'templates/', '描き始めのひな形'), RX);
item(X3[0], 954, blank, 'scene.html', '情景図ベンチが使う');
