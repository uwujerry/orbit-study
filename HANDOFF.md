# HANDOFF｜星軌（Orbit Study）AI 接力協作與記憶交接檔

> 這份檔案是 **Antigravity** 與 **ChatGPT**（以及其他 AI 助手 / 開發者）共用的「專案記憶與交接本」。
> 每次換人接手時，**請先完整閱讀這份檔案**，修改完成後**務必更新「最新進度日誌」與「待辦清單」並 commit / push**。

---

## 1. 專案概覽

- **網站名稱**：星軌｜學測自然練習室（ORBIT）
- **GitHub Repository**：`https://github.com/uwujerry/orbit-study`
- **GitHub Pages 預定網址**：`https://uwujerry.github.io/orbit-study/`
- **原始 ChatGPT Site 網址**：`https://orbit-study-81-wm27.smallblackyt1013.chatgpt.site/`（已完整鏡像匯入作為基線）
- **技術棧**：純靜態 HTML / CSS / Vanilla JavaScript（零打包工具、零框架、無後端，所有進度與設定皆儲存於瀏覽器 `localStorage`）
- **主要語言**：繁體中文（臺灣學測自然科用語），搭配少量英文裝飾標籤（`ORBIT`、`PHYSICS`、`CHEMISTRY`、`BIOLOGY`、`EARTH SCIENCE`、`ARCHIVE`、`REVIEW`、`ANALYSIS`、`LIBRARY`）

---

## 2. AI 接力協作規範（Antigravity ↔ ChatGPT 互通規則）

1. **開工前**：先讀 `HANDOFF.md`，確認目前架構、已知問題與上次做到哪裡。
2. **維持原架構**：除非使用者明確要求，否則維持純靜態 HTML / CSS / JS 架構，**不要擅自改成 React / Next.js / Vite 等需要編譯的框架**，確保 GitHub Pages 可直接發布。
3. **保護使用者作答紀錄**：**不可任意更改或刪除既有 `localStorage` key 名稱與資料結構**；若需新增欄位，必須維持舊資料向後相容（讀取時提供預設值）。
4. **語言與內容一致性**：介面、說明與解析一律使用繁體中文（臺灣高中學測自然科慣用詞彙，例如「百帕」「飽和水氣壓」「溫鹽環流」）。
5. **收工前交接**：每次完成改動並推送前，必須在本檔的「7. 最新進度日誌」新增一筆紀錄（日期、執行的 AI / 人、改了哪些檔案、驗證結果），並更新「8. 待辦清單」。
6. **避免盲改基線**：重大改版前先確認需求，小修補保持 diff 最小且乾淨；修改 `.js` 後可用 `node --check <file>.js` 快速驗證語法。

---

## 3. 視覺與設計語言

- **淺色模式（預設）**：溫潤紙質米白底色、深炭灰／墨色文字、皇家藍／鈷藍同心圓軌道圖形與重點色（搭配背景 `sky.svg` 與 `Bodoni Moda` 斜體／粗體襯線英文字體）。
- **深色模式**：深午夜藍／炭黑背景、淺色文字，保留相同的鈷藍軌道重點色（透過 `body.dark` 切換，狀態存入 `orbitStudy81-v1.dark`）。
- **星盤首頁（`#` / `home`）**：
  - 同心圓軌道選單（物理、化學、生物、地科、全部題庫、複習清單、學習分析、圖書館）
  - 中央藍色主圓鈕（`開始練習` 四科混合 · 10 題；有未完成回合時變為`繼續練習`）
  - 即時時鐘與日期（點擊可開啟全域讀書計時器）
  - 左下角錯題本捷徑（天然災害錯題本、海洋錯題本、113 自然錯題本）
  - 右下角練習進度計數（`xx / 81`）
- **內頁版型**：置頂導覽列（`Orbit` 回首頁、`00 星盤首頁`、`01 全部題庫`、`02 複習清單`、`03 學習分析`、`04 圖書館`、計時器按鈕、深淺色切換按鈕），搭配清爽的單欄或「側欄目錄 + 主內文」排版。

---

## 4. 檔案架構總覽

### 核心頁面與樣式
- `index.html`：單頁應用入口（已移除原 `chatgpt.site` 的 Cloudflare 注入監控腳本）
- `style.css`：全站基礎樣式、紙質底紋、主題色、字型（載入 `fonts/` 與 `sky.svg`）
- `library.css`：桌機米白鈷藍天文館、單元選單、書目彈窗、縮圖頁與原頁閱讀器樣式（嚴格限定於 `body[data-page=notes]`）
- `timer.css`：全域讀書計時器彈窗樣式
- `exam.css`：113 學測自然錯題本樣式
- `ocean.css`：海洋錯題本與通用練習本樣式
- `atlas.css`：學測地科筆記圖鑑樣式
- `lab.css`：地科筆記章節「自訂筆記卡／AI 共讀」樣式
- `sync.css`：頁首備份同步按鈕與本機備份／還原彈窗樣式
- `oblivaria.css`：正式主站 Oblivaria 編輯風格版面（單行細線 `Orbit` 頁首、700px 主欄＋右側懸浮進度星盤、兩欄細線題庫、三層地科筆記 `THEMATA`/`CAPITA`/`VOLUMEN`；嚴格排除首頁與圖書館環形書架）
- `preview-blackgold.html`：獨立黑金古典破碎感視覺預覽頁（不影響原站與 `localStorage`，支援即時切換色調與破碎感強度）
- `demo-oblivaria.html`：獨立 Oblivaria 排版風格 Demo（不覆蓋原站與 `localStorage`，展示單行細線頁首、右側浮動迷你進度星盤、兩欄細線題庫、三層地科筆記 `THEMATA`/`CAPITA`/`VOLUMEN` 與靜謐刷題頁）

### JavaScript 模組（依 `index.html` 載入順序）
- `data.js`：主題庫 81 題資料（物理 23、化學 22、生物 28、地科 8，含 4 題 `manual` 自我核對題與 `figure/` 圖片參照）
- `art.js`：SVG 圖示與視覺裝飾元件
- `orbit.js`：星盤首頁（同心圓軌道、時鐘、進度讀數、錯題本捷徑）與內頁迷你進度星盤產生器 `obDial`
- `library.js`：五層環形圖書館（地科筆記 30 篇＋四科原筆記 34 頁、上方快捷列、渾天儀圓台、`#libCatalog` 書目彈窗與閱讀器）
- `timer.js`：全域讀書計時器（倒數／碼錶、響鈴、跨分頁同步）
- `exam.js`：113 學測自然錯題本（28 題、`gsat113/` 原卷與手寫原答、計分邏輯）
- `ocean.js`：海洋錯題本 & 錯題本產生器 `makeWorkbook`
- `hazards.js`：天然災害錯題本（8 題、P.195–P.200、裁切題圖與 `hazards/` 手寫訂正）
- `atlas-data.js`：學測地科筆記內容資料（含 215 頁講義頁碼表 `pages`）
- `atlas-fig.js`：地科筆記 SVG 示意圖產生器
- `climate.js`：氣候與天文錯題本、地科筆記觸類旁通兩章及章內補充，載於 atlas-data.js 之後、atlas.js 之前。
- `atlas.js`：學測地科筆記三層閱讀介面（`#earth` 主題列表 → `#earth/unit/<id>` 單元章節 → `#earth/<idx>` 閱讀頁含 `CAPITA` 與 `VOLUMEN` 卷目）與原頁縮放瀏覽
- `app.js`：核心路由（hash / view 切換）、主題庫篩選與練習流程、間隔複習與統計分析
- `lab.js`：地科筆記單章延伸筆記卡（`#earth/<idx>`，含複製提示詞與本機卡片儲存）
- `sync.js`：本機 `localStorage` 備份、還原與舊站（`chatgpt.site`）進度搬家彈窗

### 靜態資源目錄
- `favicon.svg`：星軌鈷藍同心圓網站圖示
- `sky.svg`：背景星空紋理
- `fonts/`：`bodoni-moda-latin-400-italic.woff2`、`bodoni-moda-latin-700-normal.woff2`
- `figure/`：主題庫配圖（`P*.jpg`、`C*.jpg`、`B*.jpg`、`E*.jpg`、`family.svg`）
- `note/`：34 頁原始手寫筆記（`1.jpg`–`34.jpg`，不補零）
- `atlas/`：215 頁地科講義掃描圖（`001.webp`–`215.webp`，三位數補零）
- `sea/`：海洋訂正掃描圖（`1136.webp`–`1143.webp`）
- `hazards/`：天然災害訂正掃描圖（`1144.webp`–`1148.webp`）
- `gsat113/`：113 學測自然錯題原卷 `{n}.png` 與手寫原答 `ink{n}.png`

### 專案管理檔
- `HANDOFF.md`：本交接記憶檔
- `README.md`：專案簡介與本機預覽說明
- `.nojekyll`：停用 GitHub Pages 的 Jekyll 處理，確保靜態資源原樣提供
- `.gitignore`：排除系統暫存檔

---

## 5. 資料結構與記憶／間隔複習模型（Memory / SRS Model）

所有狀態都存在使用者瀏覽器的 `localStorage`，改動時請務必維持相容性：

| `localStorage` Key | 所屬模組 | 資料結構與規則 |
| --- | --- | --- |
| `orbitStudy81-v1` | `app.js` | `{ hist: [], stars: [], run: null, dark: false }`。`hist` 每筆含 `{ id, ans, conf, day, sec, ok, step, due, reason }`。<br>**間隔複習規則**：當 `ok !== false && conf === '確定'` 時，`step` 往前推進（上限 4，同一天重複答對不重複跳階），複習間隔為 `[1, 1, 3, 7]` 天；`step === 4` 時設為 `due: null`（視同已熟練）；否則（答錯或不確定／猜）重設 `step = 0`、`due = day() + 1`。<br>**正確率計算**：以每次整題全對為準，排除 4 題自我核對題（`manual`）。 |
| `orbitStudy.timer.v1` | `timer.js` | 儲存倒數／碼錶狀態、preset 與響鈴設定；透過 `storage` 事件在多分頁間即時同步。 |
| `orbit-113-logs-v1` | `exam.js` | 113 學測自然 28 題重練紀錄與得分計算（含單／多選部分給分與非選題評分）。 |
| `orbit.sea.1221.v1` | `ocean.js` | `{ logs: {}, skip: [] }`。`due` 判斷：`!last?.ok \|\| last.conf !== '確定' \|\| last.due <= day()`。 |
| `orbit.hazards.v1` | `hazards.js` | 與 `ocean.js` 共用 `makeWorkbook` 邏輯，結構同為 `{ logs: {}, skip: [] }`。 |
| `orbit.climate.v1` | `climate.js` | 共用 makeWorkbook 的 logs、skip，以頁碼-題號為鍵。確定答對排 1、3、7 天，同日不跳階，答錯或不確定立即待練。 |
| `orbit:extra:<chapterIdx>` | `lab.js` | 學測地科筆記各章（`#earth/<idx>`）的使用者自訂隨堂筆記卡陣列。 |

---

## 6. 已知小問題

1. **無障礙名稱檢查**：內頁上方導覽列前四個分頁按鈕（`00`–`03`）在輔助工具／ARIA 樹中的名稱暴露情況可再確認補強（`04 圖書館` 已正確暴露）。

---

## 7. 最新進度日誌

### 2027-01-02｜生物 B29
- 僅加入指考閱讀第 3 題（109 指考生物第 39 題改寫），連至 #bio/read/14 的重練清單。外部來源用 url 及 source，p 為 null。#book/B29 可篩選單題。

### 2027-01-01｜ChatGPT 颱風做題技巧
- atlas-data.js 在 #earth/27 開頭補上「先看日期，再看位置」，再核對當地天氣。index.html 更新快取版本。已比對章節資料，僅第 27 篇內文變更。112 第 4 題不收進錯題本。

### 2027-01-01｜ChatGPT（Codex）112 自然錯題本
- exam112.js 依 112 自然初答及後續訂正改編，#exam112 包含 24 題錯題與漏答（含猜錯 25、訂正後 60），另收猜對 26、提示後 33 與 40。依回報排除 53。原卷未計時，文字重述與表格，不上傳整份試卷。
- ocean.js 共用 makeWorkbook 增加可選 written 自評與 label。40、47、50、54、60 先紙上作答，展開後自評，內部 A 代表符合、B 代表再練。orbit.gsat112.v1 沿用 logs、skip，ID 是原卷印刷頁碼-題號，無預填歷史。
- app.js、orbit.js、index.html 加入路由、首頁及題庫入口與版本。sync.js 納入備份。Node 語法檢查及模擬 27 題作答、只看訂正、猜題保留、重載、移出恢復通過。測試機無 Chromium 執行檔，未實測平板。


### 2026-12-27｜ChatGPT（Codex）生物筆記與手寫對照
- 依使用者提供的《生物.pdf》和站內 B01–B28 整理 7 個主題、21 篇重點筆記與 21 題折疊自測，附 7 張行內 SVG 圖解。總覽提供搜尋、續讀與 20 分鐘複習路線。
- 新增 `biology.js`（單元、章節、圖解、閱讀與索引）、`biology.css`（沿用地科排版）、`biology/*.webp`（20 張精選講義原頁，點選才載入）。`add` 的 pages 為講義範圍，refs 為可開啟的印刷頁碼，ids 對應既有 B 題號。講義和站內 10 張手寫頁分開標示，例如講義 P.91 是 PDF 第 79 張，第 12 題考多基因遺傳。
- 修改 `index.html`、`app.js`、`library.js` 與 `HANDOFF.md`。圖書館生物書架維持先選目錄，另可從題庫等頁開啟。路由為 `#bio`、`#bio/unit/1` 至 7、`#bio/read/1` 至 21。純靜態網頁。
- `orbitStudy81-v1` 增加可選的 `bioLast`（最後閱讀的章節編號）、`bioSeen`（已閱編號陣列），沿用整包備份。章節編號依新增順序產生，擴充時在尾端新增，勿重排。閱讀、自測不計入答題歷史，重練沿用主題庫確認與間隔複習規則。
- 驗證通過 JS 語法檢查與 Node 模擬導覽，涵蓋書架、各章搜尋與續讀、20 張原頁、10 張手寫頁、28 個題號、既有作答紀錄保留及氣候題組回歸測試。尚未在實體 iPad 測試。

### 2026-12-25｜Antigravity（全站 146 題總校稿與 Obsidian 複習筆記庫）
- **目的**：依使用者需求針對全站尚未校對的 81 題四科主題庫（`data.js`）與四大錯題本（`exam.js`、`ocean.js`、`hazards.js`、`climate.js`，共 65 題）完成逐題重算與原圖比對，並將全站 33 篇地科筆記、81 題庫、65 題錯題本與校稿勘誤整合匯出為開箱即用的 Obsidian 筆記庫。
- **新增／修改檔案**：
  - `obsidian-vault/`（新增 48 份 `.md` 筆記）：含 `00-星軌學測自然-總目錄.md`、`01-全站校稿與勘誤總表.md`、`02-考前30分鐘高頻重點與公式速覽.md`、`03-地科筆記/`（全 33 篇，精確還原 KaTeX LaTeX 公式與章節 `[[雙向連結]]`）、`04-四科81題精選題庫/`、`05-四大錯題本複習/`（全題目內建可摺疊遮答案 `> [!success]-` Callout、核取方塊 `- [ ]` 與行內校稿提醒）及 `README-如何在Obsidian開啟與複習.md`。
  - `orbit-study-obsidian.zip`（新增，約 113 KB）：提供使用者從 GitHub Pages 一鍵下載解壓即開的 Obsidian Vault 壓縮包。
  - `HANDOFF.md`：更新最新進度日誌。（註：網站原題庫 JS 檔本次先保留不動，待使用者確認校稿清單後再統一套用修訂。）
- **驗證**：全庫 48 份 Markdown 經自動化檢核為 0 斷鏈 `[[wikilink]]`、0 殘留 HTML 標籤、0 `undefined`，LaTeX 數學式與摺疊 Callout 格式抽檢通過。

### 2026-12-25｜Antigravity（頁首改為全寬真正靠左對齊）
- **目的**：修正寬螢幕（如 `1920×1080`）下 `.bar` 因 `max-width: 1320px; margin: auto` 而整體偏中的問題，改為與 Oblivaria（`rothmary.com`）一致的全寬貼左對齊（`x = 48px`）。
- **修改檔案**：
  - `oblivaria.css`、`index.html`：將內頁 `.bar` 改為 `width: 100%; max-width: none; margin: 0; padding: 0 clamp(18px, 2.5vw, 48px)`，手機版保留 `4%` 邊距並將導覽列改為 `justify-content: flex-start`；更新版本參數為 `oblivaria.css?v=1225c`。
  - `demo-oblivaria.html`、`HANDOFF.md`：同步套用全寬貼左頁首並更新進度日誌。
- **驗證**：本機瀏覽器 `1920×1080` 實測主站與 Demo 之 `.brand` 貼左於 `x = 48px`、選單緊跟在 `x = 156px`、右側工具列貼右於 `x = 1737px`；手機 `390×844` 無水平溢版。

### 2026-12-25｜Antigravity（單一色調切換鈕與霧面黑金 3D 環形圖書館）
- **目的**：依使用者需求將三顆色調膠囊收斂為單一循環切換按鈕（`米白 → 墨藍 → 霧面黑金`），並讓 `#library` 3D 環形圖書館與手機書架在 `霧面黑金` 模式下同步呈純霧面黑金風格（`米白`／`墨藍` 維持原始鈷藍不動）。
- **修改檔案**：
  - `index.html`、`app.js`：移除頁首三顆膠囊 `#themeSwitch`，全站統一以單一 `#theme` 圖示按鈕循環切換三色並更新圖示（月／日／星芒）與提示文字；更新版本號（`oblivaria.css?v=1225b`、`library.js?v=20261225a`、`app.js?v=1225b`）。
  - `library.js`：將 3D 穹頂中央講台、漸層 `#lib-blueGrad`、渾天儀核心與軌道行星點的寫死鈷藍色值改為 CSS 變數並保留完全相同的原始鈷藍 fallback，使切換色調時即時變色且零重建。
  - `oblivaria.css`：移除未使用的 `.obThemeSwitch` 樣式；新增嚴格限定於 `body.blackgold[data-page=notes]` 的霧面黑金圖書館變數與對比樣式（黑底霧金第四層陽台、黑字微雕霧金講台與 `ORBIT · BIBLIOTHECA` 銘文、霧金書脊懸停與提示卡標題列、手機 `.shelfStrip`／`.smallShelf` 霧金書架）。
  - `demo-oblivaria.html`、`HANDOFF.md`：同步將 Demo 改為單一 `#obThemeBtn` 循環切色按鈕並更新進度日誌。
- **驗證**：全部 `.js` 與 Demo 內嵌 JS 通過 `node --check`；本機瀏覽器 `1280×712` 與手機 `390×844` 實測 `#earth` 單鈕循環三色、`#library` 霧面黑金 3D 穹頂與書脊提示卡、切回 `米白` 即時恢復原鈷藍、`demo-oblivaria.html` 單鈕切換皆 0 console 錯誤、視覺檢核通過。

### 2026-12-25｜Antigravity（正式主站新增「霧面黑金」第三色調與靠左頁首選單）
- **目的**：依使用者確認將純霧面黑金正式加入主站成為第三個可切換色調（保留原本米白／墨藍，並透過 `localStorage` 記憶偏好），同時依 Oblivaria 排版將上方導覽列靠左對齊 `• Orbit`。
- **修改檔案**：
  - `oblivaria.css`：新增純霧面 `body.blackgold` 色票（曜石黑 `#0b0b0e`＋霧面古銅金 `#c9a556`＋暖象牙字 `#efe7d6`，無任何光暈／漸層／反光；高對比黑字金按鈕與黑金 Toast）；將內頁頁首導覽調整為靠左緊貼 `• Orbit`（`justify-content: flex-start`＋`.utilities { margin-left: auto }`）；新增內頁三色切換膠囊 `.obThemeSwitch`（`米白`／`墨藍`／`黑金`）。
  - `index.html`：內頁頁首 `.utilities` 加入 `#themeSwitch` 三色切換器，更新 `oblivaria.css?v=1225a`、`orbit.js?v=1225a`、`app.js?v=1225a`。
  - `app.js`：擴充 `theme()`／`toggle()`／`setTheme()` 支援三色（向後相容 `db.dark` 並新增 `db.theme` 記憶；首頁與圖書館沿用圓形 `#theme` 循環切換並顯示對應圖示）。
  - `orbit.js`：`paperSky()` 繪圖快取納入 `blackgold` 狀態確保切色立即重畫金星星空；`obDial()` 改用 `var(--dial-fg)` 讓內頁星盤在黑金下呈現霧金黑紋微雕。
  - `demo-oblivaria.html`、`HANDOFF.md`：同步將 Demo 上方選單調整為靠左對齊並更新日誌。
- **驗證**：全部 `.js` 通過 `node --check`；本機瀏覽器 `1280×712` 與手機 `390×844` 實測主站 `#earth`、`#earth/6`、`00 首頁` 黑金星盤、`01 全部題庫`、`#library`、靠左選單、三色切換與重新整理記憶持久化皆通過、無水平溢版與裁切，並補上黑金模式 Toast 配色。

### 2026-12-25｜Antigravity（Oblivaria Demo 新增霧面黑金色調與三色切換器）
- **目的**：依使用者需求在獨立 Demo（`demo-oblivaria.html`）新增純霧面「黑金古典」色調供檢視成效，不改動正式主站。
- **修改檔案**：
  - `demo-oblivaria.html`：新增 `data-theme="blackgold"`（純霧面曜石黑 `#0b0b0e`＋霧面古銅金 `#c9a556`＋暖象牙字 `#efe7d6`＋細金格線＋黑底金雕星盤核心 `--dial-fg`，移除所有背景放射光暈、文字光澤與發光陰影），並於頁首加入極簡三色膠囊切換器（`米白`／`墨藍`／`黑金`，預設開啟 `黑金`）。
  - `HANDOFF.md`：更新最新進度日誌。
- **驗證**：內嵌 JS 語法檢查通過；本機瀏覽器 `1280×712` 與手機 `390×844` 實測 `03 地科筆記` 第一／三層、`00 首頁` 黑金星盤、`01 題庫` 與三色切換皆 0 console 錯誤、無水平溢版；移除光暈與文字光澤並微調啟用中黑金膠囊內色點對比。

### 2026-12-24｜Antigravity（正式套用 Oblivaria 排版與三層式地科筆記至主站）
- **目的**：依使用者確認正式將 Oblivaria 風格排版與三層式地科筆記套用至主站（左上標題維持極簡 `• Orbit`），並完整保留首頁星盤、五層環形圖書館、所有錯題本與 `localStorage` 結構。
- **新增／修改檔案**：
  - `oblivaria.css`（新增）：單行細線固定頁首（嚴格限定於非首頁、非圖書館環形書架頁）、`700px` 閱讀主欄＋右側懸浮迷你進度星盤、兩欄細線題庫列表、三層地科筆記（`THEMATA` / `CAPITA` / `VOLUMEN`）、靜謐刷題區與編輯感分析表；支援淺深雙色與手機無溢版自適應。
  - `orbit.js`：新增可重用的內頁迷你進度星盤 SVG 產生器 `obDial(pct, compact)`。
  - `atlas.js`：正式改為三層式路由與介面——`#earth`（第一層 `THEMATA · 主題` 8 列）、`#earth/unit/<id>`（第二層單元章節與即時搜尋）、`#earth/<idx>`（第三層閱讀頁含 `CAPITA` 小標題目錄、`.atBody` 完整保留 `lab.js` 掛載點與 `db.atlasLast`/`db.atlasFields`/`atlas.scan`/`earthSupplements`/`atlasFigure`、底部原頁縮圖與延伸閱讀，以及右側固定 `VOLUMEN · 卷目`＋精簡星盤）。
  - `app.js`：內頁導覽列新增 `05 地科筆記` 快捷入口（不改動首頁 8 軌 `navs` 結構），並將 `book`、`review`、`quiz`、`summary`、`chart`、`overview` 統一套用 Oblivaria 排版。
  - `index.html`、`demo-oblivaria.html`、`HANDOFF.md`：載入 `oblivaria.css?v=1224b` 並更新版本號；Demo 左上標題同步改為 `Orbit`。
- **驗證**：全部 `.js` 通過 `node --check`；本機瀏覽器雙回合 QA（`1280×712` 淺／深色與手機 `390×844`）實測首頁星盤、`#earth` → `#earth/unit/2` → `#earth/6`、`01 全部題庫`、刷題交卷與回饋、`03 學習分析`、`#library` 圖書館皆 0 console 錯誤、無水平捲軸（第一輪發現並修正 `<nav>` 樣式外洩至 `CAPITA`/`VOLUMEN`、`#library` 頁首隔離、`#random` 右緣對齊及手機 6 分頁間距，第二輪複驗全數通過）。未更動任何 `localStorage` 資料格式。

### 2026-12-24｜Antigravity（Oblivaria 三層式地科筆記 Demo 升級）
- **目的**：依使用者需求將 `demo-oblivaria.html` 的 `03 地科筆記` 升級為與 Oblivaria（`rothmary.com`）一致的三層式結構（一主題一欄 → 點開選取章節 → 閱讀內文），保留原站 `#earth`（`atlas.js` / `atlas.css`）不覆蓋。
- **修改檔案**：
  - `demo-oblivaria.html`：
    - 預設開啟於 `03 地科筆記` 第一層 **`THEMATA · 主題`**（8 個主題一欄一個：`地球的歷史`、`天文`、`地質`、`大氣`、`海洋`、`天然災害`、`氣候與永續`、`總整理與複測`），右側搭配浮動迷你已閱進度星盤。
    - 第二層 **單元章節列表**：可點麵包屑 `TERRA · 03 / <單元>`、單元簡介、即時搜尋列、兩欄細線章節列表（左頁碼、右標題與兩行摘要），直接串接 `atlas-data.js`、`atlas-fig.js` 與觸類旁通（`#32 鋒面系統`、`#33 月相與日月食`）全部 33 篇真實地科筆記。
    - 第三層 **章節閱讀頁**：三層麵包屑、自動從內文標題生成的 **`CAPITA`** 章內目錄、支援 MathML／表格／SVG 圖解／互動步驟圖／原頁講義掃描檢視器（`<dialog id="obReader">`），以及右側固定 **`VOLUMEN · 卷目`** 展開樹（當前章節鈷藍左條）與精簡迷你星盤。
  - `HANDOFF.md`：更新最新進度日誌。
- **驗證**：`demo-oblivaria.html` 內嵌 JS 語法檢查通過；本機瀏覽器 `1280×712`（淺／深色）與手機 `390×844` 實測三層鑽取、單元即時搜尋、`CAPITA`、`VOLUMEN` 切換單元與章節、內嵌 SVG 與 MathML 皆 0 console 錯誤且無水平捲軸；隱藏 `VOLUMEN` 側欄原生捲軸條使細直線更俐落。

### 2026-12-24｜Antigravity（Oblivaria 風格獨立排版 Demo）
- **目的**：依使用者需求製作不覆蓋原站的獨立排版 Demo `demo-oblivaria.html`，對齊 Oblivaria（`rothmary.com`）的整齊版面與留白節奏。
- **新增／修改檔案**：
  - `demo-oblivaria.html`：內建 5 個可互動分頁（`00 首頁` 星盤、`01 題庫` 兩欄細線列表＋右側懸浮迷你進度星盤、`02 練習` 實戰刷題卡與即時星盤進度弧、`03 地科筆記` 閱讀主欄＋右側 `VOLUMEN · 卷目` 側欄與精簡迷你星盤、`04 學習分析` 兩欄對照表）及頁首淺／深色切換，不更動原站任何檔案與 `localStorage`。
  - `HANDOFF.md`：更新檔案清單與最新進度日誌。
- **驗證**：內嵌 JS 語法與 SVG 無 HTML 標籤檢查通過；本機瀏覽器 `1280×712` 與手機 `390×844` 實測 5 個分頁、作答回饋與深淺色切換皆 0 console 錯誤、無水平捲軸，並修整頁首當前分頁底線與手機 5 分頁等距排列。

### 2026-12-23｜Antigravity（全單元地科筆記校稿與手寫總整理勘誤）
- **校對範圍**：逐篇檢查 `atlas-data.js` 全部 7 大單元（`#earth/4`–`#earth/31`）、總整理與複測（`#earth/1`–`#earth/3`）、`climate.js`（`#earth/32`–`#earth/33` 與 14 題錯題本）及 `atlas-fig.js`，並交叉核對 `P.5`、`P.16`、`P.29`、`P.113`、`P.122`–`P.123`、`P.158`、`P.164`、`P.178`、`P.186`、`P.189`–`P.190`、`P.194`、`P.207`、`P.213`、`P.242`–`P.253` 等原頁掃描。
- **修改檔案**：
  - `atlas-data.js`：
    - `#earth/1`（手寫重點與勘誤）：補上 `P.245` 矮行星要件寫反勘誤（符合要件二近球形、不符合要件一未淨空軌道）、`P.248` 下表內核誤寫「液態」應改「固態」之高風險勘誤，以及 `P.252` 聖嬰圖 `(18)` 漏填「湧升流減弱」；顏色統一為「橘（橙）」。
    - `#earth/3` 第 1 題補密度單位 `kg/m³`；`#earth/4` 統一用詞「帶狀鐵礦」；`#earth/5` 補註約 10 個半衰期定年極限（對照 `P.243`）；`#earth/7` 補「古柏帶／柯伊伯帶」與 `P.245` 矮行星勘誤；`#earth/15` 補註 `P.248` 內核固態勘誤；`#earth/30` 補充 `P.213`（`31/20/49`）與 `P.222`（`30/20/50`）兩圖近似值差異說明。
  - `index.html`、`HANDOFF.md`：更新 `atlas-data.js?v=1223f` 版本參數並更新進度日誌。
- **驗證**：全部 `.js` 通過 `node --check`，32 篇 HTML 標籤平衡、所有 `data-img` 檔案存在性與 `#earth/<n>` 內部連結稽核零錯誤，本機瀏覽器驗證重點更新頁渲染正常；未更動 `localStorage` 結構。

### 2026-12-23｜Antigravity（校稿與修訂「恆星的亮度、光度與顏色」）
- **修改檔案**：
  - `atlas-data.js`：對照講義原頁 `P.20`–`P.24` 與 `P.244` 校稿並修訂 `#earth/6`（恆星的亮度、光度與顏色）與 `#earth/3` 第 7 題：
    - 表格補註講義慣用記法 `B ∝ L/d²`、絕對星等 `10 秒差距（約 32.6 光年）`，新增 `用 m 與 M 判距離` 一列（對應 `P.21` 與 `P.23` 第 3、4 題）。
    - 釐清「視星等看亮度、絕對星等看光度」及「單位面積輻射 vs 總光度（紅超巨星與白矮星）」常考陷阱；統一補註「橘（橙）」並新增 `P.21`、`P.22`、`P.23` 原頁快捷鈕。
    - 修正 `P.24` 第 12 題標題與筆跡說明：改為「核對你的紅字訂正（2.5 倍）」，如實指出右欄紅字 `10/4 = 2.5 倍` 原已算對，誤區為鉛筆 `2 倍` 與劃掉的 `L_A = 5 L_B`。
    - `#earth/3` 第 7 題補明確條件「表面溫度（絕對溫度 K）」。
  - `index.html`、`HANDOFF.md`：更新 `atlas-data.js?v=1223e` 版本參數避免快取舊檔，並補上最新進度日誌。
- **驗證**：`node --check atlas-data.js` 通過；本機瀏覽器 `1280×712` 實測 `#earth/6` 表格、MathML 公式、四個原頁快捷鈕與 `#earth/3` 第 7 題渲染正常、零 JS 錯誤（`atlas/020.webp` 等原頁圖檔已確認 HTTP 200）；未更動 `localStorage` 結構。

### 2026-12-23｜ChatGPT（補上原頁）
- climate/ 12 張原圖，atlas.js 閱讀器 1200–1211，climate.js 錯題本與解析、index.html 版本、HANDOFF.md。逐檔核對 Git blob SHA，Node 14 題回歸測試通過。

### 2026-12-23｜ChatGPT（觸類旁通與地科複習）
- climate.js、atlas.js：新增 #earth/32 鋒面系統、#earth/33 月相與日月食，補充季節、氣候、能量與碳循環。舊章號不變，新章以 related 取代原頁側欄。圖解為重繪 SVG，未上傳手寫照片。
- ocean.js、app.js、orbit.js、index.html、sync.js、HANDOFF.md：#climate 共 14 題改編練習、四組弱點分析、間隔複習與備份。只記站內重練。P.226 第 22 題改為證據配對。
- node --check 通過。Node 模擬 DOM 與儲存測試涵蓋 14 題、章節連結、同日作答、1/3/7 天排程、重設、移出與恢復。環境缺 Chromium，未驗證實機版面。

### 2026-12-23｜ChatGPT（平板進館與選單）
- `library.js`、`orbit.js`：平板首頁閒置預建書架，重用節點和畫布，整合裝飾書背，先顯示選書區再畫星空。離開時停止動畫，回來時更新續讀。
- `library.css`、`index.html`、`HANDOFF.md`：主站導覽、選書浮層跟隨主題，更新資源版本。保留獨立黑金預覽頁。
- Chromium 1180×820 觸控模擬，首頁待機後五次進館至書背可命中測試中位數約 87 → 14 ms。驗證兩種主題的導覽、計時、同步、書目及單元。未實測 iPad。



### 2026-12-23｜Antigravity（獨立黑金古典視覺預覽頁）
- **目的**：依使用者要求提供獨立預覽頁 `preview-blackgold.html`，展示黑金古典破碎感延伸至星盤首頁與題庫內頁的效果，不更動原站頁面（保留 `origin/main` 最新米白鈷藍圖書館與平板動畫優化）及 `localStorage`。
- **新增／修改檔案**：`preview-blackgold.html`（內建色調切換：黑金古典／極夜暗金／原本紙感藍；破碎感強度：純古典／微破碎／濃破碎；可互動星盤首頁、真實題目 `E07`／`P01`／`C04` 作答卡、10 組可點擊複製色票卡與方案對照）、`HANDOFF.md`。
- **驗證**：通過內嵌 JS 語法與 SVG 無 HTML 標籤檢查；本機瀏覽器 `1280×712` 與手機 `390×844` 雙回合 QA 通過（0 console 錯誤、無水平捲軸、已消除標籤黑底並修正按鈕樣式權重與手機間距）。

### 2026-12-23｜ChatGPT（平板效能及配色）
- `orbit.js`：觸控裝置降低星空畫布倍率與粒子密度，快取繪製尺寸和主題，轉向時合併重畫，首頁僅跨過版型分界才重建星盤。
- `library.js`、`library.css`：觸控裝置簡化裝飾書背和行星，保留全部書目和小人。選單開啟時暫停觸控版背景，彈窗或書架不可見時停止動畫排程。書架維持深色星空、米白層板與鈷藍圓台，書目、閱讀器、縮圖與手機版跟隨全站淺深色，停用黑金。未改 localStorage。
- 更新 `HANDOFF.md`。node --check 通過，Chromium 模擬 2 倍像素觸控橫向 1180×820、直向 820×1180、手機 390×844，驗證點書選單、閱讀、動畫暫停與恢復、書目、縮圖和配色。未在實體 iPad 驗證。

### 2026-12-23｜ChatGPT（點書選單、位置與動畫效能）
- 修改 `library.js`、`library.css`、`HANDOFF.md`。寬度超過 1100px 時書架上方留 4svh，保留底部軌道。滑鼠懸停預覽，點書背固定選單，點選項才進入筆記。Esc、空白處或 × 收起。手機點書先開分科書目。
- 桌機移除星空遮罩並分離書架與背景合成，動畫共用更新時機，暫停時停止排程，行星由 170 顆調為 110 顆，選單沿用書架資料和座標。未更動學習紀錄。
- 通過 node --check、Chromium 五層書背懸停、固定選單及選擇、點空白及 Esc 收起、暫停恢復、桌機平板手機閱讀測試。實機流暢度仍視裝置而定。

### 2026-12-23｜ChatGPT（固定書架，行星與小人移動）
- 修改 `library.js`、`library.css`、`HANDOFF.md`。依使用者更正，取消書背自轉、拖曳及滾輪轉書。五條前景橢圓上的點以內快外慢的速度移動，後半圈隱藏。五位小人沿層板往返。點渾天儀可暫停或恢復，減少動態偏好預設暫停。
- 通過 node --check、Chromium 固定書位及行星／小人動態測試、暫停和恢復、五層懸停選單、三種視窗閱讀流程。

### 2026-12-23｜ChatGPT（桌機書架與單元選單）
- 更新 `library.js`、`library.css`、`HANDOFF.md`。依使用者截圖改成米白層板、鈷藍圓台與左下低磚牆。保留五層、移除右側文字的決策，不加裂紋及指針。右上圖示開啟導覽與工具，縮圖和閱讀器維持原設計。
- 滑鼠指到書背暫停旋轉，地科講義按單元列章節，手寫按科列頁面。鍵盤聚焦後按 ↓ 進入選單，Esc 關閉。手機沿用橫排。未修改儲存結構。
- 驗證 node --check、Chromium 五層懸停選取、旋轉拖曳滾輪、三種尺寸開書及續讀。

### 2026-12-23｜ChatGPT（環形書架旋轉試版）
- 修改 `library.js`、`library.css`、`HANDOFF.md`。桌機以滑鼠拖曳或滾輪移動五層可點書背，閒置自轉，移入書架層或打開書目暫停。點渾天儀切換，偏好減少動態時預設暫停。手機維持橫排。
- 通過 node --check 和 Chromium 自轉、懸停、拖曳、滾輪、圓台暫停及三種視窗閱讀流程。未能載入 Rothmary，尚未核對參考版面和動畫。

### 2026-12-23｜ChatGPT（移除書架右側標籤）
- 修改 `library.js`、`library.css`、`HANDOFF.md`。移除右側科名、羅馬數字、頁數／篇數及引線，書架置中。分科書目仍可點弧形層板或以鍵盤開啟，保留書背頁碼與上方工具。
- 通過 `node --check library.js` 與 Chromium 三種視窗測試（1280×712、820×1180、390×844），檢查開書、續讀、縮圖及書目導覽。

### 2026-12-23｜ChatGPT（簡化圖書館）
- 修改 `library.js`、`library.css`、`HANDOFF.md`。保留黑金五層弧形書架及渾天儀，移除左牆、裂紋、碎片、刻度、長指針與右下浮框。書目、地科筆記、縮圖及續讀移到上方，調整書架和科目間距。維持原有資料及儲存格式。
- 驗證通過 `node --check library.js` 和 Chromium 1280×712、820×1180、390×844 視窗測試，涵蓋開書、續讀、縮圖返回、書目與地科章節導覽。

### 2026-12-22｜Antigravity（圖書館黑金古典破碎感重設計）
- **風格定位**：依使用者指定採 **黑金 × 古典 × 破碎感**（靈感來自 Oblivaria `rothmary.com/library/`），嚴格限定於 `body[data-page=notes]`、`.library`、`#libCatalog`、`.reader`，不影響首頁及其他頁面原本的紙感淺色／深色配色。
- **修改檔案**：
  - `library.js`、`library.css`：改建為五層黑金古典天文館環形書架（`I 地科筆記 28 篇`、`II 物理 13 頁`、`III 化學 11 頁`、亮金陽台 `IV 生物 10 頁`、`V 地科原頁 05 頁`），加入左側階梯砌石與金繼裂紋、右側不規則斷裂邊緣與飛散殘頁金箔、前景金珠星軌、中央黑金渾天儀圓台（`ORBIT · BIBLIOTHECA`）、直角黑金浮動書籤與 `#libCatalog` 書目總覽彈窗；修正 `<svg>` 內 `<tspan class="tierRoman">`（避免 HTML `<em>` 提前閉合 SVG）、右緣標籤避讓裂紋與桌機 `1px` 捲軸。
  - `app.js`：`noteGrid()` 前 8 頁縮圖改為立即載入（並加上 `decoding="async"`），消除剛打開縮圖頁時的空白延遲框。
  - `HANDOFF.md`：更新檔案說明、進度日誌與待辦清單。
- **驗證**：14 支 `.js` 通過 `node --check`；`dome()` SVG 標籤稽核無 HTML 標籤殘留；本機瀏覽器 `1280×712` 與手機 `390×844` 實測零 console 錯誤、五層書架與渾天儀完整渲染、書背懸停／書目彈窗／`note/1.jpg` 閱讀器／前 5 頁縮圖／首頁色彩隔離全部通過。

### 2026-12-22｜Antigravity（本地備份同步與版面修正）
- **決策**：使用者決定維持 100% 本機／靜態架構（不接雲端登入／資料庫），改以匯出／匯入 JSON 備份與同步碼處理跨裝置同步與舊站搬家。
- **新增檔案**：`favicon.svg`、`sync.css`、`sync.js`。
- **修改檔案**：`index.html`（引入 `favicon.svg`、`sync.css`、頁首 `#syncBtn`、`sync.js`）、`style.css`（調整 `#wheel` 寬度上限與垂直置中為 `116vh`/`116svh` 與 `top: 53%`）、`orbit.js`（微調下方軌道標籤角度 `Math.PI - .43` 避開 `.sHome`）、`HANDOFF.md`。
- **驗證**：`node --check` 全數通過；本機瀏覽器 `1280×712` 實測無 console 錯誤（已消除 `/favicon.ico` 404）、星盤無裁切、深淺色備份彈窗與舊站 `localStorage` JSON 匯入皆正常。

### 2026-12-22｜Antigravity（初次匯入）
- **動作**：建立公開 GitHub Repo `uwujerry/orbit-study`，從 `https://orbit-study-81-wm27.smallblackyt1013.chatgpt.site/` 完整鏡像所有 HTML、CSS、JS、字型、SVG、配圖與掃描筆記，移除原網站由 Cloudflare 注入的 `/cdn-cgi/` 監控腳本。
- **新增檔案**：`HANDOFF.md`、`README.md`、`.gitignore`、`.nojekyll`。
- **程式碼改動**：無功能／樣式修改（保留純淨基線供後續 Antigravity 與 ChatGPT 接力開發）。
- **驗證**：通過 `index.html` 清理檢查、全部 `.js` 檔 `node --check` 語法檢查、檔案完整性檢查。

---

## 8. 待辦清單 / 下一步想法

- [x] 生物 B29 RNA 干擾錯題及轉譯解析。

- [x] 颱風筆記加入日期、位置與當地天氣判讀技巧。

- [x] 112 自然錯題、猜題、提示題分科重練及非選自評。
- [ ] 實機檢查 112 首頁捷徑、平板自評操作與跨裝置備份還原。

- [x] 生物筆記 7 單元、21 篇，含圖解、原頁對照、自測與回原題練習。
- [ ] 在實體 iPad 檢查生物章節的表格、翻頁與放大體驗。

- [x] 氣候與天文、觸類旁通原頁放大與翻頁。

- [x] 觸類旁通兩章、氣候與天文錯題、間隔複習與備份。
- [ ] 補齊 P.235 天氣圖 a–i 後核對題組。檢查平板直橫向新增入口和圖解。

- [x] 縮短平板開館等待，統一主站選單配色並更新資源版本。

- [x] 桌機書架下移，點書後先選單元，減少動畫和選單更新負擔。

- [x] 桌機書架保持固定，只讓前景軌道的點和小人移動，保留渾天儀。
- [x] 按桌機截圖調整構圖、磚牆和懸停選單。
- [x] 依使用者說明改為行星繞行，內圈快、外圈慢。

- [x] 移除環形書架右側標籤並保留分科書目操作。

- [x] 精簡圖書館，移除牆面、裂紋、刻度與右下浮框，保留工具入口。

- [x] 補上網站圖示（`favicon.svg`），消除 console 404
- [x] 修正 `1280×712` 首頁星盤左下角 `05 ARCHIVE 全部題庫` 文字微裁切問題
- [x] 優化圖書館「全部縮圖 · 34 頁」前 5 頁縮圖顯示與載入體驗
- [ ] 檢查並補強內頁導覽列按鈕的無障礙名稱（`aria-label`）
- [x] 新增 `localStorage` 學習進度匯出／匯入 JSON 備份功能（換裝置或清快取不遺失紀錄，含舊站 `chatgpt.site` 搬家教學）
- [ ] 擴充地科題庫（目前主庫僅 8 題，相較物理 23、化學 22、生物 29 較少）
- [ ] 確認並設定 `lab.js` 中外部 AI 連結／「複製給 Codex」提示詞是否要調整為通用版本（同時支援 ChatGPT 與 Antigravity）
- [x] 平板減少動畫與重繪負擔，維持 Orbit 米白、鈷藍和深色主題，不延伸黑金風格。
