---
agent: 'agent'
description: '依 GitHub issue 編號修改履歷網站，驗證後開出 Pull Request'
argument-hint: 'issueNumber=1'
---

# 任務：處理一個 GitHub Issue 並開 PR

你要處理本 repo（`gordon-hung/gordon-resume`）的 issue **#${input:issueNumber:要處理的 issue 編號}**。

請**嚴格依照下列順序**執行，不要跳步，並遵守 `.github/copilot-instructions.md` 的所有規則。

## 1. 讀取 issue

使用 GitHub MCP 讀取 issue #${input:issueNumber}，以繁體中文摘要：這是內容修正、畫面問題還是新功能？預期要改哪些檔案？

若 issue 要求的履歷內容在 104 履歷 PDF 中找不到根據，或碰到禁止公開的資料（年齡、電話、住址、性別、兵役、目前公司名稱、其他 Email），**停下來說明，不要修改**。

## 2. 提出計畫並等待確認

條列預計修改的檔案與內容（中英兩個語系都要列），**然後停下來問我是否同意**。在我回覆「同意」之前不要動任何檔案。

## 3. 建立分支

```sh
git switch master
git pull --ff-only
git switch -c fix/issue-${input:issueNumber}
```

## 4. 進行修改

只改必要的檔案；履歷內容改在 `src/data/resume.js`，中英同步。

## 5. 驗證

1. 執行 `npm run lint` 與 `npm run build`，兩者都必須通過。
2. 執行 `npm run preview`，用 Playwright MCP 開啟 http://localhost:4173/gordon-resume/：
   - 截圖確認修改處在桌面（1366 寬）與手機（390 寬）都正常。
   - 切換中文／English，確認兩個語系的修改都正確。
   - 確認 console 沒有錯誤。
3. 驗證完關閉 preview server。

## 6. 提交並推送

先確認 `git config user.email` 是 `49937663+gordon-hung@users.noreply.github.com`，再執行：

```sh
git add -A
git commit -m "fix: <一句話描述> (#${input:issueNumber})"
git push -u origin fix/issue-${input:issueNumber}
```

## 7. 建立 Pull Request

使用 GitHub MCP，以 `fix/issue-${input:issueNumber}` 為來源、`master` 為目標建立 PR。內文必須包含：

- `Closes #${input:issueNumber}`
- 「修改內容」條列
- 第 5 步的驗證結果（lint、build、畫面與中英切換）
- 仍需 Gordon 確認的項目（若有）

最後把 PR 網址貼給我。不要自行 merge。
