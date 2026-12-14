<p align="center">
  <a href="https://chuhai.express">
    <img src="./assets/hero-banner.svg" alt="Chuhai Express 出海快线 Open MCP & Cross-Border Intelligence Index" width="100%" />
  </a>
</p>

<p align="center">
  <a href="https://chuhai.express"><img src="https://img.shields.io/badge/Official_Portal-chuhai.express-111827?style=for-the-badge&logo=cloudflare&logoColor=d8ff52" alt="Official Portal" /></a>
  <a href="https://chuhai.express/mcp"><img src="https://img.shields.io/badge/Streamable_HTTP_MCP-Zero_Auth-065f46?style=for-the-badge" alt="MCP Endpoint" /></a>
  <a href="https://adsorgcn.github.io/chuhai-express/"><img src="https://img.shields.io/badge/Developer_Docs-GitHub_Pages-1e293b?style=for-the-badge&logo=github" alt="Developer Docs" /></a>
  <a href="https://x.chuhai.express"><img src="https://img.shields.io/badge/Community_Forum-x.chuhai.express-be123c?style=for-the-badge" alt="Community Forum" /></a>
</p>

# Chuhai Express (出海快线) · Open MCP & Agent Intelligence Kit

本仓库是 **[出海快线主站 (chuhai.express)](https://chuhai.express)** 的开发者接入文档、公开数据索引与 `::ILANG::v5.0` 原生 MCP 协议包，配套在线开发者文档站位于 **[adsorgcn.github.io/chuhai-express](https://adsorgcn.github.io/chuhai-express/)**。

主站面向跨境建站、独立开发 SaaS、海外广告买量与联盟营销从业者，提供 **零鉴权、公开只读** 的工具选型、全球查 Offer 归属与联盟发款评级检索服务：

- **主站工具与选品工作台**：[https://chuhai.express](https://chuhai.express)
- **全球 4,228 条高佣 Offer 归属反查台**：[https://chuhai.express/offers/](https://chuhai.express/offers/)
- **全球 1536 家 CPA 与联盟网络周结评级库**：[https://chuhai.express/offers/networks/](https://chuhai.express/offers/networks/)
- **每日核实优惠码与便宜 VPS 雷达**：[https://chuhai.express/deals/](https://chuhai.express/deals/)
- **出海快线交易广场与即时优惠论坛**：[https://x.chuhai.express](https://x.chuhai.express) （[即时优惠专区](https://x.chuhai.express/t/deals) / [交易广场与联盟晒单](https://x.chuhai.express/t/market)）

---

## 1. 一行命令接入公开只读 MCP（免 API Key）

`chuhai.express` 原生部署了符合 Streamable HTTP 标准与 `::ILANG::v5.0` 规范的远端 MCP 服务端点 `https://chuhai.express/mcp`，任何支持远程 HTTP MCP 的编程助手与自主 Agent 均可免密钥直连。

### Claude Code 一键挂载

```bash
claude mcp add --transport http chuhai-express https://chuhai.express/mcp
```

### Cursor / Windsurf / Antigravity / Claude Desktop (`mcp_config.json`)

```json
{
  "mcpServers": {
    "chuhai-express": {
      "type": "http",
      "url": "https://chuhai.express/mcp"
    }
  }
}
```

### 终端 cURL 直接调用 Agent Search 与实时优惠接口

```bash
# 秒级检索工具、分类与联盟网络（返回结构化 Markdown）
curl -s "https://chuhai.express/.well-known/search?q=PartnerStack"

# 拉取每日核实的海外 VPS 与域名实时优惠线报 JSON
curl -s "https://chuhai.express/api/live-deals?limit=10"

# 跨网实时反查在跑 CPA Offer 归属哪家联盟网
curl -s "https://chuhai.express/api/offer-radar?q=VPN"
```

---

## 2. MCP 内置七大只读工具清单

| 工具名 (`tool`) | 用途说明 | 对应主站与开放接口 |
| :--- | :--- | :--- |
| `search_catalog` | 按关键词、分类或类型检索 599 款出海工具、10 套工具栈与实操教程，支持 `format="ilang"` | [`/api/catalog`](https://chuhai.express/api/catalog) |
| `get_entry` | 按 `kind` 与 `slug` 读取单条工具、分类矩阵、工具栈或实操攻略详情与核实日期 | [`/tools/`](https://chuhai.express/tools/) |
| `list_categories` | 读取 11 大跨境工具分类、收录规模与选型避坑准则 | [`/api/categories`](https://chuhai.express/api/categories) |
| `search_affiliate_offers` | 在 4,228 条已核实 SaaS、独立站与全球 CPA 项目中筛选佣金比例、终身分成与 Google Ads 竞价规则 | [`/offers/`](https://chuhai.express/offers/) |
| `lookup_affiliate_networks` | 查询 1536 家全球联盟网络的起付门槛、周结日结账期、USDT 与 PayPal 打款方式及论坛口碑 | [`/offers/networks/`](https://chuhai.express/offers/networks/) |
| `get_practitioner_stack` | 读取按真实跨境业务打包的 10 套工具栈组合（高佣买量、免公司 MoR 收款、多号防关联等） | [`/lists/`](https://chuhai.express/lists/) |
| `compile_ilang_blueprint` | 按指定跨境业务场景动态编译零语法报错的 `::ILANG::v5.0` 选型与风控执行协议 | [`/api/blueprint`](https://chuhai.express/api/blueprint) |

---

## 3. 十一大跨境工具分类索引（共 599 款已核实工具）

完整交互筛选与对比请访问主站 **[出海快线分类总览](https://chuhai.express/categories/)** 或伴生开发者索引页 **[599 款工具 Slug 字典](https://adsorgcn.github.io/chuhai-express/tools/)**。

| 分类名称 | 分类 ID | 收录数量 | 选型定位 | 主站直达 |
| :--- | :--- | :--- | :--- | :--- |
| **联盟营销平台** | `affiliate` | 56 款 | 寻找海外高佣合作项目，管理推广链接与循环分成。 | [直达分类选型](https://chuhai.express/categories/affiliate/) |
| **流量平台** | `traffic` | 53 款 | 除了谷歌和脸书，跑海外买量真正天天在投的成人站、弹窗 Push、原生信息流与域名直跳流量源都在这。 | [直达分类选型](https://chuhai.express/categories/traffic/) |
| **返利网** | `cashback` | 58 款 | 覆盖美、英、加、德、法、西、意、荷、北欧、日本、澳洲、东南亚、巴西等 58 家各国返利网与实时比价工具。 | [直达分类选型](https://chuhai.express/categories/cashback/) |
| **AI工具** | `ai` | 58 款 | 精选大模型接口、AI 编程、多语种音视频与工作流编排工具。 | [直达分类选型](https://chuhai.express/categories/ai/) |
| **投放和追踪** | `ads` | 52 款 | 打通海外搜索与社媒买量渠道、点击追踪器及爆款素材情报。 | [直达分类选型](https://chuhai.express/categories/ads/) |
| **素材和效率** | `creative` | 53 款 | 搞定落地页设计、短视频剪辑、批量抠图压缩与跨时区协作。 | [直达分类选型](https://chuhai.express/categories/creative/) |
| **建站与服务器** | `web` | 53 款 | 平价买海外域名、选高性价比国外 VPS 或直接免运维托管上线独立站。 | [直达分类选型](https://chuhai.express/categories/web/) |
| **虚拟卡和收款** | `payments` | 58 款 | 按你跑的真实行业选收款通道：从普通 SaaS 免公司收单，到成人、AI 伴侣、黑五保健品、博彩、加密收银台和买量虚拟卡一次配齐。 | [直达分类选型](https://chuhai.express/categories/payments/) |
| **SEO和数据** | `seo` | 55 款 | 挖掘海外飙升关键词、反查竞品流量外链并监控站内转化行为。 | [直达分类选型](https://chuhai.express/categories/seo/) |
| **接码和海外号** | `numbers` | 50 款 | 配置长期海外实体 eSIM 保号、云商务总机、事务邮件与客服框。 | [直达分类选型](https://chuhai.express/categories/numbers/) |
| **指纹浏览器** | `privacy` | 53 款 | 通过反检测指纹隔离与干净海外住宅代理保护多账号矩阵安全。 | [直达分类选型](https://chuhai.express/categories/privacy/) |

---

## 4. 最新跨境实操与算账攻略

- **[没公司零港卡，个人身份证过跨境收款真账](https://chuhai.express/guides/personal-id-crossborder-payout/)**（收款过审 · 更新于 `2026-12-14`）：无公司无港卡，用大陆身份证走 MoR 通道，3.9%加0.5美元费率，半天出审核结果，先跑2.99美元小单验通再放量。
- **[花1毛美金让AI判词生死，英文站词根挖需求真账](https://chuhai.express/guides/seo-keyword-root-mining/)**（词根判词 · 更新于 `2026-12-14`）：词根配 Trends 相关查询与下拉词，一个下午出 137 个候选，按量接口判一个词约 0.002 美元，排名见效 3 到 6 个月，先砍掉九成废词再动笔。
- **[从一个问题开始，搭起你的英文内容站](https://chuhai.express/guides/english-content-site/)**（建站起步 · 更新于 `2026-12-14`）：选定读者、搭好页面、发布第一篇实用内容，再接上搜索数据。
- **[第一次投 Google Ads，先把这四件事准备好](https://chuhai.express/guides/google-ads-first-campaign/)**（增长准备 · 更新于 `2026-12-14`）：用一页投放计划串起关键词、落地页、转化记录和预算。
- **[把一份资料，做成能发布的英文内容](https://chuhai.express/guides/ai-content-workflow/)**（AI 工作流 · 更新于 `2026-12-14`）：从资料卡到初稿、核对与配图，把每次创作整理成可重复的步骤。

更多实战指南与配套 `::ILANG::v5.0` 一键执行工程书见 **[主站实操教程频道](https://chuhai.express/guides/)**。

---

## 5. 仓库目录结构与开放协议资产

- [`protocol/chuhai-express.ilang.md`](./protocol/chuhai-express.ilang.md)：官方 `::ILANG::v5.0` 跨境选型、MoR 收单决策与防封路由主协议（与线上 [`https://chuhai.express/ai/protocol.ilang.md`](https://chuhai.express/ai/protocol.ilang.md) 同步）。
- [`data/categories.json`](./data/categories.json)：11 大出海工具分类标识与主站规范链接。
- [`data/tools-index.json`](./data/tools-index.json)：599 款已核实出海工具的 Slug、分类、计费模式与主站详情页映射表。
- [`data/networks-index.json`](./data/networks-index.json)：1536 家全球 CPA 与联盟网络的结算周期、起付金额、加密货币打款支持度与主站评级页索引。
- [`site/`](./site/)：基于 Astro 7 与 Tailwind CSS v4 构建的 GitHub Pages 开发者伴生文档站源码（部署于 [`https://adsorgcn.github.io/chuhai-express/`](https://adsorgcn.github.io/chuhai-express/)）。

## 6. 公开服务发现端点（Agent-Ready）

- **OpenAPI 3.1 规范**：[`https://chuhai.express/openapi.json`](https://chuhai.express/openapi.json)
- **RFC 9727 API Catalog**：[`https://chuhai.express/.well-known/api-catalog`](https://chuhai.express/.well-known/api-catalog)
- **MCP Server Card**：[`https://chuhai.express/.well-known/mcp/server-card.json`](https://chuhai.express/.well-known/mcp/server-card.json)
- **A2A Agent Card**：[`https://chuhai.express/.well-known/agent-card.json`](https://chuhai.express/.well-known/agent-card.json)
- **LLMs 索引与全文**：[`https://chuhai.express/llms.txt`](https://chuhai.express/llms.txt) / [`https://chuhai.express/llms-full.txt`](https://chuhai.express/llms-full.txt)

## License

代码与文档索引采用 [MIT License](./LICENSE) 开源（Copyright (c) 2026 Eastsoft Inc.）。线上完整工具核验库、实时查 Offer 工作台与每日优惠雷达请访问 **[chuhai.express](https://chuhai.express)**。
