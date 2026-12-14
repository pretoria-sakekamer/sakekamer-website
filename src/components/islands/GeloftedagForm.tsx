import { useRef, useState, type SyntheticEvent } from 'react';
import { Button } from '../ds/core/Button';
import { Icon } from '../ds/core/Icon';
import { Input } from '../ds/forms/Input';
import { Checkbox } from '../ds/forms/Checkbox';
import { email as validateEmail, HONEYPOT, isPhone, required } from '../../lib/forms';
import { emailHref, whatsappHref } from '../../lib/geloftedag';

type Errors = Partial<Record<'name' | 'business' | 'phone' | 'email' | 'consent', string>>;

/**
 * Geloftedag interest form: name, business, cellphone, email and POPIA consent.
 * Posts to /api/geloftedag (Vercel Function → Resend e-mails + Google Sheet).
 * If the server cannot take the entry, the visitor is offered WhatsApp and e-mail instead.
 */
export function GeloftedagForm() {
  const [f, setF] = useState({ name: '', business: '', phone: '', email: '' });
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [state, setState] = useState<'idle' | 'sending' | 'done' | 'failed'>('idle');
  const openedAt = useRef(Date.now());
  const hp = useRef<HTMLInputElement>(null);
  const set = (k: keyof typeof f) => (e: { target: { value: string } }) => setF(x => ({ ...x, [k]: e.target.value }));

  const onSubmit = async (e: SyntheticEvent) => {
    e.preventDefault();
    const next: Errors = {
      name: required(f.name, 'Vul asseblief jou naam en van in.'),
      business: required(f.business, 'Vul asseblief jou besigheid se naam in.'),
      phone: !f.phone.trim() ? 'Vul asseblief jou selfoonnommer in.' : isPhone(f.phone) ? undefined : "Voer asseblief 'n geldige selfoonnommer in, bv. 082 123 4567.",
      email: validateEmail(f.email),
      consent: consent ? undefined : 'Merk asseblief die blokkie sodat ons jou mag kontak.',
    };
    setErrors(next);
    if (Object.values(next).some(Boolean)) return;
    setState('sending');
    try {
      const res = await fetch('/api/geloftedag', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...f, consent, [HONEYPOT]: hp.current?.value ?? '', elapsedMs: Date.now() - openedAt.current }),
      });
      setState(res.ok ? 'done' : 'failed');
      // GA4 key event (only when Analytics.astro loaded gtag).
      const gtag = (window as unknown as { gtag?: (...a: unknown[]) => void }).gtag;
      if (res.ok) gtag?.('event', 'generate_lead', { form_name: 'geloftedag', link_location: location.pathname });
    } catch {
      setState('failed');
    }
  };

  if (state === 'done') {
    return (
      <div className="gd-form gd-form--done" role="status">
        <Icon name="circle-check" size={40} />
        <h3 className="gd-form__h">Baie dankie, {f.name.trim().split(/\s+/)[0]}!</h3>
        <p>Ons het jou besonderhede ontvang. Iemand van die Sakekamer kontak jou persoonlik en nooi jou as gas na ons volgende Koffie-en-Kenmekaar.</p>
        <p className="gd-form__small">'n Bevestiging is ook na {f.email.trim()} gestuur.</p>
      </div>
    );
  }

  return (
    <form className="gd-form" onSubmit={onSubmit} noValidate aria-labelledby="gd-form-h">
      <h3 className="gd-form__h" id="gd-form-h">Ek stel belang om lid te word</h3>
      <div className="form-stack">
        <Input label="Naam en van" required autoComplete="name" value={f.name} onChange={set('name')} error={errors.name} />
        <Input label="Besigheid" required autoComplete="organization" value={f.business} onChange={set('business')} error={errors.business} />
        <div className="gd-form__two">
          <Input label="Selfoon" required type="tel" inputMode="tel" autoComplete="tel" placeholder="082 123 4567" value={f.phone} onChange={set('phone')} error={errors.phone} />
          <Input label="E-pos" required type="email" autoComplete="email" placeholder="naam@besigheid.co.za" value={f.email} onChange={set('email')} error={errors.email} />
        </div>
        <input ref={hp} className="hp" type="text" name={HONEYPOT} tabIndex={-1} autoComplete="off" aria-hidden="true" />
        <div>
          <Checkbox checked={consent} onChange={e => setConsent(e.target.checked)}
            label="Die Pretoria Sakekamer mag my kontak oor lidmaatskap en funksies."
            description="Ons gebruik jou besonderhede net hiervoor en deel dit met niemand nie (POPIA)." />
          {errors.consent && <p className="gd-form__err" role="alert">{errors.consent}</p>}
        </div>
        {state === 'failed' && (
          <p className="gd-form__err" role="alert">Jammer, ons kon nie jou besonderhede stuur nie. Probeer weer, of stuur vir ons 'n WhatsApp of e-pos hieronder.</p>
        )}
        <Button type="submit" variant="navy" size="lg" fullWidth disabled={state === 'sending'}>
          {state === 'sending' ? 'Stuur…' : 'Ek stel belang om lid te word'}
        </Button>
      </div>
      <div className="gd-form__or">
        <span>Of gesels sommer dadelik:</span>
        <div className="gd-form__alt">
          <Button variant="secondary" iconLeft="message-circle" href={whatsappHref} className="gd-wa">WhatsApp</Button>
          <Button variant="secondary" iconLeft="mail" href={emailHref}>E-pos</Button>
        </div>
      </div>
    </form>
  );
}
