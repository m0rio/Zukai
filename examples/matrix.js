// matrix の見本。HTML 側に <svg id="s"> を置き、rough.js と zukai.js の後に読み込む。
document.getElementById('s').setAttribute('aria-label', '役割と、できる操作のマトリクス。列は窓口・審査・管理者・監査、行は振込を見る・保留を解く・しきい値を変える・記録を調べる。振込を見るのは全員、保留を解くのは審査と管理者、しきい値を変えるのは管理者だけ、記録を調べるのは管理者と監査。');
const z = Zukai.create(document.getElementById('s'), { width: 1200, height: 660 }), C = z.C;
z.heading(60, 56, 'しきい値を変えられるのは、管理者だけ');

// 骨組み：列（役割）と行（操作）。注目する行に青
const m = z.matrix(60, 96, 1080, ['窓口', '審査', '管理者', '監査'], ['振込を見る', '保留を解く', 'しきい値を変える', '記録を調べる'],
  { head: 300, top: 176, rowH: 84, indent: 104, hi: 2 });

// 列の見出し：役割を、人と持ち物で見せる。主役は管理者
const B = m.top - 46;
z.person(m.x(0), B, { s: 0.8, side: true, paper: true });                       // 窓口：紙を受け取る
z.person(m.x(1) - 22, B, { s: 0.8, side: true }); z.key(m.x(1) + 46, B - 4, { s: 0.8 });   // 審査：かぎを持つ
z.person(m.x(2), B, { s: 0.8 });                                                // 管理者
z.person(m.x(3) - 18, B, { s: 0.8, side: true }); z.magnifier(m.x(3) + 36, B - 36, { s: 0.9 });   // 監査：調べる

// 行の見出し：操作の相手を、物で見せる
z.doc(96, m.y(0) - 23, 34, 46);
z.key(112, m.y(1) + 17, { s: 0.85 });   // 解く：審査の持つかぎと同じ物
z.gauge(76, m.y(2), 74, { at: 0.66, h: 20 });
z.clipboard(96, m.y(3) - 21, 34, 46);

// 交差：できる所に印。答えの1つだけ黒く大きく
[0, 1, 2, 3].forEach(c => m.dot(0, c));
m.dot(1, 1); m.dot(1, 2);
m.dot(2, 2, { main: true });
m.dot(3, 2); m.dot(3, 3);
