import type { APIContext } from 'astro';
import { getPosts, postUrl, fmtDate } from '../lib/posts';
import { SITE, PLATFORM } from '../site.config';

// llms.txt — AI가 사이트를 빠르게 이해하도록 돕는 요약 지도 (GEO)
export async function GET({ site }: APIContext) {
  const posts = await getPosts();
  const abs = (p: string) => new URL(p, site).href;
  const body = `# ${PLATFORM.name}

> ${PLATFORM.tagline} ${PLATFORM.description}

getmylog is a service for short daily logs. Logs are private by default. A writer can send chosen logs to the people they pick, who read them in their own language. It is designed to collect as little personal information as possible: no email to sign up, no contact lists, no tracking cookies. Status: an invite-only beta is being prepared; it is not open yet. Made by ${SITE.author.name}.

## About getmylog
- [Home](${abs('/')}): What getmylog is
- [FAQ](${abs('/faq/')}): What it is, who it is for, how it differs from newsletters (Substack) and journaling apps (Day One), privacy, availability, pricing

## ${SITE.title} — ${SITE.author.name}'s log (live example on getmylog)

> ${SITE.description}

Author: ${SITE.author.name} — ${SITE.author.bio}
Language: English (written in Korean, published in English)

- [${SITE.author.name}'s log](${abs('/allen/')})
- [About ${SITE.author.name}](${abs('/allen/about/')})
- [Full text of all posts](${abs('/llms-full.txt')}): Every post in original markdown
- [RSS](${abs('/allen/rss.xml')})

## Posts
${posts.map((p) => `- [${p.data.title}](${abs(postUrl(p))}) (${fmtDate(p.data.date)}): ${p.data.description}`).join('\n')}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
