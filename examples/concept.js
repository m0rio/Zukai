// concept の見本。HTML 側に <svg id="s"> を置き、rough.js と zukai.js の後に読み込む。
document.getElementById('s').setAttribute('aria-label', '保留をめぐるコンセプトマップ。限度額は超えると保留を起こし、不正検知は疑うと保留を起こす。保留を解くのは、かぎを持つ担当者1人。');
const z = Zukai.create(document.getElementById('s'), { width: 1200, height: 520 }), C = z.C;
z.heading(60, 56, '保留を起こすものは2つ、解けるのは1人');
const verb = { size: 17, anchor: 'middle' }, name = { size: 19, anchor: 'middle' };
const Y1 = 226, Y2 = 390, Y = (Y1 + Y2) / 2;   // 起こす2つの段と、その真ん中

// 関係：矢印に動詞を付ける。入る矢印が2本、出る矢印が1本
z.arrow([[350, Y1], [508, Y1]]);  z.T(429, Y1 - 20, '超えると起こす', verb);
z.arrow([[350, Y2], [508, Y2]]);  z.T(429, Y2 - 20, '疑うと起こす', verb);
z.arrow([[920, Y], [770, Y]]);    z.T(845, Y - 20, '解く', verb);

// 概念：名前だけの箱にせず、何を見て保留にするかを量で見せる
z.bars(104, Y1 + 56, [44, 66, 112], { w: 44, gap: 20, over: [2], limit: 86 });   // 限度の線を越えた棒が赤
z.T(190, Y1 + 86, '限度額', name);
z.gauge(60, Y2, 260, { at: 0.68, ok: [0.14, 0.4], ng: [0.85] });                 // しきい値を越えた粒が赤
z.T(190, Y2 + 58, '不正検知', name);

// 主役：保留。止まった振込が、解かれるまで待つ（時計）。出口には錠
const c = z.card(520, 136, 200, 300, '保留', { main: true, size: 22 });
z.dots(c.cx, Y1, 1, { color: 'red', d: 17 }); z.dots(c.cx, Y2, 1, { color: 'red', d: 17 });
z.mark(c.cx, Y, 'clock', { s: 1.2 });
z.lock(720, Y + 26, { s: 1.3 });

// 解ける人：かぎを持つ担当者
z.key(980, Y + 22, { s: 1.2 });
z.person(1088, Y + 72, { s: 1.3 });
z.T(1088, Y + 100, '担当者', name);
