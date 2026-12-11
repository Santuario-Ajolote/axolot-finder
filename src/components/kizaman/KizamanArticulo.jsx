import React from 'react';
import { KIZAMAN_CAPTION, KIZAMAN_FIRMA, kizamanImage, kizamanParrafos } from '@/lib/kizamanConfig';
import { formatFecha } from '@/lib/noticiasConfig';

// Una entrega completa de la columna, en formato editorial
export default function KizamanArticulo({ columna }) {
  const parrafos = kizamanParrafos(columna);

  return (
    <article className="border-b-2 border-foreground/20 pb-8">
      <div className="flex flex-wrap items-center gap-2">
        <span className="bg-red-600 px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.2em] text-white">
          Opinión
        </span>
        <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
          Entrega {columna.edition ?? 1} · {formatFecha(columna.published_date || columna.created_date)}
        </span>
      </div>

      <h2 className="mt-3 font-heading text-3xl font-black leading-[1.02] tracking-tight text-foreground sm:text-4xl">
        {columna.title}
      </h2>

      {columna.dek && (
        <p className="mt-3 border-l-2 border-accent pl-3 font-heading text-base italic leading-snug text-foreground/80 sm:text-lg">
          {columna.dek}
        </p>
      )}

      <p className="mt-3 text-[11px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
        {columna.signature || KIZAMAN_FIRMA}
      </p>

      <figure className="mt-4">
        <img
          src={kizamanImage(columna)}
          alt="Grabado prehispánico del perro de agua"
          className="w-full border border-foreground/20 object-cover"
        />
        <figcaption className="mt-1.5 border-b border-border pb-3 text-[11px] leading-snug text-muted-foreground">
          {columna.image_caption || KIZAMAN_CAPTION}
        </figcaption>
      </figure>

      <div className="mt-5 space-y-4">
        {parrafos.map((texto, i) => (
          <React.Fragment key={i}>
            <p
              className={
                i === 0
                  ? 'text-[15px] leading-relaxed text-foreground first-letter:float-left first-letter:mr-2 first-letter:font-heading first-letter:text-5xl first-letter:font-black first-letter:leading-[0.8] first-letter:text-foreground sm:text-base'
                  : 'text-[15px] leading-relaxed text-foreground sm:text-base'
              }
            >
              {texto}
            </p>

            {(columna.photos || [])
              .filter((foto) => Number(foto.after_paragraph) === i)
              .map((foto) => (
                <figure key={foto.url} className="py-1">
                  <img
                    src={foto.url}
                    alt={foto.caption || 'Xochimilco'}
                    className="w-full border border-foreground/20 object-cover"
                    loading="lazy"
                  />
                  <figcaption className="mt-1.5 border-b border-border pb-2 text-[11px] leading-snug text-muted-foreground">
                    {foto.caption}
                    {foto.credit ? ` · ${foto.credit}` : ''}
                  </figcaption>
                </figure>
              ))}
          </React.Fragment>
        ))}
      </div>
    </article>
  );
}