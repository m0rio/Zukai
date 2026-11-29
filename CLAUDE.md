# Zukai リポジトリの決まり

- ブランチは `main` だけ。作業ブランチ・プルリクエストを作らず、`main` に直接コミットして push する。
- 正本は `SKILL.md` と `zukai.js`。`SKILL.md` を変えたら、同じコミットで `copilot/custom-instructions.md` も合わせる。カスタム指示は 8,500字以内に収め、9章のひな形で描いて絵柄を確かめる。
- 部品や型を足すときは README の「部品や型を足す・直すとき」に従う。
- push したら、claude.ai の Zukai スキルを `SKILL.md` と同じ中身に更新する（Claude 側は写し）。
