import type { APIContext } from 'astro';
import { getPosts, postUrl, fmtDate } from '../lib/posts';
import { SITE } from '../site.config';

// llms.txt — AI가 사이트를 빠르게 이해하도록 돕는 요약 지도 (GEO)
export async function GET({ site }: APIContext) {
  const posts = await getPosts();
  const abs = (p: string) => new URL(p, site).href;
  const body = `# ${SITE.title}

> ${SITE.description}

Author: ${SITE.author.name} — ${SITE.author.bio}
Language: English

## Pages
- [About](${abs('/allen/about/')}): About the author
- [Full text of all posts](${abs('/llms-full.txt')}): Every post in original markdown
- [RSS](${abs('/allen/rss.xml')})

## Posts
${posts.map((p) => `- [${p.data.title}](${abs(postUrl(p))}) (${fmtDate(p.data.date)}): ${p.data.description}`).join('\n')}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
