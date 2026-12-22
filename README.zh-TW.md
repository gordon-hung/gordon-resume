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
```

## 部署

每次 push 到 `master` 都會執行 [`.github/workflows/deploy-pages.yml`](.github/workflows/deploy-pages.yml)，以 Vite 建置（`base: '/gordon-resume/'`）並發布到 GitHub Pages：https://gordon-hung.github.io/gordon-resume/

## 修改內容

履歷內容都在 [`src/data/resume.js`](src/data/resume.js)，依語系（`zh-TW`、`en`）各一份；介面文字在 [`src/i18n/index.js`](src/i18n/index.js)。

- 只放有根據的事實，用語依 Gordon 的 104 履歷。
- 刻意不放年齡、電話、住址、性別、兵役，以及目前任職公司的名稱。

## 專案結構

| 路徑 | 用途 |
|---|---|
| `src/data/resume.js` | 各語系的履歷內容 |
| `src/i18n/` | Vue I18n 設定與介面文字 |
| `src/components/` | 導覽列、主視覺、關於我、經歷／學歷時間軸、技能、專案、證照與頁尾 |
| `src/views/ResumePage.vue` | 組合各區塊的單一頁面 |
| `public/assets/` | 範本的 CSS、字型與圖片 |

## 沿革

2026 年由 Vue 2 + Vue CLI（Element UI、Vuex、vue-i18n 8）遷移至 Vue 3 + Vite（Element Plus、vue-i18n 11、vue-router 5），並移除空的 Vuex store。
