import React from 'react';
import { Gavel, FileWarning } from 'lucide-react';
import { AUT_MATRIZ, CONSECUENCIAS } from '@/lib/legalAnexos';
import { FOLIO } from '@/lib/legalContent';

export default function LegalAnexoAutoridades({ isEs }) {
  return (
    <section className="mt-14 border-t-4 border-double border-red-800 pt-6">
      <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-red-700">
        {isEs ? 'Anexo II · Autoridades omisas' : 'Annex II · Omitted authorities'}
      </p>
      <h2 className="mt-1 font-heading text-2xl font-black sm:text-3xl">
        {isEs ? 'Quien tenía el deber de actuar y no actuó' : 'Those who had a duty to act and did not'}
      </h2>
      <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">
        {isEs
          ? 'Una denuncia no se resuelve con una carta. Cada autoridad tiene una competencia concreta, un plazo y un acto obligatorio. Aquí se ordena, autoridad por autoridad, qué debía hacer, qué no consta en el expediente y qué se le exige. Si no actúa, el silencio se convierte en responsabilidad administrativa.'
          : 'A complaint is not resolved with a letter. Each authority has a specific competence, a deadline and a mandatory act. Here, authority by authority, is what it had to do, what is missing from the file and what is demanded. If it does not act, silence becomes administrative liability.'}
      </p>

      <div className="mt-5 grid gap-2 sm:grid-cols-2">
        {AUT_MATRIZ.map((a, i) => (
          <article key={i} className="flex flex-col rounded-xl border border-border bg-card p-3.5">
            <div className="flex items-start justify-between gap-2">
              <h3 className="font-heading text-sm font-bold leading-tight text-foreground">{isEs ? a.autoridad.es : a.autoridad.en}</h3>
              <span className="shrink-0 rounded bg-secondary px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide text-muted-foreground">
                {isEs ? a.ambito.es : a.ambito.en}
              </span>
            </div>
            <dl className="mt-2 space-y-1.5">
              <div>
                <dt className="text-[9px] font-bold uppercase tracking-wider text-emerald-900">{isEs ? 'Deber' : 'Duty'}</dt>
                <dd className="text-[11px] leading-snug text-muted-foreground">{isEs ? a.deber.es : a.deber.en}</dd>
              </div>
              <div>
                <dt className="text-[9px] font-bold uppercase tracking-wider text-red-700">{isEs ? 'No consta' : 'Not on record'}</dt>
                <dd className="text-[11px] leading-snug text-muted-foreground">{isEs ? a.omitio.es : a.omitio.en}</dd>
              </div>
              <div className="mt-auto border-t border-dashed border-border pt-1.5">
                <dt className="text-[9px] font-bold uppercase tracking-wider text-foreground">{isEs ? 'Pedimos' : 'We ask'}</dt>
                <dd className="text-[11px] font-semibold leading-snug text-foreground">{isEs ? a.pedimos.es : a.pedimos.en}</dd>
              </div>
            </dl>
          </article>
        ))}
      </div>

      <div className="mt-6 overflow-hidden rounded-2xl border border-red-300 bg-red-50">
        <div className="flex items-center gap-2 border-b border-red-200 px-4 py-2">
          <Gavel className="h-4 w-4 text-red-800" />
          <p className="text-[11px] font-bold uppercase tracking-wider text-red-900">
            {isEs ? 'Si no actúan: la consecuencia legal' : 'If they do not act: the legal consequence'}
          </p>
        </div>
        <div className="grid gap-px bg-red-200 sm:grid-cols-3">
          {CONSECUENCIAS.map((c, i) => (
            <div key={i} className="bg-red-50 p-3.5">
              <h4 className="font-heading text-[13px] font-bold leading-tight text-red-950">{isEs ? c.t.es : c.t.en}</h4>
              <p className="mt-1 text-[11px] leading-snug text-red-900/85">{isEs ? c.d.es : c.d.en}</p>
            </div>
          ))}
        </div>
      </div>

      <p className="mt-5 flex items-start gap-1.5 rounded-xl border border-border bg-card p-3 text-[10px] leading-snug text-muted-foreground">
        <FileWarning className="mt-0.5 h-3.5 w-3.5 shrink-0 text-red-700" />
        {isEs
          ? `Expediente PROFEPA ${FOLIO}. Se documenta lo que no consta a la fecha; la calificación y la sanción corresponden a la autoridad, no a los denunciantes.`
          : `PROFEPA file ${FOLIO}. What is not on record to date is documented; qualification and sanction belong to the authority, not to the complainants.`}
      </p>
    </section>
  );
}