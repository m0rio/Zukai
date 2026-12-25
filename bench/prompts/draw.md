# 情景図ベンチ：描く

このリポジトリ（Zukai）の `SKILL.md` に従って、次の1文を伝える情景図を1枚描く。

伝えたい1文：{{sentence}}

- 出力は `{{dir}}/fig.html` の1ファイル。`templates/scene.html` を元にし、図のコードは HTML の中に書く。
- 先に `SKILL.md` を最初から最後まで読む。情景図の手順（6章）と確認（7章）に従い、見本（`examples/scene.*` `examples/before-after.*` `examples/scene-iceberg.*` `examples/scene-wall.*` `examples/parts.png` `examples/icons.png`）を見る。
- 資料に入れる図として描く。相手に聞けないので、比喩は自分で選ぶ。
- `node scripts/render.mjs {{dir}}/fig.html {{dir}}/fig.png` で書き出し、機械の検査が通るまで直す。PNG を目で見て直す。文字抜き（`--no-text`）の確認も自分で行う。
- 別のエージェントは使わない。読み手のテストは、この後ベンチが行う。
- `bench/` の中は、`{{dir}}` のほかを読まない。
- 書き換えてよいのは `{{dir}}` の中だけ。`zukai.js` `SKILL.md` `examples/` は書き換えない。部品に無い形は、図の中で基本の線で描く。
- 終わったら、使った比喩を1文で報告する。
