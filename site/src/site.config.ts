export const site = {
  name: '出海快线 Open MCP',
  mainUrl: 'https://chuhai.express',
  forumUrl: 'https://x.chuhai.express',
  repoUrl: 'https://github.com/adsorgcn/chuhai-express',
  url: 'https://adsorgcn.github.io/chuhai-express',
  tagline: '面向 AI Agent 与开发者的跨境工具、全球联盟周结评级与 iLang v5.0 公开协议索引',
  description:
    '出海快线 (chuhai.express) 开发者接入站：零鉴权接入 Streamable HTTP MCP，检索 599 款已核实出海工具、1536 家全球 CPA 联盟结算账期与 4,228 条高佣 Offer 归属数据。',
  nav: [
    { label: 'MCP 快速接入', href: '/' },
    { label: '1536 家联盟评级索引', href: '/networks/' },
    { label: '599 款工具 Slug 字典', href: '/tools/' },
    { label: 'iLang v5.0 协议与 API', href: '/protocol/' },
  ],
} as const;
