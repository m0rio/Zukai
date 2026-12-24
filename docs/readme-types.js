// README の図：問いと型の一覧。見本の PNG を小さく並べる。rough.js と zukai.js の後に読み込む。
const svg = document.getElementById('s');
svg.setAttribute('aria-label', 'Zukai で描ける図の一覧。何でできているか、どうつながるか、どう進むか、どこに位置するか、誰がどうなるか、全体で何が起きるか、コードのどこを見るか、の7つの問いごとに、合わせて21の型の見本が並ぶ。');
const z = Zukai.create(svg, { width: 1260, height: 730 }), C = z.C;
z.heading(49, 56, '問いが決まると、図の形が決まる', { size: 30 });
const CW = 166, TW = 154, TH = 96, X0 = 49;
const rows = [
  [['何でできているか', [['nested', '体系図'], ['pyramid', 'ピラミッド'], ['layers', '層'], ['tree', 'ツリー'], ['architecture', '構成図']]],
   ['どうつながるか', [['concept', 'コンセプトマップ'], ['compare', '比較図']]]],
  [['どう進むか', [['flow', '流れ図'], ['swimlane', 'スイムレーン'], ['sequence', 'シーケンス図'], ['state', '状態遷移図'], ['loop', '循環図'], ['gantt', '工程表'], ['timeline', '年表']]]],
  [['どこに位置するか', [['quadrant', '4象限']]],
   ['誰がどうなるか', [['scene', '情景図'], ['before-after', '情景図（前と後）']]],
   ['全体で何が起きるか', [['overview-flow', '全体図（流れ）'], ['overview-compare', '全体図（対比）'], ['overview-zoom', '全体図（拡大）']]],
   ['コードのどこを見るか', [['code', 'コード']]]],
];
rows.forEach((groups, r) => {
  const y = 124 + r * 205; let i = 0;
  groups.forEach(([q, list]) => {
    const x = X0 + i * CW;
    z.T(x, y, q, { size: 19 });
    z.L(x, y + 20, x + list.length * CW - 12, y + 20, { strokeWidth: 2, roughness: 0.7 });
    list.forEach(([file, name], k) => {
      const tx = x + k * CW, ty = y + 38;
      const im = document.createElementNS('http://www.w3.org/2000/svg', 'image');
      im.setAttribute('href', '../examples/' + file + '.png');
      im.setAttribute('x', tx); im.setAttribute('y', ty); im.setAttribute('width', TW); im.setAttribute('height', TH);
      im.setAttribute('preserveAspectRatio', 'xMidYMid meet');
      svg.appendChild(im);
      z.R(tx, ty, TW, TH, { stroke: C.grey, strokeWidth: 1.2, roughness: 0.5 });
      z.T(tx + TW / 2, ty + TH + 20, name, { size: 16, anchor: 'middle' });
    });
    i += list.length;
  });
});
