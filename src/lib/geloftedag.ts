/**
 * Shared bits for the Geloftedag landing page (/geloftedag), used by the page, its form island
 * and the serverless function at /api/geloftedag.
 */
import { contact } from '@content/site';

/** The five benefits from the Geloftedag-program advertisement. */
export const geloftedagBenefits = [
  'Netwerk met ander sake-eienaars en\u00a0\u2011leiers',
  'Besigheidsondersteuning waar jy dit die nodigste het',
  'Toegang tot plaaslike en internasionale geleenthede',
  "'n Konstruktiewe stem vir besighede",
  'Sigbaarheid vir jou besigheid',
];

const INTRO = "Goeiedag!\n\nEk het die Pretoria Sakekamer se advertensie in die Geloftedag-program gesien en stel belang om lid te word.\n\nKontak my asseblief.";

/** WhatsApp already shows the sender's number, so it asks for name, business and e-mail. */
const WHATSAPP_TEXT = INTRO + "\nNaam:\nBesigheid:\nE-pos:";
/** E-mail already shows the sender's address, so it asks for name, business and cellphone. */
const EMAIL_TEXT = INTRO + "\nNaam:\nBesigheid:\nSelfoon:";

/** 063 952 1341 → 27639521341 for wa.me links. */
const waNumber = '27' + contact.phone.replace(/\D/g, '').replace(/^0/, '');

export const whatsappHref = `https://wa.me/${waNumber}?text=${encodeURIComponent(WHATSAPP_TEXT)}`;
export const emailHref =
  `mailto:${contact.email}?subject=${encodeURIComponent('Belangstelling in lidmaatskap (Geloftedag)')}&body=${encodeURIComponent(EMAIL_TEXT)}`;
