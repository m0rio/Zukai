// fishbone の見本。HTML 側に <svg id="s"> を置き、rough.js と zukai.js の後に読み込む。
document.getElementById('s').setAttribute('aria-label', '朝に保留がたまる原因の特性要因図。原因は、人・しきい値・振込の量・自動化の4つの骨に分かれる。主因は、人の骨の「夜は不在」で、そこから結果までの道だけが太い。結果は、朝に赤い粒がたまり、錠の掛かった保留の箱。');
const z = Zukai.create(document.getElementById('s'), { width: 1200, height: 640 }), C = z.C;
z.heading(60, 56, '朝に保留がたまるのは、夜に解く人がいないから');
const Y = 350, name = { size: 19 }, cause = (t, s) => z.T(t.x + 4, t.y - 17, s, { size: 17 });

// 骨組み：背骨と、上下2本ずつの大骨
const f = z.fishbone(140, 930, Y, { up: [400, 770], down: [400, 770], h: 160 });

// 大骨の先：原因のまとまりを、物で見せる
z.person(240, 176, { s: 0.6, side: true });                                             z.T(278, 148, '人', name);
z.gauge(552, 148, 112, { at: 0.66, h: 22, ok: [0.2, 0.44], ng: [0.84] });               z.T(684, 148, 'しきい値', name);
z.bars(210, 578, [22, 34, 52], { w: 16, gap: 7 });                                      z.T(288, 556, '振込の量', name);
z.robot(610, 592, { s: 0.78, off: true });                                              z.T(656, 556, '自動化', name);

// 小骨：原因。主因は1つだけ、黒い札にして、結果までの道を太くする
const main = f.up[0].twig(0.38, 64, { main: true });
z.box(main.x - 124, main.y - 21, 124, 42, '夜は不在', { role: 'main' });
cause(f.up[0].twig(0.72, 120), '出勤は9時');
cause(f.up[1].twig(0.38, 150), '厳しめに設定');
cause(f.up[1].twig(0.72, 150), '見直しは年1回');
cause(f.down[0].twig(0.38, 150), '夜の振込が増えた');
cause(f.down[0].twig(0.72, 120), '月末に集中');
cause(f.down[1].twig(0.38, 150), '自動で解けない');
cause(f.down[1].twig(0.72, 150), '夜は知らせない');

// 結果：朝、止まった振込（赤い粒）がたまっている
const c = z.card(950, Y - 120, 190, 240, '朝の保留');
z.sun(c.cx - 12, c.y + 50, { s: 0.8 });
[0, 1, 2].forEach(i => z.dots(c.cx - 66, c.y + 112 + i * 30, 4, { d: 22, gap: 36, color: 'red' }));
z.lock(c.x + c.w, c.y + c.h - 8, { s: 1.2 });   // 保留：解かれるまで出られない
