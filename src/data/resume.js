// Resume content, one entry per locale.
//
// Every statement here is backed by a source that can be checked:
//   - the original content of this repository (name, e-mail, city),
//   - Gordon's own answers and his 2025-09 104 resume (title, years of experience, work history,
//     education, certifications, extra skills),
//   - the GitHub profile README (github.com/gordon-hung/gordon-hung),
//   - the public ghlearning-* repositories and their READMEs.
// Deliberately left out at Gordon's request: age, phone, address, gender, military service,
// and the name of the current employer.
// Do not add companies, job titles, years of experience or figures that are not backed by a source.

const GITHUB = 'https://github.com/gordon-hung'
const repo = (name) => `${GITHUB}/${name}`

const contact = {
  name: 'Gordon Hung',
  email: 'gordonhung1990@gmail.com',
  github: GITHUB,
  linkedin: 'https://www.linkedin.com/in/gordon-h-191758159',
}

// Skill names are proper nouns, so both locales share them; only the category labels are translated.
const skillGroups = [
  { key: 'languages', items: ['C#', '.NET 11 / .NET 10 / .NET 8 / .NET Core', '.NET Framework', 'ASP.NET Core Web API', 'gRPC', 'SignalR', 'WebSocket', 'WCF', 'Entity Framework Core', 'MediatR', 'FluentValidation', 'Scrutor', 'JWT'] },
  { key: 'architecture', items: ['Clean Architecture', 'Domain-Driven Design', 'CQRS', 'Event-Driven Architecture', 'Event Source', 'Three-Layer Architecture', 'Repository / Unit of Work'] },
  { key: 'cloudNative', items: ['Docker', 'Docker Compose', 'Kubernetes', 'Helm', '.NET Aspire', 'Linux', 'Jenkins', 'GitHub Actions', 'Git / Gitea', 'TFS', 'CI/CD'] },
  { key: 'messaging', items: ['RabbitMQ', 'MassTransit', 'Rebus', 'NATS', 'MQTT', 'Redis / Redis Cluster', 'FusionCache', 'TPL Dataflow', 'System.Threading.Channels'] },
  { key: 'databases', items: ['SQL Server', 'MySQL', 'MariaDB', 'PostgreSQL', 'MongoDB', 'SQLite'] },
  { key: 'observability', items: ['OpenTelemetry', 'Jaeger', 'Prometheus', 'Grafana', 'ELK (Elasticsearch / Logstash / Kibana)', 'Tempo', 'Loki', 'Seq', 'Serilog', 'NLog', 'Sentry', 'Health Checks'] },
  { key: 'cloudServices', items: ['Google Cloud Storage', 'Alibaba Cloud', 'Cloudflare API', 'Android / iOS (Swift) WebView'] },
  { key: 'scheduling', items: ['Hangfire', 'Quartz.NET'] },
  { key: 'testing', items: ['xUnit', 'NSubstitute'] },
  { key: 'frontEnd', items: ['Vue.js', 'AngularJS', 'jQuery', 'Bootstrap', 'JavaScript'] },
]

const projectRepos = {
  ddd: 'ghlearning-ddd-sample',
  clean: 'ghlearning-cleanarchitecture-sample',
  cqrs: 'ghlearning-cqrs-sample',
  aspire: 'ghlearning-aspire-rabbitmq-sample',
  otel: 'ghlearning-opentelemetry-sample',
  k8s: 'ghlearning-kubernetes-client-sample',
  mq: 'ghlearning-masstransit-rabbitmq-sample',
  csharp: 'ghlearning-csharp',
}

const projectTags = {
  ddd: ['DDD', 'Clean Architecture', 'CQRS', 'MassTransit', 'MongoDB', 'FusionCache', 'OpenTelemetry'],
  clean: ['Clean Architecture', 'MediatR', 'EF Core', 'MySQL', 'JWT', 'OpenTelemetry'],
  cqrs: ['CQRS', 'Scrutor', 'Decorator', 'MongoDB', 'BCrypt'],
  aspire: ['.NET Aspire', 'MongoDB', 'MySQL', 'PostgreSQL', 'RabbitMQ', 'NATS', 'Redis'],
  otel: ['OpenTelemetry', 'Jaeger', 'Tempo', 'Loki', 'Seq', 'Elasticsearch', 'Grafana'],
  k8s: ['Kubernetes', 'KubernetesClient', 'HPA', 'metrics-server'],
  mq: ['RabbitMQ', 'MassTransit', 'Retry', 'Fault<T>'],
  csharp: ['C#', 'LINQ', 'async', 'Architecture'],
}

const buildProjects = (text) =>
  Object.keys(projectRepos).map((key) => ({
    key,
    name: key === 'aspire' ? 'ghlearning-aspire-*-sample' : projectRepos[key],
    url: key === 'aspire' ? `${GITHUB}?tab=repositories&q=ghlearning-aspire` : repo(projectRepos[key]),
    tags: projectTags[key],
    ...text[key],
  }))

const certifications = (text) =>
  ['hardwareC', 'hardwareB', 'scjp', 'sqlServer'].map((key) => ({ key, ...text[key] }))

export default {
  'zh-TW': {
    contact,
    headline: 'Senior Software Development Engineer｜.NET 後端・雲原生',
    title: 'Senior Software Development Engineer',
    target: 'Senior Backend Developer',
    yearsOfExperience: '12 年以上（2013 年 10 月起）',
    location: '台灣 台中',
    summary: [
      '我是 Gordon Hung，來自台灣台中的 Senior Software Development Engineer，自 2013 年起投入軟體開發，擁有 12 年以上經驗，專注於 .NET 後端開發，求職方向為 Senior Backend Developer。善於找出問題、分析問題、解決問題。',
      '工作上曾主導事件驅動架構（EDA）串接多個第三方紀錄、導入 OpenTelemetry 建立分散式追蹤、日誌與指標，並負責專案移轉至 .NET 8 及升級至 .NET 10、MySQL 查詢與索引優化、補齊單元測試；也曾擔任 Lead SDE，管理9~12人。實務上使用過 SQL Server、MySQL、MariaDB、PostgreSQL、MongoDB、Redis、RabbitMQ 與 Kubernetes。',
      '我熱衷研究並實踐現代軟體架構與雲原生技術，習慣透過建立可執行的學習專案掌握新技術並分享知識：在 GitHub 上公開維護超過 40 個 ghlearning 系列專案，多數已升級至 .NET 11，並以 GitHub Actions 進行建置與測試。',
    ],
    highlights: [
      { title: '架構設計', text: '以 Clean Architecture、DDD（實體、值物件、聚合根、領域事件）與 CQRS 實作完整範例；CQRS 同時有 MediatR 版本，以及自建 handler 搭配 Scrutor decorator 處理記錄與追蹤的版本。' },
      { title: '分散式與訊息', text: '以 MassTransit、Rebus 與 RabbitMQ.Client 實作 direct、fanout、topic、headers 交換器，以及 request/response、重試與 Fault 處理；另涵蓋 NATS、MQTT 與 Redis Cluster。' },
      { title: '雲原生', text: '以 .NET Aspire 編排 MongoDB、MySQL、PostgreSQL、RabbitMQ、NATS 與 Redis；以 Kubernetes 官方 C# client 管理 Deployment 擴縮、滾動重啟與 HPA；熟悉 Docker、Helm。' },
      { title: '可觀測性', text: '以 OpenTelemetry（OTLP）將 traces、logs、metrics 送至 Collector，再分送到 Jaeger、Tempo、Loki、Seq、Elasticsearch 與 Prometheus／Grafana；搭配 Serilog、NLog 與 Sentry。' },
      { title: '品質與交付', text: '以 xUnit 與 NSubstitute 撰寫單元測試，並以 GitHub Actions 自動建置、測試，產出覆蓋率與 JUnit 報告。' },
      { title: '知識分享', text: '撰寫 33 章中英雙語 C# 學習筆記，從開發環境、基礎語法到 LINQ、非同步，以及三層式、Clean Architecture、DDD 與 Vertical Slice 架構比較。' },
    ],
    skillGroupLabels: {
      languages: '語言與框架',
      architecture: '架構與設計',
      cloudNative: '雲原生與 DevOps',
      messaging: '訊息與分散式',
      databases: '資料庫',
      observability: '監控與可觀測性',
      cloudServices: '雲端服務與整合',
      scheduling: '任務排程',
      testing: '測試',
      frontEnd: '前端',
    },
    skillGroups,
    projects: buildProjects({
      ddd: { title: '公告管理系統：DDD + Clean Architecture', description: '以公告的完整生命週期（草稿 → 待審 → 發布 → 封存）示範 DDD 與 Clean Architecture：MediatR 實作 CQRS，領域事件經 MassTransit／RabbitMQ 發布，MongoDB 持久化，FusionCache + Redis 快取，並整合 OpenTelemetry、Serilog、Sentry。' },
      clean: { title: 'Clean Architecture Web API', description: '使用者（註冊、JWT 登入、查詢）與待辦事項的 Web API；MediatR pipeline behavior 處理驗證、記錄與追蹤，EF Core + MySQL，權限式授權與 BCrypt 密碼雜湊。' },
      cqrs: { title: '不依賴 MediatR 的 CQRS', description: '自訂 ICommand／IQuery 抽象與 handler，以 Scrutor 組件掃描註冊，並以 decorator 處理記錄與追蹤等橫切關注點。' },
      aspire: { title: '.NET Aspire 系列', description: '六個 Aspire 範例，涵蓋 MongoDB、MySQL（migration 與 seeding）、PostgreSQL、RabbitMQ、NATS，以及 Scrutor decorator + Redis 快取，皆以 Aspire 編排相依服務。' },
      otel: { title: 'OpenTelemetry 可觀測性平台', description: '以 Docker Compose 建立 OpenTelemetry Collector，將 traces 分送 Jaeger／Tempo，logs 分送 Seq／Loki／Fluent Bit／Elasticsearch，並以 Grafana、Prometheus、cAdvisor 監控。' },
      k8s: { title: 'Kubernetes 管理 API', description: '以 Kubernetes 官方 C# client 列出 namespace 與 pod、讀取 node／pod 指標，並對 Deployment 擴縮、滾動重啟及建立或刪除 HPA。' },
      mq: { title: 'MassTransit + RabbitMQ 訊息模式', description: 'direct、fanout、topic 交換器、request/response，以及遞增重試後由 Fault<T> consumer 處理失敗訊息。' },
      csharp: { title: 'C# 學習筆記（33 章）', description: '中英雙語，從零開始到進階：基礎語法、物件導向、SOLID、LINQ、非同步，以及各種架構的比較。' },
    }),
    experience: [
      {
        key: 'current',
        title: 'Senior Software Development Engineer',
        org: '軟體服務公司（100–500 人，名稱不公開）',
        date: '2024/11 – 至今',
        bullets: [
          '負責將專案從舊框架移轉至 .NET 8，並進行程式重構與 MySQL 查詢、索引優化。',
          '將專案從 .NET 8 升級至 .NET 10。',
          '補齊單元測試，並以 Jaeger 進行效能監控。',
          '協助團隊進行 SQL 優化並提供技術指導。',
          '開發社區點餐系統，使用 Event Source 進行表單設計。',
          '統計報表使用 Event Source 搭配 RabbitMQ 進行消息處理，並將數據上傳至 GCS。',
        ],
        tags: ['.NET 10', '.NET 8', 'MySQL', 'Jaeger', 'RabbitMQ', 'Event Source', 'GCS'],
      },
      {
        key: 'ruipu',
        title: 'Senior Software Development Engineer',
        org: '銳普資訊有限公司',
        date: '2021/04 – 2024/11',
        bullets: [
          '主導事件驅動架構（EDA），串接多個第三方的紀錄資料。',
          '導入 OpenTelemetry，建立分散式追蹤、日誌與指標。',
          '負責第三方 API 串接、會員 VIP 等級與活動機制，以及交易紀錄與報表。',
        ],
        tags: ['Event-Driven Architecture', 'OpenTelemetry', 'PostgreSQL', 'Kubernetes', 'Linux'],
      },
      {
        key: 'fengzhiwu',
        title: 'Lead Software Development Engineer',
        org: '鳳之梧數位科技',
        date: '2020/03 – 2021/04',
        note: '管理9~12人',
        bullets: [
          '導入單元測試框架。',
          '負責會員系統、報表與跨平台會員整合。',
        ],
        tags: ['MSSQL', 'MariaDB'],
      },
      {
        key: 'xinye',
        title: 'Senior Software Development Engineer',
        org: '信業國際有限公司',
        date: '2018/10 – 2020/02',
        bullets: [
          '導入 Redis 快取以減輕 MSSQL 負擔，並以 MongoDB 儲存交易紀錄。',
          '以 Docker Compose 將 Redis、MongoDB 與 Grafana 容器化。',
          '導入 Git 與 Gitea 進行版本控管。',
          '開發遊戲、金流與網路服務（阿里雲、Cloudflare API）的整合層。',
        ],
        tags: ['Redis', 'MSSQL', 'MongoDB', 'Docker Compose', 'Grafana', 'Git / Gitea', 'Vue.js'],
      },
      {
        key: 'yama2',
        title: 'Senior Software Development Engineer',
        org: '亞碼數位科技有限公司',
        date: '2017/06 – 2018/10',
        bullets: [
          '以前後端分離架構進行開發。',
          '開發無縫錢包並進行壓力測試。',
          '整合 WCF 服務。',
        ],
        tags: ['AngularJS', 'WCF'],
      },
      {
        key: 'yuanchuang',
        title: 'Senior Software Development Engineer',
        org: '元創數位科技有限公司',
        date: '2016/03 – 2017/05',
        note: '管理4人以下',
        bullets: [
          '整合 Android 與 iOS（Swift）App 的 WebView，並實作推播。',
          '開發銀行爬蟲程式。',
        ],
        tags: ['Android', 'iOS', 'Swift', 'WebView'],
      },
      {
        key: 'yama1',
        title: 'Junior Software Developer',
        org: '亞碼數位科技有限公司',
        date: '2013/10 – 2016/02',
        bullets: [
          '開發存取款、活動與會員報表功能。',
          '負責傭金與返水結算。',
        ],
        tags: ['TFS', 'jQuery'],
      },
    ],
    education: [
      { key: 'university', title: '私立修平科技大學', org: '資訊網路技術系　大學畢業', date: '2008/09 – 2012/06' },
      { key: 'highSchool', title: '新民高級中學', org: '資訊科　高職畢業', date: '2005/09 – 2008/06' },
    ],
    // Certifications as written in the 104 resume; no years, by Gordon's choice.
    certifications: certifications({
      hardwareC: { title: '丙級電腦硬體裝修技術士', issuer: '勞動部勞動力發展署技能檢定中心' },
      hardwareB: { title: '乙級電腦硬體裝修技術士', issuer: '勞動部勞動力發展署技能檢定中心' },
      scjp: { title: 'SCJP', issuer: 'Sun Microsystems／Oracle' },
      // Listed under "更多資格認證" in the 104 resume, without an issuer.
      sqlServer: { title: 'Microsoft SQL Server 2005', issuer: '' },
    }),
  },
  en: {
    contact,
    headline: 'Senior Software Development Engineer | .NET Back End · Cloud Native',
    title: 'Senior Software Development Engineer',
    target: 'Senior Backend Developer',
    yearsOfExperience: '12+ years (since October 2013)',
    location: 'Taichung, Taiwan',
    summary: [
      'I am Gordon Hung, a Senior Software Development Engineer from Taichung, Taiwan, with more than 12 years of software development experience since 2013. I focus on .NET back-end development and I am looking for a Senior Backend Developer role. I am good at identifying, analysing and solving problems.',
      'At work I have led an event-driven architecture (EDA) that integrates records from multiple third parties, introduced OpenTelemetry for distributed tracing, logs and metrics, migrated projects to .NET 8 and then upgraded them to .NET 10, optimised MySQL queries and indexes and added unit tests. I also worked as a Lead SDE (管理9~12人). I have used SQL Server, MySQL, MariaDB, PostgreSQL, MongoDB, Redis, RabbitMQ and Kubernetes in production work.',
      'I am keen on putting modern software architecture and cloud-native technology into practice, and I learn new technology by building runnable sample projects and sharing them: I maintain more than 40 public ghlearning repositories on GitHub, most of them upgraded to .NET 11 and built and tested with GitHub Actions.',
    ],
    highlights: [
      { title: 'Architecture', text: 'Complete samples of Clean Architecture, DDD (entities, value objects, aggregate roots, domain events) and CQRS, both with MediatR and with hand-written handlers plus Scrutor decorators for logging and tracing.' },
      { title: 'Messaging & distributed systems', text: 'Direct, fanout, topic and headers exchanges, request/response, retries and fault handling with MassTransit, Rebus and RabbitMQ.Client; also NATS, MQTT and Redis Cluster.' },
      { title: 'Cloud native', text: 'Orchestrating MongoDB, MySQL, PostgreSQL, RabbitMQ, NATS and Redis with .NET Aspire; scaling, rolling restarts and HPAs through the official Kubernetes C# client; Docker and Helm.' },
      { title: 'Observability', text: 'OpenTelemetry (OTLP) traces, logs and metrics through a Collector to Jaeger, Tempo, Loki, Seq, Elasticsearch and Prometheus/Grafana, with Serilog, NLog and Sentry.' },
      { title: 'Quality & delivery', text: 'Unit tests with xUnit and NSubstitute; GitHub Actions builds and tests every change and produces coverage and JUnit reports.' },
      { title: 'Knowledge sharing', text: 'A 33-chapter bilingual C# guide, from setting up the environment through LINQ and async to comparing three-layer, Clean Architecture, DDD and Vertical Slice designs.' },
    ],
    skillGroupLabels: {
      languages: 'Languages & frameworks',
      architecture: 'Architecture & design',
      cloudNative: 'Cloud native & DevOps',
      messaging: 'Messaging & distributed',
      databases: 'Databases',
      observability: 'Monitoring & observability',
      cloudServices: 'Cloud services & integration',
      scheduling: 'Scheduling',
      testing: 'Testing',
      frontEnd: 'Front end',
    },
    skillGroups,
    projects: buildProjects({
      ddd: { title: 'Announcements: DDD + Clean Architecture', description: 'The full lifecycle of an announcement (draft → pending → published → archived) built with DDD and Clean Architecture: CQRS with MediatR, domain events over MassTransit/RabbitMQ, MongoDB persistence, FusionCache + Redis, OpenTelemetry, Serilog and Sentry.' },
      clean: { title: 'Clean Architecture Web API', description: 'Users (register, JWT login, query) and todo items; MediatR pipeline behaviors for validation, logging and tracing, EF Core + MySQL, permission-based authorization and BCrypt password hashing.' },
      cqrs: { title: 'CQRS without MediatR', description: 'Custom ICommand/IQuery abstractions and handlers, registered by Scrutor assembly scanning, with decorators for cross-cutting logging and tracing.' },
      aspire: { title: '.NET Aspire series', description: 'Six Aspire samples covering MongoDB, MySQL (migration and seeding), PostgreSQL, RabbitMQ, NATS, and Scrutor decorators with Redis caching, each orchestrating its dependencies with Aspire.' },
      otel: { title: 'OpenTelemetry observability stack', description: 'A Docker Compose stack around the OpenTelemetry Collector: traces to Jaeger/Tempo, logs to Seq/Loki/Fluent Bit/Elasticsearch, monitored with Grafana, Prometheus and cAdvisor.' },
      k8s: { title: 'Kubernetes management API', description: 'Lists namespaces and pods, reads node and pod metrics, scales and restarts deployments, and creates or deletes HPAs with the official Kubernetes C# client.' },
      mq: { title: 'MassTransit + RabbitMQ patterns', description: 'Direct, fanout and topic exchanges, request/response, and incremental retries with a Fault<T> consumer for failed messages.' },
      csharp: { title: 'C# learning notes (33 chapters)', description: 'Bilingual notes from zero to advanced: fundamentals, OOP, SOLID, LINQ, async and a comparison of architecture styles.' },
    }),
    // Company names stay in Chinese, as written in Gordon's 104 resume.
    experience: [
      {
        key: 'current',
        title: 'Senior Software Development Engineer',
        org: 'Software services company (100–500 employees; name withheld)',
        date: 'Nov 2024 – Present',
        bullets: [
          'Migrated projects from a legacy framework to .NET 8, refactored code and optimised MySQL queries and indexes.',
          'Upgraded projects from .NET 8 to .NET 10.',
          'Added unit tests and used Jaeger for performance monitoring.',
          'Helped the team optimise SQL and provided technical guidance.',
          'Built a community food-ordering system, using Event Source for form design.',
          'Statistical reports use Event Source with RabbitMQ for message processing, and the data is uploaded to GCS.',
        ],
        tags: ['.NET 10', '.NET 8', 'MySQL', 'Jaeger', 'RabbitMQ', 'Event Source', 'GCS'],
      },
      {
        key: 'ruipu',
        title: 'Senior Software Development Engineer',
        org: '銳普資訊有限公司',
        date: 'Apr 2021 – Nov 2024',
        bullets: [
          'Led an event-driven architecture (EDA) that integrates records from multiple third parties.',
          'Introduced OpenTelemetry for distributed tracing, logs and metrics.',
          'Built third-party API integrations, member VIP levels and promotions, and transaction records and reports.',
        ],
        tags: ['Event-Driven Architecture', 'OpenTelemetry', 'PostgreSQL', 'Kubernetes', 'Linux'],
      },
      {
        key: 'fengzhiwu',
        title: 'Lead Software Development Engineer',
        org: '鳳之梧數位科技',
        date: 'Mar 2020 – Apr 2021',
        note: '管理9~12人',
        bullets: [
          'Introduced a unit testing framework.',
          'Built the member system, reports and cross-platform member integration.',
        ],
        tags: ['MSSQL', 'MariaDB'],
      },
      {
        key: 'xinye',
        title: 'Senior Software Development Engineer',
        org: '信業國際有限公司',
        date: 'Oct 2018 – Feb 2020',
        bullets: [
          'Introduced Redis caching to reduce the load on MSSQL, and stored transaction records in MongoDB.',
          'Containerised Redis, MongoDB and Grafana with Docker Compose.',
          'Introduced Git and Gitea for version control.',
          'Built the integration layers for games, payments and network services (Alibaba Cloud, Cloudflare API).',
        ],
        tags: ['Redis', 'MSSQL', 'MongoDB', 'Docker Compose', 'Grafana', 'Git / Gitea', 'Vue.js'],
      },
      {
        key: 'yama2',
        title: 'Senior Software Development Engineer',
        org: '亞碼數位科技有限公司',
        date: 'Jun 2017 – Oct 2018',
        bullets: [
          'Developed with a separated front end and back end.',
          'Built a seamless wallet and ran its stress tests.',
          'Integrated WCF services.',
        ],
        tags: ['AngularJS', 'WCF'],
      },
      {
        key: 'yuanchuang',
        title: 'Senior Software Development Engineer',
        org: '元創數位科技有限公司',
        date: 'Mar 2016 – May 2017',
        note: '管理4人以下',
        bullets: [
          'Integrated WebViews and push notifications into Android and iOS (Swift) apps.',
          'Built bank web crawlers.',
        ],
        tags: ['Android', 'iOS', 'Swift', 'WebView'],
      },
      {
        key: 'yama1',
        title: 'Junior Software Developer',
        org: '亞碼數位科技有限公司',
        date: 'Oct 2013 – Feb 2016',
        bullets: [
          'Built deposit and withdrawal, promotion and member report features.',
          'Handled commission and rebate settlement.',
        ],
        tags: ['TFS', 'jQuery'],
      },
    ],
    // School names stay in Chinese, as written in Gordon's 104 resume.
    education: [
      { key: 'university', title: '私立修平科技大學', org: '資訊網路技術系　大學畢業', date: 'Sep 2008 – Jun 2012' },
      { key: 'highSchool', title: '新民高級中學', org: '資訊科　高職畢業', date: 'Sep 2005 – Jun 2008' },
    ],
    // Same wording as the Chinese page, as written in the 104 resume.
    certifications: certifications({
      hardwareC: { title: '丙級電腦硬體裝修技術士', issuer: '勞動部勞動力發展署技能檢定中心' },
      hardwareB: { title: '乙級電腦硬體裝修技術士', issuer: '勞動部勞動力發展署技能檢定中心' },
      scjp: { title: 'SCJP', issuer: 'Sun Microsystems／Oracle' },
      // Listed under "更多資格認證" in the 104 resume, without an issuer.
      sqlServer: { title: 'Microsoft SQL Server 2005', issuer: '' },
    }),
  },
}
