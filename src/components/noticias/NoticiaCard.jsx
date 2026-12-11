import React from 'react';
import { ArrowRight } from 'lucide-react';
import { TEMA_CONFIG, formatFecha, getNoticiaImage, getTema } from '@/lib/noticiasConfig';

// Fila compacta de hemeroteca: miniatura + titular + fuente, sin descripción
export default function NoticiaCard({ doc, onOpen }) {
  const tema = getTema(doc);
  const cfg = TEMA_CONFIG[tema];

  return (
    <article
      onClick={() => onOpen(doc)}
      className="group flex cursor-pointer items-start gap-2.5 border-b border-border py-2.5 pr-1 transition hover:bg-muted/40"
    >
      <div className="relative h-14 w-[76px] flex-shrink-0 overflow-hidden rounded-sm border border-border">
        <img
          src={getNoticiaImage(doc)}
          alt={doc.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      <div className="min-w-0 flex-1">
        <span className="text-[9px] font-bold uppercase tracking-[0.14em] text-red-700">{cfg.label}</span>
        <h3 className="line-clamp-2 font-heading text-[14px] font-bold leading-[1.2] text-foreground group-hover:text-primary">
          {doc.name}
        </h3>
        <p className="mt-0.5 truncate text-[10px] uppercase tracking-wider text-muted-foreground">
          {doc.author || 'Redacción La Voz del Humedal'} · {formatFecha(doc.year)}
        </p>
      </div>

      <ArrowRight className="mt-4 h-3.5 w-3.5 flex-shrink-0 text-muted-foreground transition group-hover:translate-x-0.5 group-hover:text-primary" />
    </article>
  );
}