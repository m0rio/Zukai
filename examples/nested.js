// nested の見本。HTML 側に <svg id="s"> を置き、rough.js と zukai.js の後に読み込む。
document.getElementById('s').setAttribute('aria-label', '不正検知が見るものの体系図。金額・宛先・端末の3つの枠があり、金額は限度の線を越えた棒と飛び抜けて高い棒、宛先は初めての相手と要注意の銀行口座、端末は初めて見るスマホと海外のスマホを含む。');
const z = Zukai.create(document.getElementById('s'), { width: 1200, height: 440 }), C = z.C;
z.heading(60, 56, '見るのは、金額・宛先・端末の3つ');
const B = 304;                                    // 絵の足元。6つとも、ここにそろえる
const name = (x, s) => z.T(x, B + 38, s, { size: 17, anchor: 'middle' });
const sign = (x, kind) => z.mark(x + 50, B - 98, kind, { s: 0.8 });   // 記号は、物の右上に添える

// まとまりを枠で囲む（入れ子は2階層まで）。中身は左右に2つずつ
const [money, to, dev] = [['金額', 60], ['宛先', 430], ['端末', 800]].map(([s, x]) => {
  z.box(x, 110, 340, 270, s, { role: 'scope', size: 20 });
  return [x + 95, x + 245];
});

// 金額：量は棒の高さで見せる。限度の線を越えた棒と、飛び抜けた棒が赤
z.bars(money[0] - 44, B, [44, 64, 112], { w: 24, gap: 8, over: [2], limit: 86, base: true });
name(money[0], '限度額を超える');
z.bars(money[1] - 54, B, [36, 42, 34, 40, 112], { w: 16, gap: 7, over: [4], base: true });
name(money[1], 'いつもより高額');

// 宛先：相手は人と銀行。初めては ?、要注意は !
z.person(to[0], B, { s: 0.95, side: true }); sign(to[0], 'question');
name(to[0], '初めての宛先');
z.bank(to[1], B, { s: 1.2 }); sign(to[1], 'alert');
name(to[1], '要注意の口座');

// 端末：スマホ。初めては宛先と同じ ?、海外は地球
z.phone(dev[0], B, { s: 1.25 }); sign(dev[0], 'question');
name(dev[0], '新しい端末');
z.phone(dev[1], B, { s: 1.25 });
const gx = dev[1] + 50, gy = B - 98, thin = { strokeWidth: 1.5, roughness: 0.5 };   // 地球は部品に無いので、基本の線で描く
z.O(gx, gy, 40, Object.assign(z.solid(C.glass), { strokeWidth: 2 }));
z.L(gx - 20, gy, gx + 20, gy, thin);
z.P(`M ${gx} ${gy - 20} q -18 20 0 40 q 18 -20 0 -40`, thin);
name(dev[1], '海外からの操作');
