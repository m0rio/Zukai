// README の図：目的（情景図）。左右で変えるのは、紙の中身（文字 → 図）と、読み手のようすだけ。rough.js と zukai.js の後に読み込む。
document.getElementById('s').setAttribute('aria-label', '左は、文字だらけの紙の前で読み手が汗をかいて悩んでいる。右は、同じ中身を手書きの図にした紙の前で、同じ読み手がひらめいている。');
const z = Zukai.create(document.getElementById('s'), { width: 1200, height: 500 }), C = z.C;
z.heading(60, 56, '文字だらけの説明を、手書きの図で分かるようにする', { size: 30 });
const G = 430, thin = { strokeWidth: 2, roughness: 0.7 };

// 場面：紙（ボード）と、その前の読み手。同じ絵を同じ位置に置く
const scene = (x0, drawn) => {
  z.ground(x0, x0 + 440, G);
  const bx = x0 + 30, by = 140, bw = 230, bh = 240;
  z.L(bx + 30, by + bh, bx + 30, G); z.L(bx + bw - 30, by + bh, bx + bw - 30, G);
  z.RH(bx, by, bw, bh, z.solid(C.raised));
  if (!drawn) {
    // 文字だらけ：紙いっぱいの行
    for (let i = 0; i < 11; i++) {
      const y = by + 26 + i * 19, w = [0.84, 0.8, 0.86, 0.5, 0.84, 0.78, 0.86, 0.82, 0.4, 0.84, 0.66][i];
      z.L(bx + 18, y, bx + 18 + (bw - 36) * w, y, { stroke: C.grey, strokeWidth: 2, roughness: 0.8 });
    }
  } else {
    // 手書きの図：同じ中身を、箱と矢印で
    z.box(bx + 22, by + 40, 64, 40);
    z.arrow([[bx + 92, by + 60], [bx + 136, by + 60]], { strokeWidth: 2, head: 10 });
    z.box(bx + 142, by + 40, 66, 40, '', { role: 'main' });
    z.arrow([[bx + 175, by + 86], [bx + 175, by + 132]], { strokeWidth: 2, head: 10 });
    z.cylinder(bx + 142, by + 138, 66, 62);
    z.person(bx + 54, by + 200, { s: 0.5, side: true });
    z.arrow([[bx + 54, by + 136], [bx + 54, by + 88]], { strokeWidth: 2, head: 10 });
  }
  const px = x0 + 360;
  z.person(px, G, { s: 1.1, sweat: !drawn });
  if (drawn) z.bulb(px, G - 150, { s: 0.85 });
  else z.mark(px + 6, G - 186, 'question', { s: 0.85 });
};
scene(70, false);
z.arrow([[540, 290], [650, 290]], { strokeWidth: 4.5, head: 17 });
scene(680, true);
