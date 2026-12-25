// icons の見本。HTML 側に <svg id="s"> を置き、rough.js と zukai.js の後に読み込む。
document.getElementById('s').setAttribute('aria-label', 'Zukai の記号と物のアイコンの見本。記号は、チェック、ばつ、注意、禁止、時計、情報、疑問、増える、減る、足す、引く、くり返す、星の13種。物は、お金と手続き、場所、乗り物と機器、道具、たとえの物に分けて、49種を並べる。');
const z = Zukai.create(document.getElementById('s'), { width: 1200, height: 1850 }), C = z.C;
const name = (x, y, s) => z.T(x, y, s, { size: 15, anchor: 'middle', fill: C.grey });
z.heading(40, 44, '記号と、物のアイコン');

// 記号（mark）。色は意味で決まっている：緑＝OK、赤＝注意、青＝注目、黒＝そのほか
const marks = ['check', 'cross', 'alert', 'ban', 'info', 'clock', 'question', 'up', 'down', 'plus', 'minus', 'sync', 'star'];
const mx = z.cols(70, 1130, marks.length);
marks.forEach((k, i) => { z.mark(mx[i], 126, k, { s: 1.1 }); name(mx[i], 176, k); });
z.T(40, 222, "z.mark(x, y, 'check') のように呼ぶ。下は z.coin(x, b) のように、名前がそのまま関数名", { size: 15, fill: C.grey });

// 物。1段に7つ。x は中心、b は底（gear・target は中心、pencil は芯の先、iceberg は水面）
const px = z.cols(100, 1100, 7);
const put = { gear: (x, b) => z.gear(x, b - 40, { s: 1.2 }), target: (x, b) => z.target(x, b - 44, { s: 1.15 }), pencil: (x, b) => z.pencil(x - 26, b - 2, { s: 1.2 }), flag: (x, b) => z.flag(x - 22, b, { s: 1.2 }),
  stairs: (x, b) => z.stairs(x - 60, b, 3, { w: 40, h: 28 }), wall: (x, b) => z.wall(x, b, { w: 50, h: 104 }), mountain: (x, b) => { const m = z.mountain(x, b, { w: 140, h: 100 }); z.flag(m.top[0], m.top[1], { s: 0.42 }); },
  iceberg: (x, b) => z.iceberg(x, b - 62, { w: 96, up: 36, down: 62 }), crowd: (x, b) => z.crowd(x, b, 4, { s: 0.62, main: 1 }), crate: (x, b) => z.crate(x, b, { s: 2.2 }),
  sprout: (x, b) => { z.sprout(x - 52, b, { s: 1.1 }); z.sprout(x - 12, b, { s: 1.1, stage: 2 }); z.sprout(x + 36, b, { s: 1.1, stage: 3 }); },
  battery: (x, b) => { z.battery(x - 28, b, { level: 0.75 }); z.battery(x + 28, b, { level: 0.25 }); }, door: (x, b) => { z.door(x - 34, b); z.door(x + 34, b, { open: true }); },
  bucket: (x, b) => z.bucket(x - 10, b, { s: 1.15, leak: true }), bell: (x, b) => z.bell(x, b, { s: 1.15, ring: true }), rocket: (x, b) => z.rocket(x, b, { fire: true }), meter: (x, b) => z.meter(x, b, { s: 1.3, at: 0.86 }) };
const rows = [
  ['お金・手続き', ['coin', 'banknote', 'paycard', 'mail', 'calendar', 'key', 'shield']],
  ['場所', ['bank', 'building', 'house', 'shop', 'factory', 'door', 'cloud']],
  ['乗り物・機器', ['truck', 'cart', 'laptop', 'server', 'gear', 'globe', 'crate']],
  ['道具', ['folder', 'book', 'pencil', 'trash', 'bell', 'megaphone', 'bulb']],
  ['たとえ：絞る・上がる・さえぎる・狙う・時間・残り・度合い', ['funnel', 'stairs', 'wall', 'target', 'hourglass', 'battery', 'meter']],
  ['たとえ：始める・育つ・目標・選ぶ・漏れる・成果・節目', ['rocket', 'sprout', 'mountain', 'signpost', 'bucket', 'trophy', 'flag']],
  ['たとえ：不具合・壊れる・一部しか見えない・大勢・重い・つながる・組み合わせる', ['bug', 'fire', 'iceberg', 'crowd', 'weight', 'chain', 'puzzle']],
];
const label = { sprout: 'sprout { stage: 1 2 3 }', battery: 'battery { level }', door: 'door / door { open }', bucket: 'bucket { leak }', bell: 'bell { ring }', rocket: 'rocket { fire }', mountain: 'mountain ＋ flag', meter: 'meter { at }', crate: 'crate { s }', crowd: 'crowd { main }' };
rows.forEach(([title, ks], r) => {
  const b = 420 + r * 220;
  z.T(40, b - 148, title, { size: 17 });
  ks.forEach((k, i) => {
    if (k !== 'iceberg') z.ground(px[i] - 68, px[i] + 68, b);
    (put[k] || ((x, bb) => z[k](x, bb, { s: 1.2 })))(px[i], b);
    name(px[i], b + 26, label[k] || k);
  });
});
