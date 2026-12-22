# Copilot 專案指令

本 repo 是 Gordon Hung 的個人履歷網站（Vue 3 + Vite + Element Plus，中英雙語），部署於 https://gordon-hung.github.io/gordon-resume/ 。請依下列規則協助審查與維護。

## 履歷內容規則（最重要）

- 履歷事實（職稱、年資、工作經歷、學歷、證照、技能）**只能依 Gordon 2025-09 的 104 履歷 PDF**，不得自行新增、推測或美化。
- Gordon 本人另外提供的事實也可以用（例如目前工作「將專案從 .NET 8 升級至 .NET 10」）；用語照 Gordon 提供的原文。
- 不要編造公司、職稱、年資或任何數字；工作成果用條列，不誇大、不加原文沒有的數字。
- 專有名詞與數字照 104 履歷原文，例如「Event Source」（不要改成 Event Sourcing）、「管理9~12人」、「管理4人以下」。
- 公司、學校、科系、證照名稱一律用 104 履歷的中文原文；**英文版也照用中文，不要自行翻譯**。
- 「專案」區塊只引用 github.com/gordon-hung 上公開 repo 既有的內容。
- **禁止放入**：年齡、電話、住址、性別、兵役，以及目前任職公司的名稱（顯示為「軟體服務公司（100–500 人，名稱不公開）」）。
- 聯絡 Email 只能是 `gordonhung1990@gmail.com`，不得出現其他信箱。
- 中文（`zh-TW`）與英文（`en`）兩個語系要同步修改。
- 資料不足或規則不明時，停下來列出需要 Gordon 確認的項目，不要自行補上。

## 專案結構

- 履歷內容：`src/data/resume.js`（依語系各一份）。
- 介面文字：`src/i18n/index.js`。
- 各區塊元件：`src/components/`；組合頁面：`src/views/ResumePage.vue`。
- 範本樣式：`public/assets/`（`main.css` 已有 `.timeline` 等全域類別，元件類別名稱要避開）。
- Vite `base` 為 `/gordon-resume/`；push 到 `master` 會由 `.github/workflows/deploy-pages.yml` 部署到 GitHub Pages。

## Git 與安全

- 預設分支是 `master`。
- commit 作者使用本 repo 的設定（`git config --local user.email` 為 `49937663+gordon-hung@users.noreply.github.com`）。commit 前先確認，**不要修改 git 設定，也不要用 `--author` 覆寫**。
- 不要把任何 token、密碼或金鑰寫進 repo；`.vscode/mcp.json` 不放憑證。
- 不要 force push，不要改寫已推送的歷史。

## 驗證

- 每次修改完都要執行並確認通過：

  ```sh
  npm run lint
  npm run build
  ```

- 畫面相關修改，用 `npm run preview` 啟動後，以 Playwright MCP 開啟 http://localhost:4173/gordon-resume/ 檢查：桌面與手機寬度、中英切換、console 沒有錯誤。

## 協作方式

- 動手修改前，先條列預計修改的檔案與內容。
- 一次只處理明確要求的事，不要順手重構。
- 回報時說明改了什麼、如何驗證，以及仍需 Gordon 確認的項目。
