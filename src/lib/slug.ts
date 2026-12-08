/** URL slug for a member profile: "Van Dyk & Seuns (Bophepa)" → "van-dyk-en-seuns-bophepa". */
export function slugify(name: string): string {
  return name
    .normalize('NFD').replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/&/g, ' en ')
    .replace(/'/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/** Ledegids profile path for a member (before localisation). */
export const profilePath = (name: string) => `/ledegids/${slugify(name)}`;

/** "https://www.example.co.za/" → "example.co.za" for display. */
export const displayDomain = (url: string) => url.replace(/^https?:\/\//, '').replace(/^www\./, '').replace(/\/$/, '');
