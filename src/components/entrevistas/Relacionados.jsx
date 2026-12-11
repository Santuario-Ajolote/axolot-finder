import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

export default function Relacionados({ title, items }) {
  return (
    <section aria-labelledby="relacionados" className="border-t-2 border-foreground pt-6">
      <h2 id="relacionados" className="font-heading text-[1.7rem] font-bold leading-tight sm:text-[2rem]">
        {title}
      </h2>
      <ul className="mt-5 grid gap-px bg-border sm:grid-cols-2">
        {items.map((r) => (
          <li key={r.href + r.title} className="bg-background">
            <Link
              to={r.href}
              className="group flex h-full flex-col gap-1.5 p-4 transition-colors hover:bg-card focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <span className="text-[9.5px] font-bold uppercase tracking-[0.18em] text-primary">{r.kicker}</span>
              <span className="font-heading text-[15px] font-bold leading-snug text-foreground group-hover:text-primary">
                {r.title}
              </span>
              <span className="text-[11.5px] leading-snug text-muted-foreground">{r.note}</span>
              <span className="mt-auto flex items-center gap-1 pt-1.5 text-[10px] font-bold uppercase tracking-[0.1em] text-primary">
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}