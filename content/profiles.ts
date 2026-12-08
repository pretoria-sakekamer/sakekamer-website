import type { MemberProfile } from './types';

/**
 * Ledegids profile pages, one per member, at /ledegids/<slug of the name>.
 * The Ledegids links every member to their profile; until a profile exists here, that link leads to a 404.
 *
 * The one profile below is a DEMONSTRATION with a made-up business. It shows which information a profile
 * can hold. It carries `example: true`, so it shows a banner and is kept out of search engines.
 */
export const profiles: MemberProfile[] = [
  {
    example: true,
    name: 'Voorbeeld Rekenmeesters',
    sector: 'Finansies',
    tagline: 'Boekhouding, belasting en salarisse vir klein en groeiende besighede in Pretoria.',
    about: [
      "Ons is 'n familiepraktyk in Centurion wat sedert 2009 klein en groeiende besighede help om hul syfers op datum en hul belasting in orde te hou.",
      'Ons glo dat jou rekenmeester jou besigheid moet verstaan, nie net jou boeke nie. Daarom werk elke kliënt met een vaste kontakpersoon.',
    ],
    services: ['Maandelikse boekhouding', 'Belastingopgawes vir maatskappye en individue', 'BTW en LBS', 'Salarisadministrasie', 'Jaarstate', 'Begrotings en kontantvloei'],
    memberOffer: "Sakekamer-lede kry 'n gratis eerste konsultasie en 10% afslag op die eerste drie maande se boekhouding.",
    area: 'Centurion',
    address: 'Voorbeeldstraat 1, Centurion, 0157',
    memberSince: '2024',
    tier: 'Groei',
    contact: { person: 'Anna Voorbeeld', role: 'Besturende vennoot', phone: '012 000 0000', email: 'anna@example.com' },
    website: 'https://www.example.com/',
    social: [
      { label: 'LinkedIn', href: 'https://www.linkedin.com/' },
      { label: 'Facebook', href: 'https://www.facebook.com/' },
    ],
    wanted: [
      { kind: 'BIED', text: "Gratis BTW-gesondheidstoets vir besighede wat pas geregistreer het." },
      { kind: 'SOEK', text: "'n IT-maatskappy vir rugsteun en kuberveiligheid van ons kantoor." },
    ],
  },
];
