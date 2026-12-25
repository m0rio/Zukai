// parts の見本。HTML 側に <svg id="s"> を置き、rough.js と zukai.js の後に読み込む。
document.getElementById('s').setAttribute('aria-label', 'Zukai の部品の見本。人、ロボット、箱、スマホ、金庫、作業キュー、書類の山、机とモニタ、検査ゲート、設計ボード、書類、チェックリスト、鍵、虫眼鏡、照明、棒グラフ、見出し、札、矢印、構造図の箱、円柱、状態、分岐、コンベア、動く人の21のポーズ、太陽と月、動きの線、閉じたゲート、天秤、棚、橋、全体図の面、帯つきの箱、ゲージ、粒の列、限度の線のある棒グラフ、止まった道、凡例、拡大、円が3つのベン図、パソコンの画面のワイヤーフレーム、ER図の箱と線。');
const z = Zukai.create(document.getElementById('s'), { width: 1200, height: 3300 }), C = z.C;
const cx = [110, 306, 502, 698, 894, 1090];
const name = (x, y, s) => z.T(x, y, s, { size: 15, anchor: 'middle', fill: C.grey });
const row = (b, cs) => cs.forEach(i => z.ground(cx[i] - 70, cx[i] + 70, b));
z.heading(40, 44, 'Zukai の部品');

let b = 220; row(b, [0, 1, 2, 3, 4, 5]);
z.person(cx[0], b); name(cx[0], b + 26, 'person');
z.person(cx[1], b, { side: true }); name(cx[1], b + 26, 'person { side }');
z.person(cx[2], b, { sweat: true, paper: true }); name(cx[2], b + 26, 'person { sweat, paper }');
z.robot(cx[3], b); name(cx[3], b + 26, 'robot');
z.robot(cx[4], b, { off: true }); name(cx[4], b + 26, 'robot { off }');
const rb = z.robot(cx[5] - 14, b, { pose: 'give' }); z.doc(rb.hold[0] - 11, rb.hold[1] - 28, 22, 28, { lines: 2 }); name(cx[5], b + 26, "robot { pose: 'give' }");

b = 440; row(b, [0, 1, 2, 3, 5]);
z.phone(cx[0], b); name(cx[0], b + 26, 'phone');
z.safe(cx[1], b); name(cx[1], b + 26, 'safe');
z.queue(cx[2] - 23, b, 4); name(cx[2], b + 26, 'queue');
z.stack(cx[3] - 56, b, 8, { label: '振込', labelAt: [2] }); name(cx[3], b + 26, 'stack');
z.desk(cx[4] - 80, cx[4] + 80, b - 58); z.monitor(cx[4] - 45, b - 150, 90, 68, b - 58); name(cx[4], b + 26, 'desk / monitor');
z.gate(cx[5], b, { h: 84 }); name(cx[5], b + 26, 'gate');

b = 660; row(b, [0, 1, 2, 3, 4, 5]);
z.board(cx[0] - 65, b - 96, 130, 84); name(cx[0], b + 26, 'board');
z.doc(cx[1] - 32, b - 92, 64, 84); name(cx[1], b + 26, 'doc');
z.clipboard(cx[2] - 34, b - 96, 68, 88); name(cx[2], b + 26, 'clipboard');
z.lock(cx[3], b - 8, { s: 1.7 }); name(cx[3], b + 26, 'lock');
z.magnifier(cx[4] - 10, b - 52, { s: 1.4 }); name(cx[4], b + 26, 'magnifier');
z.bars(cx[5] - 55, b, [30, 60, 96], { main: 2, labels: ['0', '1', '2'] }); name(cx[5], b + 26, 'bars');

b = 890; row(b, [0, 1]);
z.lamp(cx[0], b - 170, { on: true, floor: b, spread: 62 }); name(cx[0], b + 26, 'lamp { on }');
z.lamp(cx[1], b - 170); name(cx[1], b + 26, 'lamp');
z.heading(cx[2] - 44, b - 50, 'heading'); name(cx[2], b + 26, 'heading');
z.sign(cx[3], b - 50, '型検査'); name(cx[3], b + 26, 'sign');
z.arrow([[cx[4] - 62, b - 38], [cx[4], b - 62], [cx[4] + 62, b - 42]]); name(cx[4], b + 26, 'arrow');
z.elbow([[cx[5] - 60, b - 74], [cx[5], b - 74], [cx[5], b - 26], [cx[5] + 60, b - 26]]); name(cx[5], b + 26, 'elbow');

b = 1100;
z.box(cx[0] - 62, b - 74, 124, 58, '箱'); name(cx[0], b + 26, 'box');
z.box(cx[1] - 62, b - 74, 124, 58, '主役', { role: 'main' }); name(cx[1], b + 26, "box { role: 'main' }");
z.box(cx[2] - 62, b - 74, 124, 58, '外部', { role: 'ext' }); name(cx[2], b + 26, "box { role: 'ext' }");
z.cylinder(cx[3] - 58, b - 85, 116, 80, 'DB'); name(cx[3], b + 26, 'cylinder');
z.state(cx[4], b - 45, '状態'); name(cx[4], b + 26, 'state');
z.diamond(cx[5], b - 45, 136, 80, '分岐？'); name(cx[5], b + 26, 'diamond');

b = 1270;
z.dot(cx[0], b - 30); name(cx[0], b + 26, 'dot');
z.conveyor(cx[1] - 60, cx[3] + 60, b - 20); z.crate(cx[1], b - 20); z.crate(cx[2] - 40, b - 20); z.robot(cx[2] + 60, b - 20, { s: 0.8 }); name(cx[2], b + 26, 'conveyor');
z.box(cx[4] - 80, b - 96, 276, 96, 'まとまり', { role: 'scope' }); name(cx[4] + 58, b + 26, "box { role: 'scope' }");

// 4色ボールペンの差し色（青＝注目、赤＝注意、緑＝OK）
b = 1440;
z.box(cx[0] - 62, b - 74, 124, 58, '注目', { accent: 'blue' }); name(cx[0], b + 26, "box { accent: 'blue' }");
z.box(cx[1] - 62, b - 74, 124, 58, '注意', { accent: 'red' }); name(cx[1], b + 26, "box { accent: 'red' }");
z.box(cx[2] - 62, b - 74, 124, 58, 'OK', { accent: 'green' }); name(cx[2], b + 26, "box { accent: 'green' }");
z.arrow([[cx[3] - 60, b - 45], [cx[3] + 60, b - 45]], { stroke: C.blue }); name(cx[3], b + 26, 'arrow { stroke: C.blue }');
z.arrow([[cx[4] - 60, b - 45], [cx[4] + 60, b - 45]], { stroke: C.red }); name(cx[4], b + 26, 'arrow { stroke: C.red }');
z.arrow([[cx[5] - 60, b - 45], [cx[5] + 60, b - 45]], { stroke: C.green }); name(cx[5], b + 26, 'arrow { stroke: C.green }');

// 動く人（全身）。動作を文字でなくポーズで見せる。2段で21ポーズ
const px = z.cols(84, 1116, 11);
[['stand', 'walk', 'run', 'give', 'carry', 'push', 'pull', 'lift', 'point', 'read', 'look'],
  ['talk', 'stop', 'wave', 'sit', 'wait', 'lost', 'shrug', 'cheer', 'slump', 'bow']].forEach((ps, r) => {
  b = 1680 + r * 240; z.ground(40, 1160, b);
  ps.forEach((p, i) => {
    const x = px[i] - (p === 'push' ? 22 : p === 'carry' || p === 'give' || p === 'look' ? 10 : p === 'pull' ? 6 : 0);
    const f = z.figure(x, b, { pose: p, side: p === 'stand' });
    if (p === 'run') z.motion(x - 34, b - 62);
    if (p === 'give') z.doc(f.hold[0] - 10, f.hold[1] - 26, 20, 26, { lines: 2 });
    if (p === 'carry') z.crate(f.hold[0], f.hold[1]);
    if (p === 'push') z.crate(f.hold[0] + 20, f.hold[1], { s: 1.5 });
    if (p === 'pull') z.L(f.hand[0], f.hand[1], f.hand[0] + 34, f.hand[1] + 2, { strokeWidth: 2 });
    if (p === 'lift') z.crate(f.hold[0], f.hold[1]);
    if (p === 'read') z.phone(f.hold[0], f.hold[1] + 12, { s: 0.42 });
    if (p === 'look') z.magnifier(f.hand[0] + 12, f.hand[1] - 6, { s: 0.7 });
    if (p === 'wait') z.mark(f.over[0], f.over[1], 'clock', { s: 0.7 });
    if (p === 'lost' || p === 'shrug') z.mark(f.over[0], f.over[1], 'question', { s: 0.7 });
    name(px[i], b + 26, p === 'stand' ? 'figure { side }' : p);
  });
});

// 見えない性質を見せる部品
b = 2170; row(b, [0, 1, 2, 3, 5]);
z.sun(cx[0], b - 80); name(cx[0], b + 26, 'sun');
z.moon(cx[1], b - 80); name(cx[1], b + 26, 'moon');
z.crate(cx[2] + 20, b); z.motion(cx[2] + 6, b - 12); name(cx[2], b + 26, 'motion');
z.gate(cx[3], b, { h: 84, closed: true }); name(cx[3], b + 26, 'gate { closed }');
z.shelf(cx[5], b, { w: 110 }); name(cx[5], b + 26, 'shelf');
const sc = z.scale(cx[4], b, { s: 0.62, tilt: 1 }); z.crate(sc.left[0], sc.left[1]); z.coin(sc.right[0], sc.right[1], { s: 0.6 }); name(cx[4], b + 26, 'scale { tilt }');
b = 2350; z.ground(40, 240, b); z.ground(400, 520, b); z.bridge(240, 400, b, { depth: 60 }); z.crate(320, b); name(320, b + 86, 'bridge');
z.ground(680, 800, b); z.ground(960, 1160, b); z.bridge(800, 960, b, { depth: 60, broken: true }); name(880, b + 86, 'bridge { broken }');

// 全体図の部品（面を分け、箱の中に小さな図を描く）
b = 2680;
z.zone(40, b - 190, 250, 190, '面'); name(165, b + 26, 'zone');
const k1 = z.card(330, b - 190, 234, 190, '帯つきの箱');
z.bars(k1.x + 54, k1.y + k1.h - 26, [40, 70, 104], { w: 26, gap: 14, over: [2], limit: 86, limitLabel: '限度', base: true });
name(445, b + 26, 'card / bars { limit, over }');
const k2 = z.card(600, b - 190, 250, 190, '主役', { main: true });
z.gauge(k2.x + 30, k2.cy + 14, 190, { at: 0.7, ok: [0.12, 0.34, 0.54], ng: [0.87], label: 'しきい値' });
name(725, b + 26, 'card { main } / gauge');
z.dots(916, b - 150, 5, { gap: 50, color: 'red' }); name(1016, b - 108, "dots { color: 'red' }");
z.stop([[900, b - 50], [1130, b - 50]]); name(1016, b + 26, 'stop');
b = 2880;
z.legend(60, b - 60, [['line', '同期'], ['dash', '非同期'], ['ok', '通った'], ['stop', '止まった'], ['back', '返事']]); name(330, b + 26, 'legend');
z.box(700, b - 120, 90, 50, '全体');
z.zone(900, b - 150, 260, 150, '拡大した面');
z.zoom([690, b - 130, 110, 70], [900, b - 150, 260, 150]); name(930, b + 26, 'zoom');

// 型の骨組みのうち、型の見本と違う形（3つの円・パソコンの画面）と、ER図の箱と線
b = 3220;
z.venn(180, b - 150, 78, 3, { hi: 'abc' }); name(180, b + 26, "venn（円が3つ）{ hi: 'abc' }");
const win = z.screen(400, b - 262, 330, 262, '一覧', { kind: 'window' });
win.field(win.y + 14, '検索'); win.bar(win.y + 100, 1); win.bar(win.y + 122, 0.7); win.button(win.y + 156, '開く', { main: true });
name(565, b + 26, "screen { kind: 'window' } / field / bar / button");
const e1 = z.entity(820, b - 190, 130, '親', ['番号']), e2 = z.entity(1030, b - 190, 130, '子', ['番号', '親の番号']);
z.relate(e1.row(0).r, e2.row(1).l); name(990, b + 26, 'entity / relate');
