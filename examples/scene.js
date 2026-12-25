// scene の見本。HTML 側に <svg id="s"> を置き、rough.js と zukai.js の後に読み込む。
document.getElementById('s').setAttribute('aria-label', 'アプリから出た振込がコンベアで自動チェックのゲートを通り、ほとんどはそのまま勘定系の金庫に届く。止まった1件だけが下に降り、担当者が明かりの下で虫眼鏡で確かめる。');
const z = Zukai.create(document.getElementById('s'), { width: 1200, height: 630 }), C = z.C;
z.heading(62, 66, '人が見るのは、止まった振込だけ');

// 上の場面：振込が自動チェックを通って勘定系へ届く
const G1 = 268, ly = G1 + 36, gx = 432, sx = gx - 66;   // sx は、止まる1件の位置
z.ground(84, 226, G1); z.ground(952, 1136, G1);
z.conveyor(236, 940, G1);
z.phone(150, G1, { s: 1.2 });
z.gate(gx, G1);
for (let x = 300; x <= 894; x += 66) z.crate(x, G1, x === sx ? { fill: C.red } : null);   // ゲートの手前の1件だけ、止まる（赤）
z.safe(1046, G1);
z.T(gx, G1 - 162, '自動チェック', { size: 17, anchor: 'middle' });
z.T(1046, ly, '勘定系', { size: 17, anchor: 'middle' });

// 下の場面：止まった1件だけを、人が明かりの下で確かめる
const G2 = 560;
z.lamp(600, 352, { on: true, floor: G2, spread: 176 });
z.ground(410, 780, G2);
z.stop([[sx, G1 + 26], [sx, 480], [514, 480]]);   // 止まった道。同じ赤い箱が、人の手元に来る
z.person(670, G2, { s: 1.2 });
z.magnifier(560, 480, { s: 2 });
z.crate(560, 492, { fill: C.red });
