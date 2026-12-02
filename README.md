# ポモドーロタイマー

HTML / CSS / JavaScript だけで作ったシンプルなポモドーロタイマーです。ビルドは不要です。

## 機能

- 作業 25分 / 休憩 5分 の切り替え
- 開始・一時停止・リセット
- 残り時間をブラウザのタブ（タイトル）にも表示
- 終了時に通知音とブラウザ通知
- スマホでも見やすいレスポンシブデザイン
- 終了後に次のモードへ自動で切り替え（オン/オフ可）

## ローカルで動かす

`index.html` をブラウザで開くだけで動きます。

ローカルサーバーで確認する場合（Python が必要）：

```bash
python -m http.server 8000
# → http://localhost:8000 を開く
```

## デプロイ

`main` ブランチに push すると、GitHub Actions が自動で GitHub Pages に公開します（`.github/workflows/deploy.yml`）。
