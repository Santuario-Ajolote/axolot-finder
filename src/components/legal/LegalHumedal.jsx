import React from 'react';
import { Check, X, Quote, Sprout } from 'lucide-react';
import { ES_NO_ES, MENSAJES, PRINCIPIOS } from '@/lib/legalSocioambiental';

export default function LegalHumedal({ isEs }) {
  return (
    <section className="mt-12 border-t border-border pt-8">
      <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-red-700">
        {isEs ? 'IV. Anexo socioambiental' : 'IV. Socio-environmental annex'}
      </p>
      <h2 className="mt-1 font-heading text-2xl font-black sm:text-3xl">
        {isEs ? 'El humedal no es un parque temático' : 'The wetland is not a theme park'}
      </h2>
      <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">
        {isEs
          ? 'El problema no es que la gente visite Xochimilco ni que las comunidades obtengan ingresos del turismo. El problema es un modelo que aumenta la presión sobre un ecosistema frágil, privatiza de hecho los beneficios de un patrimonio colectivo y desplaza la capacidad de decisión de quienes lo han cuidado.'
          : 'The problem is not that people visit Xochimilco or that communities earn from tourism. The problem is a model that increases pressure on a fragile ecosystem, effectively privatizes the benefits of a collective heritage and displaces the decision-making of those who have cared for it.'}
      </p>

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <div className="rounded-2xl border border-emerald-300 bg-emerald-50/70 p-4">
          <p className="text-[10px] font-black uppercase tracking-[0.16em] text-emerald-900">
            {isEs ? 'Lo que es' : 'What it is'}
          </p>
          <ul className="mt-2 space-y-2">
            {ES_NO_ES.es.map((t, i) => (
              <li key={i} className="flex gap-2 text-[12px] leading-snug text-emerald-950">
                <Check className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-emerald-700" />
                {t}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl border border-red-300 bg-red-50/70 p-4">
          <p className="text-[10px] font-black uppercase tracking-[0.16em] text-red-900">
            {isEs ? 'Lo que no es' : 'What it is not'}
          </p>
          <ul className="mt-2 space-y-2">
            {ES_NO_ES.no.map((t, i) => (
              <li key={i} className="flex gap-2 text-[12px] leading-snug text-red-950">
                <X className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-red-700" />
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-4 grid gap-2 sm:grid-cols-2">
        {MENSAJES.map((m, i) => (
          <blockquote key={i} className="rounded-xl border-l-4 border-emerald-800 bg-card p-3">
            <Quote className="h-3.5 w-3.5 text-emerald-800" />
            <p className="mt-1 font-heading text-[13px] font-semibold leading-snug text-foreground">
              {isEs ? m.es : m.en}
            </p>
          </blockquote>
        ))}
      </div>

      <div className="mt-6 rounded-2xl border border-border bg-card p-4">
        <h3 className="flex items-center gap-2 font-heading text-lg font-bold">
          <Sprout className="h-4 w-4 text-emerald-700" />
          {isEs ? 'Ocho principios para un turismo compatible' : 'Eight principles for compatible tourism'}
        </h3>
        <p className="mt-1 text-[12px] text-muted-foreground">
          {isEs
            ? 'La alternativa no es prohibir toda visita: es cambiar el centro del modelo, del crecimiento comercial a la conservación con beneficio local.'
            : 'The alternative is not banning all visits: it is moving the center of the model from commercial growth to conservation with local benefit.'}
        </p>
        <div className="mt-3 grid gap-1.5 sm:grid-cols-2">
          {PRINCIPIOS.map((p, i) => (
            <div key={i} className="flex gap-2 rounded-lg bg-muted/40 px-2.5 py-1.5">
              <span className="flex h-4 w-4 flex-shrink-0 items-center justify-center rounded-full bg-emerald-900 text-[9px] font-black text-white">{i + 1}</span>
              <span className="text-[11px] leading-snug text-foreground">{isEs ? p.es : p.en}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}