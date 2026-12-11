import React from 'react';
import { FileSearch } from 'lucide-react';
import { HECHOS, IMG, CHINAMPA } from '@/lib/legalContent';

export default function LegalHechos({ isEs }) {
  return (
    <section className="mt-12 border-t border-border pt-8">
      <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-red-700">{isEs ? 'I. Hechos' : 'I. Facts'}</p>
      <h2 className="mt-1 flex items-center gap-2 font-heading text-2xl font-black text-foreground">
        <FileSearch className="h-5 w-5 text-red-700" /> {isEs ? 'Lo que dice la denuncia, punto por punto' : 'What the complaint states, point by point'}
      </h2>
      <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">
        {isEs
          ? 'El escrito describe hechos observables y pide que la autoridad los verifique en campo. No afirma delitos ni señala culpables: sostiene que una chinampa deja de ser chinampa cuando se rellena, se nivela y se convierte en estacionamiento y embarcadero.'
          : 'The filing describes observable facts and asks the authority to verify them on site. It asserts no crimes and names no one: it holds that a chinampa stops being a chinampa when it is filled, leveled and turned into a parking lot and a pier.'}
      </p>

      <blockquote className="mt-4 rounded-xl border-l-4 border-emerald-800 bg-emerald-50/60 p-3.5">
        <p className="font-heading text-[13px] font-semibold leading-relaxed text-emerald-950">
          {isEs ? CHINAMPA.es : CHINAMPA.en}
        </p>
      </blockquote>

      <ol className="mt-5 space-y-3">
        {HECHOS.map((h, i) => (
          <li key={i} className="flex gap-3 rounded-xl border border-border bg-card p-3.5">
            <span className="mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-red-950 text-[11px] font-black text-white">
              {i + 1}
            </span>
            <p className="text-sm leading-relaxed text-foreground">{isEs ? h.es : h.en}</p>
          </li>
        ))}
      </ol>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <figure className="overflow-hidden rounded-xl border border-border bg-card">
          <img
            src={IMG.embarcaciones2025}
            alt={isEs ? 'Acercamiento satelital de 2025: embarcaciones atracadas en el borde del Canal de Cuemanco' : '2025 satellite close-up: boats moored on the edge of the Cuemanco Canal'}
            className="aspect-[3/4] w-full object-cover"
            loading="lazy"
          />
          <figcaption className="p-3 text-[11px] leading-snug text-muted-foreground">
            <span className="font-bold uppercase tracking-wider text-red-700">2025</span> ·{' '}
            {isEs ? 'Acercamiento al borde del canal: lanchas y trajineras atracadas donde antes había ribera con vegetación.' : 'Close-up of the canal edge: boats and tourist launches moored where the shore was vegetated.'}
          </figcaption>
        </figure>
        <figure className="overflow-hidden rounded-xl border border-border bg-card">
          <img
            src={IMG.atraques2026}
            alt={isEs ? 'Acercamiento satelital de 2026: estructuras de atraque construidas en el borde del canal' : '2026 satellite close-up: mooring structures built on the canal edge'}
            className="aspect-[3/4] w-full object-cover"
            loading="lazy"
          />
          <figcaption className="p-3 text-[11px] leading-snug text-muted-foreground">
            <span className="font-bold uppercase tracking-wider text-red-700">2026</span> ·{' '}
            {isEs ? 'El mismo tramo un año después: plataformas de atraque consolidadas y embarcaciones con techo.' : 'The same stretch a year later: consolidated mooring platforms and roofed boats.'}
          </figcaption>
        </figure>
      </div>
      <p className="mt-3 text-[11px] italic leading-snug text-muted-foreground">
        {isEs
          ? 'Los acercamientos son recortes de las imágenes satelitales del expediente; se muestran en su orientación original para que el lector pueda seguir el borde del canal.'
          : 'The close-ups are crops of the case-file satellite images, shown in their original orientation so the reader can follow the canal edge.'}
      </p>
    </section>
  );
}