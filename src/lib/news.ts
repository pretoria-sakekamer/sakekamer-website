import { getCollection, type CollectionEntry } from 'astro:content';
import type { PostCard } from './news-shared';
export { kindLabel, type PostCard } from './news-shared';

export type Post = CollectionEntry<'nuus'>;

const dateFmt = new Intl.DateTimeFormat('af-ZA', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
export const formatDate = (d: Date) => dateFmt.format(d);

/** Published posts, newest first. */
export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection('nuus', p => !p.data.draft);
  return posts.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

/** Three posts for the home page: pinned (featured) first, then the newest. */
export async function getHomePosts(n = 3): Promise<Post[]> {
  const posts = await getPosts();
  return [...posts.filter(p => p.data.featured), ...posts.filter(p => !p.data.featured)].slice(0, n);
}

export function toCard(p: Post): PostCard {
  const d = p.data;
  return {
    slug: p.id, title: d.title, date: d.date.toISOString().slice(0, 10), dateLabel: formatDate(d.date),
    kind: d.kind, pillar: d.pillar, excerpt: d.excerpt, image: d.image, imageAlt: d.imageAlt,
  };
}
