// loop を動かす見本（頼まれたときだけ）。HTML 側に <svg id="s"> を置き、rough.js と zukai.js の後に読み込む。
document.getElementById('s').setAttribute('aria-label', '検査ゲートで検知し、担当者が虫眼鏡で確かめ、結果をチェックリストに記録し、ルールを直してまた検知に戻る循環図。回るたびに、検知の精度が上がる。');
const z = Zukai.create(document.getElementById('s'), { width: 1000, height: 720 }), C = z.C;
z.heading(60, 56, '人の判断が、次の検知を良くする');

// 骨組み：回る矢印と、段の位置（上から時計回り）
const p = z.ring(500, 390, 300, 215, 4, { pad: 0.38 });
const B = 36;                                   // 段の絵の足元（段の中心から下へ）
const name = (i, s) => z.T(p[i][0], p[i][1] + B + 20, s, { anchor: 'middle' });

// 段：言葉の箱の代わりに、その段で使う物を置く
z.gate(p[0][0], p[0][1] + B, { h: 66 });  z.crate(p[0][0], p[0][1] + B);   name(0, '検知する');
z.person(p[1][0] + 16, p[1][1] + B, { s: 0.85 });                          name(1, '人が確かめる');
z.magnifier(p[1][0] - 36, p[1][1] - 8);
z.clipboard(p[2][0] - 34, p[2][1] + B - 88, 68, 88);                       name(2, '結果を記録する');
z.board(p[3][0] - 60, p[3][1] + B - 84, 120, 84);                          name(3, 'ルールを直す');

// 真ん中：回るたびに良くなる量を、伸びる棒で見せる
z.bars(434, 420, [26, 44, 62], { w: 32, gap: 18, base: true, main: 2 });
z.T(500, 444, '検知の精度', { size: 17, anchor: 'middle' });

// 動かす：印が、段で少し止まりながら回り続ける
p.play();
