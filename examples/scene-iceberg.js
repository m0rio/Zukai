// scene-iceberg の見本（たとえの物を使う情景図）。HTML 側に <svg id="s"> を置き、rough.js と zukai.js の後に読み込む。
// 「見えているのは一部」を、氷山で見せる。数は、文字でなく虫の数で比べる（水の上に2匹、水の下に14匹）。
document.getElementById('s').setAttribute('aria-label', '氷山の、水の上に出た小さな先に虫が2匹いて、舟の上の人が虫眼鏡でそれを見ている。水の下の大きな氷には、虫が14匹いる。');
const z = Zukai.create(document.getElementById('s'), { width: 1200, height: 640 }), C = z.C;
z.heading(62, 64, '見つかる不具合は、起きている不具合のごく一部');

const Y = 262, x = 690;                                   // Y は水面
z.iceberg(x, Y, { w: 580, up: 138, down: 312, sea: [96, 1130] });
// 見つけた人。舟の上から、水の上だけを見ている
const bx = 250;
z.GH([[bx - 84, Y - 16], [bx + 84, Y - 16], [bx + 62, Y + 20], [bx - 62, Y + 20]], z.solid(C.wood));
const f = z.figure(bx - 16, Y - 14, { pose: 'look', s: 1.15 });
z.magnifier(f.hand[0] + 31, f.hand[1] - 31, { dir: -1 });   // にぎりを手に合わせ、レンズを氷山の先へ向ける
// 同じ虫を、同じ大きさで。水の上は2匹、水の下は14匹
const bug = (dx, dy) => z.bug(x + dx, Y + dy, { s: 0.55 });
bug(-36, -8); bug(26, -8);
[[-232, -132, -32, 68, 168], [-196, -98, 0, 98, 186], [-126, -38, 50, 136]].forEach((row, r) => row.forEach(dx => bug(dx, 92 + r * 82)));
