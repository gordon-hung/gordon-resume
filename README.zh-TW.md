# gordon-resume

[English](README.md) | **繁體中文**

Gordon Hung 的個人履歷網站，以 **Vue 3 + Vite** 與 **Element Plus** 建置，提供繁體中文與英文。

## 技術

- Vue 3（`<script setup>`）、Vue Router、Vue I18n（Composition API）
- Element Plus，透過 `unplugin-vue-components` 按需引入
- Vite、ESLint（flat config 搭配 `eslint-plugin-vue`）
- 版面與樣式改作自 UIdeck 範本（`public/assets`）

## 開始使用

需要 Node.js `^20.19.0 || >=22.12.0`。

```sh
npm install
npm run dev       # 開發伺服器
npm run build     # 產出正式版至 dist/
npm run preview   # 預覽正式版
npm run lint
npm run check:content   # 內容規則檢查（見下方）
npm run review:live     # 用 Playwright 審查線上網站，截圖存在 review-screenshots/
```

## 部署

每次 push 到 `master` 都會執行 [`.github/workflows/deploy-pages.yml`](.github/workflows/deploy-pages.yml)，以 Vite 建置（`base: '/gordon-resume/'`）並發布到 GitHub Pages：https://gordon-hung.github.io/gordon-resume/

### 部署後自動審查

部署成功後會觸發 [`.github/workflows/review-live.yml`](.github/workflows/review-live.yml)，把 [`review.prompt.md`](.github/prompts/review.prompt.md) 中不需要人判斷的檢查自動執行（Copilot 與 MCP 只能在 VS Code 裡用）。也可以在 Actions 頁面手動執行，不需要任何 secret。

| 步驟 | 檢查內容 |
|---|---|
| `npm run check:content`（[`scripts/check-content.mjs`](scripts/check-content.mjs)） | 網站檔案中沒有年齡、電話、身分證字號、住址、性別、兵役；Email 只有 `gordonhung1990@gmail.com`；不顯示目前公司名稱；`zh-TW` 與 `en` 的經歷、學歷、證照、專案項目與順序一致，條列與 tags 數量相同；「Event Source」、「管理9~12人」等原文保留；專案連結都指向 github.com/gordon-hung 且能開啟。 |
| `npm run review:live`（[`scripts/review-live.mjs`](scripts/review-live.mjs)） | 用 Playwright 測線上網站，桌機（1366×900）與手機（390×844）各一輪：7 個區塊都有顯示、沒有橫向捲動、圖片／主視覺背景／圖示字型有載入、聯絡連結正確、中文 → English → 中文切換正常、console 沒有錯誤且資源都有載入、導覽列能捲到各區塊、在 `#certifications` 重新整理仍停在該區塊、直接開 `/gordon-resume/about` 會載入網站。 |

任何一項沒通過，workflow 就會失敗，job summary 會列出每一項結果。桌機與手機、中英文的全頁截圖會上傳為 `review-screenshots-<commit>` artifact，保留 30 天。用語、翻譯品質與畫面美觀仍需用 Copilot 的 `/review` prompt 或由人檢查。

## Copilot Agent Mode（MCP）

本 repo 已設定好，可在 VS Code 以 GitHub Copilot Agent Mode 審查與維護：

| 檔案 | 用途 |
|---|---|
| [`.vscode/mcp.json`](.vscode/mcp.json) | MCP server：**GitHub**（`https://api.githubcopilot.com/mcp/`，處理 issue 與 PR）與 **Playwright**（`@playwright/mcp`，開啟網站、截圖、檢查中英切換）。不存放任何 token，GitHub 透過 VS Code 登入。 |
| [`.github/copilot-instructions.md`](.github/copilot-instructions.md) | Copilot 遵守的規則：履歷事實只依 Gordon 2025-09 的 104 履歷（Gordon 本人另外提供的事實也可以用）、不放年齡／電話／住址／性別／兵役、Email 只用 `gordonhung1990@gmail.com`、commit 作者使用 repo 的 noreply 設定、每次修改後執行 `npm run lint` 與 `npm run build`。 |
| [`.github/prompts/fix-issue.prompt.md`](.github/prompts/fix-issue.prompt.md) | `/fix-issue issueNumber=N`：讀取 issue、提出計畫、建立分支、修改、驗證（lint、build、Playwright）並開 PR 到 `master`。 |
| [`.github/prompts/review.prompt.md`](.github/prompts/review.prompt.md) | `/review target=local` 或 `target=live`：唯讀審查內容規則與畫面，輸出問題清單。 |

使用方式：以 VS Code 開啟 repo，啟動 `.vscode/mcp.json` 裡的 server（Playwright 需要 Node.js），將 Copilot Chat 切換到 **Agent** 模式後執行上述 prompt。

## 修改內容

履歷內容都在 [`src/data/resume.js`](src/data/resume.js)，依語系（`zh-TW`、`en`）各一份；介面文字在 [`src/i18n/index.js`](src/i18n/index.js)。

- 只放有根據的事實，用語依 Gordon 的 104 履歷；Gordon 本人另外提供的事實也可以用，用語照 Gordon 提供的原文。
- 刻意不放年齡、電話、住址、性別、兵役，以及目前任職公司的名稱。

## 專案結構

| 路徑 | 用途 |
|---|---|
| `src/data/resume.js` | 各語系的履歷內容 |
| `src/i18n/` | Vue I18n 設定與介面文字 |
| `src/components/` | 導覽列、主視覺、關於我、經歷／學歷時間軸、技能、專案、證照與頁尾 |
| `src/views/ResumePage.vue` | 組合各區塊的單一頁面 |
| `scripts/` | 審查 workflow 使用的內容規則檢查與線上網站審查腳本 |
| `public/assets/` | 範本的 CSS、字型與圖片 |

## 授權

本網站自行撰寫的程式碼以 [MIT License](LICENSE.txt) 釋出。授權範圍不包含履歷內容（保留所有權利），也不包含 UIdeck 範本、Bootstrap、Font Awesome 等第三方素材，這些素材依各自的授權條款。確切範圍請見 [LICENSE.txt](LICENSE.txt)。

## 沿革

2026 年由 Vue 2 + Vue CLI（Element UI、Vuex、vue-i18n 8）遷移至 Vue 3 + Vite（Element Plus、vue-i18n 11、vue-router 5），並移除空的 Vuex store。
