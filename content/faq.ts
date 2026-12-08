import type { FaqCategory } from './types';

/**
 * The Vrae (FAQ) page, /vrae. Twenty questions in five categories.
 *
 * Four answers come word for word from the prototype's "Vrae wat lede vra"
 * (marked `final`). The rest is new copy for the Sakekamer to review; see CONTENT_TODO.md.
 */
export const faqCategories: FaqCategory[] = [
  {
    id: 'lidmaatskap',
    title: 'Lidmaatskap',
    items: [
      { q: 'Wie kan lid word van die Pretoria Sakekamer?', a: "Elke besigheid in Pretoria, van eenmansake tot korporatiewe maatskappye. NPO's en individue kan op die Gemeenskap-vlak aansluit." },
      { q: 'Hoeveel kos lidmaatskap?', a: 'Daar is vyf vlakke, van R100 tot R6 000 per maand. Op die Lidmaatskap-bladsy sien jy presies wat elke vlak insluit.' },
      { q: 'Watter vlak pas by my besigheid?', a: 'Kies volgens wat jy wil bereik. Koppel is vir klein besighede wat wil netwerk en leer, Groei voeg mentorskap en werkswinkels by, en Vennoot en Hoofvennoot is vir gevestigde en korporatiewe besighede. Die sakrekenaar op die Lidmaatskap-bladsy wys wat lidmaatskap vir jou werd is.' },
      { q: 'Hoe betaal ek?', a: 'Per debietorder, EFT of jaarliks vooruit met 10% afslag.', final: true },
    ],
  },
  {
    id: 'aansluit',
    title: 'Aansluit',
    items: [
      { q: 'Mag ek eers as gas kom?', a: 'Ja. Nie-lede is welkom by die Koffie-en-Kenmekaar, twee keer as gas, teen die volle prys.', final: true },
      { q: 'Hoe sluit ek aan?', a: "Kom kuier eers as gas by 'n Koffie-en-Kenmekaar. Kies dan jou vlak op die Lidmaatskap-bladsy en sluit aan, maandeliks of jaarliks." },
      { q: 'Wat gebeur nadat ek aangesluit het?', a: "Binne jou eerste maand stel 'n direkteur jou aan drie lede voor. Jy kry ook toegang tot die ledegids en, vanaf die Koppel-vlak, tot Vra die Kamer." },
    ],
  },
  {
    id: 'funksies',
    title: 'Funksies',
    items: [
      { q: 'Wat is die Koffie-en-Kenmekaar?', a: "'n Maandelikse ontbyt met 'n gasspreker by die Centurion Gholfklub, om 08:00. Elke maand fokus op een pilaar, en daar is tyd vir Wie soek wat en om ander lede te ontmoet." },
      { q: 'Wat kos die ontbyt?', a: 'Lede betaal die lidprys en gaste die volle prys. Die pryse vir elke funksie staan by die bespreking.' },
      { q: 'Watter ander funksies is daar?', a: 'SakeSkool-werkswinkels, praktiese sessies deur lede en vennote, en SakeWêreld-aande saam met ambassades en bilaterale sakekamers.' },
      { q: "Hoe bespreek ek 'n plek?", a: "Kies die funksie op die Funksies-bladsy en klik op Bespreek. Vul jou besonderhede in en ons bevestig jou plek." },
    ],
  },
  {
    id: 'netwerk',
    title: 'Netwerk en dienste',
    items: [
      { q: 'Wat is Vra die Kamer?', a: "Bring jou sakeprobleem of -navraag. Binne 48 uur sal die Sakekamer met jou kontak maak. 'n Mens, nie 'n stelsel nie." },
      { q: 'Hoe help die Sakekamer my om nuwe kliënte te kry?', a: "Deur SakeNetwerk skep ons netwerkgeleenthede en stel ons relevante besighede aan mekaar voor, sodat 'n handdruk 'n kliënt kan word. Lede verwys ook werk na mekaar." },
      { q: 'Wat is die Ledegids en Wie soek wat?', a: 'Die Ledegids is \'n soekbare lys van lede, volgens sektor en gebied. Wie soek wat is \'n bord waar lede plaas wat hulle soek of bied. Albei is vanaf die Koppel-vlak beskikbaar.' },
      { q: "Hoe kry ek 'n ledekollig?", a: "Deur SakeKollig help ons lede om hul stories te vertel op ons medianetwerke. Lede op die Groei-vlak en hoër kry 'n jaarlikse ledekollig." },
      { q: "Kan ek 'n mentor kry?", a: 'Ja. Deur SakeGroei help ervare lede nuwe en groeiende besighede, een-tot-een. Mentorskap is ingesluit vanaf die Groei-vlak.' },
    ],
  },
  {
    id: 'oor',
    title: 'Oor die Sakekamer',
    items: [
      { q: 'Is die Sakekamer polities?', a: 'Nee. Ons is onafhanklik en nie-polities. Ons neem die sakegemeenskap se ervaring, met feite en voorstelle, na die stad.', final: true },
      { q: 'Is die Sakekamer net vir Afrikaanse besighede?', a: "Ons is tweetalig met 'n Afrikaanse hart, en oop vir elke besigheid in Pretoria.", final: true },
      { q: 'Wie bestuur die Sakekamer?', a: "'n Direksie en bestuur van sakelui uit Pretoria. Die Sakekamer is in 2023 gestig. Op die Oor ons-bladsy ontmoet jy die span." },
      { q: 'Hoe kontak ek die Sakekamer?', a: 'Bel ons by 063 952 1341 of e-pos admin@pretoriasake.co.za.' },
    ],
  },
];

export const faqCount = faqCategories.reduce((n, c) => n + c.items.length, 0);
