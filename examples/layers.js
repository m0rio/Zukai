// layers の見本。HTML 側に <svg id="s"> を置き、rough.js と zukai.js の後に読み込む。
document.getElementById('s').setAttribute('aria-label', '振込アプリの層の図。上から画面、ユースケース、ドメイン、インフラの4層で、上の層が下の層に頼る。限度額・手数料・検知ルールの3つのルールは、主役のドメインの層にだけある。');
const z = Zukai.create(document.getElementById('s'), { width: 1200, height: 620 }), C = z.C;
z.heading(60, 56, '振込のルールは、ドメインの層だけに置く');

// 骨組み：上から下へ積んだ層。上の層が、下の層に頼る
const [ui, uc, dm, inf] = z.layers(150, 110, 990, 100, ['画面', 'ユースケース', 'ドメイン', 'インフラ'], { main: 2, head: 170 });
z.T(92, 124, '頼る', { size: 18, anchor: 'middle' });
z.arrow([[92, 150], [92, 560]]);

// 中身の置き場：層の中に n 個を等間隔で並べ、絵の右に名前を添える
const xs = (l, n) => Array.from({ length: n }, (_, i) => l.x + (l.w * (i + 0.5)) / n);
const name = (x, l, s) => z.T(x - 4, l.cy, s, { size: 19 });

// 画面はスマホ、ユースケースは手順、インフラは外とのやり取りと保存先
xs(ui, 3).forEach((x, i) => { z.phone(x - 44, ui.cy + 36, { s: 0.9 }); name(x, ui, ['入力', '確認', '完了'][i]); });
xs(uc, 1).forEach(x => { z.clipboard(x - 66, uc.cy - 26, 42, 56); name(x, uc, '振込する'); });
const [api, log] = xs(inf, 2);
z.cloud(api - 62, inf.cy + 24, { s: 1.1 }); name(api, inf, 'API通信');
z.cylinder(log - 84, inf.cy - 32, 64, 64);   name(log, inf, '履歴');

// 主役の層：ルールは白い札にして、何を見るルールかを小さな絵で見せる
const [lim, fee, rule] = xs(dm, 3);
[lim, fee, rule].forEach((x, i) => { z.RH(x - 115, dm.cy - 38, 230, 76, z.solid(C.raised)); z.T(x - 4, dm.cy, ['限度額', '手数料', '検知ルール'][i], { size: 19 }); });
z.bars(lim - 88, dm.cy + 28, [22, 36, 56], { w: 14, gap: 6, over: [2], limit: 44 });
z.coin(fee - 58, dm.cy + 25, { s: 0.9 });
z.gauge(rule - 102, dm.cy, 86, { at: 0.62, h: 22, ok: [0.3], ng: [0.82] });
