// README の図：文章を箱に入れず、形で見せる。同じ中身を、左は文章で、右は形で描く。rough.js と zukai.js の後に読み込む。
document.getElementById('s').setAttribute('aria-label', '同じ2つの関門を、左は箱の中に文章で書いた図、右は限度としきい値を帯のゲージで見せた図で比べる。');
const z = Zukai.create(document.getElementById('s'), { width: 1200, height: 470 }), C = z.C;
z.heading(60, 56, '文章を箱に入れず、形で見せる', { size: 30 });
const Y = 300, frame = { strokeWidth: 1.5, roughness: 0.9 };

// 左右は、同じ中身の2枚の図。枠で1枚ずつに分ける
z.R(60, 110, 500, 310, frame);
z.R(640, 110, 500, 310, frame);
z.arrow([[572, 265], [628, 265]], { strokeWidth: 4.5, head: 17 });

// 文章を箱に入れた図
z.mark(96, 148, 'cross', { s: 0.6 }); z.T(124, 149, '文章を箱に入れた図', { size: 20 });
const words = (x, lines) => {
  z.box(x, Y - 95, 200, 190);
  lines.forEach((s, i) => z.T(x + 100, Y - 45 + i * 30, s, { size: 18, anchor: 'middle' }));
};
words(85, ['限度額では、', '金額が限度を', '越えた振込を', '止める']);
z.arrow([[293, Y], [327, Y]]);
words(335, ['不正検知では、', '疑わしさが', 'しきい値を越えた', '振込を止める']);

// 形で見せた図（同じ中身を、帯のゲージと粒で）
z.mark(676, 148, 'check', { s: 0.6 }); z.T(704, 149, '形で見せた図', { size: 20 });
const a = z.card(665, Y - 95, 200, 190, '限度額');
z.gauge(a.x + 20, a.cy + 6, 160, { at: 0.7, ok: [0.14, 0.34, 0.54], ng: [0.87], label: '限度' });
z.T(a.cx, a.cy + 56, '金額', { size: 16, anchor: 'middle' });
z.arrow([[873, Y], [907, Y]]);
const b = z.card(915, Y - 95, 200, 190, '不正検知');
z.gauge(b.x + 20, b.cy + 6, 160, { at: 0.7, ok: [0.2, 0.48], ng: [0.87], label: 'しきい値' });
z.T(b.cx, b.cy + 56, '疑わしさ', { size: 16, anchor: 'middle' });
