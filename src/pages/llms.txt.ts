import type { APIContext } from 'astro';
import { getPosts, postUrl, fmtDate } from '../lib/posts';
import { SITE } from '../site.config';

// llms.txt — AI가 사이트를 빠르게 이해하도록 돕는 요약 지도 (GEO)
export async function GET({ site }: APIContext) {
  const posts = await getPosts();
  const abs = (p: string) => new URL(p, site).href;
  const body = `# ${SITE.title}

> ${SITE.description}

작성자: ${SITE.author.name} — ${SITE.author.bio}
언어: 한국어

## 페이지
- [About](${abs('/about/')}): 작성자 소개
- [전체 글 본문](${abs('/llms-full.txt')}): 모든 글의 원문 마크다운
- [RSS](${abs('/rss.xml')})

## 글
${posts.map((p) => `- [${p.data.title}](${abs(postUrl(p))}) (${fmtDate(p.data.date)}): ${p.data.description}`).join('\n')}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
