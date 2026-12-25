// README の図：開発。足す物ごとに、直すファイルの順。rough.js・zukai.js・zukai-icons.js の後に読み込む。
document.getElementById('s').setAttribute('aria-label', '部品や型を足すときは、zukai.js に関数を足し、examples に見本を足し、npm run examples で書き出して確かめ、SKILL.md の表に1行足す。公式アイコンを足すときは、icons.json に1行足し、npm run icons で zukai-icons.js を作り直す。');
const z = Zukai.create(document.getElementById('s'), { width: 1200, height: 650 }), C = z.C;
z.heading(60, 56, '足す物ごとに、直すファイルの順が決まっている', { size: 30 });
const X = [190, 460, 730, 1000], thin = { strokeWidth: 2, roughness: 0.7 };
const name = (x, y, a, b) => { z.T(x, y, a, { size: 18, anchor: 'middle' }); z.T(x, y + 26, b, { size: 18, anchor: 'middle' }); };
const go = (i, y) => z.arrow([[X[i] + 96, y], [X[i + 1] - 96, y]]);
const sheet = (x, b) => {
  z.RH(x - 46, b - 100, 92, 100, z.solid(C.raised));
  z.R(x - 34, b - 86, 26, 18, thin);
  z.R(x + 6, b - 42, 26, 18, Object.assign({ fill: C.ink, fillStyle: 'solid' }, thin));
  z.PL([[x - 21, b - 66], [x - 21, b - 33], [x + 2, b - 33]], thin);
};
// 表の紙。最後の行だけ緑（足した行）
const table = (x, b) => {
  z.RH(x - 46, b - 100, 92, 100, z.solid(C.raised));
  [0, 1, 2].forEach(i => z.L(x - 34, b - 80 + i * 20, x + 34, b - 80 + i * 20, { stroke: C.grey, strokeWidth: 2.5, roughness: 0.6 }));
  z.L(x - 34, b - 18, x + 34, b - 18, { stroke: C.green, strokeWidth: 4, roughness: 0.6 });
};

// ── 部品や型を足す ──
let B = 250;
z.box(60, 110, 1080, 230, '部品や型を足す', { role: 'scope', size: 20 });
const c = z.code(84, B - 96, ['const gauge = …', 'return { gauge }'], { numbers: false, add: [1, 2], size: 16 });
name(c.x + c.w / 2, B + 28, 'zukai.js', '関数を足す');
z.arrow([[c.x + c.w + 14, B - 50], [X[1] - 96, B - 50]]);
sheet(X[1], B);                     name(X[1], B + 28, 'examples/', '見本を足す');
go(1, B - 50);
z.gate(X[2], B, { w: 70, h: 100 }); name(X[2], B + 28, 'npm run examples', '書き出して確かめる');
go(2, B - 50);
table(X[3], B);                     name(X[3], B + 28, 'SKILL.md', '表に1行足す');

// ── 公式アイコンを足す ──
B = 530;
z.box(60, 370, 1080, 240, '公式アイコンを足す', { role: 'scope', size: 20 });
table(X[0], B);                     name(X[0], B + 28, 'icons.json', '1行足す');
go(0, B - 50);
z.robot(X[1], B, { s: 1.1 });       name(X[1], B + 28, 'npm run icons', '作り直す');
go(1, B - 50);
z.icon(X[2], B - 50, 'aws-lambda', { size: 72 }); name(X[2], B + 28, 'zukai-icons.js', 'アイコンが入る');
