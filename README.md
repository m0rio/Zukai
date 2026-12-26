# Zukai

図解を主、文章を従にして答えるための Claude 用スキルと、手書き風の図を描く部品集。絵柄は、ホワイトボードに4色ボールペンで手書きした絵。

![文字だらけの説明を、手書きの図で分かるようにする](docs/readme-purpose.png)

文字だらけの説明は、読んでも構造がつかみにくい。同じ中身を手書き風の図に替えて、読み手が短い時間で分かり、自分の言葉で説明できるようにする。

[何が描けるか](#何が描けるか) ・ [図になるまでの仕組み](#図になるまでの仕組み) ・ [質を上げる工夫](#質を上げる工夫) ・ [使い方](#使い方) ・ [リポジトリの構成](#リポジトリの構成) ・ [開発](#開発)

## 何が描けるか

読み手の問いを1つ決めると、図の形（型）が決まる。下の図は、どれも [`examples/`](examples) にある見本で、Claude は描く前に、使う型の見本を見る。

### 誰がどうなるか（情景図）

人と物の場面で、状況や変化を直感でつかませる。文字をすべて消しても、伝えたい1文が言える絵にする。

![情景図の見本。人が見るのは、止まった振込だけ](examples/scene.png)

![前と後を並べた情景図の見本。夜も、振込が止まらず金庫へ届く](examples/before-after.png)

人は、動作と気持ちを21のポーズで見せる。物は、場所・乗り物・道具・たとえの物（じょうご・階段・壁・氷山など）を部品から選ぶ。

| たとえの物を使う | 人どうしのやり取り |
|:-:|:-:|
| [![情景図の見本。見つかる不具合は、起きている不具合のごく一部](examples/scene-iceberg.png)](examples/scene-iceberg.png) | [![情景図の見本。部署の間に壁があると、頼んだ仕事が届かない](examples/scene-wall.png)](examples/scene-wall.png) |

### 全体で何が起きるか（全体図）

資料の要になる図。問い1つを面に分け、箱の中に、文字の代わりになる小さな図を描く。

![全体図の見本。記帳されるのは、関門を2つ通るか、人が解いた振込だけ](examples/overview-flow.png)

| 対比 | 拡大 |
|:-:|:-:|
| [![全体図（対比）の見本](examples/overview-compare.png)](examples/overview-compare.png) | [![全体図（拡大）の見本](examples/overview-zoom.png)](examples/overview-zoom.png) |

### 何でできているか

| 体系図 | ピラミッド | 層 |
|:-:|:-:|:-:|
| [![体系図の見本](examples/nested.png)](examples/nested.png) | [![ピラミッドの見本](examples/pyramid.png)](examples/pyramid.png) | [![層の見本](examples/layers.png)](examples/layers.png) |

| ツリー | 構成図 | 構成図（公式アイコン） |
|:-:|:-:|:-:|
| [![ツリーの見本](examples/tree.png)](examples/tree.png) | [![構成図の見本](examples/architecture.png)](examples/architecture.png) | [![公式アイコンを使った構成図の見本](examples/aws.png)](examples/aws.png) |

### どう進むか

| 流れ図 | スイムレーン | シーケンス図 |
|:-:|:-:|:-:|
| [![流れ図の見本](examples/flow.png)](examples/flow.png) | [![スイムレーンの見本](examples/swimlane.png)](examples/swimlane.png) | [![シーケンス図の見本](examples/sequence.png)](examples/sequence.png) |

| 状態遷移図 | 循環図 |
|:-:|:-:|
| [![状態遷移図の見本](examples/state.png)](examples/state.png) | [![循環図の見本](examples/loop.png)](examples/loop.png) |

| 工程表 | 年表 |
|:-:|:-:|
| [![工程表の見本](examples/gantt.png)](examples/gantt.png) | [![年表の見本](examples/timeline.png)](examples/timeline.png) |

### どうつながるか・どこに位置するか

| コンセプトマップ | 比較図 | 4象限 |
|:-:|:-:|:-:|
| [![コンセプトマップの見本](examples/concept.png)](examples/concept.png) | [![比較図の見本](examples/compare.png)](examples/compare.png) | [![4象限の見本](examples/quadrant.png)](examples/quadrant.png) |

| マトリクス | ER図 |
|:-:|:-:|
| [![マトリクスの見本。しきい値を変えられるのは、管理者だけ](examples/matrix.png)](examples/matrix.png) | [![ER図の見本。振込1件は、出す口座1つと宛先1つに結びつく](examples/er.png)](examples/er.png) |

### 何が重なるか・なぜ起きるか・どれだけ違うか

| ベン図 | 特性要因図 | グラフ |
|:-:|:-:|:-:|
| [![ベン図の見本。先に見るのは、両方に当たった2件](examples/venn.png)](examples/venn.png) | [![特性要因図の見本。朝に保留がたまるのは、夜に解く人がいないから](examples/fishbone.png)](examples/fishbone.png) | [![グラフの見本。ルールを見直した7月から、保留は半分に減った](examples/chart.png)](examples/chart.png) |

### 画面がどう見えるか・体験がどう上下するか

| ワイヤーフレーム | ジャーニーマップ |
|:-:|:-:|
| [![ワイヤーフレームの見本。お金が動くのは、確認で「実行する」を押したときだけ](examples/wireframe.png)](examples/wireframe.png) | [![ジャーニーマップの見本。いちばんつらいのは、保留のまま待つ間](examples/journey.png)](examples/journey.png) |

### コードのどこを見るか

印刷した紙のコードに、ペンで書き込む。色は構文ではなく、意味に付ける。

<a href="examples/code.png"><img src="examples/code.png" alt="コードの見本。注目する行、変える行、図とつなぐ行" width="560"></a>

### 動かす

流れ図・スイムレーン・シーケンス図・状態遷移図・循環図は、頼めば動かせる。青い印が1つ、線の上を進んで繰り返す（`examples/<型>-play.html`）。

![動くスイムレーンの見本](docs/readme-play.gif)

### 動画にする

「解説動画を作って」と頼むと、図を白紙から少しずつ描き足し、声がその順に読む動画（mp4）にする。声の長さが、絵の時間を決める。最後のコマは、完成した静止図と同じになる。決まりは [`VIDEO.md`](VIDEO.md)、場面の見本は `examples/swimlane-film.js`。

![声に合わせて描き足されるスイムレーンの見本（GIF は声なし）](docs/readme-film.gif)

部品の一覧は [parts](examples/parts.png)（箱・矢印・人のポーズ・小道具）と [icons](examples/icons.png)（記号と、物のアイコン）、公式アイコンは [brand](examples/brand.png)。

## 図になるまでの仕組み

Claude は、問いを1つ決め、型を選び、部品で描き、確かめる。手順は `SKILL.md` の決まりが定め、見本・部品・検査がそれぞれの手順を支える。

![4つの手順と、それを支える見本・部品・検査](docs/readme-how.png)

色は、決まった意味にだけ使う。

![色の決まり](docs/readme-style.png)

## 質を上げる工夫

説明を文字で足さず、配置と形に語らせる。

![文章を箱に入れた図と、形で見せた図](docs/readme-shape.png)

描いた本人の「分かるはず」を根拠にしない。機械と、文脈を知らない別の読み手が確かめる。

![確認の流れ](docs/readme-review.png)

| 確認 | 見るもの |
|---|---|
| 削る | 隠しても伝わる要素・線・名前 |
| 検査 | 文字の重なり・はみ出し・小さすぎる文字・線が文字を貫く所・矢印の交差・そろえ忘れ・余白の偏り・箱の中の文 |
| 色覚 | 赤と緑を見分けにくい見え方でも、注意と OK の区別が付くか |
| 文字抜きテスト | 文字を消した絵だけで、伝えたい1文が言えるか |
| 3秒テスト | 最初に目が行く所と、読み取った1文が、結論と合うか |
| 事実の校正 | つながる先・順番・名前が、元の資料と合うか |
| 前後の比べ | 直した図が、直す前より速く読み取れるか |

## 使い方

使い方は2つ。Claude に頼んで描かせるか、部品で自分で描く。

![2つの使い方](docs/readme-usage.png)

### Claude に頼む

スキルの置き場に、このリポジトリを置く。

```sh
git clone https://github.com/m0rio/Zukai ~/.claude/skills/zukai
```

説明・比較・設計の整理を頼むと、Claude が [`SKILL.md`](SKILL.md) に従って図で答える。

### 部品で自分で描く

骨組みが位置を返し、部品をその位置に置く。

![コードと、そのコードが描く図](docs/readme-parts.png)

HTML に読み込んで使う。上の図の元になるコード。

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

### PNG に書き出す

書き出すたびに検査し、通った図だけが PNG になる。

![PNG に書き出す流れ](docs/readme-png.png)

Node.js と Chrome が要る。

```sh
npm install
node scripts/render.mjs examples/sequence.html out.png
node scripts/render.mjs examples/scene.html out-notext.png --no-text   # 文字を消す（文字抜きテスト）
node scripts/render.mjs examples/flow-play.html out-3s.png --at=3      # 動く図の、3秒の時点
node scripts/render.mjs examples/parts.html out-d.png --cvd=d          # 赤と緑を見分けにくい色覚（D型）の見え方
node scripts/page.mjs page.html                                       # 図の入ったページの、図の外を検査する（説明文・二度書き・余分なボタン）
```

CDN の読み込みは、このリポジトリと `node_modules` のファイルに差し替わるので、ネットワークが無くても動く。Chrome の場所は `CHROME_PATH` で渡せる。

### 動画に書き出す

場面の HTML（`say` で文を区切り、最後に `film` を呼んだ図）から、声の付いた mp4 を作る。Node.js と Chrome のほかに、ffmpeg と、声を作る [VOICEVOX](https://voicevox.hiroshiba.jp/) が要る。

```sh
npm install --no-save ffmpeg-static                                    # ffmpeg が無いとき（brew install ffmpeg でもよい）
node scripts/video.mjs --speakers                                      # 声の一覧（VOICEVOX を起動しておく）
node scripts/video.mjs out.mp4 examples/swimlane-film.html --speaker=20
node scripts/video.mjs --check examples/swimlane-film.html             # 動画を作らず、読む文と時間割だけを見る
```

mp4 と一緒に、字幕（`.srt`）と記録（`.json`。文ごとの時刻と読み）を書き出す。VOICEVOX が動いていなければ、macOS の読み上げを仮の声にする（`--voice=none` で声なし）。声の指定が無ければ、20番（もち子さん）で読む。VOICEVOX の声を使った動画には、声ごとのクレジット表記（「VOICEVOX:もち子(cv 明日葉よもぎ)」など）が要り、使える範囲も声ごとに違う。表記と利用規約の文は、結果と記録に出る。

## リポジトリの構成

正本は、直下の `SKILL.md`（決まり）と `zukai.js`（部品）。フォルダは、見本・道具・測る仕組みに分かれる。

![リポジトリの構成。直下のファイルと、5つのフォルダの中身](docs/readme-tree.png)

- 図に無い直下のファイルは、`README.md`・`LICENSE`・`package.json`・`.gitignore`。
- `examples/` には、部品の一覧（`parts` `icons` `brand`）もある。
- `bench/runs/`（ベンチの回ごとの図と答え）は、Git に入れない。

## 開発

部品や型を足す・直すとき。足す物ごとに、直すファイルの順が決まっている。部品を足したら、見本と決まり（`SKILL.md`）も一緒に直す。

![開発の手順](docs/readme-dev.png)

| 手順 | 気を付けること |
|---|---|
| `zukai.js` に関数を足す | `create` の戻り値に加える。型の骨組みは、型の決まりだけを描いて位置を返す。中身までは描かない |
| `examples/` に見本を足す | 部品は `examples/parts.js` に、型は `examples/<型>.js` と `.html` に足す |
| `npm run examples` で確かめる | 全部を書き出して、目でも見る。検査で失敗した図は、結果の `check` の場所を直す |
| `SKILL.md` の表に1行足す | 型は2章、関数は6章。動画だけの決まりは `VIDEO.md` |

- 公式アイコンは、`icons.json` に1行足して `npm run icons`。
- この README の図（[`docs/`](docs)）も、`npm run examples` で一緒に書き出す。
- 動く見本の GIF（`docs/readme-play.gif`）は、`sh scripts/gif.sh examples/swimlane-play.html docs/readme-play.gif 16` で作り直す。Python と Pillow が要る。
- 描き足しの見本の GIF（`docs/readme-film.gif`）は、声なしの動画から作り直す。`node scripts/video.mjs film.mp4 examples/swimlane-film.html --voice=none --size=1280x630` の後に、`ffmpeg -i film.mp4 -filter_complex "fps=8,scale=900:-1:flags=lanczos,split[a][b];[a]palettegen=max_colors=255:stats_mode=full:reserve_transparent=0[p];[b][p]paletteuse=dither=none:diff_mode=rectangle" docs/readme-film.gif`。
- jsDelivr は `@main` の中身を最大12時間キャッシュする。push した変更が、CDN から読み込む側にすぐ反映されないときがある。

### 情景図の出来を測る

部品や決まりを直したら、情景図ベンチで前と比べる。Claude にその場で情景図を描かせ、狙いを知らない読み手に、文字を消した絵だけを見せて、狙いの1文が伝わるかを点にする。

![情景図ベンチの流れ](docs/readme-bench.png)

回し方と点の読み方は [`bench/README.md`](bench/README.md)。

## 謝辞

- 加藤雄士「体系図を活用した教授法に関する一考察」（知識の構造化＝知識化＋関連付け）
- [diagram-design](https://github.com/cathrynlavery/diagram-design)（MIT、Cathryn Lavery）。型の骨組みと、削るテストの考え方を参考にした
- [cns-skills](https://github.com/daydayup-xq/cns-skills) と [CNS Paper Figure Gallery](https://github.com/daydayup-xq/cns-paper-figure-gallery)（XQ）。全体図の構成（面の分け方・箱の中の小さな図）と、機械の検査・文脈なしのレビューの考え方を参考にした。コード・文章・画像は使っていない
- 田中佐代子「魅力的な図表の描き方」（応用物理 93巻8号、2024）。色だけに頼らない配色、そろえ方、斜めの線の角度、表の罫線とそろえ方を参考にした
- [PaperBanana](https://github.com/dwzhu-pku/PaperBanana)（Apache-2.0）。図を落第とする条件（矢印の交差・余白の偏り・箱の中の文）と、2枚を並べて比べる評価の考え方を参考にした。コード・文章・画像は使っていない
- [rough.js](https://github.com/rough-stuff/rough) 4.6.6（MIT）
- [VOICEVOX](https://voicevox.hiroshiba.jp/)。解説動画の声に使う。同梱せず、手元で動いているエンジンを呼ぶ。声ごとに利用規約とクレジット表記がある
- [Yusei Magic](https://github.com/tanukifont/YuseiMagic)（SIL Open Font License）。同梱せず、Google Fonts から読み込む
- [aws-icons](https://github.com/MKAbuMattar/aws-icons)（MIT。中身は AWS Architecture Icons）、[gilbarbara/logos](https://github.com/gilbarbara/logos)（CC0）。`zukai-icons.js` を作るときに使う

## ライセンス

[MIT](LICENSE)。

`zukai-icons.js` に入っている公式アイコンは、この MIT ライセンスの対象外。それぞれの配布元の条件に従う。ロゴと名称は各社の商標で、図の中でその製品・サービスを指すためだけに使う。
