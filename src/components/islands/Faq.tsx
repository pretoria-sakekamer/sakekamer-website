import { useState } from 'react';
import type { Faq as FaqItem } from '@content/types';

interface Props {
  items: FaqItem[];
  /** Prefix for the answer ids, unique per accordion on the page. */
  idPrefix: string;
  /** Index of the question that starts open; -1 for none. */
  defaultOpen?: number;
}

/** FAQ accordion: one question open at a time. */
export function Faq({ items, idPrefix, defaultOpen = -1 }: Props) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="faq">
      {items.map((f, i) => {
        const on = open === i;
        const id = `${idPrefix}-${i}`;
        return (
          <div key={f.q} className="faq__item">
            <h3 className="faq__q">
              <button type="button" className="faq__btn" aria-expanded={on} aria-controls={id} onClick={() => setOpen(on ? -1 : i)}>
                {f.q}<span className="faq__icon" aria-hidden="true">{on ? '–' : '+'}</span>
              </button>
            </h3>
            <p id={id} className="faq__a" hidden={!on}>{f.a}</p>
          </div>
        );
      })}
    </div>
  );
}
