# Content to do

Every gold **PLEKHOUER** label on the site is listed here. Each label marks content the Sakekamer still has to supply. The labels stay visible on purpose until the content arrives.

- **To fill a placeholder:** edit the file shown, replacing the `<Placeholder>…</Placeholder>` or `ph('…')` with the real content, and tick it off here.
- **To hide every label at once** (only once this list is clear): set `PUBLIC_SHOW_PLACEHOLDERS=false` in Vercel → Project → Settings → Environment Variables.
- **To find them in the code:** search for `<Placeholder` or `ph('`.

There were 31 placeholders, matching the prototype one for one. Some repeat on the page, so the counts are shown.

---

## Global

| # | Label on site | What is needed | File |
|---|---|---|---|
| G1 | `EN-kopie` | All English copy. This label appears on every `/en/…` page. | `src/layouts/BaseLayout.astro` (banner), `src/i18n/ui.ts` (UI strings) |
| G2 | `pryse` | Event prices for members and for guests. Shown in the booking dialog. | `src/components/islands/GlobalUI.tsx` |
| G3 | `skakel` | Joining URL or membership platform. Shown in the toast after "Sluit aan" or "Gesels". | `src/components/islands/GlobalUI.tsx`, `content/site.ts` → `portalUrl` |

## Home (`/`)

| # | Label on site | What is needed | File |
|---|---|---|---|
| H1 | `Fotograaf / regte` | Credit and usage rights for the Klapperkop photo | `src/components/sections/Hero.astro` |
| H2 | `bevestig beleid` | Confirm the policy "Nie 'n lid nie? Jou eerste vraag is op ons." (Vra die Kamer dialog) | `src/components/islands/AskTheChamber.tsx` |
| H3 | `kwartaal` | Which quarter the report-back figures cover | `src/components/sections/Proof.astro` |
| H4–H6 | `#` (×3) | Quarterly figures: problems solved through Vra die Kamer, referrals between members, spotlights published | `content/community.ts` → `stats` |
| H7 | `bevestig syfers` | Value of one breakfast saving (now R150) and of one spotlight (now R3 500), used by the calculator. Shown on Home and on Lidmaatskap. | `content/membership.ts` → `calculator` |
| H8–H11 | `Lid se naam` (×4) | Real "Wie soek wat" posts with member names | `content/community.ts` → `wanted` |
| H12 | `nr.` | Edition number of the next Koffie-en-Kenmekaar | `src/components/sections/NextEdition.astro` |
| H13 | `naam en onderwerp` | Guest speaker and topic for 18 November | `src/components/sections/NextEdition.astro` |
| H14 | `maand se tema` | Which pillar is the month's theme | `src/components/sections/NextEdition.astro` |
| H15 | `lidprys` | Member price for the breakfast | `src/components/sections/NextEdition.astro` |
| H16 | `volle prys` | Guest price for the breakfast | `src/components/sections/NextEdition.astro` |
| H17 | `portret` (dark) | Portrait of the chairman | `src/components/sections/Voice.astro` |
| H18–H21 | ~~`ledefoto`, `pilaar`, `besigheid`, `Kort ledeverhaal`~~ | Replaced: "Pretoria se stories" now shows three posts from Nuus. Real member stories are written as ledekolligte (see Nuus below). | `src/content/nuus/` |
| H22 | `bevestig aanbod` (dark) | Confirm step iii, "'n direkteur stel jou aan drie lede voor". Shown on Home, Wat jy kry and Lidmaatskap. | `src/components/sections/JoinSteps.astro` |

## Wat jy kry (`/wat-jy-kry`)

| # | Label on site | What is needed | File |
|---|---|---|---|
| W1 | `drywer van die pilaar` (×6) | The board member or member who leads each pillar | `src/components/pages/ValuePage.astro` (consider adding a `driver` field to `content/pillars.ts`) |

## Lidmaatskap (`/lidmaatskap`)

| # | Label on site | What is needed | File |
|---|---|---|---|
| L1 | `finaal?` | Final tier prices. The current prices are the board's proposal (R100 / R375 / R800 / R1 800 / R6 000 per month). | `content/membership.ts` → `tiers` |

## Funksies (`/funksies`)

| # | Label on site | What is needed | File |
|---|---|---|---|
| F1 | `datum` | December date. Also all speakers and dates after 18 November. | `src/components/pages/EventsPage.astro`, `content/events.ts` |
| F2 | `volgende datum` (×3) | Next date for Koffie-en-Kenmekaar, SakeSkool and SakeWêreld | `src/components/pages/EventsPage.astro` (consider a `next` field on `content/events.ts` → `eventFormats`) |

## Ledegids (`/ledegids`)

| # | Label on site | What is needed | File |
|---|---|---|---|
| D1 | (no label) | The Ledegids now lists 93 member businesses from the 2026 member list. Still to do: confirm the sector of the 29 businesses under "Ander" and of the guessed ones, add each member's area and website, and confirm that members agree to be listed. The review spreadsheet `Ledegids_hersiening.xlsx` has a column for each. | `content/directory.ts` |
| D2 | ~~`naam`~~ | Done: real business names replace "Besigheid 1–8". | `content/directory.ts` |
| D3 | (no label) | Websites and logos. 64 website addresses (derived from e-mail domains and opened on 8 December 2026) and 60 logos (taken from those websites, in `public/logos/lede/`). Members without a logo show their initials. Confirm both with the members, and ask the others for a logo. | `content/directory.ts` → `website`, `logo` |
| D4 | `omslagfoto` | Member profiles. Every member in the Ledegids links to `/ledegids/<name>`, but only the demonstration profile exists so far (`/ledegids/voorbeeld-rekenmeesters`). The other links lead to the 404 page until each member's profile is added. | `content/profiles.ts` |

## Nuus (`/nuus`)

| # | Label on site | What is needed | File |
|---|---|---|---|
| N1 | `foto` (×3) | A photo for "Ses pilare, een netwerk", "Vra die Kamer" and "SakeKollig". Add `image:` and `imageAlt:` to the article's frontmatter. | `src/content/nuus/*.md` |
| N2 | (no label) | The first ledekolligte. The "Ledekolligte" filter on /nuus shows "Die eerste ledekolligte kom binnekort." until one exists. Start from `src/content/nuus/_ledekollig-sjabloon.md`. | `src/content/nuus/` |

## Oor ons (`/oor-ons`)

| # | Label on site | What is needed | File |
|---|---|---|---|
| A1 | ~~`portret` (×7)~~ | Done: board and management portraits are in `public/images/span/`. | `content/community.ts` → `team` |
| A2 | `jaarverslag (PDF)` | Annual report | `src/components/pages/AboutPage.astro` |
| A3 | `grondwet en beleid` | Constitution and policies | `src/components/pages/AboutPage.astro` |
| A4 | `PAIA-handleiding` | PAIA manual | `src/components/pages/AboutPage.astro` |

---

## Not shown as a label, but still needed

**Links and integrations.** The forms validate input and have spam protection: a hidden honeypot field and a minimum fill time. Nothing is sent anywhere yet. Everything goes through one function, `submitForm()` in `src/lib/forms.ts`.

- [ ] **Vra die Kamer** → email/CRM, with the 48-hour service promise
- [ ] **Event booking** → events or membership platform (TBC)
- [ ] **Newsletter** → mail platform
- [ ] **Join** ("Sluit aan" / "Gesels") → membership platform or joining URL
- [ ] **Member portal** URL for "Lede-portaal · Teken in" (`content/site.ts` → `portalUrl`)
- [ ] **Renewal** URL
- [ ] **Member profiles** for the Ledegids: one entry per member in `content/profiles.ts`. The fields are typed as `MemberProfile` in `content/types.ts`
- [ ] **Privaatheid / POPIA / PAIA** pages or documents for the footer links

**New copy to review.** The prototype had no wording for these, so the developer wrote it. Please check it, since the rest of the copy is final.

- SakeNetwerk pillar (renamed from SakeKoppel): subtitle "Van handdruk tot kliënt", body "Ons skep netwerkgeleenthede en stel relevante besighede aan mekaar voor, sodat 'n handdruk 'n kliënt kan word. Plus Vra die Kamer, 'n ledegids en verwysings tussen lede." and members-only line "Persoonlike voorstellings, die gids en verwysings". In `content/pillars.ts`.
- SakeKollig pillar (renamed from SakeDigitaal): subtitle "Jou storie, ons platforms", body "Ons help lede om hul stories te vertel deur ons medianetwerke: ledekolligte, sosiale media en die nuusbrief." and "Binnekort: Ledepodsending" (a podcast is a suggestion only; confirm or replace). In `content/pillars.ts`.
- SakeSkool pillar: "Ook praktiese digitale werkswinkels." added to the body, and "Binnekort" is now "Mikro-leer-akademie en KI-gereedskap vir lede" (both moved from SakeDigitaal). In `content/pillars.ts`.
- **The Vrae page (`/vrae`).** It has 20 questions in five categories, in `content/faq.ts`. Four answers are the prototype's final copy and are marked `final: true`. The other 16 are new and need review. Please check these facts in particular:
  - The two policies the answers repeat: a director introduces new members to three members in their first month (H22), and Vra die Kamer is open from the Koppel tier.
  - The booking flow described in "Hoe bespreek ek 'n plek?".
- **The five Nuus articles** in `src/content/nuus/`: "Welkom by die Pretoria Sakekamer se nuwe webwerf", "Ses pilare, een netwerk", "Vra die Kamer: 'n mens, nie 'n stelsel nie", "Koffie-en-Kenmekaar: waar Pretoria se sakelui ontbyt eet" and "SakeKollig: laat ons jou besigheid se storie vertel". They only use facts already on the site. The publish dates (28 November to 8 December 2026) are suggestions.
- Toast after Vra die Kamer: "Dankie! Ons het jou vraag ontvang." / "Binne 48 uur sal die Sakekamer met jou kontak maak."
- Toast after the newsletter sign-up: "Dankie! Jy is ingeteken." / "Die nuusbrief kom elke maand na jou inkassie."
- Form error messages in `src/lib/forms.ts`, for example "Voer asseblief 'n geldige e-posadres in."
- The 404 page: "Hierdie bladsy bestaan nie."
- Alt text for the two photos, and screen-reader-only labels such as "Gaan na inhoud" and "Kieslys"

**Other.**

- [ ] English slugs, if wanted (for example `/en/membership`). Today `/en/` mirrors the Afrikaans slugs.
- [x] Event photo credit: vervang met die Sakekamer se eie funksiefoto's (`public/images/funksies/`)

## Visuele elemente (Desember 2026)

- **Illustrasies** (`public/illustrations/`, eie werk in navy en goud): ses pilaarprente op Wat jy kry, en 'n Pretoria-silhoeët (Voortrekkermonument, Uniegebou, Lukasrand-toring, jakarandas) onderaan elke binneblad se kop.
- **Artikelbuitebladsye** (`public/images/nuus/`): ses-pilare, vra-die-kamer, sakekollig.
- **Nuwe teks om te hersien:** Lidmaatskap "'n Handdruk kan 'n kliënt word." en die Funksies-onderskrif "Koffie-en-Kenmekaar: elke maand 'n gasspreker, 'n pilaar en nuwe kontakte."
- **Unsplash-foto's** (`content/photos.ts`, direk van images.unsplash.com gelaai soos Unsplash vereis, met erkenning aan die fotograaf):
  - Oor ons: Pretoria-panorama met die Uniegebou (Sipho Ndebele), en die Ou Raadsaal op Kerkplein (Kyle-Philip Coulson).
  - Ledegids: jakarandalaan (Niel de Villiers).
  - Vrae: twee sakevroue in 'n vergadering, by die nuwe "Jou vraag nie hier nie? Vra 'n mens."-afdeling (Christina @ wocintechchat.com). Hersien dié teks.
- Ledekolligte moet steeds regte foto's van die lid gebruik, nie voorraadfoto's nie.
- **Regte funksiefoto's** (`public/images/funksies/`): die spreker-foto op Lidmaatskap en by die volgende Koffie-en-Kenmekaar op die tuisblad; die volle saal op Funksies en by die Koffie-en-Kenmekaar-artikel. Die ou voorraadfoto's `event-1.jpg` en `event-2.jpg` is verwyder.

## Ou blog oorgedra (Desember 2026)

- Al 34 artikels van https://www.pretoriasake.co.za/blog is na `src/content/nuus/` oorgedra, met die oorspronklike datum, outeur, teks en buiteblad (`public/images/nuus/argief/`). Die teks is onveranderd.
- Pilare is outomaties toegeken: munisipale en beleidsartikels → SakeStem; ambassades en internasionale vennote → SakeWêreld. Hersien gerus.
- `vercel.json` stuur ou adresse (`/post/<slug>`, `/blog`) permanent na `/nuus` aan, vir wanneer die domein na die nuwe webwerf skuif.
- **Hersien:** verskeie ou artikels (2023–2024) is skerp polities (bv. oor ActionSA en mosies van wantroue), terwyl die nuwe webwerf die Sakekamer as nie-polities beskryf. Besluit of hulle bly, as argief gemerk word, of verwyder word (stel `draft: true`).
