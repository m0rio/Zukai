// flow を動かす見本（頼まれたときだけ）。HTML 側に <svg id="s"> を置き、rough.js と zukai.js の後に読み込む。
document.getElementById('s').setAttribute('aria-label', 'スマホで入力した振込が、限度額と疑いの2つの関門を通ると実行されて完了し、限度を越えると断られ、疑いがあると保留になる流れ図。');
const z = Zukai.create(document.getElementById('s'), { width: 1200, height: 560 }), C = z.C;
z.heading(60, 56, '実行までに、関門は2つ');
const Y = 290, B = 452, G1 = 336, G2 = 642;       // 流れの高さ・外れた先の高さ・2つの関門の位置
const name = (x, y, s) => z.T(x, y, s, { size: 17, anchor: 'middle' });

// 流れ：はいは右へ、いいえは下へ
const a1 = z.arrow([[136, Y], [230, Y]]);
const a2 = z.arrow([[442, Y], [536, Y]]);   name(489, Y - 24, 'はい');
const a3 = z.arrow([[748, Y], [842, Y]]);   name(795, Y - 24, 'はい');
const a4 = z.arrow([[988, Y], [1080, Y]]);
const n1 = z.arrow([[G1, Y + 58], [G1, B - 34]]);  z.T(G1 + 18, 372, 'いいえ', { size: 17 });
const n2 = z.arrow([[G2, Y + 58], [G2, B - 34]]);  z.T(G2 + 18, 372, 'いいえ', { size: 17 });

// 入口：振込は、スマホで入力する
z.phone(100, Y + 44, { s: 1.1 });  name(100, Y + 70, '入力');

// 関門：同じ役割なので、同じ形にする。上のゲージで、何を見て、どこで分かれるかを見せる
z.diamond(G1, Y, 196, 100, '限度額以内？');
z.gauge(G1 - 85, Y - 108, 170, { at: 0.7, ok: [0.14, 0.36, 0.56], ng: [0.86], label: '限度' });
z.diamond(G2, Y, 196, 100, '疑いなし？');
z.gauge(G2 - 85, Y - 108, 170, { at: 0.7, ok: [0.2, 0.5], ng: [0.86], label: 'しきい値' });

// 行き先：実行が主役。結果は、記号で見せる
z.box(850, Y - 30, 130, 60, '実行', { role: 'main' });
z.mark(1112, Y, 'check', { s: 1.1 });  name(1112, Y + 46, '完了');
z.mark(G1, B, 'cross', { s: 1.1 });    name(G1, B + 46, '断る');
z.mark(G2, B, 'clock', { s: 1.1 });    name(G2, B + 46, '保留');

// 動かす：道は3本。1周ごとに次の道へ替わる（実行まで → 断る → 保留）
z.play([[a1, a2, a3, a4], [a1, n1], [a1, a2, n2]]);
