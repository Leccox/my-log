import type { APIContext } from 'astro';
import { getPosts, postUrl, fmtDate } from '../lib/posts';
import { SITE } from '../site.config';

// 모든 글의 원문을 한 파일로 — AI가 인용·요약하기 쉽게 (GEO)
export async function GET({ site }: APIContext) {
  const posts = await getPosts();
  const parts = posts.map((p) => `---
title: ${p.data.title}
url: ${new URL(postUrl(p), site).href}
date: ${fmtDate(p.data.date)}
author: ${SITE.author.name}
tags: ${p.data.tags.join(', ')}
summary: ${p.data.description}
---

${(p.body ?? '').trim()}
`);
  const body = `# ${SITE.title} — All posts\n\n> ${SITE.description}\n\n${parts.join('\n\n')}`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
