// scene の見本。HTML 側に <svg id="s"> を置き、rough.js と zukai.js の後に読み込む。
document.getElementById('s').setAttribute('aria-label', 'アプリから出た振込がコンベアで自動チェックのゲートを通り、ほとんどはそのまま勘定系の金庫に届く。止まった1件だけが下に降り、担当者が明かりの下で虫眼鏡で確かめる。');
const z = Zukai.create(document.getElementById('s'), { width: 1200, height: 630 }), C = z.C;
z.heading(62, 66, '人が見るのは、止まった振込だけ');

// 上の場面：振込が自動チェックを通って勘定系へ届く
const G1 = 268, ly = G1 + 50, gx = 432;
z.ground(84, 226, G1); z.ground(952, 1136, G1);
z.conveyor(236, 940, G1);
z.phone(150, G1, { s: 1.2 });
z.gate(gx, G1);
// 通った多数はそのまま流れ、止まった1件だけが赤い（問題のある物は、形は同じで色だけ変える）
for (let x = 300; x <= 894; x += 66) { if (x === 432) continue; z.crate(x, G1); if (x > 432) z.motion(x - 14, G1 - 12, { n: 2, len: 20 }); }
z.crate(gx, G1, { fill: C.red });
z.safe(1046, G1);
z.T(gx, ly, '自動チェック', { size: 17, anchor: 'middle' });
z.T(1046, ly, '勘定系', { size: 17, anchor: 'middle' });

// 下の場面：止まった1件だけを、人が明かりの下で確かめる
const G2 = 560;
z.lamp(600, 352, { on: true, floor: G2, spread: 176 });
z.ground(410, 780, G2);
z.arrow([[gx, ly + 24], [434, 408], [462, 452], [512, 474]], { head: 12 });
z.person(670, G2, { s: 1.2 });
z.magnifier(560, 480, { s: 2 });
z.crate(560, 492, { fill: C.red });
