import React from 'react';
import { Landmark, ScrollText, ScanEye } from 'lucide-react';
import { PROTECCION, NORMAS, PRUEBAS, IMG } from '@/lib/legalContent';

export default function LegalReportaje({ isEs }) {
  return (
    <section className="mt-12 grid gap-6 border-t border-border pt-8 lg:grid-cols-[1.35fr_1fr] lg:items-start">
      <div>
        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-red-700">{isEs ? 'VI. Pruebas' : 'VI. Evidence'}</p>
        <h2 className="mt-1 flex items-center gap-2 font-heading text-2xl font-black text-foreground">
          <ScanEye className="h-5 w-5 text-red-700" /> {isEs ? 'Qué se acompaña al expediente' : 'What is attached to the file'}
        </h2>
        <ul className="mt-4 space-y-2.5">
          {PRUEBAS.map((p, i) => (
            <li key={i} className="flex gap-2.5 rounded-xl border border-border bg-card p-3 text-[13px] leading-relaxed text-foreground">
              <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-red-950 text-[10px] font-black text-white">{i + 1}</span>
              {isEs ? p.es : p.en}
            </li>
          ))}
        </ul>
        <p className="mt-3 rounded-xl border border-amber-200 bg-amber-50 p-3 text-[12px] leading-relaxed text-amber-900">
          {isEs
            ? 'Los hechos se presentan como indicios que la autoridad debe verificar. La denuncia no imputa responsabilidad a persona alguna sin proceso y respeta la presunción de inocencia y el derecho de audiencia. La identidad de quien denuncia se mantiene en reserva.'
            : 'The facts are presented as indications the authority must verify. The complaint imputes no liability without due process and respects the presumption of innocence and the right to be heard. The complainant’s identity is kept confidential.'}
        </p>
      </div>

      <aside className="space-y-4">
        <div className="rounded-2xl border border-border bg-card p-4">
          <h3 className="flex items-center gap-2 font-heading text-base font-bold">
            <Landmark className="h-4 w-4 text-emerald-700" /> {isEs ? 'Régimen de protección invocado' : 'Protection regime invoked'}
          </h3>
          <ul className="mt-2.5 space-y-1.5 text-[12px] leading-snug text-muted-foreground">
            {PROTECCION.map((p, i) => (
              <li key={i} className="flex gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-emerald-600" />
                {isEs ? p.es : p.en}
              </li>
            ))}
          </ul>
          <h3 className="mt-4 flex items-center gap-2 font-heading text-base font-bold">
            <ScrollText className="h-4 w-4 text-emerald-700" /> {isEs ? 'Normas citadas' : 'Rules cited'}
          </h3>
          <ul className="mt-2.5 space-y-1.5 text-[12px] leading-snug text-muted-foreground">
            {NORMAS.map((n, i) => (
              <li key={i} className="border-l-2 border-border pl-2">{isEs ? n.es : n.en}</li>
            ))}
          </ul>
        </div>
        <figure className="overflow-hidden rounded-2xl border border-border bg-card">
          <img src={IMG.borde} alt={isEs ? 'Comparativo 2019 a 2026 del borde del canal' : '2019 to 2026 comparison of the canal edge'} className="w-full object-contain" loading="lazy" />
          <figcaption className="p-3 text-[11px] leading-snug text-muted-foreground">
            {isEs ? 'Borde del canal 2019, 2023, 2024, 2025 y 2026 (recuadro rojo): de vegetación ribereña a borde despejado con estructuras de atraque.' : 'Canal edge 2019, 2023, 2024, 2025 and 2026 (red box): from riparian vegetation to a cleared edge with mooring structures.'}
          </figcaption>
        </figure>
      </aside>
    </section>
  );
}