// swimlane を動かす見本（頼まれたときだけ）。HTML 側に <svg id="s"> を置き、rough.js と zukai.js の後に読み込む。
document.getElementById('s').setAttribute('aria-label', '利用者がスマホのアプリで頼んだ振込を、不正検知が疑いありと見て保留にし、担当者が確かめて通すと、アプリが実行して利用者に結果が届くスイムレーン図。');
const z = Zukai.create(document.getElementById('s'), { width: 1280, height: 630 }), C = z.C;
z.heading(60, 56, '疑わしい振込は不正検知が止め、担当者が通す');

// 骨組み：担当ごとのレーン。担当は絵で見せ、名前は絵の横に置く（lanes には空の名前を渡す）
const s = z.lanes(60, 110, 1160, 115, ['', '', '', ''], { head: 170 });
const [u, a, f, p] = s.y;
const who = (y, t) => z.T(148, y, t);
z.person(104, u + 34, { s: 0.6, side: true });  who(u, '利用者');
z.phone(104, a + 32, { s: 0.8 });               who(a, 'アプリ');
z.robot(104, f + 37, { s: 0.8 });               who(f, '不正検知');
z.person(104, p + 34, { s: 0.6 });              who(p, '担当者');
const b = (x, y, t, o) => z.box(x - 50, y - 27, 100, 54, t, o);

// 受け渡し：下りは「下がってから右」、上りは「右へ出てから上」
const e1 = z.elbow([[296, u + 35], [296, a], [358, a]]);
const e2 = z.elbow([[416, a + 35], [416, f], [483, f]]);
const no = z.elbow([[556, f - 46], [556, a], [969, a]]);  z.T(572, a + 34, 'なし', { size: 17 });
const yes = z.stop([[629, f], [729, f]], { cross: false });  z.T(679, f - 20, 'あり', { size: 17, anchor: 'middle' });   // 止める道：赤の破線
const e5 = z.elbow([[787, f + 35], [787, p], [849, p]]);
const e6 = z.elbow([[965, p], [1027, p], [1027, a + 35]], { stroke: C.green });   // 通す道：緑の実線
const e7 = z.elbow([[1085, a], [1147, a], [1147, u + 35]]);

// 作業：担当のレーンに置く。止めた所に時計、通した所に ✓
b(296, u, '依頼');
b(416, a, '受付');
z.diamond(556, f, 130, 76, '疑い？');
b(787, f, '保留', { role: 'main' });  z.mark(837, f - 27, 'clock', { s: 0.6 });
b(907, p, '確認');                    z.mark(957, p - 27, 'check', { s: 0.6 });
b(1027, a, '実行');
b(1147, u, '結果');

// 動かす：道は2本。1周ごとに替わる（疑いあり：止めて、人が通す → 疑いなし）
z.play([[e1, e2, yes, e5, e6, e7], [e1, e2, no, e7]]);
