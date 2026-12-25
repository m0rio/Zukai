// timeline の見本。HTML 側に <svg id="s"> を置き、rough.js と zukai.js の後に読み込む。
document.getElementById('s').setAttribute('aria-label', '振込の年表。2019年は窓口で人が受け付け、2021年はアプリで振込、2023年は昼も夜も24時間いつでも、2025年は検査ゲートとロボットが自動で不正を検知する。');
const z = Zukai.create(document.getElementById('s'), { width: 1200, height: 480 }), C = z.C;
z.heading(60, 56, '6年で、窓口から自動の検知まで来た');
const Y = 330, G = Y - 28;   // 時間の軸と、絵の足元

// 骨組み：時間の軸
const x = z.axis(76, 1140, Y, ['2019', '2021', '2023', '2025']);

// できごと：中身に合う絵を、目盛りの上に置く
z.desk(x[0] - 76, x[0] + 76, G - 58); z.person(x[0], G - 58, { side: true, paper: true });   // 窓口の人と紙
z.phone(x[1], G, { s: 1.4 });                                                                  // スマホ
z.sun(x[2] - 92, G - 132); z.moon(x[2] + 72, G - 132); z.phone(x[2], G, { s: 1.4 });           // 昼も夜も
z.gate(x[3] - 42, G, { w: 80, h: 108 }); z.crate(x[3] - 42, G); z.robot(x[3] + 52, G, { s: 1.2 });   // 自動の検査

// 名前：いまの到達点だけを主役にする
['窓口で振込', 'アプリで振込', '24時間いつでも'].forEach((s, i) => z.T(x[i], Y + 72, s, { size: 19, anchor: 'middle' }));
z.box(x[3] - 88, Y + 51, 176, 42, '自動で不正検知', { role: 'main', size: 19 });
