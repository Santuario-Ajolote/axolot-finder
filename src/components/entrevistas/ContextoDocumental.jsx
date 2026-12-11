import React from 'react';
import { Link } from 'react-router-dom';
import { FileText } from 'lucide-react';

export default function ContextoDocumental({ contexto, links, linksTitle, size }) {
  return (
    <section aria-labelledby="contexto" className="border-t-2 border-foreground pt-6">
      <h2 id="contexto" className="font-heading text-[1.7rem] font-bold leading-tight sm:text-[2rem]">
        {contexto.title}
      </h2>

      <div className="mt-4 space-y-4" style={{ fontSize: `${Math.max(16, size - 1)}px`, lineHeight: 1.7 }}>
        {contexto.paragraphs.map((p, i) => (
          <p key={i} className="text-foreground">
            {p}
          </p>
        ))}
      </div>

      {links?.length > 0 && (
        <div className="mt-6 border border-border bg-card p-4">
          <p className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-primary">
            <FileText className="h-3.5 w-3.5" aria-hidden="true" /> {linksTitle}
          </p>
          <ul className="mt-3 space-y-2">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  to={l.href}
                  className="flex gap-2 text-[13px] font-semibold leading-snug text-foreground underline decoration-primary/40 decoration-1 underline-offset-4 transition-colors hover:text-primary hover:decoration-primary"
                >
                  <span className="text-primary" aria-hidden="true">→</span>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}