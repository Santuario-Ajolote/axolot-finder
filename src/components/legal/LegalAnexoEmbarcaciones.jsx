import React from 'react';
import { FileText, Ship, ShieldCheck, LifeBuoy, Users, Anchor, AlertTriangle } from 'lucide-react';
import { EMB_INTRO, EMB_ACREDITAR, EMB_PEDIMOS, EMB_RIESGOS, EMB_BASE } from '@/lib/legalAnexos';

const ICONOS = {
  FileText,
  Ship,
  ShieldCheck,
  LifeBuoy,
  Users,
  Anchor,
};

export default function LegalAnexoEmbarcaciones({ isEs }) {
  return (
    <section className="mt-14 border-t-4 border-double border-red-800 pt-6">
      <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-red-700">
        {isEs ? 'Anexo I · Embarcaciones' : 'Annex I · Boats'}
      </p>
      <h2 className="mt-1 font-heading text-2xl font-black sm:text-3xl">
        {isEs ? 'Embarcaciones que zarpan sin acreditar nada' : 'Boats departing with nothing proven'}
      </h2>
      <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">{isEs ? EMB_INTRO.es : EMB_INTRO.en}</p>

      <p className="mt-5 text-[11px] font-bold uppercase tracking-widest text-foreground">
        {isEs ? 'Qué debe acreditar cada unidad, documento en mano' : 'What each vessel must prove, document in hand'}
      </p>
      <div className="mt-2 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {EMB_ACREDITAR.map((a) => {
          const Icono = ICONOS[a.icon];
          return (
            <article key={a.icon} className="rounded-xl border border-border bg-card p-3.5">
              <div className="flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-900 text-white">
                  <Icono className="h-4 w-4" />
                </span>
                <h3 className="font-heading text-[13px] font-bold leading-tight">{isEs ? a.t.es : a.t.en}</h3>
              </div>
              <p className="mt-2 text-[11px] leading-snug text-muted-foreground">{isEs ? a.d.es : a.d.en}</p>
            </article>
          );
        })}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-widest text-red-700">{isEs ? 'Lo que pedimos' : 'What we ask'}</p>
          <ol className="mt-2 space-y-2">
            {EMB_PEDIMOS.map((p, i) => (
              <li key={i} className="flex gap-2 text-[12px] leading-snug text-muted-foreground">
                <span className="font-black text-red-700">{i + 1}.</span>
                {isEs ? p.es : p.en}
              </li>
            ))}
          </ol>
        </div>
        <div>
          <p className="text-[11px] font-bold uppercase tracking-widest text-foreground">{isEs ? 'Por qué importa' : 'Why it matters'}</p>
          <div className="mt-2 space-y-2">
            {EMB_RIESGOS.map((r, i) => (
              <p key={i} className="flex gap-2 rounded-lg border border-amber-300 bg-amber-50 p-2.5 text-[11px] leading-snug text-amber-950">
                <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-700" />
                {isEs ? r.es : r.en}
              </p>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-5 rounded-xl border border-border bg-muted/40 p-3">
        <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">{isEs ? 'Base para verificar' : 'Basis for verification'}</p>
        <ul className="mt-1.5 grid gap-1 sm:grid-cols-2">
          {EMB_BASE.map((b, i) => (
            <li key={i} className="text-[11px] leading-snug text-foreground">· {isEs ? b.es : b.en}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}