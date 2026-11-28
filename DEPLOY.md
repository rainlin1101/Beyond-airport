# 公開と更新

公開URLは https://rainlin1101.github.io/Beyond-airport/ です。GitHub Pages の配布元は `gh-pages` ブランチのルートです。日々の原稿・素材は `main` ブランチの `source/` で管理します。

## 更新する

1. main で原稿・素材を更新します。北京は `source/data/`、香港は `source/data/hk/` にあります。
2. Node.js 20以降で `node source/validate.cjs` と `node source/references.cjs` を実行し、編集内容を main にコミットします。
3. このリポジトリをクローンした端末で `node publish.cjs` を実行します。サイトを再構築し、変更があれば gh-pages の index.html を更新します。GitHub への書き込み権限と、git のコミット名・メール設定が必要です。配布元のブランチに並行更新がある場合はプッシュが失敗するので、確認してから再実行します。
4. 公開URLで新しい行き先や変更箇所を確認します。公開には少し時間がかかる場合があります。

ブラウザーの「編集室」で保存した下書きは端末内に保存されます。全員に配る変更は上の手順で反映してください。コードを書かずに配る場合は「配布用HTMLを保存」で書き出し、gh-pages の index.html を更新する方法もあります。編集内容のJSONも控えておいてください。

文化探索に使う写真の著者・ライセンス・変更内容は `source/REFERENCES.md` とサイトの「資料・写真」に収録しています。
