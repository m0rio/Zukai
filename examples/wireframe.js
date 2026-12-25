// wireframe の見本。HTML 側に <svg id="s"> を置き、rough.js と zukai.js の後に読み込む。
document.getElementById('s').setAttribute('aria-label', '振込の3つの画面のワイヤーフレーム。入力の画面で宛先と金額を入れて「次へ」を押すと確認の画面へ移り、宛先と金額を見て黒い「実行する」を押すとお金が動き、完了の画面になる。矢印は、押したボタンから次の画面の名前へ伸びる。');
const z = Zukai.create(document.getElementById('s'), { width: 1200, height: 630 }), C = z.C;
z.heading(60, 56, 'お金が動くのは、確認で「実行する」を押したときだけ');
const Y = 110, W = 250, H = 460, label = { size: 15, fill: C.grey };

// 骨組み：画面を3つ並べる。ボタンは下端にそろえる
const [a, b, c] = z.cols(80, 870, 3).map((x, i) => z.screen(x, Y, W, H, ['振込', '確認', '完了'][i]));
const B = a.y + a.h - 62;   // ボタンの上端

// 入力：入れる欄が2つ
a.field(a.y + 24, '宛先');
a.field(a.y + 116, '金額');
const next = a.button(B, '次へ');

// 確認：宛先と金額を見せる。主役は、お金を動かすボタン
z.T(b.x, b.y + 33, '宛先', label);
z.person(b.x + 26, b.y + 108, { s: 0.45, side: true }); b.bar(b.y + 68, 0.9, { dx: 64 }); b.bar(b.y + 90, 0.62, { dx: 64 });
z.T(b.x, b.y + 149, '金額', label);
z.coin(b.x + 26, b.y + 208, { s: 0.62 }); z.T(b.x + 62, b.y + 192, '50,000円', { size: 24 });
const run = b.button(B, '実行する', { main: true });

// 完了：終わったことを記号で見せる
z.mark(c.cx, c.y + 96, 'check', { s: 1.9 });
c.bar(c.y + 170, 1); c.bar(c.y + 192, 0.6);
c.button(B, '閉じる');

// 移り変わり：押したボタンから、次の画面の名前へ（右へ出てから上）。お金が動く矢印だけ太い
const T = Y + 41, go = (from, to, o) => { const gx = to.l(0)[0] - 46; return z.elbow([[from.r[0] + 8, from.y], [gx, from.y], [gx, T], [to.l(0)[0] - 12, T]], o); };
go(next, b);
go(run, c, { strokeWidth: 4.5, head: 16 });
z.motion(run.r[0] + 64, run.y - 44, { len: 30 }); z.coin(run.r[0] + 84, run.y - 24, { s: 0.62 });
