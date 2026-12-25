// README の図：PNG に書き出す。書き出すたびに検査し、通った図だけが PNG になる。rough.js と zukai.js の後に読み込む。
document.getElementById('s').setAttribute('aria-label', 'HTML の図を PNG に書き出す流れ。書き出すたびに検査を通り、不具合があれば止まって直す。通れば PNG になり、そのまま・文字を消す・動く図の途中、の3通りで書き出せる。');
const z = Zukai.create(document.getElementById('s'), { width: 1200, height: 540 }), C = z.C;
z.heading(60, 56, '書き出すたびに検査し、通った図だけが PNG になる', { size: 30 });
const B = 300, thin = { strokeWidth: 2, roughness: 0.7 };
const name = (x, y, s, o) => z.T(x, y, s, Object.assign({ size: 18, anchor: 'middle' }, o));
// 図の紙。x: 中心、b: 底、{ text: false で名前なし, dot: 動く印 }
const sheet = (x, b, o) => {
  o = o || {};
  z.RH(x - 46, b - 100, 92, 100, z.solid(C.raised));
  z.R(x - 34, b - 86, 26, 18, thin);
  z.R(x + 6, b - 42, 26, 18, Object.assign({ fill: C.ink, fillStyle: 'solid' }, thin));
  z.PL([[x - 21, b - 66], [x - 21, b - 33], [x + 2, b - 33]], thin);
  if (o.text !== false) {
    z.L(x + 2, b - 77, x + 30, b - 77, { stroke: C.grey, strokeWidth: 2.5, roughness: 0.6 });
    z.L(x - 34, b - 14, x - 2, b - 14, { stroke: C.grey, strokeWidth: 2.5, roughness: 0.6 });
  }
  if (o.dot) z.O(x - 21, b - 46, 15, { fill: C.blue, fillStyle: 'solid', strokeWidth: 1.5, roughness: 0.5 });
};

sheet(150, B);                       name(150, B + 28, 'HTML の図');
z.arrow([[214, B - 50], [338, B - 50]]);
z.gate(410, B, { w: 70, h: 100 });  name(410, B + 28, '検査');
z.arrow([[478, B - 50], [592, B - 50]]);

// 通った図の、3通りの書き出し方
z.box(600, 130, 540, 260, 'PNG：3通りから選ぶ', { role: 'scope', size: 20 });
sheet(700, B);                       name(700, B + 28, 'そのまま');
sheet(870, B, { text: false });      name(870, B + 28, '文字を消す');     name(870, B + 56, '--no-text', { fill: C.grey });
sheet(1040, B, { dot: true });       name(1040, B + 28, '動く図の3秒め');  name(1040, B + 56, '--at=3', { fill: C.grey });

// 不具合があれば止まる。直して、もう一度
z.stop([[410, B + 52], [410, 470], [150, 470], [150, B + 52]]);
name(280, 496, '不具合があれば直す');
