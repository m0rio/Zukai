// scene-wall の見本（人どうしのやり取りを、ポーズで見せる情景図）。HTML 側に <svg id="s"> を置き、rough.js と zukai.js の後に読み込む。
// 動作を矢印の名前で書かない。渡す・待つは、人のポーズと持ち物で見せる。止まる所は、壁と赤い破線で見せる。
document.getElementById('s').setAttribute('aria-label', '左の人が書類を差し出すが、間にれんがの壁があり、書類は壁の手前に積もる。壁の向こうでは、相手が時計を気にしながら待っている。');
const z = Zukai.create(document.getElementById('s'), { width: 1200, height: 540 }), C = z.C;
z.heading(62, 64, '部署の間に壁があると、頼んだ仕事が届かない');

const G = 466;
z.ground(80, 1120, G);
z.wall(610, G, { w: 64, h: 318 });
z.stack(444, G, 9, { w: 104 });                                    // 届かなかった依頼が、壁の手前に積もる
const a = z.figure(250, G, { pose: 'give', s: 1.8 });              // 頼む人
z.doc(a.hold[0] - 18, a.hold[1] - 52, 40, 52, { lines: 2 });
z.stop([[a.hold[0] + 42, a.hold[1] - 26], [534, a.hold[1] - 26]], { cross: false });
z.mark(556, a.hold[1] - 26, 'cross', { s: 0.8 });                 // × は、止まった所（壁の手前）に付ける
const b = z.figure(930, G, { pose: 'wait', dir: -1, s: 1.8 });     // 待つ人
z.mark(b.over[0], b.over[1] - 4, 'clock', { s: 1 });
