// aws の見本。公式アイコンを使った構成図。rough.js・zukai.js・zukai-icons.js の後に読み込む。
document.getElementById('s').setAttribute('aria-label', '振込を AWS で組んだ構成図。利用者のアプリが API Gateway を呼び、Lambda が DynamoDB の口座の台帳に同期で記帳する。通知は SQS に入れ、別の Lambda が非同期でアプリへ届ける。');
const z = Zukai.create(document.getElementById('s'), { width: 1200, height: 550 }), C = z.C;
z.heading(60, 56, '記帳は同期、通知は SQS で切り離す');
z.legend(923, 58, [['line', '同期'], ['dash', '非同期']]);
const [c1, c2, c3] = [530, 780, 1030], Y = 220, Y2 = 410, S = 64;   // 3つの列と、同期の行・通知の行
const name = (x, s) => z.T(x, Y + 64, s, { size: 18, anchor: 'middle' });
const dash = { strokeLineDash: [9, 7] };

// 範囲
z.box(410, 110, 730, 380, 'AWS', { role: 'scope' });

// つながり：上の行は同期で、左から右へまっすぐ。通知は SQS へ落として切り離し、下の行をアプリへ戻る
z.arrow([[160, Y], [246, Y]]);
z.arrow([[314, Y], [c1 - 44, Y]]);
z.arrow([[c1 + 44, Y], [c2 - 44, Y]]);
z.arrow([[c2 + 44, Y], [c3 - 44, Y]]);  z.T((c2 + c3) / 2, Y - 20, '記帳', { size: 17, anchor: 'middle' });
z.arrow([[c2, Y + 70], [c2, Y2 - 44]], dash);
z.arrow([[c2 - 44, Y2], [c1 + 44, Y2]], dash);
z.elbow([[c1 - 44, Y2], [280, Y2], [280, Y + 84]], dash);

// 人と実物は手描き、サービスは公式アイコン。アイコンの下に、役目の名前を添える
z.person(110, Y + 36, { s: 0.9, side: true }); name(110, '利用者');
z.phone(280, Y + 40);                          name(280, 'アプリ');
const ic = (x, y, id, s) => z.icon(x, y, id, { size: S, label: s, labelSize: 18 });
ic(c1, Y, 'aws-api-gateway', 'API Gateway');
ic(c2, Y, 'aws-lambda', '振込');
ic(c3, Y, 'aws-dynamodb', '口座の台帳');
ic(c2, Y2, 'aws-sqs', 'SQS');
ic(c1, Y2, 'aws-lambda', '通知');
