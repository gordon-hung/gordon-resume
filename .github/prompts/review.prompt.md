---
agent: 'agent'
description: '審查履歷網站的內容規則與畫面，產出問題清單（不修改檔案）'
argument-hint: 'target=local 或 target=live'
---

# 任務：審查整站內容與畫面

審查對象：**${input:target:local（本機 preview）或 live（線上網站）}**。

- `local`：先執行 `npm run lint` 與 `npm run build`，再用 `npm run preview` 啟動，網址為 http://localhost:4173/gordon-resume/ 。
- `live`：網址為 https://gordon-hung.github.io/gordon-resume/ 。

這是**唯讀審查**：不要修改任何檔案、不要 commit。依 `.github/copilot-instructions.md` 的規則逐項檢查。

## 1. 內容規則（讀 `src/data/resume.js` 與 `src/i18n/index.js`）

- [ ] 沒有年齡、電話、住址、性別、兵役，也沒有目前公司的名稱。
- [ ] Email 只有 `gordonhung1990@gmail.com`（搜尋整個 repo，不含 `node_modules`）。
- [ ] 公司、學校、科系、證照名稱是 104 履歷的中文原文，英文版也沒有自行翻譯。
- [ ] 專有名詞與數字照原文：「Event Source」、「管理9~12人」、「管理4人以下」、年資「12 年以上（2013 年 10 月起）」。
- [ ] 中英兩個語系的經歷、學歷、證照項目數量與順序一致。
- [ ] 「專案」區塊的連結都指向 github.com/gordon-hung 的公開 repo，且能開啟。

## 2. 畫面（使用 Playwright MCP）

- [ ] 桌面（1366×900）與手機（390×844）各截一張全頁圖，檢查版面沒有破版或橫向捲動。
- [ ] 導覽列每一項都能捲到對應區塊。
- [ ] 中文 → English → 中文切換，導覽、標題、內容與 `<html lang>` 都正確。
- [ ] 主視覺背景圖、圖示字型都有載入。
- [ ] GitHub、LinkedIn、Email 連結正確。
- [ ] console 沒有錯誤或警告。
- [ ] 線上網站另外測試：在 `#certifications` 重新整理仍停在該區塊；直接開 `/gordon-resume/about` 會載入網站。

## 3. 回報

用繁體中文輸出：

1. 審查摘要（通過／發現問題）。
2. 問題清單，依嚴重程度排序（違反內容規則 > 畫面錯誤 > 建議）；每項附位置（檔案與行號或截圖）與建議修法。
3. 需要 Gordon 確認的項目。

審查結束後關閉 preview server 與瀏覽器。若要修正，請改用 `fix-issue` prompt 並先開 issue。
