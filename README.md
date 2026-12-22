# 星軌｜學測自然練習室（Orbit Study）

純靜態的學測自然科複習與練習網站，整合四科題庫（81 題）、間隔複習清單、學習分析、手寫筆記圖書館、學測地科筆記圖鑑，以及海洋／天然災害／113 學測自然錯題本。

## 線上網址

- **GitHub Pages**：<https://uwujerry.github.io/orbit-study/>（需於 Repo Settings → Pages 啟用 `main` / `/ (root)` 後自動部署）
- **GitHub 倉庫**：<https://github.com/uwujerry/orbit-study>

> 本專案所有作答進度、收藏、錯題紀錄、計時器狀態與自訂筆記卡皆儲存於瀏覽器 `localStorage`，無需後端資料庫或帳號登入。

## 本機預覽

本專案為純 HTML / CSS / JS 靜態網站，不需安裝套件或編譯：

```bash
python3 -m http.server 8000
```

啟動後打開 `http://localhost:8000` 即可預覽。

## AI 接力協作（ChatGPT ↔ Antigravity）

專案根目錄的 [`HANDOFF.md`](./HANDOFF.md) 記錄了網站架構、設計風格、`localStorage` 與間隔複習規則、已知問題與最新進度日誌。
每次切換 AI 助手接手開發前，請先讓它讀取 `HANDOFF.md`；修改完成後記得更新日誌並 push 回倉庫。
