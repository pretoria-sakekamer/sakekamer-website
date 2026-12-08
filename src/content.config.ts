import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Nuus: articles and ledekolligte (member spotlights), one Markdown file each in src/content/nuus/.
 * The file name is the URL: src/content/nuus/my-storie.md → /nuus/my-storie.
 */
const nuus = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/nuus' }),
  schema: z.object({
    title: z.string(),
    /** Publish date, YYYY-MM-DD. Posts are listed newest first. */
    date: z.coerce.date(),
    /** 'artikel' for news and articles, 'ledekollig' for member spotlights. */
    kind: z.enum(['artikel', 'ledekollig']),
    /** Optional pillar the post belongs to. */
    pillar: z.enum(['SakeNetwerk', 'SakeSkool', 'SakeGroei', 'SakeStem', 'SakeWêreld', 'SakeKollig']).optional(),
    /** One or two sentences for the cards and search engines. */
    excerpt: z.string(),
    /** Photo in public/, e.g. /images/funksies/koffie-en-kenmekaar-saal.webp. Without one, the card shows a photo placeholder. */
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    /** Photo credit shown under the photo on the article page, e.g. "Foto: Elize Parker, Rekord". */
    imageCredit: z.string().optional(),
    /** Optional recording in public/, e.g. /klank/onderhoud.mp3. Shows a "listen" banner on the article page. */
    audio: z.string().optional(),
    /** Short description of the recording, shown on the banner. */
    audioLabel: z.string().optional(),
    author: z.string().default('Pretoria Sakekamer'),
    /** Pin to the home page's "Pretoria se stories". The home page shows three posts: pinned first, then newest. */
    featured: z.boolean().default(false),
    /** Drafts are left out of the site. */
    draft: z.boolean().default(false),
  }),
});

export const collections = { nuus };
