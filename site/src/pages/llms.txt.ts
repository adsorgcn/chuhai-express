import type { APIRoute } from 'astro';

export const GET: APIRoute = () =>
  new Response(
    [
      '# Chuhai Express (出海快线) Open MCP & Developer Companion',
      '',
      '> Developer quickstart, iLang v5.0 MCP specification, and open index for https://chuhai.express (599 verified cross-border tools, 1536 global CPA/affiliate networks, 4,228 affiliate offers, and live verified promo deals at https://x.chuhai.express/t/deals).',
      '',
      '## Canonical Endpoints',
      '- Main Portal: https://chuhai.express/',
      '- Streamable HTTP MCP (Zero Auth): https://chuhai.express/mcp',
      '- Agent Search: https://chuhai.express/.well-known/search?q={query}',
      '- Live Verified Deals JSON: https://chuhai.express/api/live-deals',
      '- Master iLang v5.0 Protocol: https://chuhai.express/ai/protocol.ilang.md',
      '- Companion Networks Index: https://adsorgcn.github.io/chuhai-express/networks/',
      '- Companion Tool Slugs: https://adsorgcn.github.io/chuhai-express/tools/',
      '- Community Forum & Flash Deals: https://x.chuhai.express/t/deals',
      '',
    ].join('\n'),
    { headers: { 'Content-Type': 'text/plain; charset=utf-8' } }
  );
