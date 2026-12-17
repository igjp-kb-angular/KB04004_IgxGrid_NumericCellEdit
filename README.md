# IgxGrid: onCellEdit イベントでの数値の型について

IgxGrid のセルを編集したときに発生するイベントで、編集後の値の型を確認するサンプルです。
Ignite UI for Angular 10.1.0 以降では、数値型 (`dataType="number"`) の列を編集した場合、イベント引数の `newValue` は `number` 型になります。
このサンプルでは、イベントハンドラーで `typeof args.newValue` をコンソールに出力しています。

詳しい解説は、KB 記事「[IgxGrid: onCellEdit イベントでの数値の型について](https://kb.jp.infragistics.com/?p=4004)」を参照してください。

## ポイント

- [src/app/home/home.html](src/app/home/home.html): 「Score」列を `dataType="number"` の編集可能な列にして、グリッドの `cellEdit` イベント (旧 `onCellEdit`) にハンドラーを指定しています。
- [src/app/home/home.ts](src/app/home/home.ts): `editDone()` で、編集後の値 `args.newValue` の型をコンソールに出力しています。

## 実行方法

Node.js と npm が必要です。以下のコマンドで実行できます。セルをダブルクリックして値を編集すると、ブラウザーのコンソールに型が出力されます。

```powershell
npm ci
npm run dev
```

## ライセンス

このリポジトリは Unlicense で公開されています。詳細は [LICENSE](LICENSE) を参照してください。
