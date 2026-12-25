// state を動かす見本（頼まれたときだけ）。HTML 側に <svg id="s"> を置き、rough.js と zukai.js の後に読み込む。
document.getElementById('s').setAttribute('aria-label', '振込の状態遷移図。受付、検査中、実行中、完了と進む。検査中に疑いがあれば保留で待ち、保留からは、承認で実行中へ進むか、却下で取消になるかの2つだけ。');
const z = Zukai.create(document.getElementById('s'), { width: 1200, height: 420 }), C = z.C;
z.heading(60, 56, '保留から出る道は、承認と却下の2つだけ');
const Y = 190, Y2 = 330, t = { size: 17, anchor: 'middle' };
const out = { strokeWidth: 4.5, head: 16 };          // 保留から出る2本は、要の矢印

// 遷移：ふつうの道は、まっすぐ右へ。保留は下へ外れる。斜めは 45°
const a1 = z.arrow([[84, Y], [136, Y]]);
const a2 = z.arrow([[264, Y], [326, Y]]);
const ok = z.arrow([[482, Y], [730, Y]]);    z.T(606, Y - 22, '問題なし', t);
const a4 = z.arrow([[886, Y], [979, Y]]);
const hold = z.arrow([[460, 216], [546, 302]]);    z.T(490, 266, '疑いあり', { size: 17, anchor: 'end' });
const yes = z.arrow([[666, 302], [752, 216]], out);  z.T(724, 266, '承認', { size: 17 });
const no = z.arrow([[689, Y2], [979, Y2]], out);     z.T(834, Y2 - 24, '却下', t);

// 状態：終わりの2つは、右にそろえる
z.dot(70, Y);
z.state(200, Y, '受付', { w: 112 });
z.state(404, Y, '検査中', { w: 140 });
z.state(808, Y, '実行中', { w: 140 });

// 記号つきの状態：だ円の中に、記号と名前を並べる（待つ＝時計、終わり＝ ✓ と ×）
const st = (x, y, s, kind, role) => {
  z.state(x, y, '', { w: 150, role });
  z.mark(x - 38, y, kind, { s: 0.7 });
  z.T(x + 18, y + 1, s, { anchor: 'middle', fill: role ? C.onInk : C.ink });
};
st(606, Y2, '保留', 'clock', 'main');
st(1062, Y, '完了', 'check');
st(1062, Y2, '取消', 'cross');

// 動かす：道は3本。1周ごとに次の道へ替わる（保留から承認 → 保留から却下 → 問題なし）
z.play([[a1, a2, hold, yes, a4], [a1, a2, hold, no], [a1, a2, ok, a4]]);
