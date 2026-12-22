# Zukai

図解を主、文章を従にするためのスキルと、手描き風の図の部品・型の骨組み。絵柄は、ホワイトボードに4色ボールペンで手書きした絵。

![情景図の見本](examples/scene.png)

## 中身

| ファイル | 中身 |
|---|---|
| [`SKILL.md`](SKILL.md) | スキルの本体。原則・型の選び方・色と書体の値 |
| [`zukai.js`](zukai.js) | rough.js の上に載せた部品（人・小道具・箱）と、型の骨組み |
| [`zukai-icons.js`](zukai-icons.js) | 公式アイコン（AWS・言語・ツール）。[`icons.json`](icons.json) から [`scripts/build-icons.mjs`](scripts/build-icons.mjs) が作る |
| [`examples/`](examples) | 型ごとの見本。見本が仕様。絵のコードは `.js`、`.html` はそれを読み込む枠 |
| [`templates/scene.html`](templates/scene.html) | 図のひな形 |
| [`scripts/render.mjs`](scripts/render.mjs) | HTML の図を PNG に書き出す |
| [`copilot/custom-instructions.md`](copilot/custom-instructions.md) | M365 Copilot のカスタム指示。SKILL.md の要点と、外部読込なしのひな形 |

## 見本

題材はすべて、架空のスマホ銀行の「振込」。同じ題材でも、問いが変わると形が変わる。

| 問い | 型 | 見本 |
|---|---|---|
| 何でできているか | 体系図 / ピラミッド / 層 | [nested](examples/nested.png) / [pyramid](examples/pyramid.png) / [layers](examples/layers.png) |
| | ツリー / 構成図 | [tree](examples/tree.png) / [architecture](examples/architecture.png) / [aws](examples/aws.png) |
| どうつながるか | コンセプトマップ / 比較図 | [concept](examples/concept.png) / [compare](examples/compare.png) |
| どう進むか | 流れ図 / スイムレーン / シーケンス図 | [flow](examples/flow.png) / [swimlane](examples/swimlane.png) / [sequence](examples/sequence.png) |
| | 状態遷移図 / 循環図 | [state](examples/state.png) / [loop](examples/loop.png) |
| | 工程表 / 年表 | [gantt](examples/gantt.png) / [timeline](examples/timeline.png) |
| どこに位置するか | 4象限 | [quadrant](examples/quadrant.png) |
| コードのどこを見るか | コード | [code](examples/code.png) |
| 誰がどうなるか | 情景図 | [scene](examples/scene.png) / [before-after](examples/before-after.png) |

![シーケンス図の見本](examples/sequence.png)

## 部品

![部品の一覧](examples/parts.png)

![記号と物のアイコン](examples/icons.png)

## 公式アイコン

AWS・言語・ツールは、公式の SVG を形も色も変えずに置く。`zukai-icons.js` を読み込み、`z.icon(x, y, 'aws-lambda', { label: 'Lambda' })`。

![公式アイコンを使った構成図](examples/aws.png)

![公式アイコンの一覧](examples/brand.png)

足すときは `icons.json` に1行足して `npm run icons`。

## 使い方

HTML に読み込み、骨組みの上に中身に合う形を置く。

```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Yusei+Magic&display=swap">
<svg id="s" xmlns="http://www.w3.org/2000/svg" width="1200" height="400"></svg>
<script src="https://cdn.jsdelivr.net/npm/roughjs@4.6.6/bundled/rough.js"></script>
<script src="https://cdn.jsdelivr.net/gh/m0rio/Zukai@main/zukai.js"></script>
<script>
const z = Zukai.create(document.getElementById('s'), { width: 1200, height: 400 });
z.heading(60, 56, 'お金が動くのは、不正検知の後だけ');
const x = z.cols(200, 1000, 3);            // 骨組み：列の位置
const s = z.sequence(x, 190, 360);         // 骨組み：時間の線
z.phone(x[0], 180);                        // 中身：合う形を置く
z.box(x[1] - 80, 116, 160, 64, '不正検知', { role: 'main' });
z.cylinder(x[2] - 60, 96, 120, 84, '勘定系');
s.msg(0, 1, 250, '照会');
s.msg(1, 2, 320, '出金・入金', { main: true });
</script>
```

動かす（頼まれたときだけ）。図は完成形のまま、青い印が1つ、線の上を進んで繰り返す。流れ図・スイムレーン・シーケンス図・状態遷移図・循環図で使える。見本は `examples/<型>-play.html`。

```js
s.play();                          // シーケンス図・循環図は、骨組みの戻り値から
z.play([[a1, a2, a3], [a1, n1]]);  // ほかは道（矢印の戻り値の並び）を渡す。1周ごとに次の道へ
```

PNG に書き出す。

```sh
npm install
node scripts/render.mjs examples/sequence.html out.png
```

文字を消して書き出し、図だけで伝わるかを確かめる（文字抜きテスト。SKILL.md 7章）。結果の `chars` は文字数。

```sh
node scripts/render.mjs examples/scene.html out-notext.png --no-text
```

書き出しのときは、CDN の読み込みをこのリポジトリと `node_modules` のファイルに差し替えるので、ネットワークが無くても動く。

## 色と書体

| 種類 | 色 |
|---|---|
| 基本の形（箱・矢印・文字・人） | 白地 `#ffffff` に黒 `#1a1a1a`。脇役はグレー `#7d7d7d` |
| 差し色 | 青 `#1d5fd1`＝注目 / 赤 `#d6332a`＝注意 / 緑 `#1a8f3c`＝OK |
| 実物（スマホ・硬貨・電球など） | 黒の輪郭に、実物の色 |
| 公式アイコン | 公式の色のまま |

書体は Yusei Magic。値の正本は [`SKILL.md`](SKILL.md) 4章と `zukai.js`。

## M365 Copilot で使う

[`copilot/custom-instructions.md`](copilot/custom-instructions.md) の中身を、Copilot の設定 → Personalization → Custom instructions に丸ごと貼る。「zukai」スキルが無くても単体で効く。

## 運用

- ブランチは `main` だけ。作業ブランチを作らず、`main` に直接コミットする。
- 正本は `SKILL.md` と `zukai.js`。`SKILL.md` を変えたら、同じコミットで `copilot/custom-instructions.md` も合わせる。
- Claude（claude.ai）の Zukai スキルは入口だけ。使うたびにこのリポジトリを取得し、`SKILL.md` を読む。claude.ai 側を直すのは `description` を変えたときだけ。

## 部品や型を足す・直すとき

1. `zukai.js` に関数を足し、`create` の戻り値に加える。型の骨組みは、型の決まりだけを描いて位置を返す。中身までは描かない。
2. 部品は `examples/parts.html` に、型は `examples/<型>.html` に見本を足す。
3. `npm run examples` で全部を書き出し、目で確認する。
4. `SKILL.md` の2章（型）か6章（関数）の表に1行足す。

jsDelivr は `@main` の中身を最大12時間キャッシュする。push した変更がチャット側にすぐ反映されないときがある。

## 参考

- 加藤雄士「体系図を活用した教授法に関する一考察」（知識の構造化＝知識化＋関連付け）
- [diagram-design](https://github.com/cathrynlavery/diagram-design)（MIT、Cathryn Lavery）。型の骨組み、削るテスト、数の上限の考え方を参考にした

## 依存

- [rough.js](https://github.com/rough-stuff/rough) 4.6.6（MIT）
- [Yusei Magic](https://github.com/tanukifont/YuseiMagic)（SIL Open Font License）
- [aws-icons](https://github.com/MKAbuMattar/aws-icons) 3.3.0（MIT。中身は AWS Architecture Icons）、[gilbarbara/logos](https://github.com/gilbarbara/logos)（CC0）。`zukai-icons.js` を作るときだけ使う

ロゴと名称は各社の商標。図の中で、その製品・サービスを指すためだけに使う。
