/** Unsplash photos (hotlinked from images.unsplash.com, as the Unsplash API guidelines require). Each needs a credit. */
export interface Photo { src: string; alt: string; width: number; height: number; by: string; byUrl: string; photoUrl: string }

const UTM = '?utm_source=pretoria_sakekamer&utm_medium=referral';
const img = (base: string, w: number) => `${base}?auto=format&fit=crop&w=${w}&q=80`;

export const photos = {
  pretoria: {
    src: img('https://images.unsplash.com/photo-1638684845952-71a63f1df5e8', 2000),
    alt: 'Pretoria gesien van \'n heuwel, met die Uniegebou op die rant',
    width: 2000, height: 1442,
    by: 'Sipho Ndebele', byUrl: 'https://unsplash.com/@siphokandebele' + UTM,
    photoUrl: 'https://unsplash.com/photos/TkGpiWwcDk8' + UTM,
  },
  gesprek: {
    src: img('https://images.unsplash.com/photo-1573497491208-6b1acb260507', 1200),
    alt: 'Twee sakevroue in gesprek by \'n tafel',
    width: 1200, height: 800,
    by: 'Christina @ wocintechchat.com', byUrl: 'https://unsplash.com/@wocintechchat' + UTM,
    photoUrl: 'https://unsplash.com/photos/LQ1t-8Ms5PY' + UTM,
  },
} satisfies Record<string, Photo>;

export const unsplashUrl = 'https://unsplash.com/' + UTM;
