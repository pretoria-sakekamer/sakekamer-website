/** Post types and labels that are safe to use in client islands (no astro:content). */
/** Serializable card data, shared by the static cards and the filter island. */
export interface PostCard {
  slug: string;
  title: string;
  date: string;
  dateLabel: string;
  kind: 'artikel' | 'ledekollig';
  pillar?: string;
  excerpt: string;
  image?: string;
  imageAlt?: string;
}

export const kindLabel = { artikel: 'Artikel', ledekollig: 'Ledekollig' } as const;

