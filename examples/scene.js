// scene の見本。HTML 側に <svg id="s"> を置き、rough.js と zukai.js の後に読み込む。
document.getElementById('s').setAttribute('aria-label', 'アプリから出た振込がコンベアで自動チェックのゲートを通り、ほとんどはそのまま勘定系の金庫に届く。ゲートで止まった1件だけが下に降り、担当者が明かりの下で、虫眼鏡でのぞきこんで確かめる。');
const z = Zukai.create(document.getElementById('s'), { width: 1200, height: 650 }), C = z.C;
z.heading(62, 56, '人が見るのは、止まった振込だけ');

// 上の場面：振込が自動チェックを通って勘定系へ届く。箱は、人の手に合う大きさで描く
const G1 = 276, gx = 440, step = 78;                   // gx は、ゲートの位置。止まる1件は、ゲートの中にある
z.ground(70, 240, G1); z.ground(962, 1140, G1);
z.conveyor(250, 950, G1);
z.phone(150, G1, { s: 1.3 });
z.gate(gx, G1, { w: 84, h: 124 });
for (let x = 284; x <= 908; x += step) {
  z.crate(x, G1, { s: 1.5, fill: x === gx ? C.red : C.cardboard });   // ゲートの中の1件だけ、止まる（赤）
  if (x > gx) z.motion(x - 20, G1 - 16, { n: 2, len: 16 });           // 通った箱は、右へ流れ続ける
}
z.safe(1050, G1);
z.T(gx, G1 - 172, '自動チェック', { size: 20, anchor: 'middle' });
z.T(1050, G1 + 38, '勘定系', { size: 20, anchor: 'middle' });

// 下の場面：止まった1件だけを、人が明かりの下でのぞきこむ。動作は、名前でなくポーズで見せる
const G2 = 596;
z.lamp(640, 338, { on: true, floor: G2, spread: 200 });
z.ground(400, 860, G2);
const f = z.figure(730, G2, { pose: 'look', dir: -1, s: 1.5 });
const lx = f.hand[0] - 56, ly = f.hand[1] - 56;        // 虫眼鏡のにぎりが、手に届く位置
z.stop([[gx, G1 + 28], [gx, ly], [lx - 46, ly]]);       // 止まった道。ゲートの真下へ降りて、同じ赤い箱が人の手元に来る
z.magnifier(lx, ly, { s: 1.8 });
z.crate(lx, ly + 17, { s: 1.4, fill: C.red });
