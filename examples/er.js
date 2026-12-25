// er の見本。HTML 側に <svg id="s"> を置き、rough.js と zukai.js の後に読み込む。
document.getElementById('s').setAttribute('aria-label', '振込のデータのER図。顧客1人に口座がいくつも、口座1つに振込がいくつも、宛先1つに振込がいくつも結びつく。振込は口座番号と宛先番号を持ち、1件が口座1つと宛先1つに結びつく。');
const z = Zukai.create(document.getElementById('s'), { width: 1200, height: 560 }), C = z.C;
z.heading(60, 56, '振込1件は、出す口座1つと宛先1つに結びつく');
const Y = 270, W = 200, G = Y - 26, [x1, x2, x3, x4] = z.cols(60, 940, 4);   // 箱の上辺、幅、絵の足元、箱の左端

// 箱：上の段が主キー。主役は振込
const cust = z.entity(x1, Y, W, '顧客', ['顧客番号', '氏名']);
const acct = z.entity(x2, Y, W, '口座', ['口座番号', '顧客番号', '残高']);
const pay = z.entity(x3, Y, W, '振込', ['振込番号', '口座番号', '宛先番号', '金額', '状態'], { main: true });
const to = z.entity(x4, Y, W, '宛先', ['宛先番号', '銀行', '口座名義']);

// 線：主キーの行から、それを持つ行へ。短い縦線が1つ、鳥の足がいくつも。振込につながる2本だけ太い
z.relate(cust.row(0).r, acct.row(1).l);
z.relate(acct.row(0).r, pay.row(1).l, { main: true });
z.relate(to.row(0).l, pay.row(2).r, { main: true });

// 線の端の読み方は、凡例で示す
z.legend(884, 58, [['one', '1つ'], ['many', 'いくつも']], { size: 19 });

// 箱が何かを、上に物で添える
z.person(cust.cx - 16, G, { s: 0.8, side: true }); z.phone(cust.cx + 46, G, { s: 0.75 });   // 顧客：スマホを持つ人
z.safe(acct.cx, G, { s: 0.78 });                                                           // 口座：お金の置き場
z.motion(pay.cx - 8, G - 26); z.coin(pay.cx + 22, G, { s: 0.9 });                           // 振込：動くお金
z.person(to.cx, G, { s: 0.8, side: true });                                                // 宛先：相手
