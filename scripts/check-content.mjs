// Content rules from .github/copilot-instructions.md that can be checked without a person.
// Run: node scripts/check-content.mjs [--skip-links]
// Exits with code 1 when any rule is broken, and lists every problem it found.

import { execFileSync } from 'node:child_process'
import { appendFileSync, readFileSync } from 'node:fs'
import resume from '../src/data/resume.js'

const ALLOWED_EMAIL = 'gordonhung1990@gmail.com'
const CURRENT_EMPLOYER = {
  'zh-TW': '軟體服務公司（100–500 人，名稱不公開）',
  en: 'Software services company (100–500 employees; name withheld)',
}
const GITHUB_OWNER = 'https://github.com/gordon-hung'
// Wording that must stay exactly as Gordon wrote it, in both locales.
const REQUIRED_PHRASES = ['Event Source', '管理9~12人', '管理4人以下']

const problems = []
const passed = []
const fail = (rule, detail) => problems.push(`${rule}: ${detail}`)
const check = (rule, ok, detail) => (ok ? passed.push(rule) : fail(rule, detail))

// ---------------------------------------------------------------------------
// 1. Files that end up on the site, or that describe the person.
// ---------------------------------------------------------------------------
const TEXT_FILE = /\.(vue|js|mjs|css|html|json|md|ya?ml|svg|txt)$/i
// The rules themselves name the forbidden fields, so they are not scanned for them.
const RULE_FILES = /^(\.github\/|README|AGENTS|scripts\/)/
const tracked = execFileSync('git', ['ls-files'], { encoding: 'utf8' })
  .split('\n')
  .filter((f) => f && TEXT_FILE.test(f) && f !== 'package-lock.json')

const PII_PATTERNS = [
  ['個人信箱 a932025', /a932025/i],
  ['前公司信箱網域', /richwhole/i],
  ['手機號碼', /(?<![\d#.])09\d{2}[-\s]?\d{3}[-\s]?\d{3}(?!\d)/],
  ['市話號碼', /(?<![\d#.])\(?0\d{1,2}\)?-\d{6,8}(?!\d)/],
  ['身分證字號', /(?<![A-Za-z0-9])[A-Z][12]\d{8}(?!\d)/],
  ['年齡', /\d+\s*歲|年齡|\b\d+\s*years?\s+old\b|\bage\s*[:：]/i],
  ['性別', /性別|\bgender\b/i],
  ['兵役', /兵役|役畢|免役|\bmilitary\s+service\b/i],
  ['住址', /[路街]\s*\d+\s*[號号]|\d+\s*樓之?\d*|\b(road|street|st\.|rd\.)\s*,?\s*no\.?\s*\d+/i],
]

const emailRe = /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g
for (const file of tracked) {
  const text = readFileSync(file, 'utf8')
  const lines = text.split(/\r?\n/)

  lines.forEach((line, i) => {
    for (const email of line.match(emailRe) ?? []) {
      // Commits use the GitHub noreply address, which the rules mention by name.
      if (email !== ALLOWED_EMAIL && !email.endsWith('@users.noreply.github.com')) {
        fail('Email 只能是 ' + ALLOWED_EMAIL, `${file}:${i + 1} 出現 ${email}`)
      }
    }
  })

  if (RULE_FILES.test(file)) continue
  lines.forEach((line, i) => {
    // Comments explain what was left out on purpose ("no age, gender ..."); they are not shown on the site.
    if (/^\s*(\/\/|\/?\*|<!--)/.test(line)) return
    for (const [name, re] of PII_PATTERNS) {
      const m = line.match(re)
      if (m) fail(`不得出現${name}`, `${file}:${i + 1}「${m[0]}」`)
    }
  })
}
if (!problems.length) passed.push(`個資與 Email（掃描 ${tracked.length} 個檔案）`)

// ---------------------------------------------------------------------------
// 2. Resume data: both locales hold the same items in the same order.
// ---------------------------------------------------------------------------
const zh = resume['zh-TW']
const en = resume.en
const keys = (list) => list.map((x) => x.key).join(', ')

check('contact 兩個語系相同', JSON.stringify(zh.contact) === JSON.stringify(en.contact), 'zh-TW 與 en 的 contact 不同')
check('contact.email', zh.contact.email === ALLOWED_EMAIL, `contact.email 是 ${zh.contact.email}`)

for (const field of ['summary', 'highlights', 'skillGroups']) {
  check(`${field} 數量一致`, zh[field].length === en[field].length, `zh-TW ${zh[field].length} 項、en ${en[field].length} 項`)
}
check(
  'skillGroupLabels 一致',
  Object.keys(zh.skillGroupLabels).join() === Object.keys(en.skillGroupLabels).join(),
  `zh-TW [${Object.keys(zh.skillGroupLabels)}]、en [${Object.keys(en.skillGroupLabels)}]`,
)
for (const group of zh.skillGroups) {
  check(`skillGroups.${group.key} 有標籤`, zh.skillGroupLabels[group.key] && en.skillGroupLabels[group.key], '缺少中文或英文標籤')
}

for (const field of ['experience', 'education', 'certifications', 'projects']) {
  check(`${field} 項目與順序一致`, keys(zh[field]) === keys(en[field]), `zh-TW [${keys(zh[field])}]、en [${keys(en[field])}]`)
}

zh.experience.forEach((job, i) => {
  const other = en.experience[i]
  if (!other) return
  const where = `experience.${job.key}`
  check(`${where} 條列數一致`, job.bullets.length === other.bullets.length, `zh-TW ${job.bullets.length} 條、en ${other.bullets.length} 條`)
  check(`${where} tags 一致`, job.tags.join() === other.tags.join(), `zh-TW [${job.tags}]、en [${other.tags}]`)
  check(`${where} 職稱一致`, job.title === other.title, `zh-TW「${job.title}」、en「${other.title}」`)
  // Company names stay in Chinese in both locales; only the current employer is described instead of named.
  if (job.key === 'current') {
    check('目前公司不顯示名稱（zh-TW）', job.org === CURRENT_EMPLOYER['zh-TW'], `org 是「${job.org}」`)
    check('目前公司不顯示名稱（en）', other.org === CURRENT_EMPLOYER.en, `org 是「${other.org}」`)
  } else {
    check(`${where} 公司名稱照中文原文`, job.org === other.org, `zh-TW「${job.org}」、en「${other.org}」`)
  }
})

for (const field of ['education', 'certifications']) {
  zh[field].forEach((item, i) => {
    const other = en[field][i]
    if (!other) return
    const same = item.title === other.title && (item.org ?? item.issuer) === (other.org ?? other.issuer)
    check(`${field}.${item.key} 名稱照中文原文`, same, `zh-TW「${item.title}」、en「${other.title}」`)
  })
}

const zhText = JSON.stringify(zh)
const enText = JSON.stringify(en)
for (const phrase of REQUIRED_PHRASES) {
  check(`保留原文「${phrase}」（zh-TW）`, zhText.includes(phrase), 'zh-TW 找不到')
  check(`保留原文「${phrase}」（en）`, enText.includes(phrase), 'en 找不到')
}
check('不得寫成 Event Sourcing', !/Event Sourcing/i.test(zhText + enText), '出現 Event Sourcing')

// ---------------------------------------------------------------------------
// 3. Project links point at Gordon's public repositories and open.
// ---------------------------------------------------------------------------
const links = new Map()
for (const locale of [zh, en]) {
  for (const p of locale.projects) links.set(p.url, `projects.${p.key}`)
}
links.set(zh.contact.github, 'contact.github')
links.set(`${zh.contact.github}?tab=repositories&q=ghlearning`, '查看全部專案')

for (const [url, name] of links) {
  check(`${name} 指向 gordon-hung`, url.startsWith(GITHUB_OWNER), `連結是 ${url}`)
}

if (!process.argv.includes('--skip-links')) {
  for (const [url, name] of links) {
    let status = 0
    for (let attempt = 1; attempt <= 3 && status !== 200; attempt++) {
      try {
        const res = await fetch(url, { redirect: 'follow', signal: AbortSignal.timeout(20000) })
        status = res.status
      } catch (err) {
        status = err.name
      }
      if (status !== 200 && attempt < 3) await new Promise((r) => setTimeout(r, attempt * 3000))
    }
    check(`${name} 可開啟`, status === 200, `${url} 回應 ${status}`)
  }
}

// ---------------------------------------------------------------------------
// Report
// ---------------------------------------------------------------------------
const report = [
  '## 內容規則檢查',
  '',
  problems.length ? `❌ 發現 ${problems.length} 個問題` : `✅ 全部通過（${passed.length} 項）`,
  '',
  ...problems.map((p) => `- ${p}`),
].join('\n')

console.log(report)
if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, report + '\n\n')
process.exitCode = problems.length ? 1 : 0
