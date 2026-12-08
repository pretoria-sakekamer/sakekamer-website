import type { FaqCategory } from './types';

/**
 * The Vrae (FAQ) page, /vrae. Questions in five categories.
 *
 * Four answers come word for word from the prototype's "Vrae wat lede vra"
 * (marked `final`). The rest is new copy for the Sakekamer to review; see CONTENT_TODO.md.
 */
export const faqCategories: FaqCategory[] = [
  {
    id: 'lidmaatskap',
    title: 'Lidmaatskap',
    items: [
      { q: 'Wie kan lid word van die Pretoria Sakekamer?', a: "Elke besigheid in Pretoria, van eenmansake tot korporatiewe maatskappye. Ook NPO's en individue is welkom." },
      { q: 'Hoe betaal ek?', a: 'Per debietorder of EFT. Kontak ons gerus vir die besonderhede.' },
    ],
  },
  {
    id: 'aansluit',
    title: 'Aansluit',
    items: [
      { q: 'Mag ek eers as gas kom?', a: 'Ja. Nie-lede is welkom by die Koffie-en-Kenmekaar, twee keer as gas, teen die volle prys.', final: true },
      { q: 'Hoe sluit ek aan?', a: "Kom kuier eers as gas by 'n Koffie-en-Kenmekaar. Bel of e-pos ons dan, en ons help jou om aan te sluit." },
      { q: 'Wat gebeur nadat ek aangesluit het?', a: "Binne jou eerste maand stel 'n direkteur jou aan drie lede voor. Daarna ontmoet jy elke maand nuwe kontakte by die Koffie-en-Kenmekaar." },
    ],
  },
  {
    id: 'funksies',
    title: 'Funksies',
    items: [
      { q: 'Wat is die Koffie-en-Kenmekaar?', a: "'n Maandelikse ontbyt met 'n gasspreker by die Centurion Gholfklub, om 08:00. Elke maand fokus op een pilaar, en daar is tyd om ander lede te ontmoet." },
      { q: 'Wat kos die ontbyt?', a: 'Lede betaal die lidprys en gaste die volle prys. Die pryse vir elke funksie staan by die bespreking.' },
      { q: 'Watter ander funksies is daar?', a: 'SakeSkool-werkswinkels, praktiese sessies deur lede en vennote, en SakeWêreld-aande saam met ambassades en bilaterale sakekamers.' },
      { q: "Hoe bespreek ek 'n plek?", a: "Bel of e-pos ons, en ons bevestig jou plek. Ons 2027-datums word binnekort aangekondig." },
    ],
  },
  {
    id: 'netwerk',
    title: 'Netwerk en dienste',
    items: [
      { q: 'Hoe help die Sakekamer my om nuwe kliënte te kry?', a: "Deur SakeNetwerk skep ons netwerkgeleenthede en stel ons relevante besighede aan mekaar voor, sodat 'n handdruk 'n kliënt kan word. Lede verwys ook werk na mekaar." },
      { q: "Hoe kry ek 'n ledekollig?", a: "Deur SakeKollig help ons lede om hul stories te vertel op ons medianetwerke. Kontak ons as jy jou storie wil deel." },
      { q: "Kan ek 'n mentor kry?", a: 'Ja. Deur SakeGroei help ervare lede nuwe en groeiende besighede, een-tot-een. Kontak ons vir meer besonderhede.' },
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
