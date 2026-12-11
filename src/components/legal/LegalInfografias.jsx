import React from 'react';
import { Images } from 'lucide-react';
import { INFOGRAFIAS, EMPRESAS_SENALADAS } from '@/lib/legalContent';

export default function LegalInfografias({ isEs }) {
  return (
    <section className="mt-12 border-t border-border pt-8">
      <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-red-700">
        {isEs ? 'VII. Piezas gráficas' : 'VII. Graphics'}
      </p>
      <h2 className="mt-1 flex items-center gap-2 font-heading text-2xl font-black text-foreground">
        <Images className="h-5 w-5 text-red-700" /> {isEs ? 'El expediente en tres miradas' : 'The case file in three views'}
      </h2>
      <p className="mt-2 max-w-3xl text-[13px] leading-relaxed text-muted-foreground">
        {isEs
          ? 'El mapa del área intervenida, la secuencia satelital que muestra la transformación y el recorrido operativo del punto denunciado. Las tres piezas se elaboraron con la misma evidencia satelital y fotográfica del expediente.'
          : 'The map of the intervened area, the satellite sequence showing the transformation and the operating route of the reported site. All three pieces were built from the same satellite and photographic evidence as the file.'}
      </p>

      <div className="mt-4 grid gap-4 md:grid-cols-2">
        {INFOGRAFIAS.map((inf, i) => (
          <figure
            key={inf.id}
            className={`overflow-hidden rounded-2xl border border-border bg-card ${i === 0 ? 'md:col-span-2' : ''}`}
          >
            <img
              src={inf.url}
              alt={isEs ? inf.title.es : inf.title.en}
              className="w-full object-contain"
              loading="lazy"
            />
            <figcaption className="border-t border-border p-3">
              <p className="font-heading text-[15px] font-bold leading-snug text-foreground">
                <span className="mr-1.5 text-red-700">{String(i + 1).padStart(2, '0')}</span>
                {isEs ? inf.title.es : inf.title.en}
              </p>
              <p className="mt-1 text-[12px] leading-snug text-muted-foreground">{isEs ? inf.caption.es : inf.caption.en}</p>
              <p className="mt-1.5 text-[10px] italic leading-snug text-muted-foreground/80">{isEs ? inf.credits.es : inf.credits.en}</p>
            </figcaption>
          </figure>
        ))}
      </div>

      <div className="mt-4 rounded-xl border border-border bg-muted/40 p-3">
        <p className="text-[10px] font-black uppercase tracking-wider text-red-700">
          {isEs ? 'Empresas señaladas en la operación observada' : 'Companies named in the observed operation'}
        </p>
        <p className="mt-1.5 flex flex-wrap gap-1.5">
          {EMPRESAS_SENALADAS.map((e) => (
            <span key={e} className="rounded-full border border-border bg-card px-2 py-0.5 text-[11px] font-semibold text-foreground">
              {e}
            </span>
          ))}
        </p>
        <p className="mt-2 text-[11px] leading-snug text-muted-foreground">
          {isEs
            ? 'La mención indica únicamente la operación observada en el sitio. La participación de cada empresa y la legalidad de las obras deben determinarse mediante investigación oficial; se respeta la presunción de inocencia.'
            : 'The mention indicates only the operation observed at the site. Each company’s involvement and the legality of the works must be determined through official investigation; the presumption of innocence is respected.'}
        </p>
      </div>
    </section>
  );
}