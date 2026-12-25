// compare の見本。HTML 側に <svg id="s"> を置き、rough.js と zukai.js の後に読み込む。
document.getElementById('s').setAttribute('aria-label', '不正検知の位置の比較図。いままでは振込API、勘定系、不正検知の順で、不正に気づいたときには、お金はもう勘定系を出ている。これからは振込API、不正検知、勘定系の順で、疑わしい振込は不正検知で止まり、お金は動かない。');
const z = Zukai.create(document.getElementById('s'), { width: 1200, height: 580 }), C = z.C;
z.heading(60, 56, '不正検知を勘定系の前へ動かし、お金が動く前に止める');
const X = [360, 660, 960], W = 150, Y1 = 200, Y2 = 390;   // 列の中心と、上下の段の中心

// 同じ部品を、同じ列に、順番だけ変えて並べる
const row = (Y, order, main) => order.forEach((s, i) => {
  if (s === '勘定系') z.cylinder(X[i] - 60, Y - 42, 120, 84, s);
  else z.box(X[i] - W / 2, Y - 32, W, 64, s, { role: s === main ? 'main' : 'system' });
});
const link = (Y, i) => z.arrow([[X[i] + 83, Y], [X[i + 1] - 83, Y]]);

// いままで：気づくのは記帳の後。お金は、もう勘定系を出ている
z.T(60, Y1, 'いままで', { size: 22 });
link(Y1, 0); link(Y1, 1);
row(Y1, ['振込API', '勘定系', '不正検知']);
z.motion(X[1] + 70, Y1 - 62, { n: 3, len: 44 }); z.coin(X[1] + 94, Y1 - 38, { s: 0.8 });
z.mark(X[2], Y1 - 80, 'alert');

// 変化（流れの矢印と混ざらないよう、段の外に縦に引く）
z.arrow([[108, Y1 + 36], [108, Y2 - 36]], { strokeWidth: 4.5, head: 17 });

// これから：疑わしい振込は、記帳の前で止まる。お金は動かない（硬貨を描かない）
z.T(60, Y2, 'これから', { size: 22 });
link(Y2, 0); link(Y2, 1);
row(Y2, ['振込API', '不正検知', '勘定系'], '不正検知');
z.stop([[X[1], Y2 + 40], [X[1], Y2 + 108]]);
z.mark(X[1], Y2 + 140, 'alert');
