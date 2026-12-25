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
    brick: '#c9856a',    // れんが・屋根
    leaf: '#8cc97a',     // 草木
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
  // SVG の要素を作る
  const el = (name, attrs) => { const e = document.createElementNS(NS, name); for (const k in attrs) e.setAttribute(k, attrs[k]); return e; };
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
      if (opt.background !== false) add(el('rect', { width: opt.width, height: opt.height, fill: C.surface }));
    }

    // ── 基本の線と面 ──
    const base = o => Object.assign({ roughness: 1.2, bowing: 1, stroke: C.ink, strokeWidth: 2.5, seed: seed++ }, o);
    // 塗り：斜線・網目・ベタ。o に、線の指定を足せる
    const hach = (c, gap, o) => Object.assign({ fill: c, fillStyle: 'hachure', hachureGap: gap || 5, fillWeight: 1.5 }, o);
    // 赤（注意）の面は網目にする。赤と緑は明るさが近く、色だけでは見分けにくい人がいる（SKILL.md 4章）
    const mesh = (c, gap, o) => Object.assign({ fill: c, fillStyle: 'cross-hatch', hachureGap: gap || 8, fillWeight: 1.2 }, o);
    const solid = (c, o) => Object.assign({ fill: c, fillStyle: 'solid' }, o);
    // 使い回す塗りと線
    const spot = hach(C.blue, 9, { stroke: 'none' });                                              // 注目する所（青の斜線、枠なし）
    const barFill = main => (main ? hach(C.ink, 3.5) : hach(C.grey, 5, { stroke: C.grey }));        // 棒（主役は黒、ほかは灰）
    const guide = { stroke: C.grey, strokeWidth: 1.5, strokeLineDash: [7, 7], roughness: 0.5 };    // 目安の破線（時間の線・軸の真ん中）
    const colLine = { stroke: C.grey, strokeWidth: 1.2, strokeLineDash: [4, 7], roughness: 0.5 };  // 表の列の境
    const rowLine = { stroke: C.grey, strokeWidth: 1.5, roughness: 0.6 };                          // 表の行の境
    const limitLine = { strokeWidth: 2, strokeLineDash: [7, 6], roughness: 0.6 };                  // 限度・節目の破線
    // 線の太さの倍率。小さく描いても、0.8 倍より細くしない
    const lw = s => Math.max(0.8, s);
    // 機械の検査（scripts/render.mjs）のための目印。見た目は変えない
    const tag = (n, kind, b, label) => {
      n.setAttribute('data-z', kind);
      if (b) n.setAttribute('data-b', b.join(' '));
      if (label != null) n.setAttribute('data-label', label);
      return n;
    };
    // 下に敷く白。seed を固定して、書き出すたびに同じ形にする（roughness 0 でも、rough.js は線の制御点を乱数で決める）
    const under = c => solid(c || C.raised, { stroke: 'none', roughness: 0, seed: 1 });
    const L = (a, b, c, d, o) => add(rc.line(a, b, c, d, base(o)));
    const R = (x, y, w, h, o) => add(rc.rectangle(x, y, w, h, base(o)));
    const O = (x, y, d, o) => add(rc.circle(x, y, d, base(o)));
    const P = (d, o) => add(rc.path(d, base(o)));
    const PL = (pts, o) => add(rc.linearPath(pts, base(o)));
    const PG = (pts, o) => add(rc.polygon(pts, base(o)));
    const E = (x, y, w, h, o) => add(rc.ellipse(x, y, w, h, base(o)));
    // 白を敷いてから描く四角・パス・多角形・角の丸い四角（後ろの線を透かさない）。c: 敷く色（既定は白い面）
    const RH = (x, y, w, h, o) => { add(rc.rectangle(x, y, w, h, under())); return R(x, y, w, h, o); };
    const PH = (d, o, c) => { add(rc.path(d, under(c))); return P(d, o); };
    const GH = (pts, o) => { add(rc.polygon(pts, under())); return PG(pts, o); };
    const RR = (x, y, w, h, r, o) => PH(`M ${x + r} ${y} h ${w - 2 * r} q ${r} 0 ${r} ${r} v ${h - 2 * r} q 0 ${r} ${-r} ${r} h ${-(w - 2 * r)} q ${-r} 0 ${-r} ${-r} v ${-(h - 2 * r)} q 0 ${-r} ${r} ${-r} Z`, o);
    // 線の端と角を丸くする（手足・取っ手・記号）
    const cap = n => (n.setAttribute('stroke-linecap', 'round'), n.setAttribute('stroke-linejoin', 'round'), n);

    // ── 文字 ──
    const T = (x, y, s, o) => {
      o = o || {};
      const t = el('text', Object.assign({ x, y, 'font-family': FONT, 'font-size': o.size || 18, fill: o.fill || C.ink, 'text-anchor': o.anchor || 'start', 'dominant-baseline': 'central' },
        o.halo && { 'paint-order': 'stroke', stroke: o.halo === true ? C.raised : o.halo, 'stroke-width': 6, 'stroke-linejoin': 'round' }));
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
      RH(x - w / 2, y - h / 2, w, h, solid(C.raised, { strokeWidth: 2 }));
      return T(x, y + 1, s, { size, anchor: 'middle' });
    };
    // 矢印の頭。最後の2点の向きに付ける
    const tip = (pts, head, o) => {
      const [ax, ay] = pts[pts.length - 2], [bx, by] = pts[pts.length - 1];
      const a = Math.atan2(by - ay, bx - ax);
      for (const d of [0.5, -0.5]) {
        L(bx, by, bx - head * Math.cos(a + d), by - head * Math.sin(a + d), Object.assign({}, o, { roughness: 0.8, strokeLineDash: undefined }));
      }
    };
    // 線を引いて、頭を付ける。draw: 線の引き方、size: 頭の大きさの既定（{ head } で替えられる）
    const shaft = (draw, size) => (pts, o) => {
      const { head, ...st } = o || {};
      tag(draw(pts, st), 'arrow');
      tip(pts, head || size, st);
      return pts;
    };
    // 矢印。pts は通過点（2点なら直線、3点以上は曲線）
    const arrow = shaft((pts, o) => (pts.length === 2 ? L(pts[0][0], pts[0][1], pts[1][0], pts[1][1], o) : add(rc.curve(pts, base(o)))), 13);
    // 折れ線の矢印。pts の点を直線でつなぐ（直角に曲げる経路に使う）
    const elbow = shaft(PL, 12);
    const ground = (x1, x2, y, o) => L(x1, y, x2, y, Object.assign({ stroke: C.grey, strokeWidth: 2 }, o));

    // 描かずに、部品が返す位置だけを得る（持ち物を、人より先に描くとき）。fn の中で描いた物は消し、線のゆらぎの番号も戻す
    const peek = fn => {
      const n = svg.childNodes.length, sd = seed, bn = beat && beat.nodes.length, r = fn();
      while (svg.childNodes.length > n) svg.removeChild(svg.lastChild);
      seed = sd; if (beat) beat.nodes.length = bn;
      return r;
    };
    // 細部の線と、塗った点（人・小道具・アイコンで使う）
    const fine = o => Object.assign({ strokeWidth: 2, roughness: 0.7 }, o);
    const blob = (x, y, d, col) => O(x, y, d, solid(col || C.ink, { stroke: col || C.ink, strokeWidth: 1, roughness: 0.4 }));

    // ── 人とエージェント ──
    // 汗のしずく（困っている）。x, y: 上の先、k: 倍率
    const drop = (x, y, k) => P(`M ${x} ${y} q ${5 * k} ${9 * k} 0 ${14 * k} q ${-5 * k} ${-5 * k} 0 ${-14 * k} Z`, solid(C.water, { strokeWidth: 1.2, roughness: 0.6 }));
    // 人（胸像・顔なし）。頭と肩を離して描く。x: 中心、b: 足元の線、{ s: 倍率, side: 脇役, sweat: 汗, paper: 紙を持つ }
    const person = (x, b, o) => {
      o = o || {}; const s = o.s || 1, X = d => x + d * s, Y = d => b - d * s, col = o.side ? C.grey : C.ink;
      // 肩から下。えりのくぼみを入れる
      const d = `M ${X(-36)} ${b} C ${X(-36)} ${Y(30)}, ${X(-30)} ${Y(50)}, ${X(-12)} ${Y(56)} Q ${x} ${Y(47)} ${X(12)} ${Y(56)} C ${X(30)} ${Y(50)}, ${X(36)} ${Y(30)}, ${X(36)} ${b} Z`;
      PH(d, hach(col, o.side ? 5 : 4, { hachureAngle: -50, stroke: col }), C.surface);
      E(x, Y(86), 44 * s, 48 * s, solid(C.raised, { stroke: col }));
      if (o.sweat) { drop(X(33), Y(112), s); drop(X(42), Y(96), s * 0.85); }
      if (o.paper) {
        RH(X(-48), Y(58), 22 * s, 28 * s, solid(C.raised, { strokeWidth: 2 }));
        for (const dy of [49, 42]) L(X(-43), Y(dy), X(-31), Y(dy), { stroke: C.grey, strokeWidth: 1.5, roughness: 0.5 });
      }
    };
    // 動く人（全身・顔なし）。動作を文字でなくポーズで見せる。x: 中心、b: 足元、
    // { s: 倍率, side: 脇役, dir: 向き（1 右 / -1 左）, sweat: 汗（困っている）, seat: false でいすを描かない（sit）,
    //   pose: 'stand' 立つ / 'walk' 歩く / 'run' 走る / 'give' 渡す / 'carry' 運ぶ / 'push' 押す / 'pull' 引く / 'lift' 持ち上げる / 'point' 指す / 'read' 手元の物を見る（スマホ・書類） /
    //         'look' のぞきこむ / 'talk' 説明する / 'stop' 手で止める / 'wave' 手を振る / 'sit' 座る / 'wait' 待つ / 'lost' 迷う /
    //         'shrug' 分からない / 'cheer' 喜ぶ / 'slump' 落ち込む / 'bow' 頭を下げる }
    // → { hand: 前の手の先, hold: 持ち物の底の中心（crate などの x, b に渡す。push は押す物の左下）, over: 頭の上（mark を置く）, head: 頭の中心 }
    // 姿勢は、胴の傾き（lean。度。前が正）・腰の位置（hip）・頭のずれ（head）・脚（腰からの通過点）・腕（肩からのずれ：ひじ、手）で決める
    const POSES = {
      stand: { legs: [[[-8, 2], [-1, 2]], [[8, 2], [15, 2]]], arms: [[[-6, -17], [-4, -33]], [[6, -17], [4, -33]]] },
      walk: { lean: 5, legs: [[[-9, 26], [-21, 7], [-14, 2]], [[12, 25], [17, 2], [25, 2]]], arms: [[[-10, -15], [-17, -28]], [[9, -15], [19, -25]]] },
      run: { lean: 17, hip: [0, 49], legs: [[[-13, 31], [-33, 22], [-40, 15]], [[21, 41], [20, 17], [29, 14]]], arms: [[[-15, -7], [-24, -21]], [[13, -11], [27, 0]]] },
      give: { lean: 5, legs: [[[-9, 2], [-2, 2]], [[9, 2], [16, 2]]], arms: [[[-6, -17], [-5, -33]], [[15, -10], [31, -8]]], hold: [16, -2] },
      carry: { lean: -4, legs: [[[-9, 26], [-20, 7], [-13, 2]], [[12, 25], [16, 2], [24, 2]]], arms: [[[20, -18], [46, -22]], [[11, -19], [28, -22]]], hold: [20, -1] },
      push: { lean: 23, hip: [-8, 45], legs: [[[-17, 27], [-36, 6], [-29, 2]], [[11, 26], [4, 2], [12, 2]]], arms: [[[21, -4], [43, 0]], [[14, -7], [31, -3]]], floor: 1 },
      pull: { lean: -20, hip: [6, 43], legs: [[[-2, 22], [-10, 2], [-3, 2]], [[18, 26], [30, 2], [38, 3]]], arms: [[[18, -8], [44, -10]], [[13, -9], [31, -10]]], hold: [10, 0] },
      lift: { legs: [[[-11, 2], [-4, 2]], [[11, 2], [18, 2]]], arms: [[[-9, 17], [-7, 44]], [[9, 17], [7, 44]]], hold: [-20, 3] },
      point: { lean: -3, legs: [[[-8, 2], [-1, 2]], [[8, 2], [15, 2]]], arms: [[[-6, -17], [-5, -33]], [[15, 11], [33, 29]]] },
      read: { lean: 4, legs: [[[-8, 2], [-1, 2]], [[8, 2], [15, 2]]], arms: [[[-6, -17], [-4, -33]], [[9, -16], [22, -3]]], head: [3, -2], hold: [7, 1] },
      look: { lean: 26, hip: [-4, 45], legs: [[[-9, 24], [-12, 2], [-5, 2]], [[10, 25], [6, 2], [14, 2]]], arms: [[[-2, -18], [4, -30]], [[12, -11], [28, -15]]], head: [3, -2] },
      talk: { lean: 2, legs: [[[-8, 2], [-1, 2]], [[8, 2], [15, 2]]], arms: [[[-8, -16], [-10, -31]], [[11, -13], [28, -3]]] },
      stop: { lean: -5, legs: [[[-10, 2], [-3, 2]], [[10, 2], [17, 2]]], arms: [[[-6, -17], [-5, -33]], [[18, 0], [36, 3]]], palm: 1 },
      wave: { legs: [[[-8, 2], [-1, 2]], [[8, 2], [15, 2]]], arms: [[[-6, -17], [-4, -33]], [[13, 10], [22, 30]]], wave: 1 },
      sit: { lean: 3, hip: [-8, 31], legs: [[[14, 33], [15, 2], [23, 2]], [[18, 30], [20, 2], [28, 2]]], arms: [[[6, -18], [22, -20]], [[9, -17], [27, -17]]], seat: 1 },
      wait: { legs: [[[-9, 2], [-2, 2]], [[11, 24], [14, 2], [22, 2]]], arms: [[[-17, -15], [-2, -31]], [[17, -15], [2, -31]]] },
      lost: { lean: -3, legs: [[[-8, 2], [-1, 2]], [[8, 2], [15, 2]]], arms: [[[-6, -17], [-5, -33]], [[19, 5], [5, 25]]], head: [-2, 0] },
      shrug: { legs: [[[-8, 2], [-1, 2]], [[8, 2], [15, 2]]], arms: [[[-9, -14], [-24, -5]], [[9, -14], [24, -5]]] },
      cheer: { lean: -4, hip: [0, 50], legs: [[[-11, 28], [-13, 8], [-6, 5]], [[11, 28], [13, 8], [20, 5]]], arms: [[[-12, 13], [-22, 33]], [[12, 13], [22, 33]]], hop: 1 },
      slump: { lean: 13, hip: [-3, 44], legs: [[[-5, 23], [-9, 2], [-2, 2]], [[9, 24], [5, 2], [13, 2]]], arms: [[[1, -17], [3, -32]], [[3, -17], [6, -32]]], head: [5, -4] },
      bow: { lean: 52, hip: [-5, 46], legs: [[[-10, 2], [-3, 2]], [[2, 2], [9, 2]]], arms: [[[1, -17], [3, -31]], [[2, -17], [5, -31]]], head: [2, -3] },
    };
    const figure = (x, b, o) => {
      o = o || {}; const s = o.s || 1, d = o.dir === -1 ? -1 : 1, col = o.side ? C.grey : C.ink;
      const q = POSES[o.pose] || POSES.stand, t = ((q.lean || 0) * Math.PI) / 180, [hx, hy] = q.hip || [0, 46];
      const ln = { stroke: col, strokeWidth: 4.5 * lw(s), roughness: 0.7 };
      const pt = (dx, dy) => [x + d * dx * s, b - dy * s];
      // 胴の中の位置（u: 横、v: 腰からの高さ）を、傾けて置く
      const tor = (u, v) => [hx + u * Math.cos(t) + v * Math.sin(t), hy - u * Math.sin(t) + v * Math.cos(t)];
      const limb = ps => cap(PL(ps.map(p => pt(p[0], p[1])), ln));
      const arm = (i, m) => { const sh = tor(m * 13, 33), ps = [sh].concat(q.arms[i].map(a => [sh[0] + a[0], sh[1] + a[1]])); limb(ps); return ps[2]; };
      // いす（sit）。座面と背と脚。人より先に描く
      if (q.seat && o.seat !== false) {
        const st = { stroke: C.grey, strokeWidth: 3 * lw(s), roughness: 0.6 }, c = (a, e) => cap(L(...pt(a[0], a[1]), ...pt(e[0], e[1]), st));
        c([hx - 12, hy - 8], [hx - 14, hy + 30]); c([hx - 13, hy - 8], [hx + 14, hy - 8]); c([hx - 11, hy - 8], [hx - 12, 0]); c([hx + 12, hy - 8], [hx + 13, 0]);
      }
      // 脚 → 後ろの腕 → 胴 → 前の腕 → 頭の順に描き、前の腕を胴の手前に出す
      q.legs.forEach((leg, i) => limb([tor(i ? 5 : -5, 1)].concat(leg)));
      arm(0, -1);
      const B = (u, v) => pt(...tor(u, v)).join(' ');
      PH(`M ${B(-15, 34)} Q ${B(0, 39)} ${B(15, 34)} L ${B(12, 0)} Q ${B(0, -4)} ${B(-12, 0)} Z`, hach(col, o.side ? 5 : 4, { hachureAngle: -50, stroke: col }), C.surface);
      const hand = arm(1, 1), hd = tor(0, 57), head = pt(hd[0] + (q.head ? q.head[0] : 0), hd[1] + (q.head ? q.head[1] : 0));
      O(head[0], head[1], 31 * s, solid(C.raised, { stroke: col }));
      // 手のひら（stop）・開いた手（talk・shrug）・振る手の線（wave）・はねる線（cheer）
      const tick = (a, e, w) => cap(L(...pt(a[0], a[1]), ...pt(e[0], e[1]), { stroke: col, strokeWidth: (w || 2.5) * lw(s), roughness: 0.5 }));
      if (q.palm) tick([hand[0] + 1, hand[1] - 9], [hand[0] + 1, hand[1] + 10], 4.5);
      if (q.wave) for (const k of [1, 2]) cap(P(`M ${pt(hand[0] - 9 - k * 5, hand[1] + 3 + k * 4).join(' ')} Q ${pt(hand[0], hand[1] + 10 + k * 7).join(' ')} ${pt(hand[0] + 9 + k * 5, hand[1] + 3 + k * 4).join(' ')}`, { stroke: col, strokeWidth: 2 * lw(s), roughness: 0.5 }));
      if (q.hop) for (const m of [-1, 1]) tick([m * 26, 1], [m * 15, 1], 2.5);
      if (o.sweat) { drop(head[0] - d * 24 * s, head[1] - 22 * s, s * 0.8); drop(head[0] - d * 31 * s, head[1] - 7 * s, s * 0.68); }   // 汗は、頭の後ろに出す
      // 持ち物の底。押す物（push）は地面に置くので、足元の高さで返す
      const hold = q.hold || [16, -2];
      return { hand: pt(hand[0], hand[1]), hold: q.floor ? pt(hand[0] + 2, 0) : pt(hand[0] + hold[0], hand[1] + hold[1]), over: [head[0], head[1] - 41 * s], head };
    };
    // エージェント（ロボット。目は点だけ）。x: 中心、b: 足元、{ s: 倍率, off: 止まっている（灰色になり、目を閉じ、腕を下ろす）, dir: 向き（1 右 / -1 左）, pose: 'give' 前の腕を差し出す / 'point' 前の腕を上げる（書く・指す） }
    // → { hand: 前の手, hold: 持ち物の底の中心, over: 頭の上 }
    const robot = (x, b, o) => {
      o = o || {}; const s = o.s || 1, d = o.dir === -1 ? -1 : 1, X = v => x + v * s, Y = v => b - v * s, col = o.off ? C.grey : C.ink, k = lw(s);
      const ln = w => ({ stroke: col, strokeWidth: w * k, roughness: 0.6 });
      // 脚と足
      for (const dx of [-8, 8]) { cap(L(X(dx), Y(14), X(dx), Y(3), ln(3))); cap(L(X(dx - 5), Y(2), X(dx + 5), Y(2), ln(4))); }
      // 腕。動いているときは開き、止まっているときは下ろす。give は、前の腕をまっすぐ差し出す
      let hand = [X(d * 27), Y(26)];
      for (const m of [-1, 1]) {
        const act = m === d && !o.off && o.pose, give = act === 'give', up = act === 'point';
        const hx = X(m * (o.off ? 22 : give ? 36 : up ? 34 : 27)), hy = Y(o.off ? 20 : give ? 38 : up ? 56 : 26);
        cap(PL([[X(m * 17), Y(40)], [X(m * (give || up ? 26 : 23)), Y(give ? 39 : up ? 44 : 36)], [hx, hy]], ln(3)));
        O(hx, hy, 7 * s, solid(C.raised, { stroke: col, strokeWidth: 1.5, roughness: 0.5 }));
        if (m === d) hand = [hx, hy];
      }
      // 胴と、胸の窓
      RR(X(-17), Y(48), 34 * s, 34 * s, 5 * s, hach(col, 5, { hachureAngle: 60, stroke: col }));
      RH(X(-9), Y(41), 18 * s, 11 * s, solid(C.raised, { stroke: col, strokeWidth: 1.5, roughness: 0.5 }));
      L(X(-5), Y(35.5), X(o.off ? -1 : 5), Y(35.5), { stroke: col, strokeWidth: 2, roughness: 0.4 });
      // 首・頭・耳・アンテナ
      L(x, Y(48), x, Y(52), ln(3));
      for (const m of [-1, 1]) cap(L(X(m * 18.5), Y(68), X(m * 18.5), Y(60), ln(4)));
      L(x, Y(76), x, Y(85), ln(2));
      blob(x, Y(88), 7 * s, col);
      RR(X(-16), Y(76), 32 * s, 24 * s, 6 * s, solid(C.raised, { stroke: col }));
      for (const dx of [-6.5, 6.5]) {
        if (o.off) L(X(dx - 3), Y(64), X(dx + 3), Y(64), { stroke: col, strokeWidth: 2, roughness: 0.4 });
        else blob(X(dx), Y(64), 5.5 * s);
      }
      return { hand, hold: [hand[0] + d * 15 * s, hand[1] + 2 * s], over: [x, Y(112)] };
    };

    // ── 小道具 ──
    // 流れてくる箱（段ボール。ふたの合わせ目とテープ）。x: 中心、b: 底、{ s: 倍率, fill: 色 }
    const crate = (x, b, o) => {
      const { s = 1, ...st } = o || {};
      const n = RH(x - 13 * s, b - 23 * s, 26 * s, 23 * s, Object.assign(solid(C.cardboard, { strokeWidth: 2 }), st));
      L(x - 12 * s, b - 16 * s, x + 12 * s, b - 16 * s, { strokeWidth: 1.2, roughness: 0.5 });
      R(x - 3.5 * s, b - 22 * s, 7 * s, 10 * s, solid(C.kraft, { strokeWidth: 1, roughness: 0.4 }));
      return n;
    };
    // ベルトコンベア。帯の中にローラーが並ぶ。y: ベルトの上面（物はここに立たせる）
    const conveyor = (x1, x2, y) => {
      const h = 18, w = x2 - x1;
      RR(x1, y, w, h, h / 2, solid(C.steel));
      const n = Math.max(2, Math.round(w / 52));
      for (let i = 0; i <= n; i++) O(x1 + h / 2 + i * ((w - h) / n), y + h / 2, 9, solid(C.steelDark, { strokeWidth: 1.5, roughness: 0.5 }));
    };
    // 作業キュー（積んだ作業の札）。x: 左、b: 底、n: 段数
    const queue = (x, b, n) => {
      for (let i = 0; i < (n || 4); i++) {
        const y = b - (i + 1) * 20;
        RH(x, y, 46, 20, solid(C.raised, { strokeWidth: 2 }));
        R(x + 6, y + 6, 8, 8, solid(C.cardboard, { strokeWidth: 1, roughness: 0.5 }));
        L(x + 20, y + 10, x + 39, y + 10, { stroke: C.grey, strokeWidth: 2, roughness: 0.6 });
      }
    };
    // 書類の山。x: 左、b: 底、n: 枚数、{ w, h: 1枚の厚さ（既定 11）, label, labelAt: [名前を書く段] }
    const stack = (x, b, n, o) => {
      o = o || {}; const w = o.w || 104;
      for (let i = 0, y = b; i < n; i++) {
        // 紙は薄く描く（厚いと、本や板に見える）。名前を書く段だけ、字が入る厚さにする
        const named = o.labelAt && o.labelAt.includes(i), h = named ? Math.max(19, o.h || 0) : o.h || 11, dx = (i % 2 ? 8 : 0) + ((i * 7) % 5) - 2;
        y -= h;
        RH(x + dx, y, w, h, solid(C.raised, { strokeWidth: h < 15 ? 1.5 : 2 }));
        if (named) T(x + dx + 22, y + h / 2 + 1, o.label, { size: 15, fill: C.grey });
        else L(x + dx + 10, y + h / 2, x + dx + w * (i % 3 ? 0.42 : 0.6), y + h / 2, { stroke: C.line, strokeWidth: h < 15 ? 1.5 : 2, roughness: 0.6 });
      }
    };
    // 机。天板と、木の脚。y: 天板、{ h: 脚の長さ（既定 49。天板の下から床まで） }
    const desk = (x1, x2, y, o) => {
      for (const lx of [x1 + 14, x2 - 22]) RH(lx, y + 9, 8, (o && o.h) || 49, solid(C.wood, { strokeWidth: 2 }));
      RH(x1, y, x2 - x1, 10, solid(C.wood, { strokeWidth: 2 }));
    };
    // モニタ。b: 置く面
    const monitor = (x, y, w, h, b) => {
      const cx = x + w / 2;
      GH([[cx - 7, y + h - 2], [cx + 7, y + h - 2], [cx + 10, b - 5], [cx - 10, b - 5]], solid(C.steelDark, { strokeWidth: 2 }));
      RR(cx - 28, b - 6, 56, 6, 2, solid(C.steelDark, { strokeWidth: 2 }));
      RR(x, y, w, h, 5, solid(C.body));
      R(x + 6, y + 6, w - 12, h - 13, solid(C.raised, { stroke: 'none', roughness: 0.5 }));
      const ln = (a, c, yy, col, sw) => L(x + a, y + yy, x + c, y + yy, { stroke: col, strokeWidth: sw, roughness: 0.8 });
      ln(16, w * 0.52, h * 0.26, C.ink, 3); ln(16, w - 18, h * 0.44, C.grey, 2); ln(16, w * 0.7, h * 0.59, C.grey, 2); ln(16, w * 0.5, h * 0.74, C.grey, 2);
    };
    // 検査ゲート。柱と、合否の灯りが付いた看板。x: 中心、b: 足元、{ w, h, closed: 閉じている }
    const gate = (x, b, o) => {
      o = o || {}; const w = o.w || 64, h = o.h || 112;
      for (const m of [-1, 1]) RH(x + m * w / 2 - 4, b - h, 8, h, solid(C.steel, { strokeWidth: 2, roughness: 0.5, bowing: 0.3 }));
      if (o.closed) for (const k of [0.3, 0.62]) RH(x - w / 2 + 4, b - h * k - 4, w - 8, 8, solid(C.steelDark, { strokeWidth: 2, roughness: 0.5, bowing: 0.3 }));
      RR(x - w / 2 - 8, b - h - 28, w + 16, 28, 4, solid(C.steel));
      O(x, b - h - 14, 21, solid(C.raised, { strokeWidth: 1.5, roughness: 0.5 }));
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
    // 書類（1枚。角を折る）。{ lines: 行数（0 で白紙）, fill: 紙の色（C.kraft など）か塗り（z.mesh(C.red) など） }
    const doc = (x, y, w, h, o) => {
      o = o || {}; const n = o.lines == null ? 3 : o.lines, f = Math.min(w, h) * 0.24, sw = Math.min(2.5, Math.max(1.5, w / 22));
      GH([[x, y], [x + w - f, y], [x + w, y + f], [x + w, y + h], [x, y + h]], Object.assign(solid(C.raised), typeof o.fill === 'string' ? solid(o.fill) : o.fill, { strokeWidth: sw }));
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
      R(x + 5, y + 9, w - 10, h - 14, solid(C.raised, { strokeWidth: 1.5, roughness: 0.6 }));
      RR(x + w * 0.3, y - 7, w * 0.4, 15, 3, solid(C.steel, { strokeWidth: 2, roughness: 0.8 }));
      for (let i = 0; i < n; i++) {
        const yy = y + h * (0.34 + (0.46 / Math.max(1, n - 1)) * i);
        cap(PL([[x + w * 0.2, yy], [x + w * 0.26, yy + 5], [x + w * 0.37, yy - 7]], { strokeWidth: 2.5, roughness: 0.6 }));
        L(x + w * 0.48, yy, x + w * 0.8, yy, { stroke: C.grey, strokeWidth: 2, roughness: 0.8 });
      }
    };
    // 鍵（南京錠）。x: 中心、b: 底
    const lock = (x, b, o) => {
      o = o || {}; const s = o.s || 1;
      P(`M ${x - 9 * s} ${b - 22 * s} v ${-9 * s} a ${9 * s} ${9 * s} 0 0 1 ${18 * s} 0 v ${9 * s}`, { strokeWidth: 3.5 * lw(s), roughness: 0.7 });
      RR(x - 16 * s, b - 24 * s, 32 * s, 24 * s, 4 * s, solid(C.gold));
      blob(x, b - 14 * s, 6 * s);
      cap(L(x, b - 14 * s, x, b - 7 * s, { strokeWidth: 2.5 * lw(s), roughness: 0.4 }));
    };
    // 虫眼鏡。太いふちと、にぎり。x, y: レンズの中心、{ s, dir: -1 でにぎりが左下（既定は右下） }
    const magnifier = (x, y, o) => {
      o = o || {}; const s = o.s || 1, k = Math.min(1.4, lw(s)), d = o.dir === -1 ? -1 : 1;
      L(x + d * 11 * s, y + 11 * s, x + d * 19 * s, y + 19 * s, { strokeWidth: 3 * k, roughness: 0.6 });
      cap(L(x + d * 18 * s, y + 18 * s, x + d * 31 * s, y + 31 * s, { strokeWidth: 6.5 * k, roughness: 0.6 }));
      O(x, y, 34 * s, solid(C.glass, { strokeWidth: 3.5 * k }));
    };
    // 吊り照明。x: 中心、y: 天井、{ on: 点灯, floor: 明かりが届く y, spread: 明かりの半幅 }
    const lamp = (x, y, o) => {
      o = o || {}; const drop = o.drop || 30, t = y + drop;
      if (o.on && o.floor) {
        const sp = o.spread || 70;
        PG([[x - 18, t + 20], [x + 18, t + 20], [x + sp, o.floor], [x - sp, o.floor]],
          hach(C.light, 6, { stroke: 'none', fillWeight: 2.5, hachureAngle: -60 }));
      }
      L(x, y, x, t, { strokeWidth: 2 });
      O(x, t + 19, 13, solid(o.on ? C.light : C.raised, { strokeWidth: 1.5, roughness: 0.5 }));
      PH(`M ${x - 23} ${t + 18} C ${x - 23} ${t + 7}, ${x - 13} ${t}, ${x - 5} ${t} L ${x + 5} ${t} C ${x + 13} ${t}, ${x + 23} ${t + 7}, ${x + 23} ${t + 18} Z`,
        o.on ? solid(C.body) : solid(C.raised, { strokeWidth: 2 }));
    };
    // 棒グラフ。x: 左、b: 底、vals: 高さ（px）、{ w, gap, main: 主役の番号, labels: [上の数字], over: [赤くする番号], limit: 限度の線の高さ（px）, limitLabel: 線の名前, base: 底の線を引く }
    const bars = (x, b, vals, o) => {
      o = o || {}; const w = o.w || 30, gap = o.gap == null ? 10 : o.gap, span = vals.length * (w + gap) - gap;
      if (o.base) L(x - 12, b, x + span + 12, b, { strokeWidth: 2 });
      vals.forEach((v, i) => {
        const bx = x + i * (w + gap), over = o.over && o.over.includes(i);
        RH(bx, b - v, w, v, over ? mesh(C.red, 7, { stroke: C.red }) : barFill(i === o.main));
        if (o.labels) T(bx + w / 2, b - v - 14, o.labels[i], { size: o.size || 16, anchor: 'middle' });
      });
      if (o.limit) {
        L(x - 18, b - o.limit, x + span + 18, b - o.limit, limitLine);
        if (o.limitLabel) T(x - 14, b - o.limit - 18, o.limitLabel, { size: 15, fill: C.grey });
      }
    };

    // ── 記号と、物のアイコン ──
    // 状態の記号。x, y: 中心、{ s: 倍率 }、kind: check / cross / alert / ban（禁止）/ clock / info / question / up（増える）/ down（減る）/ plus / minus / sync（くり返す）/ star（大事）
    const mark = (x, y, kind, o) => {
      o = o || {}; const s = o.s || 1;
      const col = o.color || { check: C.green, cross: C.red, alert: C.red, ban: C.red, info: C.blue }[kind] || C.ink;
      const w = { stroke: col, strokeWidth: 3.5 * lw(s), roughness: 0.6 };
      const pt = (dx, dy) => blob(x + dx * s, y + dy * s, 5.5 * s, col);
      if (kind === 'alert') {
        const tri = [[x, y - 24 * s], [x + 26 * s, y + 19 * s], [x - 26 * s, y + 19 * s]];
        cap(GH(tri, { stroke: col, roughness: 0.8 }));
        cap(L(x, y - 9 * s, x, y + 4 * s, w)); pt(0, 12);
        return;
      }
      // 星（おすすめ・大事）は、金のベタ。回る矢印（くり返す・更新）は、輪を付けない
      if (kind === 'star') {
        const pts = Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + (Math.PI / 5) * i, r = (i % 2 ? 10.5 : 24) * s; return [x + r * Math.cos(a), y + r * Math.sin(a)]; });
        cap(GH(pts, solid(C.gold, { roughness: 0.6 })));
        return;
      }
      if (kind === 'sync') {
        for (const m of [1, -1]) {
          const a = (u, v) => `${x + m * u * s} ${y + m * v * s}`;
          cap(P(`M ${a(-17, -3)} A ${17 * s} ${17 * s} 0 0 1 ${a(13, -11)}`, w));
          cap(PL([[x + m * 15 * s, y - m * 21 * s], [x + m * 14 * s, y - m * 10 * s], [x + m * 4 * s, y - m * 13 * s]], w));
        }
        return;
      }
      add(rc.circle(x, y, 44 * s, under())); O(x, y, 44 * s, { stroke: col, roughness: 0.9 });
      if (kind === 'up' || kind === 'down') {
        const m = kind === 'up' ? 1 : -1;
        cap(L(x, y + m * 11 * s, x, y - m * 11 * s, w)); cap(PL([[x - 8 * s, y - m * 3 * s], [x, y - m * 11 * s], [x + 8 * s, y - m * 3 * s]], w));
      }
      else if (kind === 'plus' || kind === 'minus') { cap(L(x - 10 * s, y, x + 10 * s, y, w)); if (kind === 'plus') cap(L(x, y - 10 * s, x, y + 10 * s, w)); }
      else if (kind === 'ban') cap(L(x - 15 * s, y - 15 * s, x + 15 * s, y + 15 * s, w));
      else if (kind === 'check') cap(PL([[x - 10 * s, y + 1 * s], [x - 3 * s, y + 9 * s], [x + 11 * s, y - 9 * s]], w));
      else if (kind === 'cross') { cap(L(x - 8.5 * s, y - 8.5 * s, x + 8.5 * s, y + 8.5 * s, w)); cap(L(x + 8.5 * s, y - 8.5 * s, x - 8.5 * s, y + 8.5 * s, w)); }
      else if (kind === 'clock') {
        for (let i = 0; i < 4; i++) { const a = (Math.PI / 2) * i; L(x + 15 * s * Math.cos(a), y + 15 * s * Math.sin(a), x + 18.5 * s * Math.cos(a), y + 18.5 * s * Math.sin(a), { stroke: col, strokeWidth: 1.5, roughness: 0.3 }); }
        cap(PL([[x, y - 12 * s], [x, y], [x + 8 * s, y + 5 * s]], Object.assign({}, w, { strokeWidth: 3 * lw(s) })));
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
      PH(d, { roughness: 0.8 });
    };
    // 銀行。三角の屋根・4本の柱・2段の階段。x: 中心、b: 底
    const bank = (x, b, o) => {
      o = o || {}; const s = o.s || 1, st = solid(C.stone, { strokeWidth: 2 });
      for (const dx of [-27, -9, 9, 27]) RH(x + (dx - 4.5) * s, b - 47 * s, 9 * s, 34 * s, st);
      RH(x - 36 * s, b - 14 * s, 72 * s, 7 * s, st);
      RH(x - 42 * s, b - 7 * s, 84 * s, 7 * s, st);
      RH(x - 37 * s, b - 53 * s, 74 * s, 7 * s, st);
      GH([[x - 41 * s, b - 53 * s], [x, b - 77 * s], [x + 41 * s, b - 53 * s]], solid(C.stone, { roughness: 0.8 }));
      O(x, b - 61.5 * s, 8 * s, { strokeWidth: 1.5, roughness: 0.5 });
    };
    // 硬貨（お金）。x: 中心、b: 底
    const coin = (x, b, o) => {
      o = o || {}; const s = o.s || 1, y = b - 28 * s, w = { strokeWidth: 2.5 * lw(s), roughness: 0.5 };
      O(x, y, 56 * s, solid(C.gold, { roughness: 0.9 }));
      O(x, y, 43 * s, { strokeWidth: 1.5, roughness: 0.6 });
      cap(PL([[x - 8 * s, y - 12 * s], [x, y - 1 * s], [x + 8 * s, y - 12 * s]], w)); cap(L(x, y - 1 * s, x, y + 13 * s, w));
      cap(L(x - 7 * s, y + 1 * s, x + 7 * s, y + 1 * s, w)); cap(L(x - 7 * s, y + 7 * s, x + 7 * s, y + 7 * s, w));
    };
    // 封筒（メール・通知）。x: 中心、b: 底
    const mail = (x, b, o) => {
      o = o || {}; const s = o.s || 1;
      RH(x - 36 * s, b - 50 * s, 72 * s, 50 * s, solid(C.kraft));
      for (const m of [-1, 1]) L(x + m * 35 * s, b - 1 * s, x + m * 6 * s, b - 26 * s, { strokeWidth: 1.5, roughness: 0.6 });
      GH([[x - 36 * s, b - 50 * s], [x, b - 20 * s], [x + 36 * s, b - 50 * s]], solid(C.kraft, { strokeWidth: 2, roughness: 0.8 }));
    };
    // カレンダー（日付・期限）。x: 中心、b: 底
    const calendar = (x, b, o) => {
      o = o || {}; const s = o.s || 1;
      RH(x - 31 * s, b - 60 * s, 62 * s, 60 * s, solid(C.raised));
      RH(x - 31 * s, b - 60 * s, 62 * s, 16 * s, solid(C.red, { roughness: 0.8 }));
      for (const dx of [-15, 15]) cap(L(x + dx * s, b - 67 * s, x + dx * s, b - 55 * s, { strokeWidth: 3.5 * lw(s), roughness: 0.4 }));
      for (let r = 0; r < 2; r++) for (let c = 0; c < 4; c++) {
        const due = r === 1 && c === 2;
        R(x + (-24 + c * 13) * s, b + (-37 + r * 16) * s, 9 * s, 9 * s, solid(due ? C.red : C.sunken, { strokeWidth: 1, roughness: 0.5, stroke: due ? C.red : C.grey }));
      }
    };
    // かぎ（認証・権限）。x: 中心、b: 底
    const key = (x, b, o) => {
      o = o || {}; const s = o.s || 1, y = b - 20 * s, p = (dx, dy) => [x + dx * s, y + dy * s];
      PG([p(-8, -3.5), p(38, -3.5), p(38, 15), p(31.5, 15), p(31.5, 3.5), p(27, 3.5), p(27, 11), p(20.5, 11), p(20.5, 3.5), p(-8, 3.5)],
        solid(C.gold, { strokeWidth: 2, roughness: 0.6 }));
      O(x - 22 * s, y, 33 * s, solid(C.gold, { roughness: 0.8 }));
      O(x - 25 * s, y, 11 * s, solid(C.raised, { strokeWidth: 1.5, roughness: 0.5 }));
    };
    // 盾（守る）。x: 中心、b: 底
    const shield = (x, b, o) => {
      o = o || {}; const s = o.s || 1;
      const d = k => { const X = v => x + v * k * s, Y = v => b - 36 * s - (v - 36) * k * s; return `M ${X(0)} ${Y(0)} C ${X(-22)} ${Y(10)}, ${X(-30)} ${Y(28)}, ${X(-30)} ${Y(58)} L ${X(0)} ${Y(70)} L ${X(30)} ${Y(58)} C ${X(30)} ${Y(28)}, ${X(22)} ${Y(10)}, ${X(0)} ${Y(0)} Z`; };
      P(d(1), solid(C.steel, { roughness: 0.8 }));
      P(d(0.78), { strokeWidth: 1.5, roughness: 0.6 });
      cap(PL([[x - 10 * s, b - 37 * s], [x - 3 * s, b - 29 * s], [x + 11 * s, b - 47 * s]], { strokeWidth: 3.5 * lw(s), roughness: 0.6 }));
    };
    // 虫（不具合。てんとう虫）。x: 中心、b: 底
    const bug = (x, b, o) => {
      o = o || {}; const s = o.s || 1, y = b - 26 * s, w = { strokeWidth: 2, roughness: 0.6 };
      for (const k of [-1, 1]) {
        [[-13, -12], [0, 2], [12, 14]].forEach(([dy, ey]) => cap(PL([[x + k * 14 * s, y + dy * s], [x + k * 25 * s, y + (dy + ey) / 2 * s - 3 * s], [x + k * 32 * s, y + (dy + ey) * s - dy * 0.2 * s]], w)));
        cap(P(`M ${x + k * 5 * s} ${b - 60 * s} q ${k * 2 * s} ${-9 * s} ${k * 10 * s} ${-12 * s}`, w));
      }
      O(x, b - 54 * s, 21 * s, solid(C.body, { roughness: 0.8 }));
      E(x, y, 38 * s, 48 * s, solid(C.red)); L(x, y - 23 * s, x, y + 23 * s, w);
      for (const k of [-1, 1]) [[9, -11], [10, 3], [7, 15]].forEach(([dx, dy]) => blob(x + k * dx * s, y + dy * s, 6.5 * s));
    };
    // 旗（目標・節目）。風になびく。x: 竿の位置、b: 底
    const flag = (x, b, o) => {
      o = o || {}; const s = o.s || 1, X = v => x + v * s, Y = v => b - v * s;
      P(`M ${x} ${Y(74)} C ${X(16)} ${Y(83)}, ${X(30)} ${Y(65)}, ${X(50)} ${Y(72)} L ${X(50)} ${Y(46)} C ${X(30)} ${Y(39)}, ${X(16)} ${Y(57)}, ${x} ${Y(48)} Z`, solid(C.red, { roughness: 0.8 }));
      cap(L(x, b, x, Y(78), { strokeWidth: 3.5 * lw(s), roughness: 0.5 }));
      blob(x, Y(80), 7 * s);
      cap(L(X(-9), b - 1, X(9), b - 1, { strokeWidth: 4 * lw(s), roughness: 0.5 }));
    };
    // 電球（気づき・案）。光の線が出る。x: 中心、b: 底
    const bulb = (x, b, o) => {
      o = o || {}; const s = o.s || 1, X = v => x + v * s, Y = v => b - v * s;
      for (const a of [-90, -130, -50, -170, -10]) {
        const r = (a * Math.PI) / 180;
        cap(L(X(27 * Math.cos(r)), Y(47) + 27 * s * Math.sin(r), X(35 * Math.cos(r)), Y(47) + 35 * s * Math.sin(r), { strokeWidth: 2, roughness: 0.5 }));
      }
      P(`M ${X(-9)} ${Y(23)} C ${X(-9)} ${Y(30)}, ${X(-21)} ${Y(34)}, ${X(-21)} ${Y(47)} A ${21 * s} ${21 * s} 0 0 1 ${X(21)} ${Y(47)} C ${X(21)} ${Y(34)}, ${X(9)} ${Y(30)}, ${X(9)} ${Y(23)} Z`, solid(C.light, { roughness: 0.8 }));
      P(`M ${X(-4)} ${Y(24)} L ${X(-7)} ${Y(40)} Q ${x} ${Y(50)} ${X(7)} ${Y(40)} L ${X(4)} ${Y(24)}`, { strokeWidth: 1.5, roughness: 0.5 });
      RR(X(-10), Y(24), 20 * s, 15 * s, 2 * s, solid(C.steel, { strokeWidth: 2, roughness: 0.7 }));
      for (const dy of [19, 14]) L(X(-10), Y(dy), X(10), Y(dy - 1.5), { strokeWidth: 1.5, roughness: 0.5 });
      cap(L(X(-5), Y(5), X(5), Y(5), { strokeWidth: 4 * lw(s), roughness: 0.4 }));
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
      O(x, y, 44 * s, solid(C.light, { roughness: 0.8 }));
    };
    // 月（夜）。三日月と、星。x, y: 中心
    const moon = (x, y, o) => {
      o = o || {}; const s = o.s || 1, r = 24 * s;
      // 外の弧を進み、内の弧を戻る
      const ts = Array.from({ length: 13 }, (_, i) => -Math.PI * 0.42 - (Math.PI * 1.16 * i) / 12);
      PG(ts.map(t => [x + r * Math.cos(t), y + r * Math.sin(t)])
        .concat([...ts].reverse().map(t => [x + r * 0.5 + r * 0.9 * Math.cos(t), y + r * 0.9 * Math.sin(t) * 1.02])), solid(C.gold, { roughness: 0.5 }));
      for (const [dx, dy, q] of [[34, -18, 7], [45, 9, 5]]) {
        const cx = x + dx * s, cy = y + dy * s, a = q * s, c = a * 0.28;
        PG([[cx, cy - a], [cx + c, cy - c], [cx + a, cy], [cx + c, cy + c], [cx, cy + a], [cx - c, cy + c], [cx - a, cy], [cx - c, cy - c]], solid(C.gold, { strokeWidth: 1.2, roughness: 0.3 }));
      }
    };
    // 天秤（一方を取ると他方が下がる）。x: 中心、b: 底、{ s, tilt: -1 左が下がる / 0 釣り合う / 1 右が下がる }
    // → { left, right }（皿の上面の中心。載せる物の x, b に渡す）
    const scale = (x, b, o) => {
      o = o || {}; const s = o.s || 1, t = (o.tilt || 0) * 26 * s, arm = 120 * s, top = b - 150 * s, k = lw(s);
      RR(x - 36 * s, b - 8 * s, 72 * s, 8 * s, 2 * s, solid(C.steelDark, { strokeWidth: 2 }));
      GH([[x - 16 * s, b - 8 * s], [x + 16 * s, b - 8 * s], [x + 6 * s, b - 22 * s], [x - 6 * s, b - 22 * s]], solid(C.steel, { strokeWidth: 2 }));
      L(x, b - 22 * s, x, top, { strokeWidth: 4.5 * k, roughness: 0.6 });
      cap(L(x - arm, top - t, x + arm, top + t, { strokeWidth: 4.5 * k, roughness: 0.6 }));
      O(x, top, 13 * s, solid(C.gold, { strokeWidth: 2, roughness: 0.5 }));
      const pan = (px, py) => {
        const y = py + 62 * s;
        L(px, py, px - 34 * s, y, { strokeWidth: 1.5, roughness: 0.6 }); L(px, py, px + 34 * s, y, { strokeWidth: 1.5, roughness: 0.6 });
        blob(px, py, 6 * s);
        PH(`M ${px - 42 * s} ${y} L ${px + 42 * s} ${y} Q ${px} ${y + 24 * s} ${px - 42 * s} ${y} Z`, solid(C.steel, { strokeWidth: 2, roughness: 0.7 }));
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
      const plank = pts => GH(pts, solid(C.wood, { strokeWidth: 2.5 }));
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
        R(x - w / 2 + 8, y, w - 16, rh - 6, solid(C.raised, { strokeWidth: 2 }));
        const bw = (w - 26) / n;
        for (let i = 0; i < n; i++) {
          const bh = (rh - 14) * tall[(i + r * 2) % tall.length];
          R(x - w / 2 + 13 + i * bw, bot - bh - 1, bw - 3, bh, solid(cover[(i + r) % cover.length], { strokeWidth: 1.5, roughness: 0.6 }));
        }
      }
    };

    // ── 場所・乗り物・機器・たとえの物 ──
    // 部品の中の座標（u: 右へ、v: 上へ。{ s: 倍率, dir: -1 で左右を返す }）で描く道具
    const kit = (x, b, o) => {
      o = o || {}; const s = o.s || 1, d = o.dir === -1 ? -1 : 1, k = lw(s), X = u => x + d * u * s, Y = v => b - v * s, p = (u, v) => `${X(u)} ${Y(v)}`;
      const G = (pts, st) => GH(pts.map(q => [X(q[0]), Y(q[1])]), st);                              // 多角形
      const B = (u, v, w, h, st) => G([[u, v], [u + w, v], [u + w, v - h], [u, v - h]], st);      // 四角（左上が u, v）
      const S = (pts, st) => cap(PL(pts.map(q => [X(q[0]), Y(q[1])]), st));                        // 折れ線
      const D = (u, v, dia, st) => O(X(u), Y(v), dia * s, st);                                     // 円
      return { o, s, k, X, Y, p, G, B, S, D };
    };
    const thin = (c, w) => solid(c, { strokeWidth: w || 2, roughness: 0.6 });   // 細い線で囲んだベタ（窓・扉・細部）
    const hair = { strokeWidth: 1.5, roughness: 0.5 };                           // 細部の線
    // オフィスビル（会社・組織）。x: 中心、b: 底、{ s, floors: 階数 }
    const building = (x, b, o) => {
      const { o: q, B } = kit(x, b, o), n = q.floors || 4, h = 28 + n * 19;
      B(-33, h, 66, h, solid(C.sunken));
      B(-37, h + 6, 74, 8, thin(C.steel));
      for (let r = 0; r < n; r++) for (const c of [-21, 0, 21]) B(c - 7, h - 9 - r * 19, 14, 12, thin(C.glass, 1.5));
      B(-9, 22, 18, 22, thin(C.steelDark));
    };
    // 家（自宅・届け先）。x: 中心、b: 底
    const house = (x, b, o) => {
      const { B, G, D, S } = kit(x, b, o);
      B(15, 72, 10, 24, thin(C.brick));
      B(-30, 42, 60, 42, solid(C.raised));
      G([[-40, 40], [0, 76], [40, 40]], solid(C.brick, { roughness: 0.8 }));
      B(-20, 27, 15, 27, thin(C.wood)); D(-9, 13, 3.5, solid(C.ink, { strokeWidth: 1, roughness: 0.3 }));
      B(4, 31, 18, 16, thin(C.glass, 1.5)); S([[13, 31], [13, 15]], hair); S([[4, 23], [22, 23]], hair);
    };
    // 店（売る場所）。しま模様のひさし。x: 中心、b: 底
    const shop = (x, b, o) => {
      const { B, p } = kit(x, b, o);
      B(-38, 56, 76, 56, solid(C.raised));
      B(-29, 30, 17, 30, thin(C.wood)); B(-5, 33, 35, 21, thin(C.glass, 1.5));
      for (let i = 0; i < 5; i++) { const u = -42 + i * 16.8; PH(`M ${p(u, 62)} L ${p(u + 16.8, 62)} L ${p(u + 16.8, 46)} Q ${p(u + 8.4, 36)} ${p(u, 46)} Z`, thin(i % 2 ? C.raised : C.brick)); }
    };
    // 工場（作る場所）。のこぎり屋根と煙突。x: 中心、b: 底
    const factory = (x, b, o) => {
      const { B, G, p, s } = kit(x, b, o);
      B(-42, 82, 13, 50, thin(C.brick));
      cap(P(`M ${p(-35, 87)} q ${-9 * s} ${-7 * s} ${-1 * s} ${-14 * s} q ${8 * s} ${-7 * s} ${1 * s} ${-14 * s}`, { stroke: C.grey, strokeWidth: 2.5, roughness: 0.8 }));
      G([[-46, 0], [-46, 54], [-23, 36], [-23, 54], [0, 36], [0, 54], [23, 36], [23, 54], [46, 36], [46, 0]], solid(C.steel));
      for (const u of [-37, -14, 9]) B(u, 26, 13, 11, thin(C.glass, 1.5));
      B(29, 22, 12, 22, thin(C.steelDark));
    };
    // トラック（運ぶ・配送）。x: 中心、b: 底、{ s, dir: -1 で左向き }
    const truck = (x, b, o) => {
      const { G, B, D } = kit(x, b, o);
      B(-52, 66, 62, 52, solid(C.raised));
      G([[10, 50], [31, 50], [45, 33], [50, 31], [50, 14], [10, 14]], solid(C.steel));
      G([[16, 45], [29, 45], [39, 33], [16, 33]], thin(C.glass, 1.5));
      for (const u of [-33, 31]) { D(u, 11, 23, solid(C.body)); D(u, 11, 8, thin(C.steel, 1)); }
    };
    // 買い物カート（買う・注文）。x: 中心、b: 底
    const cart = (x, b, o) => {
      const { G, S, D, k } = kit(x, b, o);
      S([[-38, 56], [-27, 54], [-18, 19], [24, 19]], { strokeWidth: 3 * k, roughness: 0.6 });
      G([[-25, 47], [32, 47], [26, 25], [-19, 25]], solid(C.raised));
      for (const u of [-9, 5, 19]) S([[u * 1.07, 47], [u * 0.93, 25]], hair);
      S([[-22, 36], [29, 36]], hair);
      for (const u of [-13, 19]) D(u, 8, 11, solid(C.body, { strokeWidth: 2 }));
    };
    // ノートパソコン（仕事・操作）。x: 中心、b: 底
    const laptop = (x, b, o) => {
      const { B, G, S } = kit(x, b, o);
      B(-31, 56, 62, 43, solid(C.body)); B(-26, 51, 52, 33, solid(C.glass, { stroke: 'none', roughness: 0.5 }));
      G([[-36, 13], [36, 13], [45, 3], [-45, 3]], solid(C.steel));
      S([[-9, 7], [9, 7]], { stroke: C.steelDark, strokeWidth: 2.5, roughness: 0.4 });
    };
    // サーバ（計算する機械）。x: 中心、b: 底、{ s, n: 段数 }
    const server = (x, b, o) => {
      const { o: q, B, S, D } = kit(x, b, o), n = q.n || 3, h = n * 25 + 10;
      B(-29, h, 58, h, solid(C.steelDark));
      for (let i = 0; i < n; i++) {
        const v = h - 7 - i * 25;
        B(-23, v, 46, 20, thin(C.steel));
        D(-15, v - 10, 5.5, solid(C.light, { strokeWidth: 1, roughness: 0.3 }));
        S([[-5, v - 10], [16, v - 10]], { strokeWidth: 2, roughness: 0.4 });
      }
    };
    // 歯車（仕組み・自動の処理・設定）。x, y: 中心、{ s, teeth: 歯の数 }
    const gear = (x, y, o) => {
      o = o || {}; const s = o.s || 1, n = o.teeth || 8, pts = [];
      for (let i = 0; i < n; i++) { const a = (2 * Math.PI * i) / n; for (const [r, da] of [[21, -0.3], [29, -0.17], [29, 0.17], [21, 0.3]]) pts.push([x + r * s * Math.cos(a + da), y + r * s * Math.sin(a + da)]); }
      GH(pts, solid(C.steel, { roughness: 0.6 }));
      O(x, y, 17 * s, solid(C.raised, { strokeWidth: 2, roughness: 0.5 }));
    };
    // フォルダ（まとめた資料）。x: 中心、b: 底
    const folder = (x, b, o) => {
      const { G } = kit(x, b, o);
      G([[-36, 2], [-36, 58], [-14, 58], [-7, 50], [36, 50], [36, 2]], solid(C.cardboard));
      G([[-36, 0], [-41, 40], [41, 40], [36, 0]], solid(C.kraft));
    };
    // 本（知識・手引き）。開いた本。x: 中心、b: 底
    const book = (x, b, o) => {
      const { p, S, k } = kit(x, b, o);
      for (const m of [-1, 1]) {
        PH(`M ${p(0, 9)} C ${p(m * 14, 17)}, ${p(m * 30, 15)}, ${p(m * 44, 9)} L ${p(m * 44, 47)} C ${p(m * 30, 53)}, ${p(m * 14, 55)}, ${p(0, 47)} Z`, solid(C.raised));
        for (const v of [40, 32, 24]) S([[m * 9, v + 4], [m * 35, v + 2]], { stroke: C.grey, strokeWidth: 1.5, roughness: 0.6 });
      }
      S([[-46, 7], [0, 3], [46, 7]], { strokeWidth: 3.5 * k, roughness: 0.5 });
    };
    // 鉛筆（書く・下書き）。x, y: 芯の先、{ s, a: 軸の向き（度。0 が右、90 が上。既定は 55）, color: 軸と芯の色（色えんぴつ。既定は、軸が金で芯が黒） }
    const pencil = (x, y, o) => {
      o = o || {}; const s = o.s || 1, t = ((o.a == null ? 55 : o.a) * Math.PI) / 180, ux = Math.cos(t), uy = -Math.sin(t);
      const q = (l, w) => [x + (l * ux - w * uy) * s, y + (l * uy + w * ux) * s];   // l: 軸に沿った長さ、w: 横
      GH([q(13, -5.5), q(58, -5.5), q(58, 5.5), q(13, 5.5)], solid(o.color || C.gold, { strokeWidth: 2 }));
      GH([q(58, -5.5), q(66, -5.5), q(66, 5.5), q(58, 5.5)], thin(C.brick));
      GH([q(0, 0), q(13, -5.5), q(13, 5.5)], thin(C.kraft));
      PG([q(0, 0), q(4.5, -1.9), q(4.5, 1.9)], solid(o.color || C.ink, { strokeWidth: 1, roughness: 0.3 }));
    };
    // ごみ箱（捨てる・消す）。x: 中心、b: 底
    const trash = (x, b, o) => {
      const { G, B, S, k } = kit(x, b, o);
      G([[-22, 50], [22, 50], [17, 0], [-17, 0]], solid(C.steel));
      for (const u of [-8, 0, 8]) S([[u * 1.15, 42], [u, 8]], hair);
      S([[-7, 57], [-7, 63], [7, 63], [7, 57]], { strokeWidth: 2.5 * k, roughness: 0.5 }); B(-27, 57, 54, 8, thin(C.steelDark));
    };
    // お札（現金・支払い）。x: 中心、b: 底
    const banknote = (x, b, o) => {
      const { B, D, S, k } = kit(x, b, o), w = { strokeWidth: 2 * k, roughness: 0.4 };
      B(-38, 42, 76, 42, solid(C.kraft)); B(-32, 36, 64, 30, thin(C.kraft, 1.2));
      D(0, 21, 22, thin(C.raised, 1.5));
      S([[-4, 27], [0, 21], [4, 27]], w); S([[0, 21], [0, 14]], w); S([[-4, 20.5], [4, 20.5]], w); S([[-4, 17], [4, 17]], w);
    };
    // カード（カード払い・会員証）。x: 中心、b: 底
    const paycard = (x, b, o) => {
      const { B, S, X, Y, s } = kit(x, b, o);
      RR(X(-36), Y(46), 72 * s, 46 * s, 5 * s, solid(C.glass));
      R(X(-35), Y(38), 70 * s, 9 * s, solid(C.body, { stroke: 'none', roughness: 0.4 }));
      B(-27, 22, 14, 11, thin(C.gold, 1.5)); S([[-6, 12], [27, 12]], { stroke: C.grey, strokeWidth: 2, roughness: 0.5 });
    };
    // じょうご（絞り込む・ふるいにかける）。x: 中心、b: 口の先、{ s } → { top: 入口の中心, out: 出口 }
    const funnel = (x, b, o) => {
      const { G, Y, s } = kit(x, b, o);
      G([[-44, 80], [44, 80], [9, 36], [9, 0], [-9, 8], [-9, 36]], solid(C.steel));
      E(x, Y(80), 88 * s, 15 * s, solid(C.steelDark, { strokeWidth: 2 }));
      return { top: [x, Y(88)], out: [x, b] };
    };
    // 階段（段階を上がる）。x: 左下の角、b: 底、n: 段数、{ w: 段の奥行き, h: 段の高さ } → 段の上面の中心 [[x, b], …]（下の段から）
    const stairs = (x, b, n, o) => {
      o = o || {}; const w = o.w || 70, h = o.h || 36, pts = [[x, b]];
      for (let i = 0; i < n; i++) pts.push([x + i * w, b - (i + 1) * h], [x + (i + 1) * w, b - (i + 1) * h]);
      pts.push([x + n * w, b]);
      GH(pts, solid(C.stone));
      return Array.from({ length: n }, (_, i) => [x + (i + 0.5) * w, b - (i + 1) * h]);
    };
    // 壁（さえぎる物・境）。れんが積み。x: 中心、b: 底、{ w, h }
    const wall = (x, b, o) => {
      o = o || {}; const w = o.w || 46, h = o.h || 120, rows = Math.max(2, Math.round(h / 17)), rh = h / rows, bl = 30;
      RH(x - w / 2, b - h, w, h, solid(C.brick));
      for (let r = 0; r < rows; r++) {
        if (r) L(x - w / 2, b - r * rh, x + w / 2, b - r * rh, hair);
        for (let u = r % 2 ? bl / 2 : bl; u < w - 5; u += bl) L(x - w / 2 + u, b - r * rh, x - w / 2 + u, b - (r + 1) * rh, hair);
      }
    };
    // 扉（入口・出口）。x: 中心、b: 底、{ s, open: 開いている }
    const door = (x, b, o) => {
      const { o: q, B, G, D } = kit(x, b, o), knob = (u, v) => D(u, v, 6, solid(C.gold, { strokeWidth: 1.5, roughness: 0.4 }));
      B(-26, 88, 52, 88, solid(q.open ? C.sunken : C.raised, { strokeWidth: 3 }));
      if (q.open) { G([[-22, 84], [5, 77], [5, 4], [-22, 0]], thin(C.wood)); knob(-2, 40); }
      else { B(-21, 83, 42, 83, thin(C.wood)); knob(13, 40); }
    };
    // 的（狙い・目標）。x, y: 中心、{ s, hit: false で矢なし }
    const target = (x, y, o) => {
      o = o || {}; const s = o.s || 1, k = lw(s), w = { strokeWidth: 2.5 * k, roughness: 0.4 };
      add(rc.circle(x, y, 66 * s, under()));
      O(x, y, 66 * s, solid(C.raised)); O(x, y, 46 * s, thin(C.steel)); O(x, y, 27 * s, thin(C.raised)); O(x, y, 11 * s, thin(C.gold));
      if (o.hit === false) return;
      cap(L(x, y, x + 36 * s, y - 36 * s, { strokeWidth: 3 * k, roughness: 0.4 }));
      for (const t of [28, 36]) { cap(L(x + t * s, y - t * s, x + (t + 10) * s, y - t * s, w)); cap(L(x + t * s, y - t * s, x + t * s, y - (t + 10) * s, w)); }
    };
    // 砂時計（残り時間・締め切り）。x: 中心、b: 底
    const hourglass = (x, b, o) => {
      const { p, B, S } = kit(x, b, o), sand = solid(C.cardboard, { stroke: 'none', roughness: 0.4 });
      PH(`M ${p(-19, 66)} L ${p(19, 66)} C ${p(19, 48)}, ${p(4, 42)}, ${p(4, 36)} C ${p(4, 30)}, ${p(19, 24)}, ${p(19, 6)} L ${p(-19, 6)} C ${p(-19, 24)}, ${p(-4, 30)}, ${p(-4, 36)} C ${p(-4, 42)}, ${p(-19, 48)}, ${p(-19, 66)} Z`, solid(C.glass, { strokeWidth: 2 }));
      P(`M ${p(-12, 55)} L ${p(12, 55)} Q ${p(5, 44)} ${p(0, 40)} Q ${p(-5, 44)} ${p(-12, 55)} Z`, sand);
      P(`M ${p(-16, 8)} L ${p(16, 8)} Q ${p(8, 12)} ${p(0, 22)} Q ${p(-8, 12)} ${p(-16, 8)} Z`, sand);
      S([[0, 40], [0, 20]], { stroke: C.cardboard, strokeWidth: 2, roughness: 0.3 });
      B(-24, 73, 48, 7, thin(C.wood)); B(-24, 7, 48, 7, thin(C.wood));
    };
    // 電池（残りの力）。x: 中心、b: 底、{ s, level: 0〜1（1/4 以下は赤の網目） }
    const battery = (x, b, o) => {
      const { o: q, B, X, Y, s } = kit(x, b, o), n = Math.round((q.level == null ? 1 : q.level) * 4);
      B(-8, 76, 16, 8, thin(C.steelDark));
      RR(X(-20), Y(70), 40 * s, 70 * s, 5 * s, solid(C.raised));
      for (let i = 0; i < n; i++) B(-13, 17 + i * 16, 26, 11, n === 1 ? mesh(C.red, 5, { stroke: C.red, strokeWidth: 1.5 }) : solid(C.ink, { strokeWidth: 1, roughness: 0.4 }));
    };
    // ロケット（始める・打ち上げる）。x: 中心、b: 底、{ s, fire: 炎を出す（飛んでいる） }
    const rocket = (x, b, o) => {
      const { o: q, p, G, D } = kit(x, b, o), f = q.fire ? 14 : -12;
      if (q.fire) PH(`M ${p(-9, 20 + f)} Q ${p(-13, 4 + f)} ${p(0, -12 + f)} Q ${p(13, 4 + f)} ${p(9, 20 + f)} Z`, thin(C.gold));
      for (const m of [-1, 1]) G([[m * 13, 46 + f], [m * 28, 22 + f], [m * 28, 12 + f], [m * 13, 22 + f]], thin(C.brick));
      PH(`M ${p(0, 102 + f)} C ${p(16, 86 + f)}, ${p(17, 60 + f)}, ${p(14, 20 + f)} L ${p(-14, 20 + f)} C ${p(-17, 60 + f)}, ${p(-16, 86 + f)}, ${p(0, 102 + f)} Z`, solid(C.raised));
      D(0, 64 + f, 15, thin(C.glass));
    };
    // 芽・木（育つ）。x: 中心、b: 底、{ s, stage: 1 芽 / 2 若木 / 3 木 }
    const sprout = (x, b, o) => {
      const { o: q, p, B, D, k } = kit(x, b, o), st = q.stage || 1;
      const leaf = (u, v, m, r) => PH(`M ${p(u, v)} Q ${p(u + m * r * 0.4, v + r)} ${p(u + m * r * 1.4, v + r * 0.6)} Q ${p(u + m * r * 0.9, v - r * 0.3)} ${p(u, v)} Z`, thin(C.leaf));
      if (st === 3) {
        B(-6, 46, 12, 46, thin(C.wood));
        for (const [u, v, dia] of [[-17, 62, 36], [17, 62, 36], [0, 80, 40]]) D(u, v, dia, solid(C.leaf));
        D(0, 66, 30, solid(C.leaf, { stroke: 'none', roughness: 0.4 }));
        return;
      }
      const h = st === 1 ? 24 : 54;
      cap(P(`M ${p(0, 0)} Q ${p(3, h / 2)} ${p(0, h)}`, { strokeWidth: 3 * k, roughness: 0.5 }));
      if (st === 2) { leaf(1.5, 22, 1, 13); leaf(1.5, 32, -1, 13); }
      leaf(0, h, 1, 15); leaf(0, h, -1, 15);
    };
    // 山（高い目標・難所）。x: 中心、b: ふもと、{ w, h } → { top: 頂上（旗などを立てる） }
    const mountain = (x, b, o) => {
      o = o || {}; const w = o.w || 190, h = o.h || 130, tx = x + w * 0.06, y = b - h, k = 0.3;
      const lx = tx - (tx - (x - w / 2)) * k, rx = tx + (x + w / 2 - tx) * k, sy = y + h * k;
      GH([[x - w / 2, b], [tx, y], [x + w / 2, b]], solid(C.stone));
      GH([[tx, y], [rx, sy], [tx + (rx - tx) * 0.45, sy - 11], [tx, sy + 3], [tx - (tx - lx) * 0.45, sy - 11], [lx, sy]], thin(C.raised));
      return { top: [tx, y] };
    };
    // 道しるべ（分かれ道・選ぶ）。x: 柱、b: 底
    const signpost = (x, b, o) => {
      const { G, B } = kit(x, b, o);
      B(-3.5, 94, 7, 94, thin(C.wood));
      G([[-7, 88], [28, 88], [40, 78], [28, 68], [-7, 68]], thin(C.kraft, 2.5));
      G([[7, 60], [-28, 60], [-40, 50], [-28, 40], [7, 40]], thin(C.kraft, 2.5));
    };
    // バケツ（ためる）。x: 中心、b: 底、{ s, leak: 穴から漏れる }
    const bucket = (x, b, o) => {
      const { o: q, G, p, X, Y, s, k } = kit(x, b, o);
      cap(P(`M ${p(-27, 50)} C ${p(-24, 88)}, ${p(24, 88)}, ${p(27, 50)}`, { strokeWidth: 2.5 * k, roughness: 0.6 }));
      G([[-28, 52], [28, 52], [21, 0], [-21, 0]], solid(C.steel));
      E(x, Y(52), 56 * s, 13 * s, solid(C.water, { strokeWidth: 2 }));
      if (q.leak) {
        E(X(41), Y(1), 30 * s, 6 * s, solid(C.water, { strokeWidth: 1.2, roughness: 0.5 }));
        cap(P(`M ${p(19, 13)} Q ${p(35, 13)} ${p(37, 2)}`, { stroke: C.water, strokeWidth: 3.5 * k, roughness: 0.6 }));
        blob(X(17), Y(14), 6 * s);
      }
    };
    // ベル（知らせる・呼び出し）。x: 中心、b: 底、{ s, ring: 鳴っている }
    const bell = (x, b, o) => {
      const { o: q, p, D, k } = kit(x, b, o);
      D(0, 8, 12, solid(C.ink, { strokeWidth: 1, roughness: 0.4 }));
      PH(`M ${p(-29, 13)} C ${p(-15, 20)}, ${p(-21, 63)}, ${p(0, 63)} C ${p(21, 63)}, ${p(15, 20)}, ${p(29, 13)} Z`, solid(C.gold));
      D(0, 67, 9, thin(C.gold));
      if (q.ring) for (const m of [-1, 1]) for (const r of [0, 1]) cap(P(`M ${p(m * (34 + r * 9), 58 + r * 5)} Q ${p(m * (42 + r * 10), 40)} ${p(m * (34 + r * 9), 22 - r * 5)}`, { strokeWidth: 2 * k, roughness: 0.5 }));
    };
    // メガホン（広く知らせる）。x: 中心、b: 底、{ s, dir: -1 で左向き }
    const megaphone = (x, b, o) => {
      const { G, B, S, X, Y, s, k } = kit(x, b, o);
      S([[-12, 30], [-8, 5]], { strokeWidth: 5 * k, roughness: 0.5 });
      B(-38, 41, 10, 14, thin(C.steelDark));
      G([[-28, 42], [20, 62], [20, 6], [-28, 26]], solid(C.raised));
      E(X(20), Y(34), 11 * s, 56 * s, solid(C.steel, { strokeWidth: 2 }));
      for (const [v, w] of [[54, 62], [34, 34], [14, 6]]) S([[32, v], [44, w]], { strokeWidth: 2.5 * k, roughness: 0.5 });
    };
    // トロフィー（成果・達成）。x: 中心、b: 底
    const trophy = (x, b, o) => {
      const { p, B, k } = kit(x, b, o);
      for (const m of [-1, 1]) cap(P(`M ${p(m * 19, 63)} C ${p(m * 39, 63)}, ${p(m * 37, 38)}, ${p(m * 13, 37)}`, { strokeWidth: 3 * k, roughness: 0.6 }));
      B(-5, 31, 10, 17, thin(C.gold));
      PH(`M ${p(-22, 71)} L ${p(22, 71)} C ${p(22, 45)}, ${p(12, 29)}, ${p(0, 29)} C ${p(-12, 29)}, ${p(-22, 45)}, ${p(-22, 71)} Z`, solid(C.gold));
      B(-13, 17, 26, 8, thin(C.gold)); B(-19, 9, 38, 9, thin(C.wood));
    };
    // 地球（世界・海外・ネットワーク）。x: 中心、b: 底
    const globe = (x, b, o) => {
      const { X, Y, s } = kit(x, b, o), r = 34;
      O(x, Y(r), 2 * r * s, solid(C.glass));
      E(x, Y(r), r * 0.9 * s, 2 * r * s - 3, hair); L(x, Y(2 * r) + 2, x, Y(0) - 2, hair);
      for (const v of [r * 0.5, 0, -r * 0.5]) { const h = Math.sqrt(r * r - v * v) - 1.5; L(X(-h), Y(r + v), X(h), Y(r + v), hair); }
    };
    // 人の集まり（大勢・全員・チーム）。胸像を並べる。x: 中心、b: 足元、n: 人数、{ s, gap: 間隔, side: 全員を灰に, main: 黒にする番号（ほかは灰） } → 1人ずつの x
    const crowd = (x, b, n, o) => {
      o = o || {}; const s = o.s || 0.7, gap = o.gap || 58 * s, x0 = x - ((n - 1) * gap) / 2;
      const xs = Array.from({ length: n }, (_, i) => x0 + i * gap);
      xs.forEach((px, i) => person(px, b, { s, side: o.main == null ? o.side : i !== o.main }));
      return xs;
    };
    // 氷山（見えているのは一部）。x: 中心、y: 水面、{ w: 水の下の幅, up: 水の上の高さ, down: 水の下の深さ, sea: [左端, 右端]（水面の線を引く範囲） }
    const iceberg = (x, y, o) => {
      o = o || {}; const w = o.w || 210, up = o.up || 58, dn = o.down || 150, [x1, x2] = o.sea || [x - w * 0.78, x + w * 0.78];
      GH([[x - w * 0.5, y], [x - w * 0.42, y + dn * 0.55], [x - w * 0.12, y + dn], [x + w * 0.22, y + dn * 0.9], [x + w * 0.46, y + dn * 0.45], [x + w * 0.5, y]], solid(C.glass));
      GH([[x - w * 0.2, y], [x - w * 0.06, y - up], [x + w * 0.05, y - up * 0.72], [x + w * 0.2, y]], solid(C.raised));
      P(`M ${x1} ${y} q ${(x2 - x1) / 12} -7 ${(x2 - x1) / 6} 0 t ${(x2 - x1) / 6} 0 t ${(x2 - x1) / 6} 0 t ${(x2 - x1) / 6} 0 t ${(x2 - x1) / 6} 0 t ${(x2 - x1) / 6} 0`, { stroke: C.water, strokeWidth: 3.5, roughness: 0.6 });
    };
    // 炎（燃える・壊れる・障害）。x: 中心、b: 底
    const fire = (x, b, o) => {
      const { p } = kit(x, b, o);
      PH(`M ${p(0, 0)} C ${p(-30, 2)}, ${p(-30, 34)}, ${p(-12, 48)} C ${p(-12, 38)}, ${p(-6, 34)}, ${p(-2, 34)} C ${p(-8, 52)}, ${p(4, 66)}, ${p(10, 76)} C ${p(10, 58)}, ${p(30, 44)}, ${p(24, 20)} C ${p(22, 8)}, ${p(12, 0)}, ${p(0, 0)} Z`, solid(C.gold, { roughness: 0.8 }));
      P(`M ${p(1, 4)} C ${p(-13, 6)}, ${p(-12, 22)}, ${p(-1, 32)} C ${p(1, 26)}, ${p(6, 26)}, ${p(8, 36)} C ${p(18, 22)}, ${p(14, 5)}, ${p(1, 4)} Z`, solid(C.light, { strokeWidth: 1.5, roughness: 0.6 }));
    };
    // おもり（重い負担）。x: 中心、b: 底
    const weight = (x, b, o) => {
      const { p, G, k } = kit(x, b, o);
      cap(P(`M ${p(-11, 44)} C ${p(-13, 64)}, ${p(13, 64)}, ${p(11, 44)}`, { strokeWidth: 5 * k, roughness: 0.5 }));
      G([[-22, 46], [22, 46], [31, 0], [-31, 0]], solid(C.steelDark));
    };
    // 鎖（つながり・頼り合い）。輪が2つ。x: 中心、b: 底
    const chain = (x, b, o) => {
      const { X, Y, s, k } = kit(x, b, o);
      for (const m of [-1, 1]) E(X(m * 17), Y(20), 50 * s, 28 * s, { strokeWidth: 5 * k, roughness: 0.6 });
    };
    // パズルの1片（組み合わせる・欠けている）。x: 中心、b: 底
    const puzzle = (x, b, o) => {
      const { p } = kit(x, b, o);
      PH(`M ${p(-26, 50)} L ${p(-7, 50)} C ${p(-13, 64)}, ${p(13, 64)}, ${p(7, 50)} L ${p(26, 50)} L ${p(26, 32)} C ${p(40, 38)}, ${p(40, 12)}, ${p(26, 18)} L ${p(26, 0)} L ${p(7, 0)} C ${p(13, 14)}, ${p(-13, 14)}, ${p(-7, 0)} L ${p(-26, 0)} L ${p(-26, 18)} C ${p(-12, 12)}, ${p(-12, 38)}, ${p(-26, 32)} Z`, solid(C.kraft));
    };
    // 計器（度合い・負荷）。半円の目盛りと針。右の端は赤の網目（危ない域）。x: 中心、b: 底、{ s, at: 針の位置（0 左 〜 1 右） }
    const meter = (x, b, o) => {
      const { o: q, X, Y, s, k, p } = kit(x, b, o), at = q.at == null ? 0.5 : q.at, r = 42, a0 = Math.PI * 0.28, a = Math.PI * (1 - at);
      PH(`M ${p(-r, 4)} A ${r * s} ${r * s} 0 0 1 ${p(r, 4)} Z`, solid(C.raised));
      P(`M ${p(0, 4)} L ${p(r * Math.cos(a0), 4 + r * Math.sin(a0))} A ${r * s} ${r * s} 0 0 1 ${p(r, 4)} Z`, mesh(C.red, 5, { stroke: C.red, strokeWidth: 1.5, roughness: 0.5 }));
      cap(L(X(0), Y(4), X((r - 9) * Math.cos(a)), Y(4 + (r - 9) * Math.sin(a)), { strokeWidth: 3.5 * k, roughness: 0.4 }));
      blob(X(0), Y(4), 9 * s);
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
        add(el('image', { x: x - w / 2, y: y - h / 2, width: w, height: h, href: 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(ic.svg) }));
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
        : role === 'data' ? RH(x, y, w, h, hach(C.grey, 6, { stroke: C.grey }))
        : role === 'ext' ? R(x, y, w, h, { stroke: C.grey, strokeWidth: 2, strokeLineDash: [8, 6] })
        : role === 'scope' ? R(x, y, w, h)
        : RH(x, y, w, h, solid(C.raised));
      if (role !== 'scope') tag(n, 'box', [x, y, w, h], label);
      if (!label) return;
      if (role === 'scope') return T(x + 14, y + 20, label, { size: o.size || 16 });
      const ty = o.sub ? y + h / 2 - size * 0.55 : y + h / 2 + 1;
      // 名前と補足は、同じ色・同じ縁取りにする。斜線や網目の上（accent・data）は、白の縁取りで読めるようにする
      const st = { anchor: 'middle', fill: !ac && role === 'main' ? C.onInk : C.ink, halo: !!ac || role === 'data' };
      T(x + w / 2, ty, label, Object.assign({ size }, st));
      if (o.sub) T(x + w / 2, y + h / 2 + size * 0.65, o.sub, Object.assign({ size: Math.max(15, size * 0.72) }, st));
    };
    // データ・保存先（円柱）
    const cylinder = (x, y, w, h, label, o) => {
      o = o || {}; const ry = 9;
      const d = `M ${x} ${y + ry} v ${h - 2 * ry} a ${w / 2} ${ry} 0 0 0 ${w} 0 v ${-(h - 2 * ry)} a ${w / 2} ${ry} 0 0 0 ${-w} 0 Z`;
      tag(PH(d, hach(C.grey, 6, { stroke: C.grey })), 'box', [x, y, w, h], label);
      E(x + w / 2, y + ry, w, ry * 2, solid(C.raised, { stroke: C.grey }));
      if (label) T(x + w / 2, y + h / 2 + 6, label, { size: o.size || 18, anchor: 'middle', halo: true });
    };

    // スマホ。角の丸い本体・画面・受話口。x: 中心、b: 底、{ s, screen: 画面の色（既定は C.glass。新しい側を C.blue にするなど） } → { screen: 画面の中心 }
    const phone = (x, b, o) => {
      o = o || {}; const s = o.s || 1, w = 46 * s, h = 80 * s;
      RR(x - w / 2, b - h, w, h, 7 * s, solid(C.body));
      R(x - w / 2 + 5 * s, b - h + 11 * s, w - 10 * s, h - 25 * s, solid(o.screen || C.glass, { stroke: 'none', roughness: 0.6 }));
      cap(L(x - 5 * s, b - h + 6 * s, x + 5 * s, b - h + 6 * s, { stroke: C.steel, strokeWidth: 2, roughness: 0.4 }));
      cap(L(x - 7 * s, b - 7 * s, x + 7 * s, b - 7 * s, { stroke: C.raised, strokeWidth: 2.5, roughness: 0.5 }));
      return { screen: [x, b - h / 2 - 1.5 * s] };
    };
    // 金庫。扉・目盛りのあるダイヤル・取っ手。x: 中心、b: 底
    const safe = (x, b, o) => {
      o = o || {}; const s = o.s || 1, w = 104 * s, h = 96 * s, f = 8 * s, y = b - f - h, k = lw(s);
      for (const m of [-1, 1]) RH(x + m * (w / 2 - 20 * s) - 7 * s, b - f, 14 * s, f, solid(C.body, { strokeWidth: 2 }));
      RR(x - w / 2, y, w, h, 5 * s, solid(C.steelDark));
      RH(x - w / 2 + 11 * s, y + 11 * s, w - 22 * s, h - 22 * s, solid(C.steel));
      const cx = x - 6 * s, cy = y + h / 2, r = 16 * s;
      for (let i = 0; i < 8; i++) { const a = (Math.PI / 4) * i; L(cx + (r + 2 * s) * Math.cos(a), cy + (r + 2 * s) * Math.sin(a), cx + (r + 7 * s) * Math.cos(a), cy + (r + 7 * s) * Math.sin(a), { strokeWidth: 2, roughness: 0.5 }); }
      O(cx, cy, r * 2, solid(C.raised, { roughness: 0.8 }));
      cap(L(cx, cy, cx + 7 * s, cy - 8 * s, { strokeWidth: 2.5 * k, roughness: 0.4 }));
      blob(cx, cy, 7 * s);
      cap(L(x + 27 * s, cy - 13 * s, x + 27 * s, cy + 13 * s, { strokeWidth: 5.5 * k, roughness: 0.5 }));
      for (const dy of [0.3, 0.7]) cap(L(x - w / 2 + 11 * s, y + h * dy - 6 * s, x - w / 2 + 11 * s, y + h * dy + 6 * s, { strokeWidth: 5 * k, roughness: 0.5 }));
    };

    // 状態（だ円）。x, y: 中心、{ w, role: 'main' }
    const state = (x, y, label, o) => {
      o = o || {}; const size = o.size || 18, w = o.w || tw(label, size) + 64, h = o.h || 58, main = o.role === 'main';
      add(rc.ellipse(x, y, w, h, under()));
      tag(E(x, y, w, h, solid(main ? C.ink : C.raised)), 'box', [x - w / 2, y - h / 2, w, h], label);
      T(x, y + 1, label, { size, anchor: 'middle', fill: main ? C.onInk : C.ink });
    };
    // 始まりの点
    const dot = (x, y) => O(x, y, 20, solid(C.ink, { roughness: 0.6 }));
    // 分岐（ひし形）。x, y: 中心
    const diamond = (x, y, w, h, label, o) => {
      const p = [[x, y - h / 2], [x + w / 2, y], [x, y + h / 2], [x - w / 2, y]];
      tag(GH(p, solid(C.raised)), 'box', [x - w / 2, y - h / 2, w, h], label);
      if (label) T(x, y + 1, label, { size: (o && o.size) || 17, anchor: 'middle' });
    };

    // ── 全体図の部品（面を分け、箱の中に小さな図を描く。SKILL.md 6章「全体図」）──
    // 中身を置く場所（zone・card が返す）
    const area = (x, y, w, h) => ({ x, y, w, h, cx: x + w / 2, cy: y + h / 2 });
    // 面（全体図の1区画）。細い黒枠と、左上の名前。枠は箱より細くして、中身を先に見せる。x, y: 左上 → 名前の下の、中身を置く場所 { x, y, w, h, cx, cy }
    const zone = (x, y, w, h, label, o) => {
      o = o || {}; const size = o.size || 20, top = label ? size + 26 : 0;
      R(x, y, w, h, { strokeWidth: 1.5, roughness: 0.9 });
      if (label) T(x + 18, y + 27, label, { size });
      return area(x, y + top, w, h - top);
    };
    // 帯つきの箱。上の帯に名前、下に小さな図を置く。x, y: 左上、{ main: 主役（帯が黒ベタ）, band: 帯の高さ, size } → 小さな図を置く場所 { x, y, w, h, cx, cy }
    const card = (x, y, w, h, label, o) => {
      o = o || {}; const band = o.band || 44, size = o.size || 20;
      tag(RH(x, y, w, h, solid(C.raised)), 'box', [x, y, w, h], label);
      if (o.main) R(x, y, w, band, solid(C.ink));
      else L(x, y + band, x + w, y + band, { strokeWidth: 2 });
      T(x + w / 2, y + band / 2 + 1, label, { size, anchor: 'middle', fill: o.main ? C.onInk : C.ink });
      return area(x, y + band, w, h - band);
    };
    // 帯のゲージ（しきい値を境に、通る・止まるが分かれる量）。x: 左、y: 帯の中心、w: 幅、
    // { at: しきい値の位置（0〜1）, h, ok: [通る粒の位置…], ng: [止まる粒の位置…], label: しきい値の名前 } → { x(u): 位置を座標に, at: しきい値の x }
    const gauge = (x, y, w, o) => {
      o = o || {}; const h = o.h || 30, tx = x + w * (o.at == null ? 0.7 : o.at);
      RH(x, y - h / 2, tx - x, h, hach(C.green, 6, { stroke: C.green, strokeWidth: 2 }));
      RH(tx, y - h / 2, x + w - tx, h, mesh(C.red, 8, { stroke: C.red, strokeWidth: 2 }));
      L(tx, y - h / 2 - 16, tx, y + h / 2 + 16, { strokeWidth: 4, roughness: 0.6 });
      const pip = (u, col, sw) => O(x + w * u, y, h * 0.57, solid(C.raised, { stroke: col, strokeWidth: sw, roughness: 0.6 }));
      (o.ok || []).forEach(u => pip(u, C.ink, 2)); (o.ng || []).forEach(u => pip(u, C.red, 2.5));
      if (o.label) T(tx, y - h / 2 - 32, o.label, { size: 15, anchor: 'middle' });
      return { x: u => x + w * u, at: tx };
    };
    // 粒の列（数えられる物）。同じ物は、図の中で同じ粒にする。x: 最初の粒の中心、y: 中心、n: 個数、{ gap: 中心の間隔, d: 直径, color: 'red' 'green' 'blue' 'grey' }
    const dots = (x, y, n, o) => {
      o = o || {}; const d = o.d || 30, gap = o.gap || d + 22, col = (o.color && C[o.color]) || C.ink;
      for (let i = 0; i < n; i++) O(x + i * gap, y, d, solid(C.raised, { stroke: col, strokeWidth: col === C.ink ? 2 : 2.5, roughness: 0.7 }));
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
      RH(x, y, w, h, solid(C.raised, { strokeWidth: 2 }));
      const put = (tx, ty, parts, fs, anchor) => {
        const t = el('text', { x: tx, y: ty, 'font-family': FONT, 'font-size': fs, 'text-anchor': anchor, 'dominant-baseline': 'central', 'xml:space': 'preserve', style: 'white-space:pre' });
        for (const [s, fill, bold] of parts) t.appendChild(el('tspan', bold ? { fill, 'font-weight': 700 } : { fill })).textContent = s;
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
        const del = has('del', n), ins = has('add', n), col = del ? C.red : ins ? C.green : has('focus', n) ? C.blue : null;
        const x0 = x + gut, x1 = x0 + len(src), lead = len(src.match(/^\s*/)[0]);
        if (col) {                                           // マーカー：太いペンで1回なぞる
          L(x0 + lead - 8, cy, Math.max(x1, x0 + lead + 24) + 8, cy, { stroke: col, strokeWidth: LH - 6, roughness: 0.9, bowing: 0.6 }).setAttribute('opacity', 0.2);
        }
        if (!del) no++;
        // 行の左：消す行は −、足す行は +、ほかは行番号
        const left = del ? '−' : ins ? '+' : o.numbers === false ? '' : String(no);
        if (left) put(x0 - 16, cy, [[left, del || ins ? col : C.grey]], del || ins ? size + 5 : nsize, 'end');
        put(x0, cy, split(src, !col && o.only && !o.only.includes(n) ? C.grey : C.ink), size, 'start');
        pos.push({ x: x0 + lead, y: cy, r: x1 + 12 });
      });
      return { line: n => pos[n - 1], x, y, w, h, bottom: y + h };
    };

    // ── 動き（頼まれたときだけ）──
    // 動かし始める。コマごとに frame(秒) を呼ぶ。「動きを減らす」設定のときは、動かさずに静止図にする
    const run = (anim, frame) => {
      anims.push(anim);
      const win = svg.ownerDocument.defaultView;
      if (win.matchMedia && win.matchMedia('(prefers-reduced-motion: reduce)').matches) return anim.still();
      let t0 = null;
      const tick = now => { if (anim.stop) return; if (t0 == null) t0 = now; frame((now - t0) / 1000); win.requestAnimationFrame(tick); };
      win.requestAnimationFrame(tick);
    };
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
      const g = add(el('g', { class: 'zukai-move', 'aria-hidden': 'true' }));
      g.appendChild(rc.circle(0, 0, 22, solid(C.blue, { roughness: 0.6, seed: seed++, stroke: C.ink, strokeWidth: 2 })));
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
      const anim = { total, at, g, seek: t => { g.removeAttribute('visibility'); at(t); }, still: () => g.setAttribute('visibility', 'hidden') };
      run(anim, at);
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
      const defs = svg.appendChild(el('defs'));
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
          const id = 'zf' + (uid++), cp = defs.appendChild(el('clipPath', { id, clipPathUnits: 'objectBoundingBox' }));
          const r = cp.appendChild(el('rect', { x: -0.2, y: -0.5, width: 0, height: 2 }));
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
          const id = 'zf' + (uid++), m = defs.appendChild(el('mask', { id, maskUnits: 'userSpaceOnUse', x: -1e4, y: -1e4, width: 2e4, height: 2e4 }));
          const c = m.appendChild(el('path', { d: n.getAttribute('d'), fill: 'none', stroke: '#fff', 'stroke-width': (+n.getAttribute('stroke-width') || 2) + 6, 'stroke-dasharray': len + 2 }));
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
      anim.time(); at(0);
      films.push(anim);
      // ブラウザで開いたときは、見積もりの時間割で繰り返す（声は付かない）
      run(anim, t => at(t % (anim.total + 1)));
      return anim;
    };

    // ── 型の骨組み（型の決まりだけを描いて位置を返す。中身は部品で組む）──
    // 等間隔に並べた列の中心
    const cols = (x1, x2, n) => Array.from({ length: n }, (_, i) => x1 + ((x2 - x1) * i) / (n - 1));
    // シーケンス図。xs: 列の中心、top: 線の始まり（数か、列ごとの配列）、bottom: 線の終わり
    const sequence = (xs, top, bottom) => {
      xs.forEach((x, i) => L(x, Array.isArray(top) ? top[i] : top, x, bottom, guide));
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
        T(lx, y - (o.main ? 22 : 17), label, { size: o.main ? 18 : 17, anchor: 'middle' });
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
      for (let i = 1; i < n; i++) L(x, y + i * h, x + w, y + i * h, rowLine);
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
        R(qx, qy, w / 2, h / 2, spot);
      }
      L(x + w / 2, y, x + w / 2, y + h, guide); L(x, y + h / 2, x + w, y + h / 2, guide);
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
        if (i) L(X(i), y0, X(i), y0 + rh * rows.length, colLine);
      });
      L(x, y0, x + w, y0);
      rows.forEach((s, i) => T(x + head - 20, y0 + rh * (i + 0.5), s, { size: 18, anchor: 'end' }));
      const bar = (i, a, b, oo) => RH(X(a), y0 + rh * i + 13, X(b) - X(a), rh - 26, barFill(oo && oo.main));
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
        GH(p, i === o.main ? hach(C.ink, 4) : solid(C.raised));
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
      // 区画の塗り。内側になる円どうしを切り抜きで重ね、外側になる円はマスクで抜く
      [].concat(o.hi || []).forEach(k => {
        const id = 'zukai-venn-' + (uid++), ins = cs.filter((_, i) => k.includes('abc'[i])), out = cs.filter((_, i) => !k.includes('abc'[i]));
        if (!ins.length) return;
        const defs = add(el('defs')), far = { x: cx - 3 * r, y: cy - 3 * r, width: 6 * r, height: 6 * r };
        ins.forEach((c, i) => defs.appendChild(el('clipPath', i ? { id: id + i, 'clip-path': `url(#${id}${i - 1})` } : { id: id + i }))
          .appendChild(el('circle', { cx: c[0], cy: c[1], r: r - 4 })));
        const mk = defs.appendChild(el('mask', Object.assign({ id: id + 'm', maskUnits: 'userSpaceOnUse' }, far)));
        mk.appendChild(el('rect', Object.assign({ fill: '#fff' }, far)));
        out.forEach(c => mk.appendChild(el('circle', { cx: c[0], cy: c[1], r: r + 1, fill: '#000' })));
        add(el('g', { 'clip-path': `url(#${id}${ins.length - 1})`, mask: `url(#${id}m)` }))
          .appendChild(rc.rectangle(ins[0][0] - r, ins[0][1] - r, 2 * r, 2 * r, base(spot)));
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
        pts.forEach(p => O(p[0], p[1], oo.main ? 15 : 12, solid(oo.main ? col : C.raised, { stroke: col, strokeWidth: 2, roughness: 0.5 })));
        if (oo.name) T(end[0] + 20, end[1], oo.name, { size: 18, fill: col });
        return pts;
      };
      const limit = (v, s) => {
        L(x, Y(v), x + w, Y(v), limitLine);
        if (s) T(x + w, Y(v) - 16, s, { size: 15, anchor: 'end', fill: C.grey });
      };
      const at = (i, s, oo) => {
        L(X(i), y - (s ? 46 : 8), X(i), y + h, Object.assign({ stroke: (oo && oo.accent && C[oo.accent]) || C.grey }, limitLine));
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
      if (o.hi != null) R(x + head + 6, y0 + rh * o.hi + 6, w - head - 10, rh - 12, spot);
      cs.forEach((s, c) => {
        if (s) T(X(c), y0 - 24, s, { size: 18, anchor: 'middle' });
        if (c) L(x + head + cw * c, y0, x + head + cw * c, yb, colLine);
      });
      rows.forEach((s, r) => {
        if (s) T(x + (o.indent == null ? 12 : o.indent), Y(r), s, { size: 18 });
        if (r) L(x, y0 + rh * r, x + w, y0 + rh * r, rowLine);
      });
      L(x, y0, x + w, y0); L(x, yb, x + w, yb, { strokeWidth: 2 }); L(x + head, y0, x + head, yb, { strokeWidth: 2 });
      const dot = (r, c) => O(X(c), Y(r), 24, solid(C.ink, { roughness: 0.6 }));
      return { x: X, y: Y, cell: (r, c) => [X(c), Y(r)], dot, top: y0, bottom: yb };
    };
    // ER図の箱（エンティティ）。x, y: 左上、w: 幅、名前、項目[]、{ main: 主役（帯が黒ベタ）, keys: 上から何行が主キーか（既定 1。その下に線を引く）, rowH }
    // → { x, y, w, h, cx, bottom, row(i): i 番目の項目の { y, l: 左の辺の点, r: 右の辺の点 } }
    const entity = (x, y, w, label, items, o) => {
      o = o || {}; const band = 44, pad = 8, rh = o.rowH || 34, keys = o.keys == null ? 1 : o.keys, h = band + pad * 2 + rh * items.length;
      const ry = i => y + band + pad + rh * (i + 0.5);
      card(x, y, w, h, label, { main: o.main, band });
      items.forEach((s, i) => T(x + 16, ry(i), s, { size: 17 }));
      if (keys && keys < items.length) L(x + 10, ry(keys) - rh / 2, x + w - 10, ry(keys) - rh / 2, { stroke: C.grey, strokeWidth: 1.5, roughness: 0.5 });
      return { x, y, w, h, cx: x + w / 2, bottom: y + h, row: i => ({ y: ry(i), l: [x, ry(i)], r: [x + w, ry(i)] }) };
    };
    // ER図の線。p, q: 箱の辺の上の点（entity の row(i).l / .r）。{ a, b: p 側・q 側の数。'1' は短い縦線（1つ）、'n' は鳥の足（多）, main: 要の線（太い）, via: 折れる所の x }
    const relate = (p, q, o) => {
      o = o || {}; const mx = o.via != null ? o.via : (p[0] + q[0]) / 2, st = { strokeWidth: o.main ? 4.5 : 2.5, roughness: 0.7 };
      tag(PL(p[1] === q[1] ? [p, q] : [p, [mx, p[1]], [mx, q[1]], q], st), 'arrow');
      const end = (e, kind) => {
        const s = Math.sign(mx - e[0]) || 1, ln = { strokeWidth: 2.5, roughness: 0.5 };
        if (kind === 'n') for (const m of [-1, 1]) L(e[0] + s * 18, e[1], e[0] + s * 2, e[1] + m * 16, ln);
        else L(e[0] + s * 13, e[1] - 11, e[0] + s * 13, e[1] + 11, ln);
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
        if (i) L(x + head + cw * i, y1, x + head + cw * i, y3, colLine);
      });
      L(x, y1, x + w, y1); L(x, y2, x + w, y2, rowLine); L(x, y3, x + w, y3, { strokeWidth: 2 }); L(x + head, y1, x + head, y3, { strokeWidth: 2 });
      T(x + head / 2, (y1 + y2) / 2, rows[0], { size: 18, anchor: 'middle' }); T(x + head / 2, mid, rows[1], { size: 18, anchor: 'middle' });
      L(x + head, mid, x + w, mid, guide);
      T(x + head + 12, y2 + 20, ends[0], { size: 15, fill: C.grey }); T(x + head + 12, y3 - 20, ends[1], { size: 15, fill: C.grey });
      const mood = (vals, oo) => {
        oo = oo || {}; const pts = vals.map((v, i) => [xs[i], mid - amp * v]);
        // 点ごとに水平になる曲線。点より低い谷や、点より高い山を作らない
        P(pts.map((p, i) => { const q = pts[i - 1], k = q && (p[0] - q[0]) / 2; return q ? `C ${q[0] + k} ${q[1]}, ${p[0] - k} ${p[1]}, ${p[0]} ${p[1]}` : `M ${p[0]} ${p[1]}`; }).join(' '), { strokeWidth: 3.5, roughness: 0.8 });
        pts.forEach((p, i) => i === oo.low ? mark(p[0], p[1], 'alert', { s: 0.8 }) : O(p[0], p[1], 17, solid(C.raised, { strokeWidth: 2.5, roughness: 0.6 })));
        return pts;
      };
      return { x: xs, b: y2 - 18, top: y1, mid, mood, bottom: y3 };
    };

    return {
      C, tw, base, hach, mesh, solid, L, R, O, P, PL, PG, RH, RR, PH, GH, cap, T, heading, sign, arrow, elbow, ground, peek,
      person, figure, robot, crate, conveyor, queue, stack, desk, monitor, gate, board, doc, clipboard, lock, magnifier, lamp, bars, phone, safe,
      mark, cloud, bank, coin, mail, calendar, key, shield, bug, flag, bulb, icon,
      motion, sun, moon, scale, bridge, shelf,
      building, house, shop, factory, truck, cart, laptop, server, gear, folder, book, pencil, trash, banknote, paycard,
      funnel, stairs, wall, door, target, hourglass, battery, rocket, sprout, mountain, signpost, bucket, bell, megaphone, trophy, globe, crowd, iceberg, meter, fire, weight, chain, puzzle,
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
