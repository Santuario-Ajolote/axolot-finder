import React from 'react';
import { formatFecha } from '@/lib/noticiasConfig';

// Índice de entregas de la columna semanal
export default function KizamanIndice({ columnas }) {
  if (columnas.length < 2) return null;

  return (
    <nav className="border-y border-foreground/30 py-3">
      <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-muted-foreground">
        Entregas · {columnas.length}
      </p>
      <ol className="mt-2 space-y-1.5">
        {columnas.map((c) => (
          <li key={c.id} className="flex items-baseline gap-2 text-sm">
            <span className="w-8 shrink-0 text-[10px] font-bold uppercase tracking-[0.14em] text-red-600">
              #{c.edition ?? 1}
            </span>
            <a
              href={`#entrega-${c.edition ?? c.id}`}
              className="min-w-0 flex-1 font-heading font-bold leading-snug text-foreground underline-offset-4 hover:underline"
            >
              {c.title}
            </a>
            <span className="shrink-0 text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
              {formatFecha(c.published_date || c.created_date)}
            </span>
          </li>
        ))}
      </ol>
    </nav>
  );
}