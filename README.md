# gordon-resume

**English** | [繁體中文](README.zh-TW.md)

Gordon Hung's personal resume site, built with **Vue 3 + Vite** and **Element Plus**, in Traditional Chinese and English.

## Tech stack

- Vue 3 (`<script setup>`), Vue Router, Vue I18n (Composition API)
- Element Plus, imported on demand through `unplugin-vue-components`
- Vite, ESLint (flat config with `eslint-plugin-vue`)
- Layout and styles adapted from a UIdeck template (`public/assets`)

## Getting started

Requires Node.js `^20.19.0 || >=22.12.0`.

```sh
npm install
npm run dev       # development server
npm run build     # production build in dist/
npm run preview   # serve the production build
npm run lint
npm run check:content   # content rules (see below)
npm run review:live     # Playwright review of the live site; screenshots in review-screenshots/
```

## Deployment

Every push to `master` runs [`.github/workflows/deploy-pages.yml`](.github/workflows/deploy-pages.yml), which builds the site with Vite (`base: '/gordon-resume/'`) and publishes it to GitHub Pages: https://gordon-hung.github.io/gordon-resume/

### Automated review after each deployment

When a deployment succeeds, [`.github/workflows/review-live.yml`](.github/workflows/review-live.yml) runs the checks from [`review.prompt.md`](.github/prompts/review.prompt.md) that need no person (Copilot and MCP only run inside VS Code). It can also be started by hand from the Actions tab, and needs no secrets.

| Step | What it checks |
|---|---|
| `npm run check:content` ([`scripts/check-content.mjs`](scripts/check-content.mjs)) | No age, phone number, ID number, address, gender or military service in the site's files; `gordonhung1990@gmail.com` is the only e-mail; the current employer is not named; `zh-TW` and `en` have the same experience, education, certification and project items in the same order, with the same number of bullets and tags; wording such as "Event Source" and "管理9~12人" is kept; every project link points to github.com/gordon-hung and opens. |
| `npm run review:live` ([`scripts/review-live.mjs`](scripts/review-live.mjs)) | With Playwright on the live site, at desktop (1366×900) and phone (390×844) sizes: all 7 sections render, no sideways scrolling, images, hero background and icon font load, contact links are right, Chinese → English → Chinese switching works, no console errors or failed requests, the menu scrolls to each section, reloading on `#certifications` stays there, and `/gordon-resume/about` loads the site. |

Any failed check fails the workflow, and the job summary lists each check. Full-page screenshots (desktop and phone, in both languages) are uploaded as the `review-screenshots-<commit>` artifact and kept for 30 days. Wording, translation quality and how the page looks still need the Copilot `/review` prompt or a person.

## Copilot Agent Mode (MCP)

The repo is set up for review and maintenance with GitHub Copilot Agent Mode in VS Code:

| File | Purpose |
|---|---|
| [`.vscode/mcp.json`](.vscode/mcp.json) | MCP servers: **GitHub** (`https://api.githubcopilot.com/mcp/`, issues and pull requests) and **Playwright** (`@playwright/mcp`, opens the site, takes screenshots, checks the language switch). No tokens are stored: GitHub signs in through VS Code. |
| [`.github/copilot-instructions.md`](.github/copilot-instructions.md) | Rules Copilot follows: resume facts only from Gordon's 2025-09 104 resume (facts provided directly by Gordon may also be used), no age, phone, address, gender or military service, `gordonhung1990@gmail.com` as the only e-mail, commits authored with the repo's noreply address, `npm run lint` and `npm run build` after every change. |
| [`.github/prompts/fix-issue.prompt.md`](.github/prompts/fix-issue.prompt.md) | `/fix-issue issueNumber=N`: reads the issue, proposes a plan, branches, edits, verifies (lint, build, Playwright) and opens a PR to `master`. |
| [`.github/prompts/review.prompt.md`](.github/prompts/review.prompt.md) | `/review target=local` or `target=live`: read-only review of the content rules and the pages, reported as a list of findings. |

To use it, open the repo in VS Code, start the servers from `.vscode/mcp.json` (Playwright needs Node.js), switch Copilot Chat to **Agent** mode and run one of the prompts.

## Editing the content

All resume content lives in [`src/data/resume.js`](src/data/resume.js), one entry per locale (`zh-TW`, `en`). UI labels are in [`src/i18n/index.js`](src/i18n/index.js).

- Only add facts that can be backed by a source; follow the wording of Gordon's 104 resume. Facts provided directly by Gordon may also be used, in Gordon's own wording.
- Age, phone number, address, gender, military service and the current employer's name are intentionally left out.

## Project structure

| Path | Purpose |
|---|---|
| `src/data/resume.js` | Resume content per locale |
| `src/i18n/` | Vue I18n setup and UI labels |
| `src/components/` | Header, hero, about, experience/education timeline, skills, projects, certifications and footer |
| `src/views/ResumePage.vue` | Single page that composes the sections |
| `scripts/` | Content-rule check and live-site review used by the review workflow |
| `public/assets/` | Template CSS, fonts and images |

## License

The source code written for this site is released under the [MIT License](LICENSE.txt). The license does not cover the resume content (all rights reserved) or third-party material such as the UIdeck template, Bootstrap and Font Awesome, which keep their own terms. See [LICENSE.txt](LICENSE.txt) for the exact scope.

## History

Migrated in 2026 from Vue 2 + Vue CLI (Element UI, Vuex, vue-i18n 8) to Vue 3 + Vite (Element Plus, vue-i18n 11, vue-router 5). The empty Vuex store was removed.
