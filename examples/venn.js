// venn の見本。HTML 側に <svg id="s"> を置き、rough.js と zukai.js の後に読み込む。
document.getElementById('s').setAttribute('aria-label', '止まった振込のベン図。左の円は限度額を超えた振込、右の円は不正を疑われた振込。左だけに5件、右だけに3件、2つの円が重なる所に2件あり、重なりの2件を先に見る。円の外に、限度の線を越えた棒と、しきい値を越えた粒の絵がある。');
const z = Zukai.create(document.getElementById('s'), { width: 1200, height: 560 }), C = z.C;
z.heading(60, 56, '先に見るのは、両方に当たった振込2件');
const Y = 320, name = { size: 19, anchor: 'middle' };

// 骨組み：2つの円と、注目する重なり
const v = z.venn(600, Y, 180, 2, { hi: 'ab' });

// 円の名前：何に当たった振込かを、外側に量で添え、細い線で円につなぐ
const lead = { stroke: C.grey, strokeWidth: 1.5, roughness: 0.6 }, edge = Math.sqrt(180 * 180 - 40 * 40);   // 線の高さでの、円の中心から縁までの幅
z.bars(122, Y + 8, [56, 112], { w: 38, gap: 16, over: [1], limit: 86 });        // 限度の線を越えた棒が赤
z.T(168, Y + 44, '限度額を超えた', name);
z.L(244, Y - 40, v.o[0][0] - edge, Y - 40, lead);
z.gauge(968, Y - 40, 164, { at: 0.6, ng: [0.8] });                             // しきい値を越えた粒が赤
z.T(1050, Y + 44, '不正を疑われた', name);
z.L(v.o[1][0] + edge, Y - 40, 956, Y - 40, lead);

// 中身：振込は粒。片方だけに当たった粒は白、両方に当たった粒は黒
const put = (c, pts, o) => pts.forEach(([dx, dy]) => z.O(c[0] + dx, c[1] + dy, 30, Object.assign({ strokeWidth: 2, roughness: 0.7 }, o)));
put(v.a, [[-52, -66], [18, -84], [-70, 8], [4, 2], [-34, 80]], z.solid(C.raised));
put(v.b, [[40, -62], [-12, 16], [56, 54]], z.solid(C.raised));
put(v.ab, [[0, -44], [0, 44]], z.solid(C.ink));
