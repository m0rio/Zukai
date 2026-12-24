// overview-flow の見本。全体図：流れを面に分け、関門の箱の中に小さな図を描く。rough.js と zukai.js の後に読み込む。
document.getElementById('s').setAttribute('aria-label', '振込が限度額と不正検知の2つの関門を通ると勘定系に記帳され、どちらかで止まった分は保留になり、担当者が解いた分だけが記帳される図');
const z = Zukai.create(document.getElementById('s'), { width: 1600, height: 900 }), C = z.C;
z.heading(60, 58, '記帳されるのは、関門を2つ通るか、人が解いた振込だけ', { size: 32 });
z.legend(1272, 60, [['ok', '通った'], ['stop', '止まった']]);   // 凡例は面の外に置く
const Y = 315;                       // 流れの高さ
const name = (x, y, s) => z.T(x, y, s, { size: 17, anchor: 'middle' });

// 面：問い1つを4つに分ける。結論を載せる面（確かめる）をいちばん広くする
z.zone(60, 110, 480, 400, '受け付ける');
z.zone(570, 110, 640, 400, '2つの関門で確かめる');
z.zone(1240, 110, 300, 400, '記帳する');
z.zone(60, 540, 1480, 300, '止まった分は、人が見る');

// 受け付ける
z.person(135, Y + 40); name(135, Y + 65, '利用者');
z.arrow([[186, Y], [238, Y]]);
z.phone(275, Y + 40);  name(275, Y + 65, 'アプリ');
z.arrow([[310, Y], [382, Y]]);
z.box(390, Y - 35, 130, 70, '振込API');

// 確かめる。2つの関門は同じ役割なので、同じ形にする。振込は、どの箱でも同じ粒で描く
z.arrow([[528, Y], [592, Y]]);
const a = z.card(600, 180, 260, 270, '限度額', { main: true });     // 金額が、限度を越えたら止まる
z.gauge(a.x + 25, a.cy + 10, 210, { at: 0.7, ok: [0.12, 0.3, 0.5], ng: [0.87], label: '限度' });
z.T(a.cx, a.cy + 70, '金額', { size: 16, anchor: 'middle' });
z.arrow([[868, Y], [912, Y]], { stroke: C.green });
const b = z.card(920, 180, 260, 270, '不正検知', { main: true });   // 疑わしさが、しきい値を越えたら止まる
z.gauge(b.x + 25, b.cy + 10, 210, { at: 0.7, ok: [0.16, 0.44], ng: [0.87], label: 'しきい値' });
z.T(b.cx, b.cy + 70, '疑わしさ', { size: 16, anchor: 'middle' });
z.arrow([[1188, Y], [1292, Y]], { stroke: C.green });

// 記帳する
z.cylinder(1300, Y - 80, 180, 160, '勘定系', { size: 20 });

// 止まった分。止まった粒が、そのまま下の保留に入る
const h = z.card(560, 612, 650, 140, '保留');
z.stop([[a.cx, 458], [a.cx, 604]]);
z.stop([[b.cx, 458], [b.cx, 604]]);
z.dots(a.cx, h.cy, 1, { color: 'red' });
z.dots(b.cx, h.cy, 1, { color: 'red' });
z.person(370, 760, { s: 1.25 }); name(370, 786, '担当者');
z.L(478, 704, 444, 738, { strokeWidth: 4.5 });
z.O(495, 686, 50, z.solid(C.glass));
z.elbow([[1218, h.cy], [1390, h.cy], [1390, 404]]);   // 解いた分は「通った」ではないので、緑にしない
z.T(1304, h.cy + 24, '保留を解く', { size: 17, anchor: 'middle' });
