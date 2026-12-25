// journey の見本。HTML 側に <svg id="s"> を置き、rough.js と zukai.js の後に読み込む。
document.getElementById('s').setAttribute('aria-label', '振込をする人のジャーニーマップ。段階は入力・実行・保留・通知・完了。気持ちは、入力と実行で少し上がり、理由が分からないまま待つ保留でいちばん下がり、通知が届いて少し戻り、完了でいちばん上がる。');
const z = Zukai.create(document.getElementById('s'), { width: 1200, height: 580 }), C = z.C;
z.heading(60, 56, 'いちばんつらいのは、保留のまま待つ間');

// 骨組み：段階の列と、「場面」「気持ち」の行。主役は保留
const j = z.journey(60, 96, 1080, ['入力', '実行', '保留', '通知', '完了'], { main: 2 }), b = j.b, S = 0.9;
const who = (i, pose, o) => z.figure(j.x[i] - 22, b, Object.assign({ s: S, pose, side: true }, o));

// 場面：同じ人を、段階ごとのポーズと持ち物で見せる。人は、気持ちの点の真上に寄せる
let f = who(0, 'give'); z.phone(f.hold[0] + 4, f.hold[1] + 22, { s: 0.55 });               // 入力：スマホに打つ
f = z.figure(j.x[1] - 30, b, { s: S, pose: 'point', side: true }); z.motion(f.hand[0] + 34, f.hand[1] - 8, { len: 20, n: 2 }); z.coin(f.hand[0] + 54, f.hand[1] + 9, { s: 0.6 });   // 実行：お金を送り出す
f = who(2, 'wait', { side: false }); z.mark(f.over[0], f.over[1] - 8, 'clock', { s: 0.7 }); z.lock(j.x[2] + 46, b, { s: 1.5 });   // 保留：錠の前で待つ
f = who(3, 'stand'); z.mail(j.x[3] + 34, b - 40, { s: 0.62 }); z.motion(j.x[3] + 58, b - 56, { dir: -1, n: 2, len: 22 });   // 通知：知らせが届く
f = who(4, 'stand'); z.mark(j.x[4] + 40, b - 58, 'check', { s: 1.1 });                      // 完了：済んだ印

// 気持ち：上がうれしい、下がつらい。いちばん低い点に注意の記号
j.mood([0.35, 0.6, -0.85, -0.3, 0.85], { low: 2 });
