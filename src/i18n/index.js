import { createI18n } from 'vue-i18n'

export const SUPPORTED_LOCALES = [
  { code: 'zh-TW', label: '繁體中文' },
  { code: 'en', label: 'English' },
]

const messages = {
  'zh-TW': {
    menu: { home: '首頁', about: '關於我', experience: '工作經歷', skills: '技能', projects: '專案', education: '學歷', certifications: '證照' },
    hero: { greeting: '嗨，我是' },
    about: { title: '關於我', highlights: 'GitHub 專案技術亮點', name: '姓名', jobTitle: '職稱', target: '求職目標', years: '年資', location: '所在地', email: '信箱', linkedin: 'LinkedIn', github: 'GitHub' },
    projects: { subtitle: '以下皆為 GitHub 上的公開專案，可直接查看原始碼。', viewAll: '查看全部專案' },
    footer: { template: '版型改作自 UIdeck 範本' },
    language: '語言',
  },
  en: {
    menu: { home: 'Home', about: 'About', experience: 'Experience', skills: 'Skills', projects: 'Projects', education: 'Education', certifications: 'Certifications' },
    hero: { greeting: 'Hi, this is' },
    about: { title: 'About me', highlights: 'Highlights from my GitHub projects', name: 'Name', jobTitle: 'Title', target: 'Looking for', years: 'Experience', location: 'Location', email: 'E-mail', linkedin: 'LinkedIn', github: 'GitHub' },
    projects: { subtitle: 'All of these are public repositories on GitHub, so the source code can be reviewed directly.', viewAll: 'See all repositories' },
    footer: { template: 'Layout adapted from a UIdeck template' },
    language: 'Language',
  },
}

export const i18n = createI18n({
  legacy: false,
  locale: 'zh-TW',
  fallbackLocale: 'en',
  messages,
})
