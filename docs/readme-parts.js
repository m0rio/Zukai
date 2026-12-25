// README の図：部品で自分で描く。左のコードが、右の図になる。骨組みが返した位置（x[0]〜x[2]）に、部品を置く。rough.js と zukai.js の後に読み込む。
document.getElementById('s').setAttribute('aria-label', '左に7行のコード、右にそのコードで描いたシーケンス図。コードの初めの2行が骨組みで列の位置を返し、次の3行が部品をその位置に置き、最後の2行が列の間のやり取りを描く。');
const z = Zukai.create(document.getElementById('s'), { width: 1280, height: 480 }), C = z.C;
z.heading(60, 56, '骨組みが位置を返し、部品をその位置に置く', { size: 30 });

// コード（注目するのは骨組みの2行）。… は、残りの引数の省略
const c = z.code(330, 140, [
  'const x = z.cols(200, 1000, 3);',
  'const s = z.sequence(x, 190, 360);',
  'z.phone(x[0], 180);',
  'z.box(x[1] - 80, …);',
  'z.cylinder(x[2] - 60, …);',
  's.msg(0, 1, …);',
  's.msg(1, 2, …);',
], { focus: [1, 2] });
// 行のまとまりに、手書きの一言を添える
const note = (a, b, s) => {
  const y1 = c.line(a).y - 11, y2 = c.line(b).y + 11;
  z.PL([[c.x - 10, y1], [c.x - 20, y1], [c.x - 20, y2], [c.x - 10, y2]], { strokeWidth: 2, roughness: 0.7 });
  z.T(c.x - 34, (y1 + y2) / 2, s, { size: 19, anchor: 'end' });
};
note(1, 2, '骨組み：位置を決める');
note(3, 5, '部品：位置に置く');
note(6, 7, 'やり取り：列を結ぶ');

// コードが描く図（左のコードと同じ並び）
z.arrow([[c.x + c.w + 18, 265], [c.x + c.w + 86, 265]], { strokeWidth: 4.5, head: 17 });
const x = z.cols(880, 1160, 3);
const s = z.sequence(x, 240, 400);
z.phone(x[0], 230);
z.box(x[1] - 55, 176, 110, 54, '不正検知', { role: 'main', size: 17 });
z.cylinder(x[2] - 46, 164, 92, 66, '勘定系', { size: 17 });
s.msg(0, 1, 300, '照会');
s.msg(1, 2, 366, '出金・入金', { main: true });
x.forEach((v, i) => z.T(v, 426, 'x[' + i + ']', { size: 17, anchor: 'middle', fill: C.grey }));
