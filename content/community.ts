import { ph, type AboutLayer, type Stat, type TeamMember, type WantedAd } from './types';

/** "Wie soek wat" examples. Members will post their own via the member portal. */
export const wanted: WantedAd[] = [
  { kind: 'SOEK', text: "Betroubare boekhouer vir 'n klein vervoerbesigheid in Pretoria-Oos.", who: ph('Lid se naam') },
  { kind: 'BIED', text: 'Gratis uur se advies oor arbeidswetgewing vir nuwe lede.', who: ph('Lid se naam') },
  { kind: 'SOEK', text: 'Verskaffer van verpakking, kleiner bestellings, Centurion.', who: ph('Lid se naam') },
  { kind: 'BIED', text: 'Vergaderlokaal vir 20 mense, een Vrydag per maand, gratis vir lede.', who: ph('Lid se naam') },
];

/** Board and management. Portraits still to come (PLEKHOUER). */
export const team: TeamMember[] = [
  { name: 'Janhendrik Oosthuizen', role: 'Voorsitter · Direksielid', portrait: '/images/span/janhendrik-oosthuizen.webp' },
  { name: 'Marna Bouwer', role: 'Ondervoorsitter · Direksielid', portrait: '/images/span/marna-bouwer.webp' },
  { name: 'Carlo du Plessis', role: 'Direksielid', portrait: '/images/span/carlo-du-plessis.webp' },
  { name: 'Adv. Johan Ebersohn', role: 'Direksielid', portrait: '/images/span/johan-ebersohn.webp' },
  { name: 'Tiaan van Dyk', role: 'Bestuurslid', portrait: '/images/span/tiaan-van-dyk.webp' },
  { name: 'Christo Bester', role: 'Bestuurslid', portrait: '/images/span/christo-bester.webp' },
  { name: 'Brigit Becker', role: 'Administratiewe assistent', portrait: '/images/span/brigit-becker.webp' },
];

export const founders = 'Met dank aan Fergus Ferguson, wat as een van die stigterslede, die Pretoria Sakekamer in 2023 van nuuts af gebou het.';

/** Quarterly report-back figures. Three are PLEKHOUER until the first quarter's numbers are in. */
export const stats: Stat[] = [
  { value: ph('#'), label: 'sakeprobleme opgelos deur Vra die Kamer' },
  { value: ph('#'), label: 'verwysings tussen lede' },
  { value: ph('#'), label: 'ledekolligte gepubliseer' },
  { value: '10', label: 'Koffie-en-Kenmekaars per jaar' },
];

export const aboutLayers: AboutLayer[] = [
  { k: 'Hoekom', v: 'Ons glo in Pretoria — in haar mense, haar moontlikhede en die toekoms wat ons saam bou.' },
  { k: 'Kreet', v: 'Besighede vir Pretoria. Pretoria vir besighede.' },
  { k: 'Visie', v: "'n Stad en 'n sakegemeenskap wat mekaar sterk maak." },
  { k: 'Grense', v: 'Nie-polities. Tweetalig. Inklusief.' },
];

export const chairQuote = {
  quote: "'n Sterk stad gebeur nie vanself nie. Dit word gebou deur mense wat bereid is om hande te vat, moue op te rol, probleme op te los en geleenthede vir mekaar te skep.",
  name: 'Janhendrik Oosthuizen',
  initials: 'JO',
  role: 'Voorsitter, Pretoria Sakekamer',
};
