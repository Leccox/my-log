import { getCollection, type CollectionEntry } from 'astro:content';
import { AUTHOR_BASE } from '../site.config';

export type Post = CollectionEntry<'posts'>;

export async function getPosts(): Promise<Post[]> {
  const all = await getCollection('posts', ({ data }) => !data.draft);
  return all.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export function postUrl(post: Post) {
  return `${AUTHOR_BASE}/${post.id}/`;
}

export function readingMinutes(body = '') {
  // 영어 기준 분당 약 220단어
  const words = body.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

export function fmtDate(d: Date) {
  return d.toLocaleDateString('en-US', {
    year: 'numeric', month: 'short', day: 'numeric', timeZone: 'Asia/Seoul',
  });
}

export function isoDate(d: Date) {
  return d.toISOString();
}

export function tagSlug(tag: string) {
  return tag.trim().toLowerCase().replace(/\s+/g, '-');
}

export async function getAllTags() {
  const posts = await getPosts();
  const map = new Map<string, { name: string; count: number }>();
  for (const p of posts) for (const t of p.data.tags) {
    const k = tagSlug(t);
    const cur = map.get(k);
    map.set(k, { name: cur?.name ?? t, count: (cur?.count ?? 0) + 1 });
  }
  return [...map.entries()]
    .map(([slug, v]) => ({ slug, ...v }))
    .sort((a, b) => b.count - a.count);
}
