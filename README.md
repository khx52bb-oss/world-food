# 世界の一皿図鑑

世界中に広がった料理（世界の定番）と、海外ではまだ知られていない地元の定番料理を、世界地図から探せるサイトです。クイズでも遊べます。

公開URL: https://khx52bb-oss.github.io/world-food/

## 構成
- `index.html` … サイト本体
- `data.json` / `map.json` … 生成済みのデータと世界地図（`src/build.js` で生成）
- `images/` … 料理写真（Wikimedia Commons。撮影者・ライセンスはサイト下部に表示）
- `src/content.js` … 都市と料理の原稿（ここを編集する）
- `src/credits.json` … 写真のクレジット

## データの更新
```
npm i world-atlas@2.0.2 d3-geo@3.1.1 topojson-client@3.1.0
node src/build.js
```

## 注意
料理の発祥には諸説あります。地図データ: Natural Earth（パブリックドメイン）。
