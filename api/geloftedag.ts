/**
 * POST /api/geloftedag — Vercel Function for the Geloftedag interest form (src/pages/geloftedag.astro).
 *
 * For every valid entry it, in parallel:
 *   1. appends a row to the Google Sheet (Apps Script web app, see docs/geloftedag-opstelling.md);
 *   2. e-mails the Sakekamer a notification via Resend (reply-to = the person);
 * then 3. e-mails the person a short confirmation via Resend.
 * The entry counts as received when step 1 or step 2 succeeded.
 *
 * Environment variables (Vercel → Settings → Environment Variables):
 *   RESEND_API_KEY         Resend API key (secret)
 *   GELOFTEDAG_FROM        Sender on a Resend-verified domain, e.g. "Pretoria Sakekamer <admin@pretoriasake.co.za>"
 *   GELOFTEDAG_TO          Who gets the notifications (comma-separated), default admin@pretoriasake.co.za
 *   SHEETS_WEBHOOK_URL     The Apps Script web app URL (secret)
 *   SHEETS_WEBHOOK_SECRET  Shared secret the Apps Script checks (secret)
 */

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^(\+27|0)[\s-]?\d{2}[\s-]?\d{3}[\s-]?\d{4}$/;
const MIN_FILL_MS = 2500;
const DEFAULT_TO = 'admin@pretoriasake.co.za';
const DEFAULT_FROM = 'Pretoria Sakekamer <admin@pretoriasake.co.za>';

interface Entry { name: string; business: string; phone: string; email: string }

const json = (status: number, body: Record<string, unknown>) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });

const clean = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().replace(/\s+/g, ' ').slice(0, max) : '');
const esc = (s: string) => s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

async function sendEmail(key: string, mail: Record<string, unknown>): Promise<boolean> {
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(mail),
  });
  if (!res.ok) console.error('[geloftedag] Resend', res.status, await res.text());
  return res.ok;
}

async function appendToSheet(url: string, secret: string, e: Entry, when: string): Promise<boolean> {
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ secret, when, source: 'Geloftedag', ...e }),
    redirect: 'follow', // Apps Script answers via a 302 to googleusercontent.com
  });
  const body = await res.text();
  const ok = res.ok && /"ok"\s*:\s*true/.test(body);
  if (!ok) console.error('[geloftedag] Sheet', res.status, body.slice(0, 300));
  return ok;
}

function notificationHtml(e: Entry, when: string) {
  const row = (k: string, v: string) => `<tr><td style="padding:6px 16px 6px 0;color:#6b6b7b">${k}</td><td style="padding:6px 0"><b>${esc(v || '—')}</b></td></tr>`;
  return `<div style="font-family:Arial,sans-serif;color:#0E1030">
<h2 style="margin:0 0 12px">Nuwe belangstelling: Geloftedag</h2>
<table style="border-collapse:collapse">${row('Naam', e.name)}${row('Besigheid', e.business)}${row('Selfoon', e.phone)}${row('E-pos', e.email)}${row('Ontvang', when)}</table>
<p style="color:#6b6b7b;font-size:13px">Antwoord op hierdie e-pos om ${esc(e.name)} direk te kontak. Die inskrywing is ook in die Google Sheet.</p></div>`;
}

function confirmationHtml(e: Entry) {
  const first = esc(e.name.split(' ')[0]);
  return `<div style="font-family:Arial,sans-serif;color:#0E1030;max-width:560px">
<p>Goeie dag ${first}</p>
<p>Baie dankie vir jou belangstelling in die Pretoria Sakekamer. Ons het jou besonderhede ontvang, en iemand van die Sakekamer kontak jou binnekort persoonlik. Ons nooi jou graag as gas na ons volgende Koffie-en-Kenmekaar.</p>
<p>Intussen is ons net 'n oproep of WhatsApp weg by 063 952 1341.</p>
<p>Groete<br/>Die Pretoria Sakekamer<br/><i style="color:#CA8E31">Besighede vir Pretoria. Pretoria vir besighede.</i></p></div>`;
}

export async function POST(request: Request): Promise<Response> {
  let body: Record<string, unknown>;
  try { body = await request.json(); } catch { return json(400, { ok: false, error: 'invalid-json' }); }

  // Spam: honeypot filled or submitted inhumanly fast → pretend success, store nothing.
  if (clean(body.website, 200) || (typeof body.elapsedMs === 'number' && body.elapsedMs < MIN_FILL_MS)) return json(200, { ok: true });

  const e: Entry = {
    name: clean(body.name, 120),
    business: clean(body.business, 160),
    phone: clean(body.phone, 40),
    email: clean(body.email, 160).toLowerCase(),
  };
  if (!e.name || !e.business || !PHONE.test(e.phone) || !EMAIL.test(e.email) || body.consent !== true) return json(422, { ok: false, error: 'invalid' });

  const env = process.env;
  const key = env.RESEND_API_KEY;
  const sheetUrl = env.SHEETS_WEBHOOK_URL;
  if (!key && !sheetUrl) {
    console.error('[geloftedag] neither RESEND_API_KEY nor SHEETS_WEBHOOK_URL is set');
    return json(503, { ok: false, error: 'not-configured' });
  }

  const from = env.GELOFTEDAG_FROM || DEFAULT_FROM;
  const to = (env.GELOFTEDAG_TO || DEFAULT_TO).split(',').map(s => s.trim()).filter(Boolean);
  const when = new Date().toLocaleString('af-ZA', { timeZone: 'Africa/Johannesburg', dateStyle: 'medium', timeStyle: 'short' });

  const [sheet, notify] = await Promise.allSettled([
    sheetUrl ? appendToSheet(sheetUrl, env.SHEETS_WEBHOOK_SECRET || '', e, when) : Promise.resolve(false),
    key ? sendEmail(key, { from, to, reply_to: e.email, subject: `Geloftedag: ${e.name} (${e.business})`, html: notificationHtml(e, when) }) : Promise.resolve(false),
  ]);
  if (!sheetUrl) console.error('[geloftedag] Sheet: SHEETS_WEBHOOK_URL is not set');
  if (!key) console.error('[geloftedag] Resend: RESEND_API_KEY is not set');
  if (sheet.status === 'rejected') console.error('[geloftedag] Sheet error', String(sheet.reason));
  if (notify.status === 'rejected') console.error('[geloftedag] Resend error', String(notify.reason));
  const stored = (sheet.status === 'fulfilled' && sheet.value) || (notify.status === 'fulfilled' && notify.value);
  if (!stored) return json(502, { ok: false, error: 'delivery-failed' });

  if (key) {
    try {
      await sendEmail(key, { from, to: [e.email], reply_to: to[0], subject: 'Dankie vir jou belangstelling in die Pretoria Sakekamer', html: confirmationHtml(e) });
    } catch (err) { console.error('[geloftedag] confirmation', err); }
  }
  return json(200, { ok: true });
}
