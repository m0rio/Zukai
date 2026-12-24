// README の図：絵柄。色が付くのは、意味・実物・公式アイコンだけ。rough.js・zukai.js・zukai-icons.js の後に読み込む。
document.getElementById('s').setAttribute('aria-label', 'Zukai の色の決まり。意味の色は、黒が主役、灰が脇役、青が注目、赤が注意、緑が OK。実物は実物の色、公式アイコンは公式の色のまま描く。');
const z = Zukai.create(document.getElementById('s'), { width: 1200, height: 490 }), C = z.C;
z.heading(60, 56, '色が付くのは、意味・実物・公式アイコンだけ', { size: 30 });
const Y = 120, H = 310;

// 意味の色：黒の手書きに、4色ボールペンの青・赤・緑だけを足す
z.box(60, Y, 470, H, '意味の色', { role: 'scope', size: 20 });
z.box(100, Y + 70, 180, 70, '主役', { role: 'main', size: 20 });
z.box(310, Y + 70, 180, 70, '脇役', { role: 'data', size: 20 });
z.box(100, Y + 190, 110, 70, '注目', { accent: 'blue', size: 20 });
z.box(240, Y + 190, 110, 70, '注意', { accent: 'red', size: 20 });
z.box(380, Y + 190, 110, 70, 'OK', { accent: 'green', size: 20 });

// 実物の色：黒の輪郭に、実物の色を塗る
z.box(560, Y, 290, H, '実物の色', { role: 'scope', size: 20 });
z.phone(640, Y + 150); z.coin(770, Y + 140);
z.safe(640, Y + 276, { s: 0.85 }); z.bulb(770, Y + 272);

// 公式の色：公式アイコンは、形も色も変えない
z.box(880, Y, 260, H, '公式アイコンの色', { role: 'scope', size: 20 });
z.icon(950, Y + 100, 'aws-lambda', { size: 60, label: 'Lambda' });
z.icon(1070, Y + 100, 'aws-s3', { size: 60, label: 'S3' });
z.icon(950, Y + 220, 'python', { size: 60, label: 'Python' });
z.icon(1070, Y + 220, 'docker', { size: 60, label: 'Docker' });
