// architecture の見本。HTML 側に <svg id="s"> を置き、rough.js と zukai.js の後に読み込む。
document.getElementById('s').setAttribute('aria-label', '振込の構成図。利用者のアプリが銀行のシステムの振込APIを呼び、振込APIが上の不正検知に照会し、下の勘定系に記帳し、外部の通知へ非同期で送る。');
const z = Zukai.create(document.getElementById('s'), { width: 1200, height: 600 }), C = z.C;
z.heading(60, 56, '振込APIが、検知と記帳をつなぐ');
const X = 650, Y = 326;                      // 主役の中心。横の線は呼び出しの流れ、縦の線は主役がつなぐ先
const name = (x, y, s) => z.T(x, y, s, { size: 18, anchor: 'middle' });

// 範囲
z.box(470, 110, 360, 430, '銀行のシステム', { role: 'scope' });

// つながり（実線は同期、破線は非同期）。曲げずに、まっすぐ結ぶ
z.arrow([[162, Y], [252, Y]]);
z.arrow([[328, Y], [557, Y]]);
z.arrow([[X, Y - 46], [X, 228]]);   z.T(X + 18, 254, '照会', { size: 17 });
z.arrow([[X, Y + 46], [X, 424]]);   z.T(X + 18, 398, '記帳', { size: 17 });
z.arrow([[743, Y], [982, Y]], { strokeLineDash: [9, 7] });

// 役割ごとの形：人、実物、主役、処理、データ、外部
z.person(110, Y + 42, { side: true }); name(110, Y + 70, '利用者');
z.phone(290, Y + 46, { s: 1.15 });    name(290, Y + 70, 'アプリ');
z.box(X - 85, Y - 38, 170, 76, '振込API', { role: 'main', size: 20 });
z.box(X - 85, 156, 170, 64, '不正検知');
z.cylinder(X - 75, 432, 150, 90, '勘定系');
z.box(990, Y - 36, 150, 72, '通知', { role: 'ext' });
