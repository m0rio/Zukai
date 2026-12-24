// README の図：確認の流れ。描いた本人のほかに、機械と別の読み手が確かめる。rough.js と zukai.js の後に読み込む。
document.getElementById('s').setAttribute('aria-label', '図を資料に入れるまでの確認の流れ。描く人が描いて削った後、機械が検査し、文脈を知らない読み手が文字抜きテスト・3秒テスト・事実の校正を行う。指摘があれば直して、もう一度確かめる。');
const z = Zukai.create(document.getElementById('s'), { width: 1260, height: 490 }), C = z.C;
z.heading(60, 56, '出す前に、機械と、文脈を知らない読み手が確かめる', { size: 30 });
const Y = 250, H = 64, y = Y - H / 2, S = { size: 19 };

// 確かめる人ごとのまとまり
z.box(60, 150, 240, 200, '描く人', { role: 'scope', size: 19 });
z.box(340, 150, 170, 200, '機械', { role: 'scope', size: 19 });
z.box(550, 150, 510, 200, '文脈を知らない読み手', { role: 'scope', size: 19 });

z.arrow([[164, Y], [196, Y]]);
z.arrow([[288, Y], [352, Y]]);
z.arrow([[498, Y], [562, Y]]);
z.arrow([[724, Y], [761, Y]]);
z.arrow([[881, Y], [918, Y]]);
z.arrow([[1048, Y], [1102, Y]]);

z.box(80, y, 76, H, '描く', S);
z.box(204, y, 76, H, '削る', S);
z.box(360, y, 130, H, '検査', S);
z.box(570, y, 146, H, '文字抜きテスト', { size: 18 });
z.box(769, y, 104, H, '3秒テスト', { size: 18 });
z.box(926, y, 114, H, '事実の校正', { size: 18 });
z.box(1110, y, 90, H, '資料へ', { role: 'main', size: 19 });

// 指摘があれば、直してもう一度。戻りは、まとまりの下の辺から出す
z.L(425, 350, 425, 420);
z.elbow([[805, 350], [805, 420], [118, 420], [118, Y + H / 2 + 8]]);
z.T(300, 446, '指摘があれば直す', { size: 19, anchor: 'middle' });
