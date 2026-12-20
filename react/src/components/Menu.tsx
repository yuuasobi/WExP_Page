import { useEffect, useState } from 'react';
import type { Page } from '../types';

interface Props {
  pages: Page[];
  current: string;
  onSelect: (id: string) => void;
}

export function Menu({ pages, current, onSelect }: Props) {
  const [open, setOpen] = useState<string | null>(null);
  useEffect(() => {
    const f = (e: MouseEvent) => { if (!(e.target as Element).closest('.dw-grp')) setOpen(null); };
    document.addEventListener('click', f);
    return () => document.removeEventListener('click', f);
  }, []);
  const tops = pages.filter((p) => !p.parent || !pages.some((x) => x.id === p.parent));
  return (
    <nav className="site-menu">
      {tops.map((p) => {
        const kids = pages.filter((k) => k.parent === p.id);
        if (!kids.length) {
          return (
            <button key={p.id} type="button" className={p.id === current ? 'active' : ''} onClick={() => onSelect(p.id)}>
              {p.label}
            </button>
          );
        }
        const isOpen = open === p.id;
        const items = [p, ...kids];
        const cur = items.find((x) => x.id === current) || p;
        return (
          <div key={p.id} className={'dw-grp' + (isOpen ? ' open' : '')}>
            <div className="dw-head">
              <button type="button" className={cur.id === current ? 'active' : ''} onClick={() => onSelect(cur.id)}>
                {cur.label}
              </button>
              <span className="dw-caret" onClick={() => setOpen(isOpen ? null : p.id)} />
            </div>
            <div className="dw-sub">
              {items.filter((x) => x.id !== cur.id).map((k) => (
                <button key={k.id} type="button" onClick={() => { onSelect(k.id); setOpen(null); }}>
                  {k.label}
                </button>
              ))}
            </div>
          </div>
        );
      })}
    </nav>
  );
}
