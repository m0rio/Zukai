// README の図：目的（情景図）。左右で変えるのは、紙の中身（文字 → 図）と、読み手のようすだけ。rough.js と zukai.js の後に読み込む。
document.getElementById('s').setAttribute('aria-label', '左は、文字だらけの紙の前で読み手が汗をかいて悩んでいる。右は、同じ中身を手書きの図にした紙の前で、同じ読み手がひらめいている。図の中では、スマホからの箱がゲートを通って金庫へ流れ、止まった箱だけを人が虫眼鏡で見ている。');
const z = Zukai.create(document.getElementById('s'), { width: 1200, height: 540 }), C = z.C;
z.heading(60, 56, '文字だらけの説明を、手書きの図で分かるようにする', { size: 30 });
const G = 480, BW = 340, BH = 290, BY = 130;

// 場面：紙（ボード）と、その前の読み手。同じ絵を同じ位置に置く
const scene = (x0, drawn) => {
  z.ground(x0 - 10, x0 + 480, G);
  const bx = x0, by = BY;
  z.L(bx + 40, by + BH, bx + 40, G); z.L(bx + BW - 40, by + BH, bx + BW - 40, G);
  z.RH(bx, by, BW, BH, z.solid(C.raised));
  if (!drawn) {
    // 文字だらけ：紙いっぱいの行。段落の終わりだけ短い
    const w = [0.9, 0.86, 0.92, 0.88, 0.46, 0.9, 0.84, 0.92, 0.87, 0.9, 0.34, 0.9, 0.86, 0.6];
    w.forEach((k, i) => z.L(bx + 22, by + 26 + i * 18.5, bx + 22 + (BW - 44) * k, by + 26 + i * 18.5, { stroke: C.grey, strokeWidth: 2, roughness: 0.8 }));
  } else {
    // 手書きの図：同じ中身を、物と流れで。箱は流れ、止まった1つだけを人が見る
    const y = by + 116, gx = bx + 172;
    z.phone(bx + 40, y + 18, { s: 0.6 });
    z.conveyor(bx + 76, bx + 262, y);
    z.crate(bx + 108, y, { fill: C.red }); z.crate(gx, y); z.crate(bx + 236, y);   // ゲートの手前の1つだけ、止まる（赤）
    z.gate(gx, y, { w: 46, h: 58 });
    z.safe(bx + 300, y + 18, { s: 0.5 });
    z.stop([[bx + 108, y + 26], [bx + 108, by + 212]]);
    z.magnifier(bx + 108, by + 244, { s: 1.15 });
    z.crate(bx + 108, by + 256, { fill: C.red });
    z.person(bx + 190, by + 276, { s: 0.52 });
  }
  const px = x0 + 420;
  z.person(px, G, { s: 1.15, sweat: !drawn });
  if (drawn) z.bulb(px, G - 156, { s: 0.9 });
  else z.mark(px + 4, G - 192, 'question', { s: 0.9 });
};
scene(70, false);
z.arrow([[560, 300], [640, 300]], { strokeWidth: 4.5, head: 17 });
scene(690, true);
