import React from 'react';
import { CheckCircle2, Loader2, Circle } from 'lucide-react';
import { PASOS, PEDIMOS, AUTORIDADES, FOLIO } from '@/lib/legalContent';

const ICON = {
  hecho: <CheckCircle2 className="h-5 w-5 text-emerald-600" />,
  curso: <Loader2 className="h-5 w-5 animate-spin text-amber-500" />,
  pendiente: <Circle className="h-5 w-5 text-muted-foreground/50" />,
};

export default function LegalProximosPasos({ isEs }) {
  return (
    <section className="mt-12 grid gap-8 border-t border-border pt-8 lg:grid-cols-2 lg:items-start">
      <div>
        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-red-700">{isEs ? 'VIII. Seguimiento' : 'VIII. Follow-up'}</p>
        <h2 className="mt-1 font-heading text-2xl font-black">{isEs ? 'Próximos pasos' : 'Next steps'}</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          {isEs ? `Denuncia en curso, folio PROFEPA ${FOLIO}. Actualizaremos esta página con cada avance.` : `Ongoing complaint, PROFEPA folio ${FOLIO}. We will update this page with every development.`}
        </p>
        <ol className="mt-5 space-y-4 border-l-2 border-border pl-5">
          {PASOS.map((p, i) => (
            <li key={i} className="relative">
              <span className="absolute -left-[31px] top-0 rounded-full bg-background">{ICON[p.estado]}</span>
              <p className="text-sm font-semibold leading-snug">{isEs ? p.es : p.en}</p>
              <p className="text-xs text-muted-foreground">{isEs ? p.nota : p.notaEn}</p>
            </li>
          ))}
        </ol>
      </div>
      <div>
        <h2 className="font-heading text-2xl font-black">{isEs ? 'Qué pedimos a las autoridades' : 'What we ask the authorities'}</h2>
        <ul className="mt-4 space-y-2">
          {PEDIMOS.map((p, i) => (
            <li key={i} className="flex gap-2 text-sm text-muted-foreground"><span className="font-black text-red-700">{i + 1}.</span>{isEs ? p.es : p.en}</li>
          ))}
        </ul>
        <p className="mt-5 text-xs font-bold uppercase tracking-widest text-muted-foreground">{isEs ? 'Autoridades a las que se pide intervenir' : 'Authorities asked to intervene'}</p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {AUTORIDADES.map((a) => (
            <span key={a} className="rounded-full border border-border bg-secondary px-2.5 py-1 text-xs font-semibold">{a}</span>
          ))}
        </div>
      </div>
    </section>
  );
}