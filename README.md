# Zukai

図解を主、文章を従にして答えるための Claude 用スキルと、手描き風の図を描く部品集。絵柄は、ホワイトボードに4色ボールペンで手書きした絵。

![情景図の見本](examples/scene.png)

| ファイル | 中身 |
|---|---|
| [`SKILL.md`](SKILL.md) | スキルの本体。原則・型の選び方・絵柄・部品の一覧 |
| [`zukai.js`](zukai.js) | [rough.js](https://github.com/rough-stuff/rough) の上に載せた部品（人・小道具・箱・コード・全体図の面と小さな図）と、型の骨組み |
| [`zukai-icons.js`](zukai-icons.js) | 公式アイコン（AWS・言語・ツール） |
| [`examples/`](examples) | 型ごとの見本。絵のコードは `.js`、`.html` はそれを読み込む枠 |
| [`templates/scene.html`](templates/scene.html) | 図を描き始めるためのひな形 |
| [`scripts/render.mjs`](scripts/render.mjs) | HTML の図を PNG に書き出し、文字の重なり・はみ出し・小さい文字を検査する |

## 使い方

### Claude のスキルとして

Claude Code では、スキルの置き場にこのリポジトリを置く。

```sh
git clone https://github.com/m0rio/Zukai ~/.claude/skills/zukai
```

説明・比較・設計の整理を頼むと、Claude が `SKILL.md` に従って図で答える。

### 部品として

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

部品と骨組みの一覧は [`SKILL.md`](SKILL.md) の6章。色と書体の値は4章。

## 見本

基本の見本の題材は、架空のスマホ銀行の「振込」。同じ題材でも、問いが変わると形が変わる。全体図の見本は、構成ごとに題材を変えている。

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
| 全体で何が起きるか | 全体図（流れ / 対比 / 拡大） | [overview-flow](examples/overview-flow.png) / [overview-compare](examples/overview-compare.png) / [overview-zoom](examples/overview-zoom.png) |

![シーケンス図の見本](examples/sequence.png)

### 全体図

資料の要になる図は、問い1つを2〜4つの面に分け、箱の中に小さな図を描いて作り込む。絵柄は手書きのまま。構成は、流れ・対比・拡大の3つ。

![全体図の見本：流れ](examples/overview-flow.png)

![全体図の見本：対比](examples/overview-compare.png)

![全体図の見本：拡大](examples/overview-zoom.png)

### コード

印刷した紙のコードに、ペンで書き込む。色は構文ではなく意味に付ける（青＝注目、赤＝消す、緑＝足す）。

![コードの見本](examples/code.png)

### 部品

![部品の一覧](examples/parts.png)

![記号と物のアイコン](examples/icons.png)

### 公式アイコン

AWS・言語・ツールは、公式の SVG を形も色も変えずに置く。`zukai-icons.js` を読み込み、`z.icon(x, y, 'aws-lambda', { label: 'Lambda' })`。

![公式アイコンを使った構成図](examples/aws.png)

![公式アイコンの一覧](examples/brand.png)

### 動く図

図は完成形のまま、青い印が1つ、線の上を進んで繰り返す。流れ図・スイムレーン・シーケンス図・状態遷移図・循環図で使える。見本は `examples/<型>-play.html`。

```js
s.play();                          // シーケンス図・循環図は、骨組みの戻り値から
z.play([[a1, a2, a3], [a1, n1]]);  // ほかは道（矢印の戻り値の並び）を渡す。1周ごとに次の道へ
```

## PNG に書き出す

Node.js と Chrome が要る。

```sh
npm install
node scripts/render.mjs examples/sequence.html out.png
node scripts/render.mjs examples/scene.html out-notext.png --no-text   # 文字を消して、絵だけで伝わるかを確かめる
node scripts/render.mjs examples/flow-play.html out-3s.png --at=3      # 動く図を、3秒の時点の絵で書き出す
```

CDN の読み込みは、このリポジトリと `node_modules` のファイルに差し替わるので、ネットワークが無くても動く。Chrome の場所は `CHROME_PATH` で渡せる。

書き出すたびに、SVG を検査する。結果の `check` に、見つけた場所が入る。

| `check` | 見つけるもの | 扱い |
|---|---|---|
| `overlap` / `clip` / `small` | 文字どうしの重なり / 画面からのはみ出し / 15px より小さい文字 | 失敗で終わる |
| `through` | 線が文字を貫いている疑い | 警告だけ |

## 開発

部品や型を足す・直すとき。

1. `zukai.js` に関数を足し、`create` の戻り値に加える。型の骨組みは、型の決まりだけを描いて位置を返す。中身までは描かない。
2. 部品は `examples/parts.js` に、型は `examples/<型>.js` と `.html` に見本を足す。
3. `npm run examples` で全部を書き出し、目で確認する。機械の検査で失敗した図は、`check` の場所を直す。
4. `SKILL.md` の2章（型）か6章（関数）の表に1行足す。

公式アイコンを足すときは、`icons.json` に1行足して `npm run icons`。

jsDelivr は `@main` の中身を最大12時間キャッシュする。push した変更が、CDN から読み込む側にすぐ反映されないときがある。

## 謝辞

- 加藤雄士「体系図を活用した教授法に関する一考察」（知識の構造化＝知識化＋関連付け）
- [diagram-design](https://github.com/cathrynlavery/diagram-design)（MIT、Cathryn Lavery）。型の骨組みと、削るテストの考え方を参考にした
- [cns-skills](https://github.com/daydayup-xq/cns-skills) と [CNS Paper Figure Gallery](https://github.com/daydayup-xq/cns-paper-figure-gallery)（XQ）。全体図の構成（面の分け方・箱の中の小さな図）と、機械の検査・文脈なしのレビューの考え方を参考にした。コード・文章・画像は使っていない
- [rough.js](https://github.com/rough-stuff/rough) 4.6.6（MIT）
- [Yusei Magic](https://github.com/tanukifont/YuseiMagic)（SIL Open Font License）。同梱せず、Google Fonts から読み込む
- [aws-icons](https://github.com/MKAbuMattar/aws-icons)（MIT。中身は AWS Architecture Icons）、[gilbarbara/logos](https://github.com/gilbarbara/logos)（CC0）。`zukai-icons.js` を作るときに使う

## ライセンス

[MIT](LICENSE)。

`zukai-icons.js` に入っている公式アイコンは、この MIT ライセンスの対象外。それぞれの配布元の条件に従う。ロゴと名称は各社の商標で、図の中でその製品・サービスを指すためだけに使う。
