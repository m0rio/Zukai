/*! Zukai parts — rough.js の上に載せる手描き風の部品集
 *  使い方: const z = Zukai.create(svg, { width: 1200, height: 630 }); z.person(150, 480);
 *  先に rough.js（4.6.6）を読み込んでおく。色と線の値は SKILL.md 4章と同じ。
 *  絵柄はホワイトボードの手書き：白地に黒、差し色は赤・青・緑、実物は実物の色、公式アイコンは zukai-icons.js。
 *  MIT License — https://github.com/m0rio/Zukai */
(function (g) {
  const NS = 'http://www.w3.org/2000/svg';
  const THEME = {
    // 基本の形：白地に黒。4色ボールペンの赤・青・緑だけを足す
    surface: '#ffffff',  // 地（ホワイトボード）
    raised: '#ffffff',   // 白い面
    sunken: '#ececec',   // 沈んだ面
    ink: '#1a1a1a',      // 黒（線・文字・主役）
    grey: '#7d7d7d',     // 脇役の線・外部・データ
    line: '#c7c7c7',     // 薄い線（紙の上の行）
    blue: '#1d5fd1',     // 青＝注目（新しい側・自動の部分・注目する範囲）
    red: '#d6332a',      // 赤＝注意（問題・NG・危険）
    green: '#1a8f3c',    // 緑＝OK（成功・完了）
    onInk: '#ffffff',    // 黒ベタの上の文字
    // 実物の色（小道具の塗りだけに使う。箱や矢印には使わない）
    gold: '#f2c230',     // 硬貨・かぎ・錠
    light: '#ffe36e',    // 明かり（電球・ランプ）
    glass: '#cfe6f7',    // 画面・レンズ
    water: '#6fb6ea',    // 汗・水
    steel: '#aab3bc',    // 金属（ゲート・留め金・盾）
    steelDark: '#77828d',// 濃い金属（金庫・ローラー）
    body: '#2e2e2e',     // 黒い機器（スマホ・モニタの枠）
    cardboard: '#d2a56b',// 段ボール
    wood: '#b9824f',     // 木（机）
    stone: '#e3dccd',    // 石（銀行）
    kraft: '#f6e8c3',    // 封筒
  };
  // 前の絵柄の名前でも引けるようにする
  Object.assign(THEME, { navy: THEME.ink, onNavy: THEME.onInk, sky: THEME.blue, navySoft: THEME.glass, marker: THEME.light });
  const FONT = "'Yusei Magic','Noto Sans JP','Noto Sans CJK JP',sans-serif";
  // コード（code）用。Yusei Magic の半角の字幅（0x20〜0x7e、1em を 100 として）。マーカーと矢印を文字の端に合わせるために使う
  const ADV = [38, 31, 50, 69, 57, 50, 50, 31, 50, 50, 42, 50, 31, 50, 28, 53, 59, 40, 55, 56, 61, 54, 58, 57, 60, 55, 33, 33, 50, 50, 50, 54,
    83, 58, 59, 63, 62, 54, 54, 64, 65, 40, 58, 59, 54, 71, 64, 66, 58, 67, 58, 57, 54, 60, 56, 71, 60, 60, 60, 50, 50, 50, 50, 50,
    50, 57, 59, 56, 59, 56, 44, 59, 58, 31, 30, 55, 30, 79, 57, 55, 59, 59, 47, 55, 43, 57, 50, 76, 57, 57, 55, 50, 50, 50, 50];
  // コードで太くする語（言語を問わず、よく出るもの。図ごとに keywords で替えられる）
  const KEYWORDS = ('async await function const let var if else return for while do of in new throw try catch finally import from export default '
    + 'class extends switch case break continue yield def elif lambda with as pass raise except func go defer struct interface package '
    + 'fn pub mut impl match public private static void').split(' ');
  // 文字幅の見積もり（全角=1、半角=0.6）
  const tw = (s, size) => [...String(s)].reduce((n, ch) => n + (ch.charCodeAt(0) < 0x2000 ? 0.6 : 1), 0) * size;

  const anims = [], films = [];
  let uid = 0;   // 切り抜き・マスクの id を、ページの中で重ねないための番号
  function create(svg, opt) {
    opt = opt || {};
    const C = Object.assign({}, THEME, opt.colors);
    const rc = rough.svg(svg);
    let seed = opt.seed || 1;
    const beats = []; let beat = null;   // 描き足し（say・film）。文ごとに、その間に描いた物を覚える
    const add = n => (svg.appendChild(n), beat && beat.nodes.push(n), n);
    if (opt.width && opt.height) {
      svg.setAttribute('viewBox', `0 0 ${opt.width} ${opt.height}`);
      if (opt.background !== false) {
        const bg = document.createElementNS(NS, 'rect');
        bg.setAttribute('width', opt.width); bg.setAttribute('height', opt.height); bg.setAttribute('fill', C.surface);
        add(bg);
      }
    }

    // ── 基本の線と面 ──
    const base = o => Object.assign({ roughness: 1.2, bowing: 1, stroke: C.ink, strokeWidth: 2.5, seed: seed++ }, o);
    const hach = (c, gap, o) => Object.assign({ fill: c, fillStyle: 'hachure', hachureGap: gap || 5, fillWeight: 1.5 }, o);
    // 赤（注意）の面は網目にする。赤と緑は明るさが近く、色だけでは見分けにくい人がいる（SKILL.md 4章）
    const mesh = (c, gap, o) => Object.assign({ fill: c, fillStyle: 'cross-hatch', hachureGap: gap || 8, fillWeight: 1.2 }, o);
    const solid = c => ({ fill: c, fillStyle: 'solid' });
    // 機械の検査（scripts/render.mjs）のための目印。見た目は変えない
    const tag = (n, kind, b, label) => {
      n.setAttribute('data-z', kind);
      if (b) n.setAttribute('data-b', b.join(' '));
      if (label != null) n.setAttribute('data-label', label);
      return n;
    };
    const under = c => ({ fill: c || C.raised, fillStyle: 'solid', stroke: 'none', roughness: 0 });
    const L = (a, b, c, d, o) => add(rc.line(a, b, c, d, base(o)));
    const R = (x, y, w, h, o) => add(rc.rectangle(x, y, w, h, base(o)));
    const O = (x, y, d, o) => add(rc.circle(x, y, d, base(o)));
    const P = (d, o) => add(rc.path(d, base(o)));
    const PL = (pts, o) => add(rc.linearPath(pts, base(o)));
    const PG = (pts, o) => add(rc.polygon(pts, base(o)));
    // 白を敷いてから描く四角（後ろの線を透かさない）
    const RH = (x, y, w, h, o) => { add(rc.rectangle(x, y, w, h, under())); return R(x, y, w, h, o); };

    // ── 文字 ──
    const T = (x, y, s, o) => {
      o = o || {};
      const t = document.createElementNS(NS, 'text');
      t.setAttribute('x', x); t.setAttribute('y', y);
      t.setAttribute('font-family', FONT);
      t.setAttribute('font-size', o.size || 18);
      t.setAttribute('fill', o.fill || C.ink);
      t.setAttribute('text-anchor', o.anchor || 'start');
      t.setAttribute('dominant-baseline', 'central');
      if (o.halo) {
        t.setAttribute('paint-order', 'stroke'); t.setAttribute('stroke', o.halo === true ? C.raised : o.halo);
        t.setAttribute('stroke-width', 6); t.setAttribute('stroke-linejoin', 'round');
      }
      t.textContent = s;
      return add(t);
    };
    // 見出し（黒の文字だけ。マーカーは引かない）
    const heading = (x, y, s, o) => {
      o = o || {};
      return T(x, y, s, { size: o.size || 26, anchor: o.anchor, fill: o.fill });
    };
    // 札（白い板に名前）。x, y は中心
    const sign = (x, y, s, o) => {
      o = o || {};
      const size = o.size || 18, w = tw(s, size) + 28, h = size + 18;
      RH(x - w / 2, y - h / 2, w, h, Object.assign(solid(C.raised), { strokeWidth: 2 }));
      return T(x, y + 1, s, { size, anchor: 'middle' });
    };
    // 矢印。pts は通過点（2点なら直線、3点以上は曲線）。頭は最後の2点の向き
    const tip = (pts, head, o) => {
      const [ax, ay] = pts[pts.length - 2], [bx, by] = pts[pts.length - 1];
      const a = Math.atan2(by - ay, bx - ax);
      for (const d of [0.5, -0.5]) {
        L(bx, by, bx - head * Math.cos(a + d), by - head * Math.sin(a + d), Object.assign({}, o, { roughness: 0.8, strokeLineDash: undefined }));
      }
    };
    const arrow = (pts, o) => {
      o = Object.assign({ strokeWidth: 2.5 }, o);
      const head = o.head || 13; delete o.head;
      tag(pts.length === 2 ? L(pts[0][0], pts[0][1], pts[1][0], pts[1][1], o) : add(rc.curve(pts, base(o))), 'arrow');
      tip(pts, head, o);
      return pts;
    };
    // 折れ線の矢印。pts の点を直線でつなぐ（直角に曲げる経路に使う）
    const elbow = (pts, o) => {
      o = Object.assign({ strokeWidth: 2.5 }, o);
      const head = o.head || 12; delete o.head;
      tag(PL(pts, o), 'arrow');
      tip(pts, head, o);
      return pts;
    };
    const ground = (x1, x2, y, o) => L(x1, y, x2, y, Object.assign({ stroke: C.grey, strokeWidth: 2 }, o));

    // ── 描くための小さな道具（人・小道具・アイコンで使う）──
    // 線の端と角を丸くする（手足・取っ手・記号）
    const cap = n => (n.setAttribute('stroke-linecap', 'round'), n.setAttribute('stroke-linejoin', 'round'), n);
    // 角の丸い四角のパス
    const rrd = (x, y, w, h, r) => `M ${x + r} ${y} h ${w - 2 * r} q ${r} 0 ${r} ${r} v ${h - 2 * r} q 0 ${r} ${-r} ${r} h ${-(w - 2 * r)} q ${-r} 0 ${-r} ${-r} v ${-(h - 2 * r)} q 0 ${-r} ${r} ${-r} Z`;
    // 白を敷いてから描くパス・多角形・角の丸い四角（後ろの線を透かさない）
    const PH = (d, o) => { add(rc.path(d, under())); return P(d, o); };
    const GH = (pts, o) => { add(rc.polygon(pts, under())); return PG(pts, o); };
    const RR = (x, y, w, h, r, o) => PH(rrd(x, y, w, h, r), o);
    // 細部の線と、塗った点
    const fine = o => Object.assign({ strokeWidth: 2, roughness: 0.7 }, o);
    const blob = (x, y, d, col) => O(x, y, d, { stroke: col || C.ink, strokeWidth: 1, roughness: 0.4, fill: col || C.ink, fillStyle: 'solid' });

    // ── 人とエージェント ──
    // 人（胸像・顔なし）。頭と肩を離して描く。x: 中心、b: 足元の線、{ s: 倍率, side: 脇役, sweat: 汗, paper: 紙を持つ }
    const person = (x, b, o) => {
      o = o || {}; const s = o.s || 1, X = d => x + d * s, Y = d => b - d * s, col = o.side ? C.grey : C.ink;
      // 肩から下。えりのくぼみを入れる
      const d = `M ${X(-36)} ${b} C ${X(-36)} ${Y(30)}, ${X(-30)} ${Y(50)}, ${X(-12)} ${Y(56)} Q ${x} ${Y(47)} ${X(12)} ${Y(56)} C ${X(30)} ${Y(50)}, ${X(36)} ${Y(30)}, ${X(36)} ${b} Z`;
      add(rc.path(d, under(C.surface)));
      P(d, Object.assign(hach(col, o.side ? 5 : 4, { hachureAngle: -50 }), { stroke: col }));
      add(rc.ellipse(x, Y(86), 44 * s, 48 * s, base(Object.assign(solid(C.raised), { stroke: col }))));
      if (o.sweat) {
        const drop = (dx, dy, k) => P(`M ${dx} ${dy} q ${5 * k} ${9 * k} 0 ${14 * k} q ${-5 * k} ${-5 * k} 0 ${-14 * k} Z`,
          { strokeWidth: 1.2, roughness: 0.6, fill: C.water, fillStyle: 'solid' });
        drop(X(33), Y(112), s); drop(X(42), Y(96), s * 0.85);
      }
      if (o.paper) {
        RH(X(-48), Y(58), 22 * s, 28 * s, Object.assign(solid(C.raised), { strokeWidth: 2 }));
        for (const dy of [49, 42]) L(X(-43), Y(dy), X(-31), Y(dy), { stroke: C.grey, strokeWidth: 1.5, roughness: 0.5 });
      }
    };
    // 動く人（全身・顔なし）。動作を文字でなくポーズで見せる。x: 中心、b: 足元、
    // { s: 倍率, side: 脇役, dir: 向き（1 右 / -1 左）, pose: 'stand' 立つ / 'walk' 歩く / 'run' 走る / 'give' 渡す / 'carry' 運ぶ / 'push' 押す / 'point' 指す / 'wait' 待つ / 'lost' 迷う }
    // → { hand: 前の手の先, hold: 持ち物の底の中心（crate などの x, b に渡す）, over: 頭の上（mark を置く） }
    const figure = (x, b, o) => {
      o = o || {}; const s = o.s || 1, d = o.dir === -1 ? -1 : 1, pose = o.pose || 'stand', col = o.side ? C.grey : C.ink;
      const ln = { stroke: col, strokeWidth: 4.5 * Math.max(0.8, s), roughness: 0.7 };
      const pt = (dx, dy) => [x + d * dx * s, b - dy * s];
      const limb = (...ps) => cap(PL(ps.map(p => pt(p[0], p[1])), ln));
      const walk = pose === 'walk' || pose === 'carry' || pose === 'push', run = pose === 'run';
      // 脚。先に足を付ける（つま先は進む向き）
      if (run) { limb([-5, 46], [-20, 30], [-34, 11], [-42, 6]); limb([5, 46], [24, 30], [22, 2], [31, 2]); }
      else if (walk) { limb([-5, 46], [-17, 2], [-9, 2]); limb([5, 46], [16, 2], [24, 2]); }
      else { limb([-6, 46], [-9, 2], [-2, 2]); limb([6, 46], [9, 2], [16, 2]); }
      // 腕（後ろの腕 → 胴 → 前の腕の順に描き、前の腕を胴の手前に出す）
      const arms = {
        stand: [[[-13, 80], [-19, 62], [-17, 46]], [[13, 80], [19, 62], [17, 46]]],
        walk: [[[-13, 80], [-24, 64], [-20, 50]], [[13, 80], [22, 66], [28, 54]]],
        run: [[[-13, 80], [-30, 74], [-36, 58]], [[13, 80], [30, 68], [40, 82]]],
        give: [[[-13, 80], [-19, 62], [-17, 46]], [[13, 80], [28, 70], [46, 72]]],
        carry: [[[-13, 80], [6, 62], [30, 58]], [[13, 80], [24, 62], [40, 58]]],
        push: [[[-13, 80], [14, 76], [40, 78]], [[13, 80], [28, 70], [42, 70]]],
        point: [[[-13, 80], [-19, 62], [-17, 46]], [[13, 80], [28, 92], [46, 110]]],
        wait: [[[-13, 80], [-30, 64], [-13, 50]], [[13, 80], [30, 64], [13, 50]]],
        lost: [[[-13, 80], [-19, 62], [-17, 46]], [[13, 80], [32, 86], [17, 108]]],
      }[pose] || [];
      if (arms[0]) limb(...arms[0]);
      // 胴。肩を丸め、腰を少し絞る
      const X = v => x + v * s, Y = v => b - v * s;
      const body = `M ${X(-15)} ${Y(83)} Q ${x} ${Y(88)} ${X(15)} ${Y(83)} L ${X(12)} ${Y(46)} Q ${x} ${Y(42)} ${X(-12)} ${Y(46)} Z`;
      add(rc.path(body, under(C.surface)));
      P(body, Object.assign(hach(col, o.side ? 5 : 4, { hachureAngle: -50 }), { stroke: col }));
      if (arms[1]) limb(...arms[1]);
      O(x, Y(105), 30 * s, Object.assign(solid(C.raised), { stroke: col }));
      const last = arms[1] ? arms[1][2] : [17, 46];
      return { hand: pt(last[0], last[1]), hold: pt(pose === 'carry' ? 48 : last[0] + 16, pose === 'carry' ? 56 : last[1] - 2), over: [x, b - 146 * s] };
    };
    // エージェント（ロボット。目は点だけ）。x: 中心、b: 足元、{ s: 倍率, off: 止まっている（灰色になり、目を閉じ、腕を下ろす） }
    const robot = (x, b, o) => {
      o = o || {}; const s = o.s || 1, X = d => x + d * s, Y = d => b - d * s, col = o.off ? C.grey : C.ink, k = Math.max(0.8, s);
      const ln = w => ({ stroke: col, strokeWidth: w * k, roughness: 0.6 });
      // 脚と足
      for (const dx of [-8, 8]) { cap(L(X(dx), Y(14), X(dx), Y(3), ln(3))); cap(L(X(dx - 5), Y(2), X(dx + 5), Y(2), ln(4))); }
      // 腕。動いているときは開き、止まっているときは下ろす
      for (const m of [-1, 1]) {
        const hx = X(m * (o.off ? 22 : 27)), hy = Y(o.off ? 20 : 26);
        cap(PL([[X(m * 17), Y(40)], [X(m * 23), Y(36)], [hx, hy]], ln(3)));
        O(hx, hy, 7 * s, { stroke: col, strokeWidth: 1.5, roughness: 0.5, fill: C.raised, fillStyle: 'solid' });
      }
      // 胴と、胸の窓
      RR(X(-17), Y(48), 34 * s, 34 * s, 5 * s, Object.assign(hach(col, 5, { hachureAngle: 60 }), { stroke: col }));
      RH(X(-9), Y(41), 18 * s, 11 * s, { stroke: col, strokeWidth: 1.5, roughness: 0.5, fill: C.raised, fillStyle: 'solid' });
      L(X(-5), Y(35.5), X(o.off ? -1 : 5), Y(35.5), { stroke: col, strokeWidth: 2, roughness: 0.4 });
      // 首・頭・耳・アンテナ
      L(x, Y(48), x, Y(52), ln(3));
      for (const m of [-1, 1]) cap(L(X(m * 18.5), Y(68), X(m * 18.5), Y(60), ln(4)));
      L(x, Y(76), x, Y(85), ln(2));
      blob(x, Y(88), 7 * s, col);
      RR(X(-16), Y(76), 32 * s, 24 * s, 6 * s, Object.assign(solid(C.raised), { stroke: col }));
      for (const dx of [-6.5, 6.5]) {
        if (o.off) L(X(dx - 3), Y(64), X(dx + 3), Y(64), { stroke: col, strokeWidth: 2, roughness: 0.4 });
        else blob(X(dx), Y(64), 5.5 * s);
      }
    };

    // ── 小道具 ──
    // 流れてくる箱（段ボール。ふたの合わせ目とテープ）。x: 中心、b: 底
    const crate = (x, b, o) => {
      const n = RH(x - 13, b - 23, 26, 23, Object.assign(solid(C.cardboard), { strokeWidth: 2 }, o));
      L(x - 12, b - 16, x + 12, b - 16, { strokeWidth: 1.2, roughness: 0.5 });
      R(x - 3.5, b - 22, 7, 10, { strokeWidth: 1, roughness: 0.4, fill: C.kraft, fillStyle: 'solid' });
      return n;
    };
    // ベルトコンベア。帯の中にローラーが並ぶ。y: ベルトの上面（物はここに立たせる）
    const conveyor = (x1, x2, y) => {
      const h = 18, w = x2 - x1;
      RR(x1, y, w, h, h / 2, solid(C.steel));
      const n = Math.max(2, Math.round(w / 52));
      for (let i = 0; i <= n; i++) O(x1 + h / 2 + i * ((w - h) / n), y + h / 2, 9, { strokeWidth: 1.5, roughness: 0.5, fill: C.steelDark, fillStyle: 'solid' });
    };
    // 作業キュー（積んだ作業の札）。x: 左、b: 底、n: 段数
    const queue = (x, b, n) => {
      for (let i = 0; i < (n || 4); i++) {
        const y = b - (i + 1) * 20;
        RH(x, y, 46, 20, Object.assign(solid(C.raised), { strokeWidth: 2 }));
        R(x + 6, y + 6, 8, 8, { strokeWidth: 1, roughness: 0.5, fill: C.cardboard, fillStyle: 'solid' });
        L(x + 20, y + 10, x + 39, y + 10, { stroke: C.grey, strokeWidth: 2, roughness: 0.6 });
      }
    };
    // 書類の山。x: 左、b: 底、n: 枚数、{ w, h, label, labelAt: [段] }
    const stack = (x, b, n, o) => {
      o = o || {}; const w = o.w || 104, h = o.h || 19;
      for (let i = 0; i < n; i++) {
        const dx = (i % 2 ? 8 : 0) + ((i * 7) % 5) - 2, y = b - (i + 1) * h;
        RH(x + dx, y, w, h, Object.assign(solid(C.raised), { strokeWidth: 2 }));
        if (o.labelAt && o.labelAt.includes(i)) T(x + dx + 22, y + h / 2 + 1, o.label, { size: 15, fill: C.grey });
        else L(x + dx + 10, y + h / 2, x + dx + w * (i % 3 ? 0.42 : 0.6), y + h / 2, { stroke: C.line, strokeWidth: 2, roughness: 0.6 });
      }
    };
    // 机。天板と、木の脚。y: 天板
    const desk = (x1, x2, y) => {
      for (const lx of [x1 + 14, x2 - 22]) RH(lx, y + 9, 8, 49, Object.assign(solid(C.wood), { strokeWidth: 2 }));
      RH(x1, y, x2 - x1, 10, Object.assign(solid(C.wood), { strokeWidth: 2 }));
    };
    // モニタ。b: 置く面
    const monitor = (x, y, w, h, b) => {
      const cx = x + w / 2;
      GH([[cx - 7, y + h - 2], [cx + 7, y + h - 2], [cx + 10, b - 5], [cx - 10, b - 5]], Object.assign(solid(C.steelDark), { strokeWidth: 2 }));
      RR(cx - 28, b - 6, 56, 6, 2, Object.assign(solid(C.steelDark), { strokeWidth: 2 }));
      RR(x, y, w, h, 5, solid(C.body));
      R(x + 6, y + 6, w - 12, h - 13, { stroke: 'none', roughness: 0.5, fill: C.raised, fillStyle: 'solid' });
      const ln = (a, c, yy, col, sw) => L(x + a, y + yy, x + c, y + yy, { stroke: col, strokeWidth: sw, roughness: 0.8 });
      ln(16, w * 0.52, h * 0.26, C.ink, 3); ln(16, w - 18, h * 0.44, C.grey, 2); ln(16, w * 0.7, h * 0.59, C.grey, 2); ln(16, w * 0.5, h * 0.74, C.grey, 2);
    };
    // 検査ゲート。柱と、合否の灯りが付いた看板。x: 中心、b: 足元、{ w, h, closed: 閉じている }
    const gate = (x, b, o) => {
      o = o || {}; const w = o.w || 64, h = o.h || 112;
      for (const m of [-1, 1]) RH(x + m * w / 2 - 4, b - h, 8, h, Object.assign(solid(C.steel), { strokeWidth: 2, roughness: 0.5, bowing: 0.3 }));
      if (o.closed) for (const k of [0.3, 0.62]) RH(x - w / 2 + 4, b - h * k - 4, w - 8, 8, Object.assign(solid(C.steelDark), { strokeWidth: 2, roughness: 0.5, bowing: 0.3 }));
      RR(x - w / 2 - 8, b - h - 28, w + 16, 28, 4, solid(C.steel));
      O(x, b - h - 14, 21, { strokeWidth: 1.5, roughness: 0.5, fill: C.raised, fillStyle: 'solid' });
      if (o.closed) {
        const c = { stroke: C.red, strokeWidth: 3, roughness: 0.5 };
        cap(L(x - 5, b - h - 19, x + 5, b - h - 9, c)); cap(L(x + 5, b - h - 19, x - 5, b - h - 9, c));
      } else cap(PL([[x - 6, b - h - 14], [x - 1.5, b - h - 9.5], [x + 6.5, b - h - 19]], { stroke: C.green, strokeWidth: 3, roughness: 0.5 }));
    };
    // 設計ボード（方眼に、箱と線で描いた案）
    const board = (x, y, w, h) => {
      RH(x, y, w, h, solid(C.raised));
      for (const k of [1, 2, 3]) L(x + (w * k) / 4, y + 3, x + (w * k) / 4, y + h - 3, { stroke: C.glass, strokeWidth: 1.5, roughness: 0.5 });
      for (const k of [1, 2]) L(x + 3, y + (h * k) / 3, x + w - 3, y + (h * k) / 3, { stroke: C.glass, strokeWidth: 1.5, roughness: 0.5 });
      const bw = w * 0.22, bh = h * 0.24, ax = x + w * 0.1, ay = y + h * 0.38, rx = x + w * 0.68, mx = x + w * 0.5;
      PL([[ax + bw, ay + bh / 2], [mx, ay + bh / 2], [mx, y + h * 0.28], [rx, y + h * 0.28]], fine());
      PL([[mx, ay + bh / 2], [mx, y + h * 0.72], [rx, y + h * 0.72]], fine());
      RH(ax, ay, bw, bh, fine(solid(C.ink)));
      for (const k of [0.16, 0.6]) RH(rx, y + h * k, bw, bh, fine(solid(C.raised)));
    };
    // 書類（1枚。角を折る）。{ lines: 行数 }
    const doc = (x, y, w, h, o) => {
      o = o || {}; const n = o.lines || 3, f = Math.min(w, h) * 0.24, sw = Math.min(2.5, Math.max(1.5, w / 22));
      GH([[x, y], [x + w - f, y], [x + w, y + f], [x + w, y + h], [x, y + h]], Object.assign(solid(C.raised), { strokeWidth: sw }));
      PL([[x + w - f, y], [x + w - f, y + f], [x + w, y + f]], { strokeWidth: Math.max(1.2, sw - 0.8), roughness: 0.5 });
      for (let i = 0; i < n; i++) {
        const yy = y + h * (0.3 + (0.48 / Math.max(1, n - 1)) * i);
        L(x + w * 0.18, yy, x + w * (i === 0 ? 0.56 : i === n - 1 ? 0.62 : 0.82), yy, { stroke: i === 0 ? C.ink : C.grey, strokeWidth: Math.min(2, sw), roughness: 0.8 });
      }
    };
    // チェックリスト（板に留めた紙）。{ rows: 行数 }
    const clipboard = (x, y, w, h, o) => {
      o = o || {}; const n = o.rows || 3;
      RR(x, y, w, h, 4, solid(C.wood));
      R(x + 5, y + 9, w - 10, h - 14, { strokeWidth: 1.5, roughness: 0.6, fill: C.raised, fillStyle: 'solid' });
      RR(x + w * 0.3, y - 7, w * 0.4, 15, 3, Object.assign(solid(C.steel), { strokeWidth: 2, roughness: 0.8 }));
      for (let i = 0; i < n; i++) {
        const yy = y + h * (0.34 + (0.46 / Math.max(1, n - 1)) * i);
        cap(PL([[x + w * 0.2, yy], [x + w * 0.26, yy + 5], [x + w * 0.37, yy - 7]], { strokeWidth: 2.5, roughness: 0.6 }));
        L(x + w * 0.48, yy, x + w * 0.8, yy, { stroke: C.grey, strokeWidth: 2, roughness: 0.8 });
      }
    };
    // 鍵（南京錠）。x: 中心、b: 底
    const lock = (x, b, o) => {
      o = o || {}; const s = o.s || 1;
      P(`M ${x - 9 * s} ${b - 22 * s} v ${-9 * s} a ${9 * s} ${9 * s} 0 0 1 ${18 * s} 0 v ${9 * s}`, { strokeWidth: 3.5 * Math.max(0.8, s), roughness: 0.7 });
      RR(x - 16 * s, b - 24 * s, 32 * s, 24 * s, 4 * s, solid(C.gold));
      blob(x, b - 14 * s, 6 * s);
      cap(L(x, b - 14 * s, x, b - 7 * s, { strokeWidth: 2.5 * Math.max(0.8, s), roughness: 0.4 }));
    };
    // 虫眼鏡。太いふちと、にぎり。x, y: レンズの中心
    const magnifier = (x, y, o) => {
      o = o || {}; const s = o.s || 1, k = Math.min(1.4, Math.max(0.8, s));
      L(x + 11 * s, y + 11 * s, x + 19 * s, y + 19 * s, { strokeWidth: 3 * k, roughness: 0.6 });
      cap(L(x + 18 * s, y + 18 * s, x + 31 * s, y + 31 * s, { strokeWidth: 6.5 * k, roughness: 0.6 }));
      O(x, y, 34 * s, Object.assign(solid(C.glass), { strokeWidth: 3.5 * k }));
    };
    // 吊り照明。x: 中心、y: 天井、{ on: 点灯, floor: 明かりが届く y, spread: 明かりの半幅 }
    const lamp = (x, y, o) => {
      o = o || {}; const drop = o.drop || 30, t = y + drop;
      if (o.on && o.floor) {
        const sp = o.spread || 70;
        PG([[x - 18, t + 20], [x + 18, t + 20], [x + sp, o.floor], [x - sp, o.floor]],
          { stroke: 'none', fill: C.light, fillStyle: 'hachure', hachureGap: 6, fillWeight: 2.5, hachureAngle: -60 });
      }
      L(x, y, x, t, { strokeWidth: 2 });
      O(x, t + 19, 13, { strokeWidth: 1.5, roughness: 0.5, fill: o.on ? C.light : C.raised, fillStyle: 'solid' });
      PH(`M ${x - 23} ${t + 18} C ${x - 23} ${t + 7}, ${x - 13} ${t}, ${x - 5} ${t} L ${x + 5} ${t} C ${x + 13} ${t}, ${x + 23} ${t + 7}, ${x + 23} ${t + 18} Z`,
        o.on ? solid(C.body) : Object.assign(solid(C.raised), { strokeWidth: 2 }));
    };
    // 棒グラフ。x: 左、b: 底、vals: 高さ（px）、{ w, gap, main: 主役の番号, labels: [上の数字], over: [赤くする番号], limit: 限度の線の高さ（px）, limitLabel: 線の名前, base: 底の線を引く }
    const bars = (x, b, vals, o) => {
      o = o || {}; const w = o.w || 30, gap = o.gap == null ? 10 : o.gap, span = vals.length * (w + gap) - gap;
      if (o.base) L(x - 12, b, x + span + 12, b, { strokeWidth: 2 });
      vals.forEach((v, i) => {
        const bx = x + i * (w + gap), over = o.over && o.over.includes(i);
        RH(bx, b - v, w, v, over ? Object.assign(mesh(C.red, 7), { stroke: C.red }) : i === o.main ? hach(C.ink, 3.5) : Object.assign(hach(C.grey, 5), { stroke: C.grey }));
        if (o.labels) T(bx + w / 2, b - v - 14, o.labels[i], { size: o.size || 16, anchor: 'middle' });
      });
      if (o.limit) {
        L(x - 18, b - o.limit, x + span + 18, b - o.limit, { strokeWidth: 2, strokeLineDash: [7, 6], roughness: 0.6 });
        if (o.limitLabel) T(x - 14, b - o.limit - 18, o.limitLabel, { size: 15, fill: C.grey });
      }
    };

    // ── 記号と、物のアイコン ──
    // 状態の記号。x, y: 中心、kind: check / cross / alert / clock / info / question、{ s: 倍率 }
    const mark = (x, y, kind, o) => {
      o = o || {}; const s = o.s || 1;
      const col = o.color || { check: C.green, cross: C.red, alert: C.red, info: C.blue }[kind] || C.ink;
      const w = { stroke: col, strokeWidth: 3.5 * Math.max(0.8, s), roughness: 0.6 };
      const pt = (dx, dy) => blob(x + dx * s, y + dy * s, 5.5 * s, col);
      if (kind === 'alert') {
        const tri = [[x, y - 24 * s], [x + 26 * s, y + 19 * s], [x - 26 * s, y + 19 * s]];
        add(rc.polygon(tri, under())); cap(PG(tri, { stroke: col, roughness: 0.8 }));
        cap(L(x, y - 9 * s, x, y + 4 * s, w)); pt(0, 12);
        return;
      }
      add(rc.circle(x, y, 44 * s, under())); O(x, y, 44 * s, { stroke: col, roughness: 0.9 });
      if (kind === 'check') cap(PL([[x - 10 * s, y + 1 * s], [x - 3 * s, y + 9 * s], [x + 11 * s, y - 9 * s]], w));
      else if (kind === 'cross') { cap(L(x - 8.5 * s, y - 8.5 * s, x + 8.5 * s, y + 8.5 * s, w)); cap(L(x + 8.5 * s, y - 8.5 * s, x - 8.5 * s, y + 8.5 * s, w)); }
      else if (kind === 'clock') {
        for (let i = 0; i < 4; i++) { const a = (Math.PI / 2) * i; L(x + 15 * s * Math.cos(a), y + 15 * s * Math.sin(a), x + 18.5 * s * Math.cos(a), y + 18.5 * s * Math.sin(a), { stroke: col, strokeWidth: 1.5, roughness: 0.3 }); }
        cap(PL([[x, y - 12 * s], [x, y], [x + 8 * s, y + 5 * s]], Object.assign({}, w, { strokeWidth: 3 * Math.max(0.8, s) })));
      }
      else if (kind === 'info') { pt(0, -10); cap(L(x, y - 2 * s, x, y + 11 * s, w)); }
      else if (kind === 'question') {
        cap(P(`M ${x - 7 * s} ${y - 6 * s} q 0 ${-8 * s} ${7 * s} ${-8 * s} q ${8 * s} 0 ${8 * s} ${7 * s} q 0 ${5 * s} ${-8 * s} ${9 * s} v ${3 * s}`, w));
        pt(0, 12);
      }
    };
    // 雲（外のサービス）。x: 中心、b: 底
    const cloud = (x, b, o) => {
      o = o || {}; const s = o.s || 1;
      const d = `M ${x - 31 * s} ${b} h ${60 * s} a ${15 * s} ${15 * s} 0 0 0 ${3 * s} ${-30 * s} a ${21 * s} ${21 * s} 0 0 0 ${-38 * s} ${-11 * s} a ${14 * s} ${14 * s} 0 0 0 ${-23 * s} ${13 * s} a ${14 * s} ${14 * s} 0 0 0 ${-2 * s} ${28 * s} Z`;
      add(rc.path(d, under())); P(d, { roughness: 0.8 });
    };
    // 銀行。三角の屋根・4本の柱・2段の階段。x: 中心、b: 底
    const bank = (x, b, o) => {
      o = o || {}; const s = o.s || 1, st = Object.assign(solid(C.stone), { strokeWidth: 2 });
      for (const dx of [-27, -9, 9, 27]) RH(x + (dx - 4.5) * s, b - 47 * s, 9 * s, 34 * s, st);
      RH(x - 36 * s, b - 14 * s, 72 * s, 7 * s, st);
      RH(x - 42 * s, b - 7 * s, 84 * s, 7 * s, st);
      RH(x - 37 * s, b - 53 * s, 74 * s, 7 * s, st);
      GH([[x - 41 * s, b - 53 * s], [x, b - 77 * s], [x + 41 * s, b - 53 * s]], Object.assign(solid(C.stone), { roughness: 0.8 }));
      O(x, b - 61.5 * s, 8 * s, { strokeWidth: 1.5, roughness: 0.5 });
    };
    // 硬貨（お金）。x: 中心、b: 底
    const coin = (x, b, o) => {
      o = o || {}; const s = o.s || 1, y = b - 28 * s, w = { strokeWidth: 2.5 * Math.max(0.8, s), roughness: 0.5 };
      O(x, y, 56 * s, Object.assign(solid(C.gold), { roughness: 0.9 }));
      O(x, y, 43 * s, { strokeWidth: 1.5, roughness: 0.6 });
      cap(PL([[x - 8 * s, y - 12 * s], [x, y - 1 * s], [x + 8 * s, y - 12 * s]], w)); cap(L(x, y - 1 * s, x, y + 13 * s, w));
      cap(L(x - 7 * s, y + 1 * s, x + 7 * s, y + 1 * s, w)); cap(L(x - 7 * s, y + 7 * s, x + 7 * s, y + 7 * s, w));
    };
    // 封筒（メール・通知）。x: 中心、b: 底
    const mail = (x, b, o) => {
      o = o || {}; const s = o.s || 1;
      RH(x - 36 * s, b - 50 * s, 72 * s, 50 * s, solid(C.kraft));
      for (const m of [-1, 1]) L(x + m * 35 * s, b - 1 * s, x + m * 6 * s, b - 26 * s, { strokeWidth: 1.5, roughness: 0.6 });
      GH([[x - 36 * s, b - 50 * s], [x, b - 20 * s], [x + 36 * s, b - 50 * s]], Object.assign(solid(C.kraft), { strokeWidth: 2, roughness: 0.8 }));
    };
    // カレンダー（日付・期限）。x: 中心、b: 底
    const calendar = (x, b, o) => {
      o = o || {}; const s = o.s || 1;
      RH(x - 31 * s, b - 60 * s, 62 * s, 60 * s, solid(C.raised));
      RH(x - 31 * s, b - 60 * s, 62 * s, 16 * s, Object.assign(solid(C.red), { roughness: 0.8 }));
      for (const dx of [-15, 15]) cap(L(x + dx * s, b - 67 * s, x + dx * s, b - 55 * s, { strokeWidth: 3.5 * Math.max(0.8, s), roughness: 0.4 }));
      for (let r = 0; r < 2; r++) for (let c = 0; c < 4; c++) {
        const due = r === 1 && c === 2;
        R(x + (-24 + c * 13) * s, b + (-37 + r * 16) * s, 9 * s, 9 * s, { strokeWidth: 1, roughness: 0.5, stroke: due ? C.red : C.grey, fill: due ? C.red : C.sunken, fillStyle: 'solid' });
      }
    };
    // かぎ（認証・権限）。x: 中心、b: 底
    const key = (x, b, o) => {
      o = o || {}; const s = o.s || 1, y = b - 20 * s, p = (dx, dy) => [x + dx * s, y + dy * s];
      PG([p(-8, -3.5), p(38, -3.5), p(38, 15), p(31.5, 15), p(31.5, 3.5), p(27, 3.5), p(27, 11), p(20.5, 11), p(20.5, 3.5), p(-8, 3.5)],
        Object.assign(solid(C.gold), { strokeWidth: 2, roughness: 0.6 }));
      O(x - 22 * s, y, 33 * s, Object.assign(solid(C.gold), { roughness: 0.8 }));
      O(x - 25 * s, y, 11 * s, { strokeWidth: 1.5, roughness: 0.5, fill: C.raised, fillStyle: 'solid' });
    };
    // 盾（守る）。x: 中心、b: 底
    const shield = (x, b, o) => {
      o = o || {}; const s = o.s || 1;
      const d = k => { const X = v => x + v * k * s, Y = v => b - 36 * s - (v - 36) * k * s; return `M ${X(0)} ${Y(0)} C ${X(-22)} ${Y(10)}, ${X(-30)} ${Y(28)}, ${X(-30)} ${Y(58)} L ${X(0)} ${Y(70)} L ${X(30)} ${Y(58)} C ${X(30)} ${Y(28)}, ${X(22)} ${Y(10)}, ${X(0)} ${Y(0)} Z`; };
      P(d(1), Object.assign(solid(C.steel), { roughness: 0.8 }));
      P(d(0.78), { strokeWidth: 1.5, roughness: 0.6 });
      cap(PL([[x - 10 * s, b - 37 * s], [x - 3 * s, b - 29 * s], [x + 11 * s, b - 47 * s]], { strokeWidth: 3.5 * Math.max(0.8, s), roughness: 0.6 }));
    };
    // 虫（不具合。てんとう虫）。x: 中心、b: 底
    const bug = (x, b, o) => {
      o = o || {}; const s = o.s || 1, y = b - 26 * s, w = { strokeWidth: 2, roughness: 0.6 };
      for (const k of [-1, 1]) {
        [[-13, -12], [0, 2], [12, 14]].forEach(([dy, ey]) => cap(PL([[x + k * 14 * s, y + dy * s], [x + k * 25 * s, y + (dy + ey) / 2 * s - 3 * s], [x + k * 32 * s, y + (dy + ey) * s - dy * 0.2 * s]], w)));
        cap(P(`M ${x + k * 5 * s} ${b - 60 * s} q ${k * 2 * s} ${-9 * s} ${k * 10 * s} ${-12 * s}`, w));
      }
      O(x, b - 54 * s, 21 * s, Object.assign(solid(C.body), { roughness: 0.8 }));
      add(rc.ellipse(x, y, 38 * s, 48 * s, base(solid(C.red)))); L(x, y - 23 * s, x, y + 23 * s, w);
      for (const k of [-1, 1]) [[9, -11], [10, 3], [7, 15]].forEach(([dx, dy]) => blob(x + k * dx * s, y + dy * s, 6.5 * s));
    };
    // 旗（目標・節目）。風になびく。x: 竿の位置、b: 底
    const flag = (x, b, o) => {
      o = o || {}; const s = o.s || 1, X = v => x + v * s, Y = v => b - v * s;
      P(`M ${x} ${Y(74)} C ${X(16)} ${Y(83)}, ${X(30)} ${Y(65)}, ${X(50)} ${Y(72)} L ${X(50)} ${Y(46)} C ${X(30)} ${Y(39)}, ${X(16)} ${Y(57)}, ${x} ${Y(48)} Z`, Object.assign(solid(C.red), { roughness: 0.8 }));
      cap(L(x, b, x, Y(78), { strokeWidth: 3.5 * Math.max(0.8, s), roughness: 0.5 }));
      blob(x, Y(80), 7 * s);
      cap(L(X(-9), b - 1, X(9), b - 1, { strokeWidth: 4 * Math.max(0.8, s), roughness: 0.5 }));
    };
    // 電球（気づき・案）。光の線が出る。x: 中心、b: 底
    const bulb = (x, b, o) => {
      o = o || {}; const s = o.s || 1, X = v => x + v * s, Y = v => b - v * s;
      for (const a of [-90, -130, -50, -170, -10]) {
        const r = (a * Math.PI) / 180;
        cap(L(X(27 * Math.cos(r)), Y(47) + 27 * s * Math.sin(r), X(35 * Math.cos(r)), Y(47) + 35 * s * Math.sin(r), { strokeWidth: 2, roughness: 0.5 }));
      }
      P(`M ${X(-9)} ${Y(23)} C ${X(-9)} ${Y(30)}, ${X(-21)} ${Y(34)}, ${X(-21)} ${Y(47)} A ${21 * s} ${21 * s} 0 0 1 ${X(21)} ${Y(47)} C ${X(21)} ${Y(34)}, ${X(9)} ${Y(30)}, ${X(9)} ${Y(23)} Z`, Object.assign(solid(C.light), { roughness: 0.8 }));
      P(`M ${X(-4)} ${Y(24)} L ${X(-7)} ${Y(40)} Q ${x} ${Y(50)} ${X(7)} ${Y(40)} L ${X(4)} ${Y(24)}`, { strokeWidth: 1.5, roughness: 0.5 });
      RR(X(-10), Y(24), 20 * s, 15 * s, 2 * s, Object.assign(solid(C.steel), { strokeWidth: 2, roughness: 0.7 }));
      for (const dy of [19, 14]) L(X(-10), Y(dy), X(10), Y(dy - 1.5), { strokeWidth: 1.5, roughness: 0.5 });
      cap(L(X(-5), Y(5), X(5), Y(5), { strokeWidth: 4 * Math.max(0.8, s), roughness: 0.4 }));
    };

    // ── 見えない性質を見せる部品（速さ・昼と夜・釣り合い・1本道・置き場）──
    // 動きの線（速さ）。x, y: 動く物の後ろの端、{ dir: 進む向き（1 右 / -1 左）, n: 本数（多いほど速い）, len }
    const motion = (x, y, o) => {
      o = o || {}; const d = o.dir === -1 ? -1 : 1, n = o.n || 3, len = o.len || 34;
      for (let i = 0; i < n; i++) {
        const yy = y + (i - (n - 1) / 2) * 12, k = i % 2 ? 0.65 : 1;
        cap(L(x - d * 6, yy, x - d * (6 + len * k), yy, { strokeWidth: 2.5, roughness: 0.7 }));
      }
    };
    // 太陽（昼）。長い光と短い光が交互に出る。x, y: 中心
    const sun = (x, y, o) => {
      o = o || {}; const s = o.s || 1;
      for (let i = 0; i < 12; i++) { const a = (Math.PI / 6) * i, r = i % 2 ? 38 : 43; cap(L(x + 29 * s * Math.cos(a), y + 29 * s * Math.sin(a), x + r * s * Math.cos(a), y + r * s * Math.sin(a), { strokeWidth: 2.5, roughness: 0.5 })); }
      O(x, y, 44 * s, Object.assign(solid(C.light), { roughness: 0.8 }));
    };
    // 月（夜）。三日月と、星。x, y: 中心
    const moon = (x, y, o) => {
      o = o || {}; const s = o.s || 1, r = 24 * s;
      const pts = [];
      for (let i = 0; i <= 12; i++) { const t = -Math.PI * 0.42 - (Math.PI * 1.16 * i) / 12; pts.push([x + r * Math.cos(t), y + r * Math.sin(t)]); }
      for (let i = 12; i >= 0; i--) { const t = -Math.PI * 0.42 - (Math.PI * 1.16 * i) / 12; pts.push([x + r * 0.5 + r * 0.9 * Math.cos(t), y + r * 0.9 * Math.sin(t) * 1.02]); }
      PG(pts, Object.assign(solid(C.gold), { roughness: 0.5 }));
      for (const [dx, dy, q] of [[34, -18, 7], [45, 9, 5]]) {
        const cx = x + dx * s, cy = y + dy * s, a = q * s, c = a * 0.28;
        PG([[cx, cy - a], [cx + c, cy - c], [cx + a, cy], [cx + c, cy + c], [cx, cy + a], [cx - c, cy + c], [cx - a, cy], [cx - c, cy - c]], { strokeWidth: 1.2, roughness: 0.3, fill: C.gold, fillStyle: 'solid' });
      }
    };
    // 天秤（一方を取ると他方が下がる）。x: 中心、b: 底、{ s, tilt: -1 左が下がる / 0 釣り合う / 1 右が下がる }
    // → { left, right }（皿の上面の中心。載せる物の x, b に渡す）
    const scale = (x, b, o) => {
      o = o || {}; const s = o.s || 1, t = (o.tilt || 0) * 26 * s, arm = 120 * s, top = b - 150 * s, k = Math.max(0.8, s);
      RR(x - 36 * s, b - 8 * s, 72 * s, 8 * s, 2 * s, Object.assign(solid(C.steelDark), { strokeWidth: 2 }));
      GH([[x - 16 * s, b - 8 * s], [x + 16 * s, b - 8 * s], [x + 6 * s, b - 22 * s], [x - 6 * s, b - 22 * s]], Object.assign(solid(C.steel), { strokeWidth: 2 }));
      L(x, b - 22 * s, x, top, { strokeWidth: 4.5 * k, roughness: 0.6 });
      cap(L(x - arm, top - t, x + arm, top + t, { strokeWidth: 4.5 * k, roughness: 0.6 }));
      O(x, top, 13 * s, { strokeWidth: 2, roughness: 0.5, fill: C.gold, fillStyle: 'solid' });
      const pan = (px, py) => {
        const y = py + 62 * s;
        L(px, py, px - 34 * s, y, { strokeWidth: 1.5, roughness: 0.6 }); L(px, py, px + 34 * s, y, { strokeWidth: 1.5, roughness: 0.6 });
        blob(px, py, 6 * s);
        PH(`M ${px - 42 * s} ${y} L ${px + 42 * s} ${y} Q ${px} ${y + 24 * s} ${px - 42 * s} ${y} Z`, Object.assign(solid(C.steel), { strokeWidth: 2, roughness: 0.7 }));
        return [px, y];
      };
      return { left: pan(x - arm, top - t), right: pan(x + arm, top + t) };
    };
    // 川にかかる橋（そこしか通れない所）。板を並べた橋。x1〜x2: 川の幅、y: 道の高さ、{ broken: 落ちている, depth }
    // 両岸の地面は ground で y に引く。物は y に立たせる
    const bridge = (x1, x2, y, o) => {
      o = o || {}; const dp = o.depth || 90, w = x2 - x1;
      PL([[x1, y], [x1, y + dp]], { strokeWidth: 2.5 }); PL([[x2, y], [x2, y + dp]], { strokeWidth: 2.5 });
      for (let i = 0; i < 2; i++) P(`M ${x1 + 6} ${y + dp - 26 + i * 16} q ${w / 8} -10 ${w / 4} 0 t ${w / 4} 0 t ${w / 4} 0 t ${w / 4 - 12} 0`, { stroke: C.water, strokeWidth: 3, roughness: 0.8 });
      const plank = pts => GH(pts, Object.assign(solid(C.wood), { strokeWidth: 2.5 }));
      const seams = (a, c) => { const n = Math.max(1, Math.round((c - a) / 26)); for (let i = 1; i < n; i++) L(a + ((c - a) * i) / n, y + 1, a + ((c - a) * i) / n, y + 11, { strokeWidth: 1.2, roughness: 0.4 }); };
      if (o.broken) {
        const e = x1 + w * 0.34;
        plank([[x1 - 4, y], [e, y], [e - 5, y + 4], [e + 2, y + 8], [e - 3, y + 12], [x1 - 4, y + 12]]); seams(x1 - 4, e - 4);
        plank([[x2 + 4, y], [x2 - w * 0.34, y + 46], [x2 - w * 0.34 - 4, y + 57], [x2 + 4, y + 12]]);
      } else { plank([[x1 - 4, y], [x2 + 4, y], [x2 + 4, y + 12], [x1 - 4, y + 12]]); seams(x1 - 4, x2 + 4); }
    };
    // 棚（遠くの置き場・倉庫）。高さの違う本が並ぶ。x: 中心、b: 底、{ w, rows, n: 1段の冊数 }
    const shelf = (x, b, o) => {
      o = o || {}; const w = o.w || 130, rows = o.rows || 3, n = o.n || 5, rh = 54, h = rows * rh + 12;
      const tall = [1, 0.8, 0.92, 0.7, 0.86, 1, 0.76], cover = [C.raised, C.kraft, C.raised, C.glass, C.stone];
      RH(x - w / 2, b - h, w, h, solid(C.wood));
      for (let r = 0; r < rows; r++) {
        const y = b - h + 8 + r * rh, bot = y + rh - 6;
        R(x - w / 2 + 8, y, w - 16, rh - 6, Object.assign(solid(C.raised), { strokeWidth: 2 }));
        const bw = (w - 26) / n;
        for (let i = 0; i < n; i++) {
          const bh = (rh - 14) * tall[(i + r * 2) % tall.length];
          R(x - w / 2 + 13 + i * bw, bot - bh - 1, bw - 3, bh, { strokeWidth: 1.5, roughness: 0.6, fill: cover[(i + r) % cover.length], fillStyle: 'solid' });
        }
      }
    };

    // ── 公式アイコン（AWS・言語・ツール）──
    // 形も色も公式のまま置く。先に zukai-icons.js を読み込む。x, y: 中心、{ size: 大きさ, label: 下に添える名前 }
    const icon = (x, y, name, o) => {
      o = o || {}; const size = o.size || 64, ic = (g.ZukaiIcons || {})[name];
      if (!ic) {
        console.error('Zukai: アイコン ' + name + ' が無い（zukai-icons.js を読み込む。一覧は icons.json）');
        R(x - size / 2, y - size / 2, size, size, { stroke: C.grey, strokeWidth: 2, strokeLineDash: [6, 5] });
        T(x, y, name, { size: 15, anchor: 'middle', fill: C.grey });
      } else {
        const k = size / Math.max(ic.w, ic.h), w = ic.w * k, h = ic.h * k;
        const im = document.createElementNS(NS, 'image');
        im.setAttribute('x', x - w / 2); im.setAttribute('y', y - h / 2); im.setAttribute('width', w); im.setAttribute('height', h);
        im.setAttribute('href', 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(ic.svg));
        add(im);
      }
      if (o.label) T(x, y + size / 2 + 16, o.label, { size: o.labelSize || 16, anchor: 'middle' });
    };

    // ── 構造図の箱（役割で形と色を決める）──
    // role: main（主役）/ system（システム・処理）/ data（データ）/ ext（外部）/ scope（範囲）
    // accent: 'blue'（注目）/ 'red'（注意）/ 'green'（OK）。その色の枠と斜線にする。赤だけは網目（色だけで分けない）
    const box = (x, y, w, h, label, o) => {
      o = o || {}; const role = o.role || 'system', size = o.size || 18;
      const ac = o.accent && C[o.accent];
      const n = ac ? RH(x, y, w, h, Object.assign(o.accent === 'red' ? mesh(ac, 9) : hach(ac, 7, { fillWeight: 1.2 }), { stroke: ac }))
        : role === 'main' ? RH(x, y, w, h, solid(C.ink))
        : role === 'data' ? RH(x, y, w, h, Object.assign(hach(C.grey, 6), { stroke: C.grey }))
        : role === 'ext' ? R(x, y, w, h, { stroke: C.grey, strokeWidth: 2, strokeLineDash: [8, 6] })
        : role === 'scope' ? R(x, y, w, h)
        : RH(x, y, w, h, solid(C.raised));
      if (role !== 'scope') tag(n, 'box', [x, y, w, h], label);
      if (!label) return;
      if (role === 'scope') return T(x + 14, y + 20, label, { size: o.size || 16 });
      const ty = o.sub ? y + h / 2 - size * 0.55 : y + h / 2 + 1;
      T(x + w / 2, ty, label, { size, anchor: 'middle', fill: ac ? C.ink : role === 'main' ? C.onInk : C.ink, halo: ac ? true : role === 'data' });
      if (o.sub) T(x + w / 2, y + h / 2 + size * 0.65, o.sub, { size: size * 0.72, anchor: 'middle', fill: role === 'main' ? C.onInk : C.ink, halo: role === 'data' });
    };
    // データ・保存先（円柱）
    const cylinder = (x, y, w, h, label, o) => {
      o = o || {}; const ry = 9;
      const d = `M ${x} ${y + ry} v ${h - 2 * ry} a ${w / 2} ${ry} 0 0 0 ${w} 0 v ${-(h - 2 * ry)} a ${w / 2} ${ry} 0 0 0 ${-w} 0 Z`;
      add(rc.path(d, under()));
      tag(P(d, Object.assign(hach(C.grey, 6), { stroke: C.grey })), 'box', [x, y, w, h], label);
      add(rc.ellipse(x + w / 2, y + ry, w, ry * 2, base({ stroke: C.grey, fill: C.raised, fillStyle: 'solid' })));
      if (label) T(x + w / 2, y + h / 2 + 6, label, { size: o.size || 18, anchor: 'middle', halo: true });
    };

    // スマホ。角の丸い本体・画面・受話口。x: 中心、b: 底
    const phone = (x, b, o) => {
      o = o || {}; const s = o.s || 1, w = 46 * s, h = 80 * s;
      RR(x - w / 2, b - h, w, h, 7 * s, solid(C.body));
      R(x - w / 2 + 5 * s, b - h + 11 * s, w - 10 * s, h - 25 * s, { stroke: 'none', roughness: 0.6, fill: C.glass, fillStyle: 'solid' });
      cap(L(x - 5 * s, b - h + 6 * s, x + 5 * s, b - h + 6 * s, { stroke: C.steel, strokeWidth: 2, roughness: 0.4 }));
      cap(L(x - 7 * s, b - 7 * s, x + 7 * s, b - 7 * s, { stroke: C.raised, strokeWidth: 2.5, roughness: 0.5 }));
    };
    // 金庫。扉・目盛りのあるダイヤル・取っ手。x: 中心、b: 底
    const safe = (x, b, o) => {
      o = o || {}; const s = o.s || 1, w = 104 * s, h = 96 * s, f = 8 * s, y = b - f - h, k = Math.max(0.8, s);
      for (const m of [-1, 1]) RH(x + m * (w / 2 - 20 * s) - 7 * s, b - f, 14 * s, f, Object.assign(solid(C.body), { strokeWidth: 2 }));
      RR(x - w / 2, y, w, h, 5 * s, solid(C.steelDark));
      RH(x - w / 2 + 11 * s, y + 11 * s, w - 22 * s, h - 22 * s, solid(C.steel));
      const cx = x - 6 * s, cy = y + h / 2, r = 16 * s;
      for (let i = 0; i < 8; i++) { const a = (Math.PI / 4) * i; L(cx + (r + 2 * s) * Math.cos(a), cy + (r + 2 * s) * Math.sin(a), cx + (r + 7 * s) * Math.cos(a), cy + (r + 7 * s) * Math.sin(a), { strokeWidth: 2, roughness: 0.5 }); }
      O(cx, cy, r * 2, Object.assign(solid(C.raised), { roughness: 0.8 }));
      cap(L(cx, cy, cx + 7 * s, cy - 8 * s, { strokeWidth: 2.5 * k, roughness: 0.4 }));
      blob(cx, cy, 7 * s);
      cap(L(x + 27 * s, cy - 13 * s, x + 27 * s, cy + 13 * s, { strokeWidth: 5.5 * k, roughness: 0.5 }));
      for (const dy of [0.3, 0.7]) cap(L(x - w / 2 + 11 * s, y + h * dy - 6 * s, x - w / 2 + 11 * s, y + h * dy + 6 * s, { strokeWidth: 5 * k, roughness: 0.5 }));
    };

    // 状態（だ円）。x, y: 中心、{ w, role: 'main' }
    const state = (x, y, label, o) => {
      o = o || {}; const size = o.size || 18, w = o.w || tw(label, size) + 64, h = o.h || 58, main = o.role === 'main';
      add(rc.ellipse(x, y, w, h, under()));
      tag(add(rc.ellipse(x, y, w, h, base(solid(main ? C.ink : C.raised)))), 'box', [x - w / 2, y - h / 2, w, h], label);
      T(x, y + 1, label, { size, anchor: 'middle', fill: main ? C.onInk : C.ink });
    };
    // 始まりの点
    const dot = (x, y) => O(x, y, 20, { roughness: 0.6, fill: C.ink, fillStyle: 'solid' });
    // 分岐（ひし形）。x, y: 中心
    const diamond = (x, y, w, h, label, o) => {
      const p = [[x, y - h / 2], [x + w / 2, y], [x, y + h / 2], [x - w / 2, y]];
      add(rc.polygon(p, under())); tag(PG(p, solid(C.raised)), 'box', [x - w / 2, y - h / 2, w, h], label);
      if (label) T(x, y + 1, label, { size: (o && o.size) || 17, anchor: 'middle' });
    };

    // ── 全体図の部品（面を分け、箱の中に小さな図を描く。SKILL.md 6章「全体図」）──
    // 面（全体図の1区画）。細い黒枠と、左上の名前。枠は箱より細くして、中身を先に見せる。x, y: 左上 → 名前の下の、中身を置く場所 { x, y, w, h, cx, cy }
    const zone = (x, y, w, h, label, o) => {
      o = o || {}; const size = o.size || 20, top = label ? size + 26 : 0;
      R(x, y, w, h, { strokeWidth: 1.5, roughness: 0.9 });
      if (label) T(x + 18, y + 27, label, { size });
      return { x, y: y + top, w, h: h - top, cx: x + w / 2, cy: y + top + (h - top) / 2 };
    };
    // 帯つきの箱。上の帯に名前、下に小さな図を置く。x, y: 左上、{ main: 主役（帯が黒ベタ）, band: 帯の高さ, size } → 小さな図を置く場所 { x, y, w, h, cx, cy }
    const card = (x, y, w, h, label, o) => {
      o = o || {}; const band = o.band || 44, size = o.size || 20;
      tag(RH(x, y, w, h, solid(C.raised)), 'box', [x, y, w, h], label);
      if (o.main) R(x, y, w, band, solid(C.ink));
      else L(x, y + band, x + w, y + band, { strokeWidth: 2 });
      T(x + w / 2, y + band / 2 + 1, label, { size, anchor: 'middle', fill: o.main ? C.onInk : C.ink });
      return { x, y: y + band, w, h: h - band, cx: x + w / 2, cy: y + band + (h - band) / 2 };
    };
    // 帯のゲージ（しきい値を境に、通る・止まるが分かれる量）。x: 左、y: 帯の中心、w: 幅、
    // { at: しきい値の位置（0〜1）, h, ok: [通る粒の位置…], ng: [止まる粒の位置…], label: しきい値の名前 } → { x(u): 位置を座標に, at: しきい値の x }
    const gauge = (x, y, w, o) => {
      o = o || {}; const h = o.h || 30, tx = x + w * (o.at == null ? 0.7 : o.at);
      RH(x, y - h / 2, tx - x, h, Object.assign(hach(C.green, 6), { stroke: C.green, strokeWidth: 2 }));
      RH(tx, y - h / 2, x + w - tx, h, Object.assign(mesh(C.red, 8), { stroke: C.red, strokeWidth: 2 }));
      L(tx, y - h / 2 - 16, tx, y + h / 2 + 16, { strokeWidth: 4, roughness: 0.6 });
      const pip = (u, col, sw) => O(x + w * u, y, h * 0.57, { fill: C.raised, fillStyle: 'solid', stroke: col, strokeWidth: sw, roughness: 0.6 });
      (o.ok || []).forEach(u => pip(u, C.ink, 2)); (o.ng || []).forEach(u => pip(u, C.red, 2.5));
      if (o.label) T(tx, y - h / 2 - 32, o.label, { size: 15, anchor: 'middle' });
      return { x: u => x + w * u, at: tx };
    };
    // 粒の列（数えられる物）。同じ物は、図の中で同じ粒にする。x: 最初の粒の中心、y: 中心、n: 個数、{ gap: 中心の間隔, d: 直径, color: 'red' 'green' 'blue' 'grey' }
    const dots = (x, y, n, o) => {
      o = o || {}; const d = o.d || 30, gap = o.gap || d + 22, col = (o.color && C[o.color]) || C.ink;
      for (let i = 0; i < n; i++) O(x + i * gap, y, d, { fill: C.raised, fillStyle: 'solid', stroke: col, strokeWidth: col === C.ink ? 2 : 2.5, roughness: 0.7 });
    };
    // 止まった道。赤い破線の矢印。止まった所（道の始まり）に × を付ける。pts は通過点（折れ線）。
    // { cross: false で × なし（止まるのではなく、例外として渡すだけの道） } → 通過点
    const stop = (pts, o) => {
      o = o || {};
      elbow(pts, { stroke: C.red, strokeLineDash: [9, 7] });
      if (o.cross !== false) {
        const [p, q] = pts, len = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1, k = Math.min(0.5, 30 / len);
        mark(p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k, 'cross', { s: 0.55 });
      }
      return pts;
    };
    // 凡例。語だけを、図の隅に小さく置く。x: 左、y: 中心、items: [[線の種類, 語], …]
    // 線の種類：'line' 黒の実線 / 'dash' 黒の破線 / 'ok' 緑の実線 / 'stop' 赤の破線 / 'blue' 青の実線 / 'back' 灰の細い実線 /
    //   'one' 端に短い縦線（ER図の 1つ） / 'many' 端に鳥の足（ER図の 多）
    const legend = (x, y, items, o) => {
      o = o || {}; const size = o.size || 15;
      const st = { line: {}, dash: { strokeLineDash: [9, 7] }, ok: { stroke: C.green, strokeWidth: 3 }, stop: { stroke: C.red, strokeLineDash: [9, 7] },
        blue: { stroke: C.blue, strokeWidth: 3 }, back: { stroke: C.grey, strokeWidth: 2 } };
      let cx = x;
      items.forEach(([kind, s]) => {
        L(cx, y, cx + 44, y, Object.assign({ roughness: 0.8 }, st[kind]));
        // ER図の端。線の右に小さな箱を置き、その辺の手前に短い縦線（1つ）か鳥の足（多）を描く
        const er = kind === 'one' || kind === 'many' ? 26 : 0;
        if (er) R(cx + 44, y - 15, 22, 30, { roughness: 0.5 });
        if (kind === 'one') L(cx + 31, y - 11, cx + 31, y + 11, { roughness: 0.5 });
        if (kind === 'many') { L(cx + 27, y, cx + 43, y - 13, { roughness: 0.5 }); L(cx + 27, y, cx + 43, y + 13, { roughness: 0.5 }); }
        T(cx + 54 + er, y + 1, s, { size });
        cx += 54 + er + tw(s, size) + 34;
      });
    };
    // 拡大。全体の中の一部 from [x, y, w, h] を青の破線で囲み、拡大した面 to [x, y, w, h] の近い2つの角へ細い線を引く。
    // 面 to は zone で描く。この図では、青を「拡大している所」にだけ使う
    const zoom = (from, to) => {
      const [fx, fy, fw, fh] = from, [tx, ty, tW, tH] = to, ln = { stroke: C.blue, strokeWidth: 1.5, roughness: 0.6 };
      R(fx, fy, fw, fh, { stroke: C.blue, strokeWidth: 2, strokeLineDash: [7, 6], roughness: 0.8 });
      if (tx >= fx + fw) { L(fx + fw, fy, tx, ty, ln); L(fx + fw, fy + fh, tx, ty + tH, ln); }
      else if (tx + tW <= fx) { L(fx, fy, tx + tW, ty, ln); L(fx, fy + fh, tx + tW, ty + tH, ln); }
      else if (ty >= fy + fh) { L(fx, fy + fh, tx, ty, ln); L(fx + fw, fy + fh, tx + tW, ty, ln); }
      else { L(fx, fy, tx, ty + tH, ln); L(fx + fw, fy, tx + tW, ty + tH, ln); }
    };

    // ── コード ──
    // 印刷した紙のコードに、ペンで書き込む。x, y は左上。lines は1行ずつの文字列。幅は文字に合わせて決まる（w で固定）。
    // { focus: [行…] 青のマーカー＝注目, del: [行…] 赤と −＝消す, add: [行…] 緑と +＝足す, only: [行…] この行だけ黒（ほかは灰）,
    //   start: 最初の行番号, numbers: false で行番号なし, comment: コメントの始まり（既定 '//'）, keywords: 太くする語, size, w }
    // 行は lines の何番目か（1から）。構文の色分けはしない（キーワードを太く、コメントを灰にするだけ）。
    // → { line(n): { x: 文字の左端, y: 行の中心, r: 文字の右端から少し空けた所 }, x, y, w, h, bottom }
    const code = (x, y, lines, o) => {
      o = o || {};
      const size = o.size || 17, LH = Math.round(size * 1.75), pad = 18, nsize = Math.max(15, size - 2);
      const has = (k, n) => !!o[k] && o[k].includes(n);
      const kw = new Set(o.keywords || KEYWORDS), cm = o.comment || '//';
      const gut = o.numbers === false && !o.del && !o.add ? 20 : 30 + String((o.start || 1) + lines.length).length * nsize * 0.62;
      const len = s => [...s].reduce((n, ch) => { const c = ch.charCodeAt(0); return n + (c >= 32 && c < 127 ? ADV[c - 32] / 100 : c < 0x2000 ? 0.6 : 1); }, 0) * size;
      const w = o.w || Math.max(...lines.map(len)) + gut + 30, h = lines.length * LH + pad * 2;
      RH(x, y, w, h, Object.assign(solid(C.raised), { strokeWidth: 2 }));
      const put = (tx, ty, parts, fs, anchor) => {
        const t = document.createElementNS(NS, 'text');
        t.setAttribute('x', tx); t.setAttribute('y', ty); t.setAttribute('font-family', FONT); t.setAttribute('font-size', fs);
        t.setAttribute('text-anchor', anchor); t.setAttribute('dominant-baseline', 'central');
        t.setAttribute('xml:space', 'preserve'); t.setAttribute('style', 'white-space:pre');
        for (const [s, fill, bold] of parts) {
          const sp = document.createElementNS(NS, 'tspan');
          sp.setAttribute('fill', fill); if (bold) sp.setAttribute('font-weight', 700);
          sp.textContent = s; t.appendChild(sp);
        }
        return add(t);
      };
      // 1行を、[文字, 色, 太字] の並びに分ける。文字列の中はキーワードもコメントも見ない
      const split = (src, ink) => {
        const parts = [], push = (s, fill, bold) => { if (s) parts.push([s, fill, bold]); };
        let i = 0, plain = '';
        while (i < src.length) {
          const ch = src[i];
          if (src.startsWith(cm, i)) { push(plain, ink); plain = ''; push(src.slice(i), C.grey); i = src.length; break; }
          if (ch === '"' || ch === "'" || ch === '`') {
            let j = i + 1; while (j < src.length && src[j] !== ch) j += src[j] === '\\' ? 2 : 1;
            plain += src.slice(i, j + 1); i = j + 1; continue;
          }
          const m = /^[A-Za-z_$][\w$]*/.exec(src.slice(i));
          if (m) {
            if (kw.has(m[0])) { push(plain, ink); plain = ''; push(m[0], ink, ink === C.ink); } else plain += m[0];
            i += m[0].length; continue;
          }
          plain += ch; i++;
        }
        push(plain, ink);
        return parts;
      };
      const pos = []; let no = (o.start || 1) - 1;
      lines.forEach((src, i) => {
        const n = i + 1, cy = y + pad + LH * i + LH / 2;
        const col = has('del', n) ? C.red : has('add', n) ? C.green : has('focus', n) ? C.blue : null;
        const x0 = x + gut, x1 = x0 + len(src), lead = len(src.match(/^\s*/)[0]);
        if (col) {                                           // マーカー：太いペンで1回なぞる
          const m = L(x0 + lead - 8, cy, Math.max(x1, x0 + lead + 24) + 8, cy, { stroke: col, strokeWidth: LH - 6, roughness: 0.9, bowing: 0.6 });
          m.setAttribute('opacity', 0.2);
        }
        if (!has('del', n)) no++;
        const mark = has('del', n) || has('add', n), sign = has('del', n) ? '−' : has('add', n) ? '+' : o.numbers === false ? '' : String(no);
        if (sign) put(x0 - 16, cy, [[sign, mark ? col : C.grey]], mark ? size + 5 : nsize, 'end');
        put(x0, cy, split(src, !col && o.only && !o.only.includes(n) ? C.grey : C.ink), size, 'start');
        pos.push({ x: x0 + lead, y: cy, r: x1 + 12 });
      });
      return { line: n => pos[n - 1], x, y, w, h, bottom: y + h };
    };

    // ── 動き（頼まれたときだけ）──
    // 図は完成形のまま、印が1つ、線の上を順に進んで繰り返す。線が途切れる所（箱の中）では印を消し、名前を隠さない。
    // routes: 道（区間の配列。区間は通過点の配列）。道を複数渡すと、1周ごとに次の道へ替わる（3本まで）。
    // { speed: 速さ px/秒, hold: 着いた所で止まる秒, rest: 1周の後に休む秒, fade: 現れる・消える秒 } → { total, at(t) }
    const play = (routes, o) => {
      o = o || {};
      if (typeof routes[0][0][0] === 'number') routes = [routes];
      const speed = o.speed || 420, hold = o.hold == null ? 0.2 : o.hold, rest = o.rest == null ? 1 : o.rest, fade = o.fade == null ? 0.25 : o.fade;
      const dist = (p, q) => Math.hypot(q[0] - p[0], q[1] - p[1]);
      const ease = u => (u < 0.5 ? 2 * u * u : 1 - 2 * (1 - u) * (1 - u));
      // 道ごとに、時刻の刻み [始, 終, 通過点] を作る。区間の間が離れていれば、そこもつないで進む
      const tracks = routes.map(route => {
        const steps = []; let t = fade, last = null;
        const go = (pts, min, stop, gap) => {
          const len = pts.slice(1).reduce((n, p, i) => n + dist(pts[i], p), 0);
          const d = Math.max(min, len / speed);
          steps.push([t, t + d, pts, len, gap]); t += d + stop;
        };
        for (const seg of route) {
          if (last && dist(last, seg[0]) > 1) go([last, seg[0]], 0.3, 0, true);
          go(seg, 0.45, hold); last = seg[seg.length - 1];
        }
        return { steps, total: t + rest };
      });
      const total = tracks.reduce((n, k) => n + k.total, 0);
      const g = add(document.createElementNS(NS, 'g'));
      g.setAttribute('class', 'zukai-move'); g.setAttribute('aria-hidden', 'true');
      g.appendChild(rc.circle(0, 0, 22, { roughness: 0.6, seed: seed++, stroke: C.ink, strokeWidth: 2, fill: C.blue, fillStyle: 'solid' }));
      const along = (pts, len, u) => {
        let d = u * len;
        for (let i = 1; i < pts.length; i++) {
          const l = dist(pts[i - 1], pts[i]);
          if (d <= l || i === pts.length - 1) { const k = l ? Math.min(1, d / l) : 0; return [pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * k, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * k]; }
          d -= l;
        }
      };
      // 時刻 t（秒）の絵にする。同じ t なら、いつでも同じ絵
      const at = t => {
        t = ((t % total) + total) % total;
        let k = 0; while (t >= tracks[k].total) t -= tracks[k++].total;
        const { steps, total: tt } = tracks[k], end = tt - rest;
        let pos = steps[0][2][0], op = 1;
        for (const [a, b, pts, len, gap] of steps) {
          if (t < a) break;
          pos = along(pts, len, ease(Math.min(1, (t - a) / (b - a))));
          op = gap && t < b ? Math.max(0, 1 - (t - a) / 0.12, 1 - (b - t) / 0.12) : 1;
        }
        g.setAttribute('transform', `translate(${pos[0].toFixed(1)} ${pos[1].toFixed(1)})`);
        g.setAttribute('opacity', (op * (fade ? Math.max(0, Math.min(1, t / fade, (end + fade - t) / fade)) : 1)).toFixed(2));
      };
      at(0);
      const anim = { total, at, g, seek: t => { g.removeAttribute('visibility'); at(t); }, still: () => g.setAttribute('visibility', 'hidden') }; anims.push(anim);
      const still = g.ownerDocument.defaultView.matchMedia && g.ownerDocument.defaultView.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (still) g.setAttribute('visibility', 'hidden');
      else {
        let t0 = null;
        const tick = now => { if (anim.stop) return; if (t0 == null) t0 = now; at((now - t0) / 1000); requestAnimationFrame(tick); };
        requestAnimationFrame(tick);
      }
      return anim;
    };

    // ── 描き足し（解説動画。頼まれたときだけ。決まりは VIDEO.md）──
    // 声で読む文ごとに、図を白紙から少しずつ描き足す。最後のコマは、完成した静止図と同じになる。
    // say(文, { read, pause }): ここから次の say までに描いた物を、この文を読む間に描き足す。
    //   read: 声に渡す文字（読みを直すとき。字幕には「文」が出る）、pause: 読んだ後の間（秒）
    //   say より前に描いた物は、最初から見えている。
    const say = (text, o) => {
      o = o || {};
      beat = { text: String(text), read: String(o.read || text), pause: o.pause == null ? 0.35 : o.pause, nodes: [] };
      beats.push(beat);
    };
    // film({ pen, lead, tail, rate }): 最後に呼ぶ。pen: ペンの速さ（倍率）、lead: 始まる前の間、tail: 描き終えた後の間（秒）、
    //   rate: 声の長さの見積もり（1秒に読む字数。声を付けないときと、ブラウザで開いたときに使う）
    // → { total, at(t), time(声の長さ[]), lines() }
    const film = o => {
      o = o || {}; beat = null;
      const pen = o.pen || 1, lead = o.lead == null ? 0.4 : o.lead, tail = o.tail == null ? 1.5 : o.tail, rate = o.rate || 5.5;
      const mk = (t, a) => { const e = document.createElementNS(NS, t); for (const k in a) e.setAttribute(k, a[k]); return e; };
      const defs = svg.appendChild(mk('defs', {}));
      const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
      const white = c => !c || [C.raised, C.surface].some(w => w.toLowerCase() === c.toLowerCase());
      // 描いた物を、出し方ごとの部品に分ける。nat は、ペンの速さで描いたときの秒
      //   line: 線（ペン先が進む） / text: 文字（左から現れる） / fill: 塗り・画像（にじむように出る） / under: 下に敷いた白（線と同時に出る）
      const walk = (n, out) => {
        if (n.nodeType !== 1) return;
        const tag = n.tagName;
        if (tag === 'defs' || tag === 'clipPath' || tag === 'mask' || n.classList.contains('zukai-move')) return;
        if (tag === 'g') { for (const c of [...n.children]) walk(c, out); return; }
        if (tag === 'text') {
          const chars = n.textContent.replace(/\s/g, '').length;
          if (!chars) return;
          // 切り抜きは文字の箱に対する割合で持つ（書体が後から読み込まれても、ずれない）。縁取りの分だけ広く取る
          const id = 'zf' + (uid++), cp = defs.appendChild(mk('clipPath', { id, clipPathUnits: 'objectBoundingBox' }));
          const r = cp.appendChild(mk('rect', { x: -0.2, y: -0.5, width: 0, height: 2 }));
          n.setAttribute('clip-path', `url(#${id})`);
          return out.push({ kind: 'text', el: r, nat: clamp(chars * 0.045, 0.15, 0.7) });
        }
        const stroke = n.getAttribute('stroke'), fill = n.getAttribute('fill');
        const lined = stroke && stroke !== 'none', filled = fill && fill !== 'none';
        if (tag === 'path' && lined && !filled) {
          const len = n.getTotalLength();
          if (!len) return;
          const nat = clamp(len / 2600, 0.06, 0.55);
          if (!n.hasAttribute('stroke-dasharray')) { n.setAttribute('stroke-dasharray', len + 2); return out.push({ kind: 'line', el: n, len: len + 2, nat }); }
          // 破線は、線の形のままでは描き進められない。同じ道をたどる白い線を覆い（マスク）にして、覆いの方を描き進める
          const id = 'zf' + (uid++), m = defs.appendChild(mk('mask', { id, maskUnits: 'userSpaceOnUse', x: -1e4, y: -1e4, width: 2e4, height: 2e4 }));
          const c = m.appendChild(mk('path', { d: n.getAttribute('d'), fill: 'none', stroke: '#fff', 'stroke-width': (+n.getAttribute('stroke-width') || 2) + 6, 'stroke-dasharray': len + 2 }));
          n.setAttribute('mask', `url(#${id})`);
          return out.push({ kind: 'line', el: c, len: len + 2, nat });
        }
        if (tag === 'path' && !lined && white(fill)) return out.push({ kind: 'under', el: n, nat: 0 });
        out.push({ kind: 'fill', el: n, nat: 0.2 });
      };
      for (const b of beats) { b.items = []; b.nodes.forEach(n => walk(n, b.items)); }
      const put = (i, q) => {
        if (i.kind === 'line') { i.el.style.visibility = q > 0 ? 'visible' : 'hidden'; i.el.setAttribute('stroke-dashoffset', (i.len * (1 - q)).toFixed(1)); }
        else if (i.kind === 'text') i.el.setAttribute('width', (1.4 * q).toFixed(3));
        else if (i.kind === 'fill') i.el.style.opacity = q.toFixed(2);
        else i.el.style.visibility = q > 0 ? 'visible' : 'hidden';
      };
      // 時刻 t（秒）の絵にする。同じ t なら、いつでも同じ絵
      const at = t => {
        for (const b of beats) {
          const p = t - b.t0;
          for (const i of b.items) put(i, p < 0 ? 0 : i.d > 0 ? clamp((p - i.a) / i.d, 0, 1) : p >= i.a ? 1 : 0);
        }
      };
      const anim = { at, seek: at, still: () => at(Infinity), lines: () => beats.map(b => ({ text: b.text, read: b.read })) };
      // 時間割を作る。lens: 文ごとの声の長さ（秒）。渡さなければ、字数から見積もる。
      // 文の始まりで描き始め、声より先に描き終える（描く時間が声を越えるときは、ペンを速める）。
      // → { total, starts: 文の始まり, draws: 描いている間 [始, 終] }
      anim.time = lens => {
        let t = lead;
        for (const [k, b] of beats.entries()) {
          const len = lens && lens[k] != null ? lens[k] : Math.max(1, [...b.read].length / rate);
          const nat = b.items.reduce((s, i) => s + i.nat, 0) / pen, sc = nat ? Math.min(1, Math.max(len, 0.8) / nat) / pen : 1;
          let a = 0;
          for (const i of b.items) { i.a = a; i.d = i.nat * sc; a += i.d; }
          b.t0 = t; b.len = len; b.draw = a; t += Math.max(len, a) + b.pause;
        }
        anim.total = t + tail;
        return { total: anim.total, starts: beats.map(b => b.t0), draws: beats.map(b => [b.t0, b.t0 + b.draw]) };
      };
      anim.time();
      anims.push(anim); films.push(anim);
      const win = svg.ownerDocument.defaultView;
      if (win.matchMedia && win.matchMedia('(prefers-reduced-motion: reduce)').matches) anim.still();
      else {
        // ブラウザで開いたときは、見積もりの時間割で繰り返す（声は付かない）
        let t0 = null; at(0);
        const tick = now => { if (anim.stop) return; if (t0 == null) t0 = now; at(((now - t0) / 1000) % (anim.total + 1)); win.requestAnimationFrame(tick); };
        win.requestAnimationFrame(tick);
      }
      return anim;
    };

    // ── 型の骨組み（型の決まりだけを描いて位置を返す。中身は部品で組む）──
    // 等間隔に並べた列の中心
    const cols = (x1, x2, n) => Array.from({ length: n }, (_, i) => x1 + ((x2 - x1) * i) / (n - 1));
    // シーケンス図。xs: 列の中心、top: 線の始まり（数か、列ごとの配列）、bottom: 線の終わり
    const sequence = (xs, top, bottom) => {
      xs.forEach((x, i) => L(x, Array.isArray(top) ? top[i] : top, x, bottom, { stroke: C.grey, strokeWidth: 1.5, strokeLineDash: [7, 7], roughness: 0.5 }));
      const path = [];
      // やり取り。a → b は列の番号、y は高さ。{ back: 返事, main: 要の1本, async: 非同期 }
      const msg = (a, b, y, label, o) => {
        o = o || {}; const dir = Math.sign(b - a), gap = 8;
        const st = o.back ? { stroke: C.grey, strokeWidth: 2, head: 10 } : o.main ? { strokeWidth: 4.5, head: 16 } : { head: 12 };
        if (o.async) st.strokeLineDash = [9, 7];
        arrow([[xs[a] + dir * gap, y], [xs[b] - dir * gap, y]], st);
        path.push([[xs[a], y], [xs[b], y]]);
        if (!label) return;
        const lx = (xs[a] + xs[a + dir]) / 2;
        if (o.main) heading(lx, y - 22, label, { size: 18, anchor: 'middle' });
        else T(lx, y - 17, label, { size: 17, anchor: 'middle' });
      };
      // 動かす（頼まれたときだけ）。印が、描いた順にやり取りをたどる
      const route = () => path.map((seg, i) => {
        const q = path[i + 1];
        return q && q[0][0] === seg[1][0] ? seg.concat([q[0]]) : seg;
      });
      return { x: xs, msg, path, play: o => play(route(), o) };
    };
    // スイムレーン。x, y: 左上、w: 全幅、h: 1レーンの高さ、names: 上からの担当 → { y: レーンの中心, x: 中身の左端, r: 右端 }
    const lanes = (x, y, w, h, names, o) => {
      o = o || {}; const head = o.head || 130, n = names.length;
      for (let i = 1; i < n; i++) L(x, y + i * h, x + w, y + i * h, { stroke: C.grey, strokeWidth: 1.5, roughness: 0.6 });
      L(x + head, y, x + head, y + n * h, { strokeWidth: 2 });
      R(x, y, w, n * h);
      names.forEach((s, i) => T(x + head / 2, y + i * h + h / 2, s, { size: o.size || 18, anchor: 'middle' }));
      return { y: names.map((_, i) => y + i * h + h / 2), x: x + head, r: x + w };
    };
    // 層。x, y: 左上、w: 幅、h: 1層の高さ、names: 上からの層、{ main: 主役の番号 } → 中身を置く場所 [{ x, y, w, h, cy }]
    const layers = (x, y, w, h, names, o) => {
      o = o || {}; const gap = o.gap == null ? 14 : o.gap, head = o.head || 190;
      return names.map((s, i) => {
        const yy = y + i * (h + gap), main = i === o.main;
        RH(x, yy, w, h, solid(main ? C.ink : C.raised));
        T(x + 24, yy + h / 2, s, { size: o.size || 19, fill: main ? C.onInk : C.ink });
        return { x: x + head, y: yy, w: w - head, h, cy: yy + h / 2 };
      });
    };
    // ツリーの枝。親の下辺 [x, y] から、子の上辺 [[x, y], …] へ
    const branch = (p, kids) => {
      const my = (p[1] + kids[0][1]) / 2, xs = kids.map(k => k[0]).concat(p[0]), o = { strokeWidth: 2 };
      L(p[0], p[1], p[0], my, o);
      if (kids.length > 1 || kids[0][0] !== p[0]) L(Math.min(...xs), my, Math.max(...xs), my, o);
      kids.forEach(k => L(k[0], my, k[0], k[1], o));
    };
    // 4象限。x, y, w, h: 枠、{ xl, yl: 軸の名前, hi: 注目する象限 'tl' 'tr' 'bl' 'br' } → pt(u, v): 0〜1 を座標に直す
    const quadrant = (x, y, w, h, o) => {
      o = o || {};
      if (o.hi) {
        const qx = o.hi[1] === 'l' ? x : x + w / 2, qy = o.hi[0] === 't' ? y : y + h / 2;
        add(rc.rectangle(qx, qy, w / 2, h / 2, base({ stroke: 'none', fill: C.blue, fillStyle: 'hachure', hachureGap: 9, fillWeight: 1.5 })));
      }
      const mid = { stroke: C.grey, strokeWidth: 1.5, strokeLineDash: [7, 7], roughness: 0.5 };
      L(x + w / 2, y, x + w / 2, y + h, mid); L(x, y + h / 2, x + w, y + h / 2, mid);
      arrow([[x, y + h], [x + w + 14, y + h]]); arrow([[x, y + h], [x, y - 14]]);
      if (o.xl) T(x + w + 14, y + h + 26, o.xl, { size: 18, anchor: 'end' });
      if (o.yl) T(x - 16, y - 4, o.yl, { size: 18, anchor: 'end' });
      return { pt: (u, v) => [x + u * w, y + (1 - v) * h] };
    };
    // 工程表。x, y: 左上、w: 全幅、cs: 時間の見出し、rows: 作業 → { bar(行, 開始, 終了, { main }), mark(行, 位置), x(位置), bottom }
    const gantt = (x, y, w, cs, rows, o) => {
      o = o || {}; const head = o.head || 150, rh = o.rowH || 60, hh = 40, cw = (w - head) / cs.length, y0 = y + hh;
      const X = t => x + head + cw * t;
      cs.forEach((s, i) => {
        T(X(i + 0.5), y + hh / 2 - 2, s, { size: 17, anchor: 'middle' });
        if (i) L(X(i), y0, X(i), y0 + rh * rows.length, { stroke: C.grey, strokeWidth: 1.2, strokeLineDash: [4, 7], roughness: 0.5 });
      });
      L(x, y0, x + w, y0);
      rows.forEach((s, i) => T(x + head - 20, y0 + rh * (i + 0.5), s, { size: 18, anchor: 'end' }));
      const bar = (i, a, b, oo) => RH(X(a), y0 + rh * i + 13, X(b) - X(a), rh - 26, (oo && oo.main) ? hach(C.ink, 3.5) : Object.assign(hach(C.grey, 5), { stroke: C.grey }));
      const mark = (i, t) => { const cx = X(t), cy = y0 + rh * (i + 0.5), r = 15; PG([[cx, cy - r], [cx + r, cy], [cx, cy + r], [cx - r, cy]], solid(C.ink)); };
      return { bar, mark, x: X, bottom: y0 + rh * rows.length };
    };
    // 時間の軸。x1〜x2 に矢印を引き、labels を目盛りに置く → 目盛りの x
    const axis = (x1, x2, y, labels) => {
      arrow([[x1, y], [x2, y]]);
      const xs = cols(x1 + 60, x2 - 90, labels.length);
      xs.forEach((x, i) => { L(x, y - 10, x, y + 10); T(x, y + 32, labels[i], { size: 19, anchor: 'middle' }); });
      return xs;
    };
    // 循環。cx, cy: 中心、rx, ry: 半径、n: 段の数 → 段の中心 [[x, y], …]（上から時計回り）。段の間に回る矢印を描く
    const ring = (cx, cy, rx, ry, n, o) => {
      o = o || {}; const pad = o.pad || 0.42, at = a => [cx + rx * Math.cos(a), cy + ry * Math.sin(a)], ang = i => -Math.PI / 2 + (2 * Math.PI * i) / n;
      const path = [];
      for (let i = 0; i < n; i++) {
        const a = ang(i) + pad, b = ang(i + 1) - pad;
        arrow([0, 0.25, 0.5, 0.75, 1].map(t => at(a + (b - a) * t)), { head: 13 });
        path.push(Array.from({ length: 13 }, (_, k) => at(a + ((b - a) * k) / 12)));
      }
      // 動かす（頼まれたときだけ）。印が、消えずに回り続ける
      return Object.assign(Array.from({ length: n }, (_, i) => at(ang(i))), { path, play: o => play(path, Object.assign({ rest: 0, fade: 0 }, o)) });
    };
    // ピラミッド。x: 中心、b: 底、w: 底辺、h: 高さ、n: 段数、{ main: 主役の番号 } → 上からの段 [{ x, y, w }]（y は段の中心、w はそこでの幅）
    const pyramid = (x, b, w, h, n, o) => {
      o = o || {}; const gap = 8, lh = h / n, top = b - h, half = yy => (w / 2) * ((yy - top) / h);
      return Array.from({ length: n }, (_, i) => {
        const y1 = top + i * lh + (i ? gap : 0), y2 = top + (i + 1) * lh;
        const p = [[x - half(y1), y1], [x + half(y1), y1], [x + half(y2), y2], [x - half(y2), y2]];
        add(rc.polygon(p, under())); PG(p, i === o.main ? hach(C.ink, 4) : solid(C.raised));
        return { x, y: (y1 + y2) / 2, w: half((y1 + y2) / 2) * 2 };
      });
    };

    // ── 重なり・原因・量・対応・データ・画面・体験の型の骨組み ──
    // ベン図。cx, cy: 全体の中心、r: 円の半径、n: 円の数（2 か 3）、
    // { d: 円の中心の間隔, hi: 注目する区画（青の斜線）。'ab' は a と b だけが重なる所、'a' は a だけの所。配列で複数 }
    // 円は a が左、b が右、c が下 → { a, b, c, ab, bc, ac, abc: 区画の中心 [x, y], o: 円の中心, r }
    const venn = (cx, cy, r, n, o) => {
      o = o || {}; n = n === 3 ? 3 : 2;
      const d = o.d || r * (n === 3 ? 1.15 : 1.25), m = d / Math.sqrt(3);
      const cs = n === 3 ? [[cx - d / 2, cy - m / 2], [cx + d / 2, cy - m / 2], [cx, cy + m]] : [[cx - d / 2, cy], [cx + d / 2, cy]];
      const el = (t, a) => { const e = document.createElementNS(NS, t); for (const k in a) e.setAttribute(k, a[k]); return e; };
      // 区画の塗り。内側になる円どうしを切り抜きで重ね、外側になる円はマスクで抜く
      [].concat(o.hi || []).forEach(k => {
        const id = 'zukai-venn-' + (uid++), ins = cs.filter((_, i) => k.includes('abc'[i])), out = cs.filter((_, i) => !k.includes('abc'[i]));
        if (!ins.length) return;
        const defs = add(el('defs', {})), far = { x: cx - 3 * r, y: cy - 3 * r, width: 6 * r, height: 6 * r };
        ins.forEach((c, i) => defs.appendChild(el('clipPath', i ? { id: id + i, 'clip-path': `url(#${id}${i - 1})` } : { id: id + i }))
          .appendChild(el('circle', { cx: c[0], cy: c[1], r: r - 4 })));
        const mk = defs.appendChild(el('mask', Object.assign({ id: id + 'm', maskUnits: 'userSpaceOnUse' }, far)));
        mk.appendChild(el('rect', Object.assign({ fill: '#fff' }, far)));
        out.forEach(c => mk.appendChild(el('circle', { cx: c[0], cy: c[1], r: r + 1, fill: '#000' })));
        add(el('g', { 'clip-path': `url(#${id}${ins.length - 1})`, mask: `url(#${id}m)` }))
          .appendChild(rc.rectangle(ins[0][0] - r, ins[0][1] - r, 2 * r, 2 * r, base({ stroke: 'none', fill: C.blue, fillStyle: 'hachure', hachureGap: 9, fillWeight: 1.5 })));
      });
      cs.forEach(c => O(c[0], c[1], 2 * r, { roughness: 0.6 }));
      if (n === 2) return { a: [cx - r, cy], b: [cx + r, cy], ab: [cx, cy], o: cs, r };
      const u = cs.map(c => [(c[0] - cx) / m, (c[1] - cy) / m]);
      const ts = (m + r + (Math.sqrt(4 * r * r - 3 * m * m) - m) / 2) / 2, tp = (r - m / 2 + Math.sqrt(r * r - (d * d) / 4)) / 2;
      const one = i => [cx + u[i][0] * ts, cy + u[i][1] * ts], two = i => [cx - u[i][0] * tp, cy - u[i][1] * tp];
      return { a: one(0), b: one(1), c: one(2), ab: two(2), bc: two(0), ac: two(1), abc: [cx, cy], o: cs, r };
    };
    // 特性要因図。x1〜x2, y: 背骨（右端の矢印の先が結果）、{ up: [上の大骨の付け根の x…], down: [下の大骨の付け根の x…], h: 大骨の高さ }
    // 大骨は 45° で、先が左に倒れる → { head: 結果の側の端 [x, y], up: [骨…], down: [骨…] }
    // 骨は { tip: 先 [x, y], at(t): 骨の上の点（0 が付け根、1 が先）, twig(t, 長さ, { main }): 小骨を左へ引く → { x: 左端, y, r: 右端 } }
    // main の小骨は、結果までの道（小骨 → 大骨 → 背骨）を太くする。主因は1つ
    const fishbone = (x1, x2, y, o) => {
      o = o || {}; const h = o.h || 150, thick = { strokeWidth: 4.5 };
      arrow([[x1, y], [x2, y]], { head: 14 });
      const bone = (bx, dir) => {
        const at = t => [bx - h * t, y + dir * h * t];
        L(bx, y, bx - h, y + dir * h);
        const twig = (t, len, oo) => {
          const [px, py] = at(t), main = oo && oo.main;
          L(px - len, py, px, py, main ? thick : { strokeWidth: 2 });
          if (main) { L(px, py, bx, y, thick); L(bx, y, x2, y, thick); tip([[bx, y], [x2, y]], 17, thick); }
          return { x: px - len, y: py, r: px };
        };
        return { tip: at(1), at, twig };
      };
      return { head: [x2, y], up: (o.up || []).map(bx => bone(bx, -1)), down: (o.down || []).map(bx => bone(bx, 1)) };
    };
    // グラフ（折れ線）。x, y: 枠の左上、w, h: 枠、{ xs: 横の目盛りの名前[], ys: 縦の目盛りの値[], max: 縦の上限（既定は ys の最大）, unit: 縦の単位, pad: 左右の空き }
    // → { x(i): i 番目の目盛りの x, y(v): 値の y, pt(i, v), line(値[], { main, accent, name }): 折れ線。main は太い黒、ほかは灰。name は右端に書く → 点の座標,
    //     limit(v, 名前): 限度の横の破線, at(i, 名前, { accent }): 節目の縦の破線。名前は線の上端の右に付く。i は 2.5 のように目盛りの間でもよい }
    const chart = (x, y, w, h, o) => {
      o = o || {}; const xs = o.xs || [], ys = o.ys || [], max = o.max || Math.max(1, ...ys), pad = o.pad == null ? 56 : o.pad;
      const X = i => x + pad + ((w - 2 * pad) * i) / Math.max(1, xs.length - 1), Y = v => y + h - (h * v) / max;
      ys.forEach(v => {
        if (v) L(x, Y(v), x + w, Y(v), { stroke: C.line, strokeWidth: 1.2, roughness: 0.4 });
        T(x - 14, Y(v), String(v), { size: 16, anchor: 'end', fill: C.grey });
      });
      if (o.unit) T(x - 14, y - 26, o.unit, { size: 15, anchor: 'end', fill: C.grey });
      L(x, y - 8, x, y + h); L(x, y + h, x + w, y + h);
      xs.forEach((s, i) => { L(X(i), y + h, X(i), y + h + 9, { strokeWidth: 2, roughness: 0.5 }); T(X(i), y + h + 30, s, { size: 17, anchor: 'middle' }); });
      const line = (vals, oo) => {
        oo = oo || {}; const col = oo.accent ? C[oo.accent] : oo.main ? C.ink : C.grey, pts = vals.map((v, i) => [X(i), Y(v)]), end = pts[pts.length - 1];
        PL(pts, { stroke: col, strokeWidth: oo.main ? 4.5 : 2.5, roughness: 0.7 });
        pts.forEach(p => O(p[0], p[1], oo.main ? 15 : 12, { stroke: col, strokeWidth: 2, roughness: 0.5, fill: oo.main ? col : C.raised, fillStyle: 'solid' }));
        if (oo.name) T(end[0] + 20, end[1], oo.name, { size: 18, fill: col });
        return pts;
      };
      const limit = (v, s) => {
        L(x, Y(v), x + w, Y(v), { strokeWidth: 2, strokeLineDash: [7, 6], roughness: 0.6 });
        if (s) T(x + w, Y(v) - 16, s, { size: 15, anchor: 'end', fill: C.grey });
      };
      const at = (i, s, oo) => {
        L(X(i), y - (s ? 46 : 8), X(i), y + h, { stroke: (oo && oo.accent && C[oo.accent]) || C.grey, strokeWidth: 2, strokeLineDash: [7, 6], roughness: 0.6 });
        if (s) T(X(i) + 12, y - 34, s, { size: 18 });
      };
      return { x: X, y: Y, pt: (i, v) => [X(i), Y(v)], line, limit, at };
    };
    // マトリクス（行と列の交差）。x, y: 左上、w: 全幅、cs: 列の名前[]、rows: 行の名前[]、
    // { head: 行の見出しの幅, top: 列の見出しの高さ, rowH: 行の高さ, indent: 行の名前の左の空き, hi: 注目する行の番号（交差の側に青の斜線） }
    // 列の名前は見出しの下端に、行の名前は左に寄せて書く。top・indent を広げると、名前の上・左に絵を置ける
    // 印は1種類だけ。大きさや色を変えると、当てはまり方の差に読まれる。答えは、注目する行の青で示す
    // → { x(c): 列の中心, y(r): 行の中心, cell(r, c): 交差の中心 [x, y], dot(r, c): 当てはまる印, top: 見出しの線の y, bottom }
    const matrix = (x, y, w, cs, rows, o) => {
      o = o || {}; const head = o.head || 220, top = o.top || 56, rh = o.rowH || 64, cw = (w - head) / cs.length, y0 = y + top, yb = y0 + rh * rows.length;
      const X = c => x + head + cw * (c + 0.5), Y = r => y0 + rh * (r + 0.5);
      if (o.hi != null) add(rc.rectangle(x + head + 6, y0 + rh * o.hi + 6, w - head - 10, rh - 12, base({ stroke: 'none', fill: C.blue, fillStyle: 'hachure', hachureGap: 9, fillWeight: 1.5 })));
      cs.forEach((s, c) => {
        if (s) T(X(c), y0 - 24, s, { size: 18, anchor: 'middle' });
        if (c) L(x + head + cw * c, y0, x + head + cw * c, yb, { stroke: C.grey, strokeWidth: 1.2, strokeLineDash: [4, 7], roughness: 0.5 });
      });
      rows.forEach((s, r) => {
        if (s) T(x + (o.indent == null ? 12 : o.indent), Y(r), s, { size: 18 });
        if (r) L(x, y0 + rh * r, x + w, y0 + rh * r, { stroke: C.grey, strokeWidth: 1.5, roughness: 0.6 });
      });
      L(x, y0, x + w, y0); L(x, yb, x + w, yb, { strokeWidth: 2 }); L(x + head, y0, x + head, yb, { strokeWidth: 2 });
      const dot = (r, c) => O(X(c), Y(r), 24, { roughness: 0.6, fill: C.ink, fillStyle: 'solid' });
      return { x: X, y: Y, cell: (r, c) => [X(c), Y(r)], dot, top: y0, bottom: yb };
    };
    // ER図の箱（エンティティ）。x, y: 左上、w: 幅、名前、項目[]、{ main: 主役（帯が黒ベタ）, keys: 上から何行が主キーか（既定 1。その下に線を引く）, rowH }
    // → { x, y, w, h, cx, bottom, row(i): i 番目の項目の { y, l: 左の辺の点, r: 右の辺の点 } }
    const entity = (x, y, w, label, items, o) => {
      o = o || {}; const band = 44, pad = 8, rh = o.rowH || 34, keys = o.keys == null ? 1 : o.keys, h = band + pad * 2 + rh * items.length;
      const ry = i => y + band + pad + rh * (i + 0.5);
      tag(RH(x, y, w, h, solid(C.raised)), 'box', [x, y, w, h], label);
      if (o.main) R(x, y, w, band, solid(C.ink)); else L(x, y + band, x + w, y + band, { strokeWidth: 2 });
      T(x + w / 2, y + band / 2 + 1, label, { size: 20, anchor: 'middle', fill: o.main ? C.onInk : C.ink });
      items.forEach((s, i) => T(x + 16, ry(i), s, { size: 17 }));
      if (keys && keys < items.length) L(x + 10, ry(keys) - rh / 2, x + w - 10, ry(keys) - rh / 2, { stroke: C.grey, strokeWidth: 1.5, roughness: 0.5 });
      return { x, y, w, h, cx: x + w / 2, bottom: y + h, row: i => ({ y: ry(i), l: [x, ry(i)], r: [x + w, ry(i)] }) };
    };
    // ER図の線。p, q: 箱の辺の上の点（entity の row(i).l / .r）。{ a, b: p 側・q 側の数。'1' は短い縦線（1つ）、'n' は鳥の足（多）, main: 要の線（太い）, via: 折れる所の x }
    const relate = (p, q, o) => {
      o = o || {}; const mx = o.via != null ? o.via : (p[0] + q[0]) / 2, st = { strokeWidth: o.main ? 4.5 : 2.5, roughness: 0.7 };
      tag(PL(p[1] === q[1] ? [p, q] : [p, [mx, p[1]], [mx, q[1]], q], st), 'arrow');
      const end = (e, kind) => {
        const s = Math.sign(mx - e[0]) || 1, fine = { strokeWidth: 2.5, roughness: 0.5 };
        if (kind === 'n') { L(e[0] + s * 18, e[1], e[0] + s * 2, e[1] - 16, fine); L(e[0] + s * 18, e[1], e[0] + s * 2, e[1] + 16, fine); }
        else L(e[0] + s * 13, e[1] - 11, e[0] + s * 13, e[1] + 11, fine);
      };
      end(p, o.a || '1'); end(q, o.b || 'n');
    };
    // ワイヤーフレームの画面。x, y: 左上、w, h: 外形、名前（上の帯に書く）、{ kind: 'phone'（既定）/ 'window', pad: 左右の空き }
    // → { x, y, w, h, cx: 中身を置く場所, bar(y, 幅の割合, { h, dx: 左の空き }): 文字の代わりの灰の棒, field(y, 名前, { value }): 入力欄, button(y, 名前, { main }): ボタン,
    //     l(y), r(y): 外形の左・右の辺の点（画面の間の矢印に使う） }
    // bar・field・button の y は上端。置いた物の { y: 中心, bottom: 下端, l: 左の辺の点, r: 右の辺の点 } を返す。主役のボタンは黒ベタ
    const screen = (x, y, w, h, label, o) => {
      o = o || {}; const win = o.kind === 'window', pad = o.pad || 20, top = win ? 40 : 64, ix = x + pad, iw = w - pad * 2, soft = { stroke: C.grey, strokeWidth: 3, roughness: 0.4 };
      if (win) { RH(x, y, w, h, solid(C.raised)); for (let i = 0; i < 3; i++) O(x + 18 + i * 16, y + 20, 9, { stroke: C.grey, strokeWidth: 1.5, roughness: 0.4 }); }
      else { RR(x, y, w, h, 24, solid(C.raised)); cap(L(x + w / 2 - 16, y + 14, x + w / 2 + 16, y + 14, soft)); cap(L(x + w / 2 - 28, y + h - 14, x + w / 2 + 28, y + h - 14, soft)); }
      if (label) T(x + w / 2, y + (win ? 21 : 41), label, { size: 18, anchor: 'middle' });
      L(x, y + top, x + w, y + top, { strokeWidth: 1.5, roughness: 0.5 });
      const pos = (cy, hh) => ({ y: cy, bottom: cy + hh / 2, l: [ix, cy], r: [ix + iw, cy] });
      const grey = (x1, x2, yy, hh) => cap(L(x1, yy, x2, yy, { stroke: C.line, strokeWidth: hh, roughness: 0.4 }));
      const bar = (yy, k, oo) => { oo = oo || {}; const hh = oo.h || 10, dx = oo.dx || 0; grey(ix + dx + hh / 2, ix + dx + (iw - dx) * (k || 1) - hh / 2, yy + hh / 2, hh); return pos(yy + hh / 2, hh); };
      const field = (yy, s, oo) => {
        T(ix, yy + 9, s, { size: 15, fill: C.grey });
        R(ix, yy + 24, iw, 42, { strokeWidth: 2, roughness: 0.7 });
        if (oo && oo.value) T(ix + 12, yy + 46, oo.value, { size: 17 }); else grey(ix + 16, ix + iw * 0.6, yy + 45, 9);
        return pos(yy + 45, 42);
      };
      const button = (yy, s, oo) => {
        const main = oo && oo.main, bh = 46;
        tag(RH(ix, yy, iw, bh, solid(main ? C.ink : C.raised)), 'box', [ix, yy, iw, bh], s);
        T(x + w / 2, yy + bh / 2 + 1, s, { size: 18, anchor: 'middle', fill: main ? C.onInk : C.ink });
        return pos(yy + bh / 2, bh);
      };
      return { x: ix, y: y + top, w: iw, h: h - top - (win ? 0 : 28), cx: x + w / 2, bar, field, button, l: yy => [x, yy], r: yy => [x + w, yy] };
    };
    // ジャーニーマップ。x, y: 左上、w: 全幅、段階[]、
    // { head: 行の見出しの幅, top: 段階の名前の高さ, act: 上の行（場面）の高さ, mood: 下の行（気持ち）の高さ, rows: 行の名前, ends: 気持ちの上端と下端の名前, main: 主役の段階の番号 }
    // → { x: 段階の中心[], b: 上の行の絵の足元, mood(値[], { low }): 気持ちの線。値は −1（つらい）〜 1（うれしい）。low 番目の点が注意の記号になる → 点の座標, bottom }
    const journey = (x, y, w, stages, o) => {
      o = o || {}; const head = o.head || 130, top = o.top || 52, ah = o.act || 190, mh = o.mood || 190, cw = (w - head) / stages.length;
      const y1 = y + top, y2 = y1 + ah, y3 = y2 + mh, mid = (y2 + y3) / 2, amp = mh / 2 - 36, xs = stages.map((_, i) => x + head + cw * (i + 0.5));
      const rows = o.rows || ['場面', '気持ち'], ends = o.ends || ['うれしい', 'つらい'];
      stages.forEach((s, i) => {
        if (i === o.main) box(xs[i] - tw(s, 18) / 2 - 20, y + 2, tw(s, 18) + 40, top - 16, s, { role: 'main' });
        else T(xs[i], y + top / 2 - 5, s, { size: 18, anchor: 'middle' });
        if (i) L(x + head + cw * i, y1, x + head + cw * i, y3, { stroke: C.grey, strokeWidth: 1.2, strokeLineDash: [4, 7], roughness: 0.5 });
      });
      L(x, y1, x + w, y1); L(x, y2, x + w, y2, { stroke: C.grey, strokeWidth: 1.5, roughness: 0.6 }); L(x, y3, x + w, y3, { strokeWidth: 2 }); L(x + head, y1, x + head, y3, { strokeWidth: 2 });
      T(x + head / 2, (y1 + y2) / 2, rows[0], { size: 18, anchor: 'middle' }); T(x + head / 2, mid, rows[1], { size: 18, anchor: 'middle' });
      L(x + head, mid, x + w, mid, { stroke: C.grey, strokeWidth: 1.5, strokeLineDash: [7, 7], roughness: 0.5 });
      T(x + head + 12, y2 + 20, ends[0], { size: 15, fill: C.grey }); T(x + head + 12, y3 - 20, ends[1], { size: 15, fill: C.grey });
      const mood = (vals, oo) => {
        oo = oo || {}; const pts = vals.map((v, i) => [xs[i], mid - amp * v]);
        // 点ごとに水平になる曲線。点より低い谷や、点より高い山を作らない
        P(pts.map((p, i) => { const q = pts[i - 1], k = q && (p[0] - q[0]) / 2; return q ? `C ${q[0] + k} ${q[1]}, ${p[0] - k} ${p[1]}, ${p[0]} ${p[1]}` : `M ${p[0]} ${p[1]}`; }).join(' '), { strokeWidth: 3.5, roughness: 0.8 });
        pts.forEach((p, i) => i === oo.low ? mark(p[0], p[1], 'alert', { s: 0.8 }) : O(p[0], p[1], 17, { strokeWidth: 2.5, roughness: 0.6, fill: C.raised, fillStyle: 'solid' }));
        return pts;
      };
      return { x: xs, b: y2 - 18, top: y1, mid, mood, bottom: y3 };
    };

    return {
      C, tw, base, hach, mesh, solid, L, R, O, P, PL, PG, RH, RR, PH, GH, cap, T, heading, sign, arrow, elbow, ground,
      person, figure, robot, crate, conveyor, queue, stack, desk, monitor, gate, board, doc, clipboard, lock, magnifier, lamp, bars, phone, safe,
      mark, cloud, bank, coin, mail, calendar, key, shield, bug, flag, bulb, icon,
      motion, sun, moon, scale, bridge, shelf,
      box, cylinder, state, dot, diamond, code,
      zone, card, gauge, dots, stop, legend, zoom,
      play, say, film, cols, sequence, lanes, layers, branch, quadrant, gantt, axis, ring, pyramid,
      venn, fishbone, chart, matrix, entity, relate, screen, journey,
    };
  }
  // 動きを止める。seek(t): 時刻 t 秒の絵で止める（確認用・動画のコマ）。still(): 印を消し、描き足しは描き終えた静止図にする（PNG 用）
  const seek = t => anims.forEach(a => { a.stop = true; a.seek(t); });
  const still = () => anims.forEach(a => { a.stop = true; a.still(); });
  // 描き足し（動画）。lines(): 声で読む文。time(声の長さ[]): 時間割を作り直す。1ページに film は1つ
  const lines = () => (films[0] ? films[0].lines() : []);
  const time = lens => (films[0] ? films[0].time(lens) : null);
  g.Zukai = { create, THEME, FONT, seek, still, lines, time };
})(typeof window !== 'undefined' ? window : globalThis);
