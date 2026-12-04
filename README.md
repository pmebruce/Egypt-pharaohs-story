# 古埃及史：法老與時代（約 3100 BCE — 30 BCE）

參考 `us-presidents-story` 架構打造的繁體中文古埃及法老歷史互動導覽網站，涵蓋 8 大歷史時期與 17 幕代表性法老。

## 部署至 GitHub Pages

1. 在 GitHub 建立新儲存庫（例如 `egypt-pharaohs-story`），設為 **Public**。
2. 將本專案的全部檔案（`index.html`、`adventure.js`、`adventure.css`、`pharaoh-depth.js`、`tailwind.css`、`sw.js`、`manifest.webmanifest`、`README.md` 與 `assets/` 資料夾）上傳（或 `git push`）至 `main` 分支根目錄。
3. 前往儲存庫的 **Settings → Pages**，在 **Build and deployment** 選擇 **Deploy from a branch**，分支選 `main`、資料夾選 `/ (root)` 並儲存。
4. 等待約 1–2 分鐘，即可透過 `https://<你的帳號>.github.io/<儲存庫名稱>/` 瀏覽。

## 修改樣式後重建 CSS

網站不再從 CDN 載入 Tailwind，而是使用預先編譯、只含實際用到 class 的 `tailwind.css`。若在 HTML／JS 中新增 Tailwind class，請重建：

```bash
printf '@tailwind base;\n@tailwind components;\n@tailwind utilities;\n' > tw-in.css
npx tailwindcss@3.4.17 -i tw-in.css -o tailwind.css --minify \
  --content "./index.html,./adventure.js,./pharaoh-depth.js"
```

重建後請把 `index.html` 中的 `tailwind.css?v=` 與 `sw.js` 的 `PRECACHE` 版本號一起加一，並更新 `sw.js` 的 `CACHE_VERSION`，讓舊快取失效。

## 離線快取

`sw.js` 會快取網站本體（HTML、CSS、JS、地圖底圖資料）。任何快取檔案改動後，都要更新 `CACHE_VERSION`。Wikimedia 遺跡照片不在快取內，離線時改顯示示意圖示。

## 地圖底圖

`assets/nile-region.json` 由 [world-atlas 2.0.2](https://github.com/topojson/world-atlas)（Natural Earth 1:50m 國界）裁切出東經 14–54 度、北緯 4–46 度的範圍，座標四捨五入到 0.02 度。國界是現代國界，只用來示意古代勢力範圍。
