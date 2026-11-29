---
name: "zukai"
description: "図解を主、文章を従にして答えるためのスキル（Zukai）。説明・比較・設計・手順・構成の整理、図解中心の資料・スライド・ドキュメント作成、draw.io・Mermaid・SVG・画像・ASCIIで図を手描き風の統一した絵柄で描くとき、人物と小道具の情景図を描くときに必ず使う。"
---

# Zukai（図解スキル）

読み手は文章より図の方が理解しやすい。**図が主、文章は従。** ねらいは、読み手が短時間で構造をつかみ、自分の言葉で説明できること。

本体はリポジトリ https://github.com/m0rio/Zukai 。

| ファイル | 中身 |
|---|---|
| `zukai.js` | rough.js の上に載せた部品（人・小道具・箱）と、型の骨組み |
| `zukai-icons.js` | 公式アイコン（AWS・言語・ツール）。形も色も元のまま |
| `examples/` | 型ごとの見本。**見本が仕様。** 描く前に、使う型の `.png` と `.js` を見る |

## 1. 原則

1. **配置に説明させる。** 副ラベル・補足・説明文は、無いと誤読するものだけ残す。担当・段階・分類・順序は文字で書かず、行と列・入れ子・並びで表す。
2. **中身に合う形を作る。** 「カードに文章を置く」のような決まった部品を並べて済ませない。型は関係の種類を決めるだけ。形は中身に合わせて部品から選ぶか、基本の線でゼロから作る。量は個数・長さ・面積で表す。
3. **情報は伝え、見た目は単純に。** 最初に見える量を減らす。HTML など操作できる媒体では、削った補足を消さずに畳む（短いものはツールチップ、長いものは開閉）。開かないと分からない情報は畳まない。
4. **多ければまとめる。** 要素が5つを超えたら、3つ前後のまとまりに囲んで名前を付ける。入れ子は2階層まで。
5. **削るのが最良の一手。** 足し終えたときではなく、これ以上削れないときが完成。

**上限（1枚あたり）**

| 対象 | 上限 |
|---|---|
| 型 | 1つ。2つ要るなら図を分ける |
| 要素 | 9 |
| 矢印 | 12 |
| 主役（黒のベタ） | 1か所 |
| 情景図の文字 | 見出し＋名前3つ |

超えたら、全体図1枚と詳細図に分ける。文章1段落や表で足りるなら、図にしない。

## 2. 型を選ぶ

**読み手に答えたい問いを1つ決める。** 問いが型を決める。

| 問い | 理解させたい関係 | 型 | 骨組み・形 | 見本 |
|---|---|---|---|---|
| 何でできているか | 包含・分類 | 体系図 | `box`（scope） | `nested` |
| | 上位と下位・絞り込み | ピラミッド | `pyramid` | `pyramid` |
| | 積み重なる層 | 層 | `layers` | `layers` |
| | 親から子への分解 | ツリー | `branch` | `tree` |
| | 登場人物とシステムのつながり | 構成図 | `box` `cylinder` `person` `icon` | `architecture` `aws` |
| どうつながるか | 2つの概念の関係 | 矢印＋動詞 | `arrow` | — |
| | 3つ以上の概念の関係 | コンセプトマップ | `arrow` `box` | `concept` |
| | 変化の前後・2案の違い | 比較図 | 同じ部品を左右に並べる | `compare` |
| どう進むか | 順序と分岐 | 流れ図 | `diamond` `box` | `flow` |
| | 担当と受け渡し | スイムレーン | `lanes` `elbow` | `swimlane` |
| | やり取りの順 | シーケンス図 | `sequence` | `sequence` |
| | 状態の移り変わり | 状態遷移図 | `state` `dot` | `state` |
| | 繰り返す仕組み | 循環図 | `ring` | `loop` |
| | 期間と前後 | 工程表 | `gantt` | `gantt` |
| | 時間の変化 | 年表 | `axis` | `timeline` |
| どこに位置するか | 2つの軸での位置 | 4象限 | `quadrant` | `quadrant` |
| どれだけ違うか | 数値・属性 | 表 | HTML の表 | — |
| 誰がどうなるか | 人・役割・状況 | 情景図 | 人と小道具 | `scene` `before-after` |

**目的で絵を決める。**

| 目的 | 絵 |
|---|---|
| 解説・発表・導入。状況や変化を直感でつかませる | 情景図（6章） |
| 設計の確認。接続・順序・数値を正確に確かめる | 構造図（上の表の型） |

設計の確認を情景図で代用しない。比喩にすると接続先や数値を読み違える。

**迷ったとき**

| 迷う組み合わせ | 決め手 |
|---|---|
| 流れ図か、スイムレーンか | 担当が1つなら流れ図。受け渡しを見せるならスイムレーン |
| スイムレーンか、シーケンス図か | 作業の流れならスイムレーン。メッセージの順ならシーケンス図 |
| 流れ図か、状態遷移図か | 主語が作業なら流れ図。1つの物の状態なら状態遷移図 |
| 体系図か、ツリーか、層か | 含むなら体系図。分けるならツリー。上が下に頼るなら層 |
| 年表か、工程表か | 時点なら年表。期間と重なりなら工程表 |
| 比較図か、表か | 形や順番の違いなら比較図。数値や属性の違いなら表 |

## 3. 描き方

**手順**

1. 目的を1文で書く。読み手に何の「関係」を理解させるか。書けないうちは描かない。
2. 要素を書き出し、線で結び、関係に動詞で名前を付ける。理由を説明できない線は消す。
3. 目的に関係しない枝葉を削る。迷ったら削る。
4. 型を選び（2章）、見本を見て、骨組みの上に中身に合う形を置く。
5. 見出しに結論を書く（×「振込の流れ」→ ○「実行までに、関門は2つ」）。
6. 確認する（7章）。指摘を受けたら部分修正でなく、目的の1文に戻って描き直す。

**矢印の意味は固定する。** 1つの資料の中で変えない。

| 形 | 意味 |
|---|---|
| 実線 | 流れ・順序・因果・同期の呼び出し |
| 破線 | 非同期・任意 |
| 灰色の細い実線 | 返事（シーケンス図） |
| 逆向きの2本 | 交換・相互作用 |
| 曲線・輪 | 回り続ける仕組み・差し戻し |

- 矢印の名前は、分岐の条件など、矢印だけでは決まらないときに限る。具体的な動詞にする。「関連」「など」は使わない。
- 読む向きは左→右、上→下。戻りは下側を回す。矢印は交差させず、関係ない箱の裏を通さない。
- 直角に曲げる経路は `elbow`。下りは「下がってから右」、上りは「右へ出てから上」にそろえる。
- 箱の中は名前だけ。同じ役割には同じ形と色。
- 凡例は語だけ。資料名・日付・作成者・出典などのメタ情報は、理解に要らなければ載せない。
- キャンバスは内容に合わせて広げる。詰めて文字を小さくしない。

**役割と形（構造図）**

| 役割 | 形 | `zukai.js` |
|---|---|---|
| 主役（1枚に1か所） | 黒のベタ＋白文字 | `box(…, { role: 'main' })` |
| システム・処理 | 白い四角 | `box` |
| データ・保存先 | grey の斜線の円柱 | `cylinder` |
| 外部・範囲外 | grey の破線の四角 | `box(…, { role: 'ext' })` |
| 範囲・まとまり | 黒の枠だけ | `box(…, { role: 'scope' })` |
| 人・利用者 | 胸像。色は塗らない。脇役は grey | `person` |
| 実在の製品・サービス | 公式アイコン＋下に名前 | `icon` |
| 注目 / 注意 / OK | 青 / 赤 / 緑の枠と斜線 | `box(…, { accent: 'blue' })` |
| 状態 / 分岐 | だ円 / ひし形 | `state` / `diamond` |

## 4. 絵柄

**ホワイトボードに、4色ボールペンで手書きした絵にする。** 絵は3種類に分け、色の決まりを変える。

| 種類 | 例 | 形 | 色 |
|---|---|---|---|
| 基本の形 | 箱・矢印・文字・人・ロボット | 手描き（rough.js） | 白地に黒。差し色は青・赤・緑だけ |
| 公式アイコン | AWS のサービス・言語・ツール | 公式の SVG のまま（`icon`） | 公式の色のまま |
| 実物 | スマホ・硬貨・金庫・電球・旗 | 手描き。輪郭は黒 | 実物の色で塗る |

色が付いているのは「意味のある差し色」か「実在のもの」だけ。飾りの色は足さない。

**差し色の意味は固定する。** 資料をまたいで変えない。

| 色 | 意味 | 使う所 |
|---|---|---|
| 黒のベタ＋白文字 | 主役 | 1枚に1か所 |
| 青 | 注目（新しい側・自動の部分・注目する範囲） | 1枚の中で意味を1つに決める |
| 赤 | 注意（問題・NG・危険・止まる所） | 問題のある所だけ |
| 緑 | OK（成功・完了・通った所） | 結果を示す所だけ |
| grey | 脇役・外部・データ | — |

値は `zukai.js` に入っているので、部品を使えばそろう。この表と `zukai.js` が正本。

| トークン | 値 | 用途 |
|---|---|---|
| surface / surface-raised | #ffffff | 地（ホワイトボード）・白い面 |
| surface-sunken | #ececec | 入れ子の小箱 |
| line | #c7c7c7 | 表の罫線 1px |
| ink | #1a1a1a | 線・文字・主役の塗り |
| grey | #7d7d7d | 脇役の線・外部の破線・データの斜線・注記 |
| blue / red / green | #1d5fd1 / #d6332a / #1a8f3c | 注目 / 注意 / OK |
| gold / light / glass / water | #f2c230 / #ffe36e / #cfe6f7 / #6fb6ea | 実物：硬貨・かぎ / 明かり / 画面・レンズ / 汗 |
| steel / steelDark / body | #aab3bc / #77828d / #2e2e2e | 実物：金属 / 濃い金属 / 黒い機器 |
| cardboard / wood / stone / kraft | #d2a56b / #b9824f / #e3dccd / #f6e8c3 | 実物：段ボール / 木 / 石 / 封筒 |

| 要素 | 決まり |
|---|---|
| 線 | 黒のゆらいだ線（roughness 1.2、太さ 2.5）。細部は 2、要の矢印は 4.5 |
| 主役 | 黒のベタ＋白文字。人は黒の密な斜線 |
| 差し色 | 青・赤・緑の線と斜線。上の表の意味でだけ使う |
| 脇役・データ | grey の線と斜線 |
| 実物 | 黒の輪郭に、実物の色のベタ。陰影・光沢は付けない。新しい実物の色は `zukai.js` の THEME に足す |
| 人・ロボット | 色を塗らない。主役は黒の斜線、脇役は grey |
| 公式アイコン | `icon` で置く。なぞらない・色を変えない・傾けない。下に名前を添える。一覧に無いものは白い箱に名前を書く |
| 強調 | 黒のベタ＋白文字。見出しは文字だけで、マーカー・下線・帯を引かない |
| 文字 | Yusei Magic、黒。太字指定をしない。斜線の上では白い縁取り（`halo`） |
| 地 | 白。影・グラデーション・角丸なし |

- 手描きの図は、ダークモードでも白地のまま描く（ホワイトボードは白い）。
- 赤い実物（旗・虫・カレンダー）は「注意」の赤と紛れる。注意を示したい図では、赤い実物を置かない。
- 公式アイコンは、その製品・サービスを指すためだけに使う。ロゴと名称は各社の商標。
- 資料の表題・見出し・要点は Yusei Magic。見出しは黒の文字だけ（マーカーを引かない）、要点は黒のベタ＋白文字。
- 表・タグ・本文は手描き風にしない。Noto Sans JP 15px、数字・コードは等幅。角丸 4px、罫線 1px。絵文字・感嘆符は使わない。
- 文字は 15px 以上。スライド（1920×1080）は 28px 以上、スマホで読むチャットは 20px 以上。
- Yusei Magic が無い環境は Noto Sans JP で代用し、そう伝える。
- 文章は自然な日本語で、結論を先に、短く。図と重なる説明は書かない。資料内は常体。

## 5. 手段

**出力先で手段を決める。** どの手段でも絵柄は4章にそろえる。

| 出力先 | 手段 | 描ける絵 |
|---|---|---|
| チャットの中、HTML の資料 | rough.js ＋ `zukai.js` の SVG（指定がなければこれ） | すべて |
| ブログ・スライドに貼る画像 | 同じ HTML を PNG に書き出す | すべて |
| 人が後から直す図 | draw.io（sketch） | 構造図 |
| Markdown・Git で管理する図 | Mermaid（handDrawn） | 流れ図・構成図・体系図・循環図 |
| ターミナル | ASCII | 要素6つまで |

求められた手段でその絵が描けないときは、絵を変えずに手段を変え、そう伝える。情景図は draw.io・Mermaid・ASCII では描かない。

**SVG**

```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Yusei+Magic&display=swap">
<svg id="s" xmlns="http://www.w3.org/2000/svg" width="1200" height="630" role="img" aria-label="何がどうなっている図かを1文で"></svg>
<script src="https://cdn.jsdelivr.net/npm/roughjs@4.6.6/bundled/rough.js"></script>
<script src="https://cdn.jsdelivr.net/gh/m0rio/Zukai@main/zukai.js"></script>
<script src="https://cdn.jsdelivr.net/gh/m0rio/Zukai@main/zukai-icons.js"></script><!-- 公式アイコンを使う図だけ -->
<script>
const z = Zukai.create(document.getElementById('s'), { width: 1200, height: 630 }), C = z.C;
</script>
```

- ページの地も白（`background:#ffffff`）にする。

- 大きさは、単体画像 1200×630 前後、スライド 1920×1080。外周 60 は空ける。
- チャットの中では `svg` の `width` を `100%` にして `height` を外す。スマホでは幅 600〜720 の縦長に組む。
- CDN が読めない環境では、`zukai.js` の中身をそのまま `<script>` に貼る。

**PNG**

```sh
git clone --depth 1 https://github.com/m0rio/Zukai <作業用>/zukai && cd <作業用>/zukai && npm install   # 初回だけ
node scripts/render.mjs <図.html> <図.png>   # 2倍密度。大きさは svg の viewBox から決まる
node scripts/render.mjs <図.html> <図-notext.png> --no-text   # 文字を消して書き出す（7章の文字抜きテスト）
```

結果の `chars` が文字数、`texts` が文字の個数。

CDN の読み込みはローカルのファイルに差し替わるので、ネットワークが無くても動く。Yusei Magic が読めないとき・ページにエラーがあるときは失敗で終わる。Chrome の場所は `CHROME_PATH` で渡せる。

**Mermaid**（冒頭に置き、役割ごとに class を付ける。handDrawn は flowchart で確認済み）

```
%%{init: {'look':'handDrawn','handDrawnSeed':1,'theme':'base','themeVariables':{'fontFamily':'Yusei Magic, Noto Sans JP, sans-serif','primaryColor':'#ffffff','primaryBorderColor':'#1a1a1a','primaryTextColor':'#1a1a1a','lineColor':'#1a1a1a','clusterBkg':'#ffffff','clusterBorder':'#1a1a1a','edgeLabelBackground':'#ffffff'}}}%%
flowchart LR
  classDef main fill:#1a1a1a,stroke:#1a1a1a,color:#ffffff
  classDef system fill:#ffffff,stroke:#1a1a1a,stroke-width:2px,color:#1a1a1a
  classDef focus fill:#ffffff,stroke:#1d5fd1,stroke-width:3px,color:#1a1a1a
  classDef warn fill:#ffffff,stroke:#d6332a,stroke-width:3px,color:#1a1a1a
  classDef ok fill:#ffffff,stroke:#1a8f3c,stroke-width:3px,color:#1a1a1a
  classDef data fill:#ececec,stroke:#7d7d7d,color:#1a1a1a
  classDef ext fill:#ffffff,stroke:#7d7d7d,stroke-dasharray:4 4,color:#1a1a1a
```

同期は `-->`、非同期は `-.->`、範囲は `subgraph`、データは `[( )]`、人は `(( ))`。

**draw.io**（接続点は辺の中央、箱は 8px のグリッド）

```
システム: rounded=0;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#1a1a1a;strokeWidth=2;fontColor=#1a1a1a;
主役:     rounded=0;whiteSpace=wrap;html=1;fillColor=#1a1a1a;strokeColor=#1a1a1a;fontColor=#ffffff;fillStyle=solid;
注目:     rounded=0;whiteSpace=wrap;html=1;fillColor=#1d5fd1;strokeColor=#1d5fd1;strokeWidth=2;fontColor=#1a1a1a;fillStyle=hachure;
注意:     注目の2つの色を #d6332a に
OK:       注目の2つの色を #1a8f3c に
人:       ellipse;aspect=fixed;fillColor=#1a1a1a;strokeColor=#1a1a1a;fontColor=#ffffff;fillStyle=hachure;
データ:   shape=cylinder3;boundedLbl=1;size=10;fillColor=#7d7d7d;strokeColor=#7d7d7d;fontColor=#1a1a1a;fillStyle=hachure;
外部:     rounded=0;dashed=1;fillColor=none;strokeColor=#7d7d7d;fontColor=#1a1a1a;
範囲:     rounded=0;fillColor=none;strokeColor=#1a1a1a;strokeWidth=2;verticalAlign=top;align=left;spacingLeft=12;fontColor=#1a1a1a;
同期:     edgeStyle=orthogonalEdgeStyle;rounded=0;strokeColor=#1a1a1a;strokeWidth=2;endArrow=open;
非同期:   同期 + dashed=1;
共通（すべての末尾に足す）: sketch=1;curveFitting=1;jiggle=2;fontFamily=Yusei Magic;fontSource=https%3A%2F%2Ffonts.googleapis.com%2Fcss%3Ffamily%3DYusei%2BMagic;
```

**ASCII**：枠は `┌─┐│└─┘`、矢印は `→ ← ↑ ↓ ⇄`、破線は `┄`、主役は二重枠 `╔═╗`。全角の幅を数えて右端をそろえる。

**資料とチャット**：資料を作ったら、チャットの返信は1〜2行にする。資料に書いたことは繰り返さない。確認事項も資料に入れる。

## 6. `zukai.js`

座標は px。`x` は断りがなければ中心、`b` は足元（底）の y。見た目は `examples/parts.png` `examples/icons.png` `examples/brand.png`。塗りは `z.hach(色, 間隔)`（斜線）と `z.solid(色)`、色は `z.C.ink` `z.C.grey` `z.C.blue` `z.C.red` `z.C.green` と、実物の色（`z.C.gold` など。4章）。

**骨組み**（型の決まりだけを描き、位置を返す。中身はその上に置く）

| 関数 | 描くもの → 返すもの |
|---|---|
| `cols(x1, x2, n)` | → 等間隔の列の中心 |
| `sequence(xs, top, bottom)` | 時間の線 → `msg(a, b, y, 名前, { back, main, async })` |
| `lanes(x, y, w, h, 担当[])` | レーン → `{ y: レーンの中心, x: 中身の左端, r: 右端 }` |
| `layers(x, y, w, h, 層[], { main })` | 積んだ層 → 中身を置く場所 `[{ x, y, w, h, cy }]` |
| `branch([x, y], [[x, y], …])` | 親の下辺から子の上辺への枝 |
| `quadrant(x, y, w, h, { xl, yl, hi })` | 2本の軸と注目の象限 → `pt(u, v)`（0〜1 を座標に） |
| `gantt(x, y, w, 列[], 行[])` | 時間の列と作業の行 → `bar(行, 始, 終, { main })` `mark(行, 位置)` |
| `axis(x1, x2, y, 目盛り[])` | 時間の軸 → 目盛りの x |
| `ring(cx, cy, rx, ry, n)` | 回る矢印 → 段の中心（上から時計回り） |
| `pyramid(x, b, w, h, n, { main })` | 段 → 上からの段 `[{ x, y, w }]` |

**形と線**

| 関数 | 描くもの |
|---|---|
| `box(x, y, w, h, 文字, { role, sub, accent })` / `cylinder(x, y, w, h, 文字)` | 箱と円柱。`x, y` は左上。`accent` は `'blue'` `'red'` `'green'` |
| `state(x, y, 文字, { w, role })` / `dot(x, y)` / `diamond(x, y, w, h, 文字)` | 状態・始まりの点・分岐 |
| `arrow([[x, y], …], { strokeWidth, head, strokeLineDash })` | 矢印。2点で直線、3点以上で曲線 |
| `elbow([[x, y], …])` | 折れ線の矢印 |
| `heading(x, y, 文字, { size, anchor })` / `sign(x, y, 文字)` / `T(x, y, 文字, { size, anchor, fill, halo })` | 見出し（文字だけ）・札・文字 |
| `L` `R` `O` `P` `PL` `PG` `RH` | 線・四角・円・パス・折れ線・多角形・白を敷いた四角 |

**人と小道具**

| 関数 | 描くもの |
|---|---|
| `person(x, b, { s, side, sweat, paper })` | いるだけの人（胸像）。`side` で脇役、`sweat` で汗、`paper` で紙を持つ |
| `figure(x, b, { s, side, dir, pose })` | 動く人（全身）。`pose` は `stand` `walk` `run` `give`（渡す）`carry`（運ぶ）`push`（押す）`point`（指す）`wait`（待つ）`lost`（迷う）。`dir: -1` で左向き。→ `{ hand, hold, over }`（手の先・持ち物の底・頭の上） |
| `robot(x, b, { s, off })` | 自動の働き手。`off` で止まっている |
| `phone(x, b, { s })` / `safe(x, b, { s })` | スマホ / 金庫 |
| `crate(x, b)` / `conveyor(x1, x2, y)` / `gate(x, b, { w, h, closed })` | 流れる箱 / コンベア（`y` が上面） / 検査ゲート（`closed` で閉じて赤い×） |
| `queue(x, b, n)` / `stack(x, b, n, { label, labelAt })` | 作業キュー / 書類の山。`x` は左端 |
| `desk(x1, x2, y)` / `monitor(x, y, w, h, b)` / `board(x, y, w, h)` | 机 / モニタ / 設計ボード |
| `doc(x, y, w, h)` / `clipboard(x, y, w, h)` / `lock(x, b)` / `magnifier(x, y)` | 書類 / チェックリスト / 鍵 / 虫眼鏡 |
| `lamp(x, y, { on, floor, spread })` / `bars(x, b, [高さ…], { main, labels })` / `ground(x1, x2, y)` | 照明 / 棒グラフ / 地面 |
| `cloud` `bank` `coin` `mail` `calendar` `key` `shield` `bug` `flag` `bulb` `(x, b, { s })` | 雲 / 銀行 / 硬貨 / 封筒 / カレンダー / かぎ / 盾 / 虫 / 旗 / 電球 |
| `motion(x, y, { dir, n })` / `sun(x, y)` / `moon(x, y)` | 動きの線（`n` 本。多いほど速い。`x, y` は動く物の後ろ） / 太陽（昼） / 月（夜） |
| `scale(x, b, { tilt })` / `bridge(x1, x2, y, { broken })` / `shelf(x, b, { rows })` | 天秤（`tilt: 1` で右が下がる。→ `{ left, right }` 皿の位置） / 川にかかる橋（`broken` で落ちている） / 棚（遠くの置き場） |
| `mark(x, y, 種類, { s })` | 状態の記号。`check`（緑）`cross` `alert`（赤）`info`（青）`clock` `question`（黒）。`x, y` は中心 |
| `icon(x, y, 名前, { size, label })` | 公式アイコン。`x, y` は中心。名前は `aws-lambda` `aws-s3` `python` `docker` など（一覧は `examples/brand.png` と `icons.json`）。`zukai-icons.js` を読み込んでおく |

部品に無い形は、基本の線で4章の値のまま描く。実物なら、黒の輪郭に実物の色を塗る。くり返し使う形は `zukai.js` に足す。

**情景図**（「誰が・何をして・どうなるか」を場面で見せる）

文字を全部消しても、伝えたい1文が言える絵にする。名前を足して分からせるのではなく、絵を替えて分からせる。

1. 伝えたいことを1文にし、見出しにする。
2. 1文を「物」と「見えない性質」（速さ・時間・原因・同じ物）に分ける。見えない性質は、文字でなく下の表の絵にする。
3. 比喩を3案考える。案ごとに「文字を消しても1文が言えるか」を確かめ、言える案を選ぶ。見本と同じ比喩（コンベア・照明）は、合うときだけ使う。決めきれなければ案を見せて選んでもらう。

| 伝えたい関係 | 比喩 | 部品 |
|---|---|---|
| 工程・検査 | コンベアとゲート | `conveyor` `gate` `crate` |
| 詰まり・待ち | 狭い口の前に積もる山・行列 | `gate` `crate` `figure`（wait） |
| そこしか通れない | 1本だけの橋 | `bridge` |
| 一方を取ると他方が下がる | 傾いた天秤 | `scale` |
| 変化の前後・原因と結果 | 左右の2場面と太い矢印 | — |
| 量の差・たまる | 積む・並べる | `crate` `stack` `bars` |
| 手間・近さ | 歩く距離。遠くの棚と手元の机 | `shelf` `desk` `figure`（walk） |
| 範囲・境界 | 照明の当たる場所 | `lamp` |
| 少しずつ広げる | 1つから多数へ・階段 | `bars` |
| 確認・守る | 虫眼鏡・チェックリスト・鍵・金庫 | `magnifier` `clipboard` `lock` `safe` |
| 写し・予備 | 同じ形の物を2つ、離して置く | — |
| 任せる・受け渡す | 渡す人と、受け取って働く相手 | `figure`（give） `robot` |

| 見えない性質 | 絵にする方法 |
|---|---|
| 速い・遅い | 動きの線の本数（`motion`）、走る・歩くポーズ |
| 昼と夜・時間がたつ | 太陽と月（`sun` `moon`）、時計（`mark` の clock）、カレンダー |
| 原因と結果 | 左に原因の場面、右に結果の場面。1場面に混ぜない |
| 同じ物 | 同じ形・色・大きさで描く。虫眼鏡の中の物も、外の物と同じ色 |
| 問題のある物 | 形は同じにして、色だけ赤にする |
| 止まる | 閉じたゲート・落ちた橋・×（`mark` の cross） |
| 困る・待つ・迷う | 汗（`person` の sweat）、待つ・迷うポーズ |
| 誰が何をするか | ポーズ（渡す・運ぶ・押す・指す） |
| 「〜だけ」「〜しかない」「〜ではなく」 | 対になる側も描いて比べさせる。「A ではなく B」は、空いて流れる A と詰まった B を並べる。「1つしかない」は、ほかに道が無いと分かるまで全体を描く。「これだけ」は、その1つだけ色を変え、残りの多数の横に置く |

4. 場面は1枚に2つまで。主役の人は1場面に1人。小道具は5種類まで。
5. 地面→小道具→人→持ち物→文字の順に描く（後に描いたものが手前）。

- **対比は場面を分ける。** 左右で変えるのは1か所だけにし、他は同じ絵を同じ位置に置く。比べる矢印と流れの矢印を、1つの場面に混ぜない。
- **名前は、絵だけでは何か分からない物にだけ付ける。** 名前を付けないと分からない小道具は、先に別の物に替える。文字は見出しと名前3つまで。下に結論の文を足さない（見出しが結論）。
- 意味を説明できない小道具（空の机・白い紙・ただ立つ人）は置かない。
- 動作を見せる人は `figure`、いるだけの人は `person`。動作を矢印の名前（「頼む」「確かめる」）で書かず、ポーズと持ち物で見せる。
- 人と物は、場面ごとの足元の線にそろえる。頭と手元を小道具で隠さない。
- 人は顔を描かない。気持ちは汗・チェックなどの記号と、物の量で表す。吹き出しは使わない。
- 比較は左に前、右に後。右にだけ青を使い、色でも違いを見せる（右が悪い側なら赤）。

## 7. 確認

**資料・スライド・ブログに入れる図は、PNG に書き出して目で確かめ、問題がなくなるまで直す。** チャットの即答では省いてよいが、座標は下の項目で見直す。直すときは座標をずらす前に、向き・まとまり・名前の長さを見直す。

**文字抜きテスト**（情景図は必ず）

- `--no-text` で文字を消した PNG を書き出して見る（5章）。伝えたい1文が言えるか。言えなければ、名前を足さずに絵を直す（6章の2つの表）
- 資料・スライドに入れる図は、文脈を渡していない別の読み手（別のエージェントか人）に、文字抜きの PNG だけを見せる。読み手の言った1文が狙いと合わなければ、合わなかった所の絵を替える。自分の「分かるはず」を根拠にしない
- 何か分からないと言われた物は、名前を足す前に、物を替えるか削る

**削るテスト**

- 要素を1つ隠しても、読み手は理解できるか。できるなら削る
- いつも一緒に動く2つの要素は、1つにできないか
- 配置で分かる関係に、線を引いていないか
- 形や色で分かることに、名前を付けていないか
- 構造図も、文字をすべて外して関係が読めるか。読めなければ、文章を箱に入れただけ

**中身**

- 見出しが結論になっていて、図だけで1文で言えるか
- 問いと型、目的と絵が合っているか。上限（1章）に収まっているか
- すべての矢印の理由を説明でき、接続先が正しいか。元の資料・事実と食い違っていないか
- 主役が1か所で、青の意味が1つに決まっているか。赤は注意、緑は OK にだけ使っているか
- 色が付いているのは、差し色・実物・公式アイコンだけか

**見た目**

- 文字切れ・重なりがないか。文字と線の間に 8px 以上の空きがあるか
- 矢印が交差したり、関係ない箱の裏を通ったり、宙で終わったりしていないか
- 仲間どうしの間隔がそろっているか。詰まった所の隣に、空いた帯がないか
- 同じ役割が同じ形・色か。読む向きが左→右、上→下で一貫しているか
- `aria-label`（画像なら alt）に、何がどうなっている図かを1文で書いたか
