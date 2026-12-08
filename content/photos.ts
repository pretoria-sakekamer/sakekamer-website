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
    src: img('https://images.unsplash.com/photo-1573496267526-08a69e46a409', 1200),
    alt: 'Twee sakevroue in gesprek by \'n vergadertafel',
    width: 1200, height: 801,
    by: 'Christina @ wocintechchat.com', byUrl: 'https://unsplash.com/@wocintechchat' + UTM,
    photoUrl: 'https://unsplash.com/photos/4PU-OC8sW98' + UTM,
  },
  jakarandas: {
    src: img('https://images.unsplash.com/photo-1713011640773-4fe7314fac27', 2000),
    alt: "'n Woonstraat vol jakarandas in blom",
    width: 2000, height: 1328,
    by: 'Niel de Villiers', byUrl: 'https://unsplash.com/@speedxo' + UTM,
    photoUrl: 'https://unsplash.com/photos/6uEOhDZyLm0' + UTM,
  },
  funksie: {
    src: img('https://images.unsplash.com/photo-1724866976376-4b217d29a462', 1800),
    alt: 'Sakelui gesels by \'n netwerkfunksie',
    width: 1800, height: 1013,
    by: 'jimylloyd laumain', byUrl: 'https://unsplash.com/@jimylloyd' + UTM,
    photoUrl: 'https://unsplash.com/photos/Tc1mBpMS-zs' + UTM,
  },
  raadsaal: {
    src: img('https://images.unsplash.com/photo-1600405600807-e5e4ef54a96b', 2000),
    alt: 'Die Ou Raadsaal op Kerkplein, Pretoria',
    width: 2000, height: 1500,
    by: 'Kyle-Philip Coulson', byUrl: 'https://unsplash.com/@kp_coulson' + UTM,
    photoUrl: 'https://unsplash.com/photos/DfnJWjK63gQ' + UTM,
  },
} satisfies Record<string, Photo>;

export const unsplashUrl = 'https://unsplash.com/' + UTM;
