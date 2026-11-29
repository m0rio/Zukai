// before-after の見本。HTML 側に <svg id="s"> を置き、rough.js と zukai.js の後に読み込む。
// 左右で変えるのは「夜にゲートが開いているか」だけ。月・コンベア・金庫は同じ絵を同じ位置に置く。
document.getElementById('s').setAttribute('aria-label', 'いままでは夜になるとゲートが閉まり、振込がゲートの手前に積み上がって金庫に届かない。これからは夜もゲートが開いたまま、振込が止まらず金庫へ流れ続ける。');
const z = Zukai.create(document.getElementById('s'), { width: 1200, height: 520 }), C = z.C;
const G = 400;
const scene = (x0, open) => {
  z.moon(x0 + 60, 150);
  z.conveyor(x0, x0 + 360, G); z.ground(x0 + 370, x0 + 480, G);
  z.gate(x0 + 210, G, { closed: !open });
  z.safe(x0 + 425, G, { s: 0.8 });
  if (open) [40, 125, 210, 300].forEach(dx => { z.crate(x0 + dx, G); if (dx !== 210) z.motion(x0 + dx - 14, G - 12, { n: 2, len: 22 }); });
  else for (let r = 0; r < 4; r++) for (let i = 0; i < 4 - r; i++) z.crate(x0 + 60 + r * 14 + i * 28, G - r * 23);
};
// ── いままで ──
z.heading(62, 76, 'いままで');
scene(62, false);
// ── 変化 ──
z.heading(600, 250, '24時間化', { size: 20, anchor: 'middle' });
z.arrow([[560, 292], [602, 282], [644, 296]], { strokeWidth: 4.5, head: 17 });
// ── これから ──
z.heading(668, 76, 'これから');
scene(668, true);
