// pyramid の見本。HTML 側に <svg id="s"> を置き、rough.js と zukai.js の後に読み込む。
document.getElementById('s').setAttribute('aria-label', '振込の件数のピラミッド。土台のすべての振込は10,000件、その上の自動で保留は120件、頂上の不正は3件。上の段ほど狭く、粒が減る。');
const z = Zukai.create(document.getElementById('s'), { width: 1200, height: 600 }), C = z.C;
z.heading(60, 56, '止まるのは約1%、不正はさらに少ない');

// 骨組み：上から主役の段、下が土台
const lv = z.pyramid(390, 540, 660, 430, 3, { main: 0 });

// 段の中身：粒が振込。上の段ほど減る。止まった粒は赤、不正は ! で見せる
z.mark(lv[0].x, lv[0].y + 28, 'alert', { s: 0.9 });
z.dots(lv[1].x - 66, lv[1].y, 4, { d: 26, gap: 44, color: 'red' });
z.dots(lv[2].x - 198, lv[2].y - 23, 10, { d: 26, gap: 44 });
z.dots(lv[2].x - 242, lv[2].y + 23, 12, { d: 26, gap: 44 });

// 件数と段の名前は、右に置く。数は右に、名前は左にそろえる
[['3件', '不正'], ['120件', '自動で保留'], ['10,000件', 'すべての振込']].forEach(([n, t], i) => {
  const y = lv[i].y;
  z.L(lv[i].x + lv[i].w / 2 + 16, y, 964 - z.tw(n, 26), y, { stroke: C.grey, strokeWidth: 1.5, roughness: 0.6 });
  z.T(980, y, n, { size: 30, anchor: 'end' });
  z.T(1004, y + 2, t, { size: 21 });
});
