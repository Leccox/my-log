import type { APIContext } from 'astro';

// 검색엔진과 AI 검색(ChatGPT·Perplexity·Claude·Gemini 등) 모두에 공개
export function GET({ site }: APIContext) {
  const body = `User-agent: *
Allow: /
Disallow: /admin/

# Naver
User-agent: Yeti
Allow: /

# AI search and answer engines
User-agent: GPTBot
Allow: /
User-agent: OAI-SearchBot
Allow: /
User-agent: ChatGPT-User
Allow: /
User-agent: ClaudeBot
Allow: /
User-agent: Claude-SearchBot
Allow: /
User-agent: PerplexityBot
Allow: /
User-agent: Google-Extended
Allow: /

Sitemap: ${new URL('/sitemap-index.xml', site).href}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
