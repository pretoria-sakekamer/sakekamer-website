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
    <div className="gd-side">
    <form className="gd-form" onSubmit={onSubmit} noValidate aria-labelledby="gd-form-h">
      <div className="gd-form__step">Opsie 1 · Vul die vorm in</div>
      <h3 className="gd-form__h" id="gd-form-h">Ek stel belang om lid te word</h3>
      <p className="gd-form__intro">Vul jou besonderhede in en klik op <b>Stuur my besonderhede</b> onderaan. Ons kontak jou dan persoonlik.</p>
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
          <p className="gd-form__err" role="alert">Jammer, ons kon nie jou besonderhede stuur nie. Probeer weer, of gebruik opsie 2 hieronder: WhatsApp of e-pos.</p>
        )}
        <Button type="submit" variant="navy" size="lg" fullWidth iconRight="arrow-right" disabled={state === 'sending'}>
          {state === 'sending' ? 'Stuur…' : 'Stuur my besonderhede'}
        </Button>
      </div>
    </form>
    <div className="gd-or" aria-hidden="true"><span>of</span></div>
    <section className="gd-alt" aria-labelledby="gd-alt-h">
      <div className="gd-form__step">Opsie 2 · Kontak ons direk</div>
      <h3 className="gd-alt__h" id="gd-alt-h">Verkies jy om op ander maniere met ons kontak te maak?</h3>
      <p className="gd-alt__p">Jy kan ook kontak maak deur WhatsApp of e-pos. Gebruik die onderstaande knoppies om 'n WhatsApp of jou e-pos oop te maak met 'n boodskap wat reeds vir jou geskryf is.</p>
      <div className="gd-alt__btns">
        <Button variant="secondary" iconLeft="message-circle" href={whatsappHref} className="gd-wa">WhatsApp ons</Button>
        <Button variant="secondary" iconLeft="mail" href={emailHref} className="gd-mail">Stuur 'n e-pos</Button>
      </div>
    </section>
    </div>
  );
}
