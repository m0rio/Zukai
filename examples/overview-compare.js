// overview-compare の見本。全体図：前と後を、同じ形のまま上下に並べる。変えるのは担当の線だけ。rough.js と zukai.js の後に読み込む。
document.getElementById('s').setAttribute('aria-label', '問い合わせ対応の4つの作業を、いままでは人がすべて行い、これからは AI エージェントが3つを行って、人は最後の確かめて送る1つだけを行う図');
const z = Zukai.create(document.getElementById('s'), { width: 1600, height: 940 }), C = z.C;
z.heading(60, 58, '任せた後、人の出番は最後の1か所だけ', { size: 32 });
const X = [120, 470, 820, 1170], W = 290, H = 160;

// 作業の箱。上下の面で、同じ絵を同じ位置に置く
const paper = (x, y) => z.doc(x - 24, y - 31, 48, 62, { lines: 3 });
// ペン。x, y はペン先
const pen = (x, y) => {
  z.PG([[x + 6, y - 14], [x + 34, y - 62], [x + 46, y - 55], [x + 18, y - 7]], Object.assign(z.solid(C.steel), { strokeWidth: 2, roughness: 0.7 }));
  z.PG([[x, y], [x + 6, y - 14], [x + 18, y - 7]], Object.assign(z.solid(C.ink), { strokeWidth: 2, roughness: 0.6 }));
};
const steps = (y, main) => {
  const c = ['受ける', '調べる', '返事を書く', '確かめて送る'].map((s, i) => z.card(X[i], y, W, H, s, { main: main && i === 3 }));
  z.mail(c[0].cx, c[0].cy + 27);
  z.stack(c[1].cx - 70, c[1].cy + 30, 3, { w: 84, h: 17 });
  z.magnifier(c[1].cx + 34, c[1].cy - 8);
  paper(c[2].cx - 14, c[2].cy);
  pen(c[2].cx + 22, c[2].cy + 22);
  z.clipboard(c[3].cx - 78, c[3].cy - 32, 52, 66, { rows: 3 });
  z.arrow([[c[3].cx - 12, c[3].cy], [c[3].cx + 22, c[3].cy]], { strokeWidth: 2, head: 10 });
  z.mail(c[3].cx + 66, c[3].cy + 20, { s: 0.8 });
  for (let i = 0; i < 3; i++) z.arrow([[X[i] + W + 8, y + H / 2], [X[i + 1] - 8, y + H / 2]]);
};
// 担当の線。線の届く範囲が、その人（エージェント）の受け持ち
const span = (i, j, y, o) => {
  const x1 = X[i] + 4, x2 = X[j] + W - 4;
  z.L(x1, y, x2, y, Object.assign({ strokeWidth: 4.5, roughness: 0.7 }, o));
  z.L(x1, y - 10, x1, y + 10, Object.assign({ strokeWidth: 3 }, o)); z.L(x2, y - 10, x2, y + 10, Object.assign({ strokeWidth: 3 }, o));
  return (x1 + x2) / 2;
};

// いままで
z.zone(60, 110, 1480, 370, 'いままで');
steps(170);
const hx = span(0, 3, 354);
z.person(hx, 468, { s: 0.85 }); z.T(hx + 44, 430, '担当者', { size: 17 });

// これから
z.zone(60, 510, 1480, 390, 'これから');
steps(570, true);
const rx = span(0, 2, 754, { stroke: C.blue }), px = span(3, 3, 754);
z.robot(rx, 876, { s: 1.15 }); z.T(rx + 44, 836, 'AI エージェント', { size: 17 });
z.person(px, 874, { s: 0.85 }); z.T(px + 44, 836, '担当者', { size: 17 });
