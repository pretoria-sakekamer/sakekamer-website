import { useMemo, useState } from 'react';
import { directory as members, directorySectors } from '@content/directory';
import { profiles } from '@content/profiles';
import type { DirectoryEntry } from '@content/types';
import { contact } from '@content/site';
import { Button } from '../ds/core/Button';
import { Tag } from '../ds/core/Tag';
import { Input } from '../ds/forms/Input';
import { displayDomain, slugify } from '../../lib/slug';

/** The demonstration profile is listed first, so visitors can see what a profile looks like. */
const examples: DirectoryEntry[] = profiles
  .filter(p => p.example)
  .map(p => ({ name: p.name, sector: p.sector, area: p.area, website: p.website, logo: p.logo, example: true }));
const directory = [...examples, ...members];

/** Up to two initials for members without a logo. */
const initials = (name: string) =>
  name.split(/[\s-]+/).filter(w => /^[A-Za-zÀ-ÿ0-9]/.test(w) && !/^(en|&|t\/a|van|die|de)$/i.test(w)).slice(0, 2).map(w => w[0]).join('').toUpperCase();

/** Extra search words per sector, so "prokureur" finds Regte and "boekhouer" finds Finansies. */
const sectorWords: Record<string, string> = {
  'Bemarking en media': 'bemarking media advertensies radio ontwerp grafiese drukwerk promosie marketing design',
  'Bou en eiendom': 'bou konstruksie eiendom eiendomme fasiliteite huur cement sement property',
  Finansies: 'finansies boekhouer boekhouding rekenmeester belasting versekering makelaar beleggings finansiële beplanning forex tax insurance accounting',
  Gasvryheid: 'gasvryheid akkommodasie lodge toerisme erfenis monument',
  Gesondheid: 'gesondheid farmaseuties medies welstand wellness',
  Handel: 'handel kleinhandel verspreiding verspreider winkel meubels brandstof retail',
  IT: 'it sagteware software rekenaars netwerke stelsels tegnologie',
  'Motor en vervoer': 'motor vervoer onderdele diesel lugvaart aviation voertuie',
  "NPO's": 'npo npc nie-winsgewend liefdadigheid gemeenskap trust',
  Nywerheid: 'nywerheid vervaardiging industrie afval',
  Onderwys: 'onderwys opleiding akademie skool onderwysers',
  'Professionele dienste': 'professionele dienste konsultant konsultasie advies menslike hulpbronne hr werwing risiko nakoming',
  Regte: 'regte prokureur prokureurs advokaat regsdienste attorneys',
};

/**
 * Ledegids: search Input + sector Tags filter the member list.
 * Search matches name, sector (plus related words) and area. Empty state points visitors to Vra die Kamer.
 */
export function Directory({ askHref, profileBase }: { askHref: string; profileBase: string }) {
  const [q, setQ] = useState('');
  const [sec, setSec] = useState<string>('Alles');

  const counts = useMemo(() => {
    const m: Record<string, number> = { Alles: members.length };
    for (const r of members) m[r.sector] = (m[r.sector] ?? 0) + 1;
    return m;
  }, []);

  const rows = useMemo(() => {
    const terms = q.toLowerCase().split(/[\s,]+/).filter(Boolean);
    return directory.filter(r => {
      if (sec !== 'Alles' && r.sector !== sec) return false;
      const hay = `${r.name} ${r.sector} ${sectorWords[r.sector] ?? ''} ${r.area ?? ''} ${r.website ?? ''}`.toLowerCase();
      return terms.every(t => hay.includes(t));
    });
  }, [q, sec]);

  return (
    <section className="bg-white dir">
      <div className="wrap">
        <div className="dir__top">
          <Input label="Soek 'n lid of diens" placeholder="Bv. prokureur, versekering, IT" type="search" value={q} onChange={e => setQ(e.target.value)} />
        </div>
        <div className="tags dir__tags" role="group" aria-label="Sektor">
          {directorySectors.filter(s => counts[s]).map(s => (
            <Tag key={s} selected={sec === s} onClick={() => setSec(s)}>{s}</Tag>
          ))}
        </div>
        <p className="dir__count" aria-live="polite">{(n => `${n} ${n === 1 ? 'lid' : 'lede'}`)(rows.filter(r => !r.example).length)}</p>
        <div className="dir__list">
          {rows.map(r => {
            const profile = `${profileBase}/${slugify(r.name)}`;
            return (
              <div key={r.name} className={r.example ? 'dir__row dir__row--example' : 'dir__row'}>
                <a className={r.logoOnDark ? 'dir__logo dir__logo--dark' : 'dir__logo'} href={profile} tabIndex={-1} aria-hidden="true">
                  {r.logo ? <img src={r.logo} alt="" loading="lazy" decoding="async" /> : <span>{initials(r.name)}</span>}
                </a>
                <a className="dir__name" href={profile}>{r.name}{r.example && <span className="dir__ex">Voorbeeld-profiel</span>}</a>
                <span className="dir__meta">
                  <span className="dir__sector">{r.sector}</span>
                  {r.area && <span className="dir__area">{r.area}</span>}
                </span>
                <span className="dir__webcell">
                  {r.website && <a className="dir__web" href={r.website} target="_blank" rel="noopener">{displayDomain(r.website)}</a>}
                </span>
                <span className="dir__btn"><Button size="sm" variant="ghost" iconRight="arrow-right" href={profile} aria-label={`Profiel: ${r.name}`}>Profiel</Button></span>
              </div>
            );
          })}
          {!rows.length && <p className="dir__empty">Geen lede gevind nie. Probeer <a href={askHref}>Vra die Kamer</a>.</p>}
        </div>
        <p className="dir__note">Is jou besigheid nie gelys nie, of moet iets reggestel word? E-pos <a href={'mailto:' + contact.email}>{contact.email}</a>.</p>
      </div>
    </section>
  );
}
