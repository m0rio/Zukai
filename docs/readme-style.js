// README の図：絵柄。色が付くのは、意味・実物・公式アイコンだけ。rough.js・zukai.js・zukai-icons.js の後に読み込む。
document.getElementById('s').setAttribute('aria-label', 'Zukai の色の決まり。意味の色は、黒が主役、灰が脇役、青が注目、赤が注意、緑が OK。赤は網目・破線・ばつ、緑は斜線・実線・チェックで、色のほかに形でも分ける。実物は実物の色、公式アイコンは公式の色のまま描く。');
const z = Zukai.create(document.getElementById('s'), { width: 1200, height: 560 }), C = z.C;
z.heading(60, 56, '色が付くのは、意味・実物・公式アイコンだけ', { size: 30 });
const Y = 120, H = 380;

// 意味の色：黒の手書きに、4色ボールペンの青・赤・緑だけを足す
z.box(60, Y, 470, H, '意味の色', { role: 'scope', size: 20 });
z.box(100, Y + 60, 180, 64, '主役', { role: 'main', size: 20 });
z.box(310, Y + 60, 180, 64, '脇役', { role: 'data', size: 20 });
// 青・赤・緑は、面・線・印で形も変える（赤と緑を、色だけで分けない）
const X = [100, 240, 380], W = 110;
z.box(X[0], Y + 156, W, 64, '注目', { accent: 'blue', size: 20 });
z.box(X[1], Y + 156, W, 64, '注意', { accent: 'red', size: 20 });
z.box(X[2], Y + 156, W, 64, 'OK', { accent: 'green', size: 20 });
z.arrow([[X[0], Y + 262], [X[0] + W, Y + 262]], { stroke: C.blue, strokeWidth: 3 });
z.stop([[X[1], Y + 262], [X[1] + W, Y + 262]], { cross: false });
z.arrow([[X[2], Y + 262], [X[2] + W, Y + 262]], { stroke: C.green, strokeWidth: 3 });
z.mark(X[0] + W / 2, Y + 322, 'info', { s: 0.8 });
z.mark(X[1] + W / 2, Y + 322, 'cross', { s: 0.8 });
z.mark(X[2] + W / 2, Y + 322, 'check', { s: 0.8 });

// 実物の色：黒の輪郭に、実物の色を塗る
z.box(560, Y, 290, H, '実物の色', { role: 'scope', size: 20 });
z.phone(640, Y + 146); z.coin(770, Y + 136);
z.safe(640, Y + 262, { s: 0.8 }); z.bulb(770, Y + 258);
z.mail(640, Y + 350, { s: 0.9 }); z.key(766, Y + 346);

// 公式の色：公式アイコンは、形も色も変えない
z.box(880, Y, 260, H, '公式アイコンの色', { role: 'scope', size: 20 });
[['aws-lambda', 'Lambda'], ['aws-s3', 'S3'], ['python', 'Python'], ['docker', 'Docker'], ['typescript', 'TypeScript'], ['github', 'GitHub']].forEach(([n, s], i) =>
  z.icon(950 + (i % 2) * 120, Y + 92 + Math.floor(i / 2) * 108, n, { size: 54, label: s }));
