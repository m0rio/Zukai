// sequence を動かす見本（頼まれたときだけ）。HTML 側に <svg id="s"> を置き、rough.js と zukai.js の後に読み込む。
document.getElementById('s').setAttribute('aria-label', '利用者がスマホのアプリで頼んだ振込を、振込APIが不正検知に照会し、問題なしの返事を受けた後にだけ、勘定系の金庫でお金を動かすシーケンス図。');
const z = Zukai.create(document.getElementById('s'), { width: 1200, height: 740 });
z.heading(60, 56, 'お金が動くのは、不正検知の後だけ');

// 骨組み：列と時間の線
const x = z.cols(125, 1075, 5), H = 200;
const s = z.sequence(x, [H + 44, H + 44, H + 8, H + 8, H + 44], 690);
const name = (i, t) => z.T(x[i], H + 24, t, { anchor: 'middle' });

// 登場するもの：中身に合う形を置く。足元をそろえる
z.person(x[0], H, { s: 0.85, side: true });  name(0, '利用者');
z.phone(x[1], H, { s: 1.1 });                name(1, 'アプリ');
z.box(x[2] - 80, H - 64, 160, 64, '振込API');
z.box(x[3] - 80, H - 64, 160, 64, '不正検知', { role: 'main' });
z.safe(x[4], H, { s: 0.9 });                 name(4, '勘定系');

// やり取り：上から下へ時間が進む。返事は灰色の細い線
s.msg(0, 1, 290, '宛先と金額');
s.msg(1, 2, 340, '振込を依頼');
s.msg(2, 3, 390, '照会');
s.msg(3, 2, 440, '問題なし', { back: true });
z.mark(x[2] + 172, 417, 'check', { s: 0.55 });   // この ✓ が出てから
s.msg(2, 4, 510, '出金・入金', { main: true });
z.coin(x[2] + 192, 497, { s: 0.6 });             // お金が動く
s.msg(4, 2, 560, '完了', { back: true });
s.msg(2, 1, 610, '受付番号', { back: true });
s.msg(1, 0, 660, '完了を表示', { back: true });

// 動かす：印が、描いた順にやり取りをたどって繰り返す
s.play();
