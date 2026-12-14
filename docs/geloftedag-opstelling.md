# Geloftedag-bladsy: opstelling van Resend en Google Sheets

Die bladsy `/geloftedag` stuur elke inskrywing na `/api/geloftedag` (`api/geloftedag.ts`). Die funksie:

1. voeg 'n ry by die Google Sheet;
2. stuur 'n kennisgewing aan die Sakekamer (via Resend), met "Antwoord" direk na die persoon;
3. stuur die persoon 'n bevestigings-e-pos (via Resend).

Tot dit opgestel is, kry besoekers 'n foutboodskap met die WhatsApp- en e-posknoppies as alternatief.

## 1. Google Sheet

1. Skep 'n nuwe Google Sheet, bv. **Geloftedag-belangstelling**.
2. Kies **Extensions → Apps Script**, vee die voorbeeldkode uit en plak die kode hieronder.
3. Verander `GEHEIM` na 'n lang, ewekansige woord (bv. 30+ letters en syfers). Hou dit geheim.
4. Klik **Deploy → New deployment → Select type: Web app**.
   - *Execute as:* **Me**
   - *Who has access:* **Anyone**
5. Klik **Deploy**, gee toestemming, en kopieer die **Web app URL** (eindig op `/exec`).

```js
const GEHEIM = 'VERANDER-MY-NA-N-LANG-GEHEIME-WOORD';
const KOPPE = ['Ontvang', 'Naam', 'Besigheid', 'Selfoon', 'E-pos', 'Bron', 'Gekontak?', 'Notas'];

function doPost(e) {
  const out = (o) => ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
  let d;
  try { d = JSON.parse(e.postData.contents); } catch (err) { return out({ ok: false, error: 'json' }); }
  if (d.secret !== GEHEIM) return out({ ok: false, error: 'secret' });
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const sh = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    if (sh.getLastRow() === 0) { sh.appendRow(KOPPE); sh.setFrozenRows(1); sh.getRange(1, 1, 1, KOPPE.length).setFontWeight('bold'); }
    // Voorvoegsel ' hou selfoonnommers soos 082… (anders vee Sheets die 0 uit).
    sh.appendRow([d.when, d.name, d.business, "'" + d.phone, d.email, d.source, false, '']);
    sh.getRange(sh.getLastRow(), 7).insertCheckboxes();
  } finally { lock.releaseLock(); }
  return out({ ok: true });
}
```

## 2. Resend

1. In Resend: **Domains** → maak seker `pretoriasake.co.za` is bygevoeg en **Verified** (voeg die DNS-rekords by wat Resend gee, saam met die domeinskuif).
2. **API Keys → Create API key** met *Sending access*.

## 3. Vercel-omgewingsveranderlikes

Die tydelike webwerf loop op die aparte Vercel-projek **sakekamer-tydelik** (Production Branch: `tydelik`). In daardie projek: **Settings → Environment Variables**, vir *Production* (en *Preview*):

| Naam | Waarde |
| --- | --- |
| `RESEND_API_KEY` | die Resend-sleutel |
| `GELOFTEDAG_FROM` | `Pretoria Sakekamer <admin@pretoriasake.co.za>` (enige adres op die geverifieerde domein) |
| `GELOFTEDAG_TO` | `admin@pretoriasake.co.za` (meer adresse met kommas geskei) |
| `SHEETS_WEBHOOK_URL` | die Apps Script Web app URL |
| `SHEETS_WEBHOOK_SECRET` | dieselfde geheime woord as `GEHEIM` in die Apps Script |

Ontplooi daarna weer (**Deployments → ⋯ → Redeploy**), want veranderlikes geld eers vir 'n nuwe ontplooiing. Toets dan die vorm op `/geloftedag`.
