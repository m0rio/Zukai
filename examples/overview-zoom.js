// overview-zoom の見本。全体図：上に全体、下にその一部の中身を拡大して見せる。rough.js・zukai.js・zukai-icons.js の後に読み込む。
document.getElementById('s').setAttribute('aria-label', '注文を AWS で受け付ける構成。上の全体では、アプリが API Gateway を通して受付の Lambda を呼び、Lambda は注文の台帳（DynamoDB）とキュー（SQS）につながる。上の全体で、キューから先の手配は別の Lambda が非同期で行う。下はその受付の Lambda の中身で、確かめる・保存する・キューに入れるの順に進み、キューに入れた所で API Gateway へ返事を返す。');
const z = Zukai.create(document.getElementById('s'), { width: 1600, height: 900 }), C = z.C;
z.heading(60, 58, '注文の受付は、キューに入れた所で終わる', { size: 32 });
z.legend(1130, 60, [['line', '同期'], ['dash', '非同期'], ['back', '返事']]);
const Y = 320, S = 64;

// 全体
z.zone(60, 110, 1480, 310, '全体');
z.arrow([[246, Y], [312, Y]]);
z.arrow([[384, Y], [526, Y]]);
z.arrow([[614, Y], [756, Y]]);
z.arrow([[844, Y], [1016, Y]]);
z.arrow([[838, Y - 26], [1020, 214]]);
z.arrow([[1104, Y], [1276, Y]], { strokeLineDash: [9, 7] });
z.person(200, Y + 36, { s: 0.9, side: true }); z.T(200, Y + 62, '利用者', { size: 16, anchor: 'middle' });
z.phone(348, Y + 40);                          z.T(348, Y + 64, 'アプリ', { size: 16, anchor: 'middle' });
z.icon(570, Y, 'aws-api-gateway', { size: S, label: 'API Gateway' });
z.icon(800, Y, 'aws-lambda', { size: S, label: '受付' });
z.icon(1060, 190, 'aws-dynamodb', { size: S, label: '注文の台帳' });
z.icon(1060, Y, 'aws-sqs', { size: S, label: 'キュー' });
z.icon(1320, Y, 'aws-lambda', { size: S, label: '手配' });

// 拡大：受付の Lambda の中身。面の中に置くのは、Lambda の中の手順だけ。呼ぶ側は、面の外に置く。手配は上の全体で見せ、ここには描かない
const Z = [250, 480, 1290, 370];
z.zone(...Z, '受付の Lambda の中');
z.zoom([734, 276, 132, 122], Z);
const R = 650, X = [300, 705, 1110], W = 365, H = 200;
const paper = (x, y) => z.doc(x - 24, y - 31, 48, 62, { lines: 3 });   // 注文は、どの箱でも同じ紙で描く
z.icon(140, R, 'aws-api-gateway', { size: S, label: 'API Gateway' });
const c = ['確かめる', '保存する', 'キューに入れる'].map((s, i) => z.card(X[i], R - H / 2, W, H, s, { main: i === 2 }));
z.arrow([[184, R], [X[0] - 8, R]]);
z.arrow([[X[0] + W + 8, R], [X[1] - 8, R]]);
z.arrow([[X[1] + W + 8, R], [X[2] - 8, R]]);
paper(c[0].cx - 30, c[0].cy - 8); z.T(c[0].cx - 30, c[0].cy + 40, '注文', { size: 15, anchor: 'middle' });
z.mark(c[0].cx + 40, c[0].cy - 8, 'check', { s: 0.9 });
paper(c[1].cx - 62, c[1].cy - 6); z.arrow([[c[1].cx - 26, c[1].cy - 6], [c[1].cx + 16, c[1].cy - 6]], { strokeWidth: 2, head: 10 });
z.icon(c[1].cx + 54, c[1].cy - 12, 'aws-dynamodb', { size: 52, label: '注文の台帳' });
paper(c[2].cx - 62, c[2].cy - 6); z.arrow([[c[2].cx - 26, c[2].cy - 6], [c[2].cx + 16, c[2].cy - 6]], { strokeWidth: 2, head: 10 });
z.icon(c[2].cx + 54, c[2].cy - 12, 'aws-sqs', { size: 52, label: 'キュー' });
// 返事は、キューに入れた所から返る
z.elbow([[c[2].cx, R + H / 2 + 8], [c[2].cx, 806], [140, 806], [140, R + 70]], { stroke: C.grey, strokeWidth: 2, head: 10 });
z.T(700, 786, '受け付けた', { size: 17, anchor: 'middle' });
