// Automated part of .github/prompts/review.prompt.md, run against the live site with Playwright.
// Run: node scripts/review-live.mjs [url]   (default: SITE_URL or the GitHub Pages address)
// Screenshots go to ./review-screenshots. Exits with code 1 when any check fails.

import { appendFileSync, mkdirSync } from 'node:fs'
import { chromium } from 'playwright'

const SITE_URL = (process.argv[2] ?? process.env.SITE_URL ?? 'https://gordon-hung.github.io/gordon-resume/').replace(/\/?$/, '/')
const SHOTS = 'review-screenshots'
const SECTIONS = ['home', 'about', 'experience', 'skills', 'projects', 'education', 'certifications']
const EMAIL = 'gordonhung1990@gmail.com'
const LOCALES = [
  { code: 'zh-TW', label: '繁體中文', about: '關於我' },
  { code: 'en', label: 'English', about: 'About' },
]
const VIEWPORTS = [
  { name: 'desktop', width: 1366, height: 900 },
  { name: 'mobile', width: 390, height: 844, isMobile: true, hasTouch: true },
]

const results = []
const record = (name, ok, detail = '') => {
  results.push({ name, ok, detail })
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? ` — ${detail}` : ''}`)
}

mkdirSync(SHOTS, { recursive: true })
const browser = await chromium.launch()

async function openPage(viewport, url = SITE_URL) {
  const { name, ...options } = viewport
  const context = await browser.newContext({ viewport: { width: options.width, height: options.height }, ...options })
  const page = await context.newPage()
  const log = { errors: [], warnings: [], failed: [] }
  page.on('console', (msg) => {
    if (msg.type() === 'error') log.errors.push(msg.text())
    if (msg.type() === 'warning') log.warnings.push(msg.text())
  })
  page.on('pageerror', (err) => log.errors.push(err.message))
  page.on('requestfailed', (req) => log.failed.push(`${req.url()} (${req.failure()?.errorText})`))
  page.on('response', (res) => {
    if (res.status() >= 400) log.failed.push(`${res.url()} (HTTP ${res.status()})`)
  })
  await page.goto(url, { waitUntil: 'networkidle' })
  await page.waitForSelector('#certifications')
  return { context, page, log, name }
}

async function switchLocale(page, label) {
  const current = await page.locator('.lang-button').textContent()
  if (current.includes(label)) return
  await page.locator('.lang-button').click()
  const item = page.locator('.el-dropdown-menu__item:not(.is-disabled)', { hasText: label }).last()
  await item.waitFor({ state: 'visible' })
  await item.click()
  await page.waitForFunction((l) => document.querySelector('.lang-button')?.textContent.includes(l), label)
}

const inView = (page, id) =>
  page.evaluate((id) => {
    const r = document.getElementById(id).getBoundingClientRect()
    return r.top < innerHeight * 0.6 && r.bottom > 0
  }, id)

// Runs one group of checks; an exception counts as a failed check instead of stopping the review.
async function guard(name, fn) {
  try {
    await fn()
  } catch (err) {
    record(`${name}：執行時發生例外`, false, err.message.split('\n')[0])
  }
}

for (const viewport of VIEWPORTS) {
  const v = viewport.name
  let context
  let log = { errors: [], warnings: [], failed: [] }
  await guard(`[${v}]`, async () => {
    const opened = await openPage(viewport)
    ;({ context, log } = opened)
    const { page } = opened

    // Sections
    const missing = await page.evaluate(
      (ids) => ids.filter((id) => !(document.getElementById(id)?.getBoundingClientRect().height > 0)),
      SECTIONS,
    )
    record(`[${v}] 7 個區塊都有顯示`, missing.length === 0, missing.length ? `缺少 ${missing.join(', ')}` : '')

    // Layout
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)
    record(`[${v}] 沒有橫向捲動`, overflow <= 1, overflow > 1 ? `頁面比視窗寬 ${overflow}px` : '')

    // Images, hero background and icon font
    const assets = await page.evaluate(async () => {
      const broken = [...document.images].filter((img) => !img.complete || img.naturalWidth === 0).map((img) => img.src)
      const hero = document.getElementById('home')
      const bg = [hero, ...hero.querySelectorAll('*')].map((el) => getComputedStyle(el).backgroundImage).find((b) => b.startsWith('url('))
      let heroLoaded = false
      if (bg) {
        const src = bg.slice(4, -1).replace(/["']/g, '')
        heroLoaded = await new Promise((resolve) => {
          const img = new Image()
          img.onload = () => resolve(img.naturalWidth > 0)
          img.onerror = () => resolve(false)
          img.src = src
        })
      }
      await document.fonts.ready
      const iconFont = [...document.fonts].some((f) => /fontawesome/i.test(f.family) && f.status === 'loaded')
      return { broken, heroLoaded, iconFont }
    })
    record(`[${v}] 圖片都有載入`, assets.broken.length === 0, assets.broken.join(', '))
    record(`[${v}] 主視覺背景圖有載入`, assets.heroLoaded)
    record(`[${v}] 圖示字型有載入`, assets.iconFont)

    // Contact links
    const links = await page.evaluate(() => [...document.querySelectorAll('#home a, #about a')].map((a) => a.href))
    record(`[${v}] Email 連結`, links.includes(`mailto:${EMAIL}`) && !links.some((h) => h.startsWith('mailto:') && h !== `mailto:${EMAIL}`))
    record(`[${v}] GitHub 連結`, links.includes('https://github.com/gordon-hung'))
    record(`[${v}] LinkedIn 連結`, links.some((h) => h.startsWith('https://www.linkedin.com/in/')))

    // Language switch: zh-TW → en → zh-TW, with a full-page screenshot of each.
    for (const locale of [...LOCALES.slice(1), LOCALES[0]]) {
      await switchLocale(page, locale.label)
      const state = await page.evaluate(() => ({
        lang: document.documentElement.lang,
        nav: [...document.querySelectorAll('.nav-menu .el-menu-item')].map((e) => e.textContent.trim()),
        about: document.querySelector('#about h2, #about h3')?.textContent.trim(),
      }))
      const ok = state.lang === locale.code && state.nav.includes(locale.about) && state.about?.startsWith(locale.about)
      record(`[${v}] 切換為 ${locale.label}`, ok, ok ? '' : JSON.stringify(state))
    }
    for (const locale of LOCALES) {
      await switchLocale(page, locale.label)
      await page.evaluate(() => scrollTo(0, 0))
      await page.screenshot({ path: `${SHOTS}/${v}-${locale.code}.png`, fullPage: true })
    }

    // Navigation (desktop only: on phones the menu scrolls sideways)
    if (v === 'desktop') {
      const notReached = []
      for (const id of SECTIONS) {
        await page.locator('.nav-menu .el-menu-item').nth(SECTIONS.indexOf(id)).click()
        await page.waitForTimeout(900)
        if (!(await inView(page, id))) notReached.push(id)
      }
      record('[desktop] 導覽列每一項都能捲到對應區塊', notReached.length === 0, notReached.join(', '))
    }
  })

  record(`[${v}] console 沒有錯誤`, log.errors.length === 0, log.errors.join(' | '))
  record(`[${v}] 資源都有載入`, log.failed.length === 0, log.failed.join(' | '))
  if (log.warnings.length) console.log(`note  [${v}] console 警告：${log.warnings.join(' | ')}`)
  await context?.close()
}

// Reloading on an anchor keeps the position.
await guard('[desktop] #certifications', async () => {
  const { context, page, log } = await openPage(VIEWPORTS[0], `${SITE_URL}#certifications`)
  await page.waitForTimeout(1500)
  record('[desktop] 在 #certifications 重新整理仍停在該區塊', await inView(page, 'certifications'))
  record('[desktop] #certifications console 沒有錯誤', log.errors.length === 0, log.errors.join(' | '))
  await context.close()
})

// A deep link is served by 404.html, which loads the app and sends the router back to the page.
// The 404 status of that document is expected, so its console message is not counted.
await guard('[desktop] /about', async () => {
  const { context, page } = await openPage(VIEWPORTS[0], `${SITE_URL}about`)
  const ok = new URL(page.url()).pathname === new URL(SITE_URL).pathname
  record('[desktop] 直接開 /about 會載入網站並導回首頁', ok, ok ? '' : `停在 ${page.url()}`)
  await context.close()
})

await browser.close()

const failed = results.filter((r) => !r.ok)
const report = [
  '## 線上網站審查',
  '',
  `網址：${SITE_URL}`,
  '',
  failed.length ? `❌ ${failed.length} 項未通過（共 ${results.length} 項）` : `✅ 全部通過（${results.length} 項）`,
  '',
  '| 結果 | 檢查 | 說明 |',
  '| --- | --- | --- |',
  ...results.map((r) => `| ${r.ok ? '✅' : '❌'} | ${r.name} | ${r.detail.replaceAll('|', '\\|')} |`),
  '',
  `截圖：${VIEWPORTS.map((v) => LOCALES.map((l) => `${v.name}-${l.code}.png`).join('、')).join('、')}（見 artifact）`,
].join('\n')

if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, report + '\n\n')
process.exitCode = failed.length ? 1 : 0
