// README の図：使い方。Claude に頼む道と、部品として自分で描く道の2つ。rough.js と zukai.js の後に読み込む。
document.getElementById('s').setAttribute('aria-label', 'Zukai の2つの使い方。1つは、スキルの置き場に Zukai を置いて Claude に説明を頼むと、Claude が描いて図で返ってくる。もう1つは、HTML に部品で描いて SVG の図にし、検査を通して PNG に書き出す。');
const z = Zukai.create(document.getElementById('s'), { width: 1200, height: 590 }), C = z.C;
z.heading(60, 56, 'Claude に頼むか、部品で自分で描く', { size: 30 });
const name = (x, y, s) => z.T(x, y, s, { size: 18, anchor: 'middle' });
const go = (x1, x2, y) => z.arrow([[x1, y], [x2, y]]);
// 図の紙（どの場面でも同じ絵）。x: 中心、b: 底
const sheet = (x, b) => {
  z.RH(x - 44, b - 96, 88, 96, z.solid(C.raised));
  z.R(x - 32, b - 82, 26, 18, { strokeWidth: 2, roughness: 0.7 });
  z.R(x + 6, b - 40, 26, 18, { strokeWidth: 2, roughness: 0.7, fill: C.ink, fillStyle: 'solid' });
  z.PL([[x - 19, b - 62], [x - 19, b - 31], [x + 2, b - 31]], { strokeWidth: 2, roughness: 0.7 });
};
// フォルダ。x: 中心、b: 底
const folder = (x, b) => {
  z.PG([[x - 52, b - 78], [x - 14, b - 78], [x - 4, b - 66], [x + 52, b - 66], [x + 52, b], [x - 52, b]], Object.assign(z.solid(C.kraft), { strokeWidth: 2.5 }));
  z.L(x - 52, b - 54, x + 52, b - 54, { strokeWidth: 2, roughness: 0.7 });
};

// ── Claude に頼む ──
let B = 250;
z.box(60, 110, 1080, 210, 'Claude に頼む', { role: 'scope', size: 20 });
folder(210, B);                 name(210, B + 28, 'Zukai を置く');
go(290, 380, B - 44);
const f = z.figure(450, B, { pose: 'give', s: 0.95 });
z.doc(f.hold[0] - 4, f.hold[1] - 40, 34, 44, { lines: 4 });
name(462, B + 28, '説明を頼む');
go(560, 640, B - 44);
z.robot(710, B, { s: 1.15 });   name(710, B + 28, 'Claude が描く');
go(780, 880, B - 44);
sheet(950, B);                  name(950, B + 28, '図で返る');

// ── 部品で自分で描く ──
B = 480;
z.box(60, 340, 1080, 210, '部品で自分で描く', { role: 'scope', size: 20 });
const c = z.code(137, B - 86, ['z.box(…)', 'z.arrow(…)'], { numbers: false, size: 17 });
name(210, B + 28, 'HTML に部品で描く');
go(300, 390, B - 44);
sheet(462, B);                  name(462, B + 28, 'SVG の図');
go(540, 640, B - 44);
z.gate(710, B, { w: 70, h: 96 }); name(710, B + 28, '検査');
go(780, 880, B - 44);
sheet(950, B);                  name(950, B + 28, 'PNG');
