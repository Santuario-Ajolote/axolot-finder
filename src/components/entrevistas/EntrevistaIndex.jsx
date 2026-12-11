import React, { useEffect, useState } from 'react';

export default function EntrevistaIndex({ ui, ids }) {
  const [active, setActive] = useState(ids[0]?.id);

  useEffect(() => {
    const els = ids.map((s) => document.getElementById(s.id)).filter(Boolean);
    if (!els.length) return;
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: '-96px 0px -60% 0px', threshold: 0 }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [ids]);

  return (
    <nav aria-label={ui.toc} className="lg:sticky lg:top-32">
      <p className="border-b border-foreground pb-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-foreground">
        {ui.toc}
      </p>
      {/* Móvil y tableta: tira horizontal */}
      <ul className="mt-2 flex gap-2 overflow-x-auto pb-1 lg:hidden">
        {ids.map((s) => (
          <li key={s.id}>
            <a
              href={`#${s.id}`}
              className={`block whitespace-nowrap border px-2.5 py-1.5 text-[11px] font-semibold transition-colors ${active === s.id ? 'border-primary bg-primary text-primary-foreground' : 'border-border bg-card text-muted-foreground'}`}
            >
              {s.label}
            </a>
          </li>
        ))}
      </ul>
      {/* Escritorio: columna */}
      <ol className="mt-3 hidden space-y-2 lg:block">
        {ids.map((s, i) => (
          <li key={s.id}>
            <a
              href={`#${s.id}`}
              className={`flex gap-2 text-[12px] leading-snug transition-colors ${active === s.id ? 'font-bold text-foreground' : 'text-muted-foreground hover:text-foreground'}`}
            >
              <span className="tabular-nums text-[10px] text-primary">{String(i + 1).padStart(2, '0')}</span>
              {s.label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}