import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'posts'>;

export async function getPosts(): Promise<Post[]> {
  const all = await getCollection('posts', ({ data }) => !data.draft);
  return all.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export function postUrl(post: Post) {
  return `/posts/${post.id}/`;
}

export function readingMinutes(body = '') {
  // 한국어 기준 분당 약 500자
  const chars = body.replace(/\s+/g, '').length;
  return Math.max(1, Math.round(chars / 500));
}

export function fmtDate(d: Date) {
  return d.toLocaleDateString('ko-KR', {
    year: 'numeric', month: '2-digit', day: '2-digit', timeZone: 'Asia/Seoul',
  }).replace(/\.\s?/g, '.').replace(/\.$/, '');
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
