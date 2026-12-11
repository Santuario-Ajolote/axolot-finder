import React from 'react';
import { Landmark, ShieldCheck, AlertTriangle } from 'lucide-react';
import { CAPAS, ZONAS, MATRIZ, CHIP, CHIP_LABEL } from '@/lib/legalMarco';

function Chip({ estado, isEs }) {
  return (
    <span className={`inline-block rounded-full border px-1.5 py-0.5 text-center text-[9px] font-bold leading-tight sm:text-[10px] ${CHIP[estado]}`}>
      {isEs ? CHIP_LABEL[estado].es : CHIP_LABEL[estado].en}
    </span>
  );
}

export default function LegalMarcoJuridico({ isEs }) {
  return (
    <section className="mt-12 border-t border-border pt-8">
      <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-red-700">
        {isEs ? 'III. Marco jurídico' : 'III. Legal framework'}
      </p>
      <h2 className="mt-1 flex items-center gap-2 font-heading text-2xl font-black sm:text-3xl">
        <Landmark className="h-5 w-5 text-red-700" />
        {isEs ? 'Cinco capas de protección sobre un mismo predio' : 'Five layers of protection over one plot'}
      </h2>
      <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">
        {isEs
          ? 'El predio no está en suelo urbano común. Sobre él se superponen una reserva federal, un humedal de importancia internacional, una zona de monumentos históricos y un programa de manejo que fija qué se puede hacer y dónde. Una escritura no sustituye ninguna de esas capas.'
          : 'The plot is not ordinary urban land. A federal reserve, a wetland of international importance, a historic monuments zone and a management program that fixes what may be done and where all overlap on it. A deed replaces none of those layers.'}
      </p>

      <div className="mt-5 flex flex-wrap gap-2">
        {CAPAS.map((c) => (
          <div key={c.anio} className="flex-1 basis-[10.5rem] rounded-xl border border-border bg-card p-3">
            <span className="inline-block rounded-md bg-emerald-900 px-1.5 py-0.5 text-[10px] font-black text-white">{c.anio}</span>
            <p className="mt-2 text-[12px] font-bold leading-tight text-foreground">{isEs ? c.es : c.en}</p>
            <p className="mt-1 text-[11px] leading-snug text-muted-foreground">{isEs ? c.det.es : c.det.en}</p>
          </div>
        ))}
      </div>

      {/* Zonificación */}
      <h3 className="mt-8 flex items-center gap-2 font-heading text-lg font-bold">
        <ShieldCheck className="h-4 w-4 text-emerald-700" />
        {isEs ? 'La zonificación decide la actividad, no el gusto del inversionista' : 'Zoning decides the activity, not the investor’s wish'}
      </h3>
      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        {ZONAS.map((z) => (
          <div key={z.key} className="rounded-xl border border-border bg-card p-3">
            <p className="font-heading text-sm font-bold text-foreground">{isEs ? z.es : z.en}</p>
            <p className="mt-1 text-[12px] leading-snug text-muted-foreground">{isEs ? z.texto.es : z.texto.en}</p>
          </div>
        ))}
      </div>

      {/* Matriz de actividades */}
      <div className="mt-6 overflow-hidden rounded-2xl border border-border bg-card">
        <div className="flex items-center gap-2 border-b border-border bg-muted/50 px-4 py-2">
          <AlertTriangle className="h-4 w-4 text-amber-600" />
          <p className="text-[11px] font-bold uppercase tracking-wider text-foreground">
            {isEs ? 'Matriz de actividades del Programa de Manejo (2018)' : 'Management Program activity matrix (2018)'}
          </p>
        </div>
        <div className="overflow-x-auto">
        <table className="w-full min-w-[24rem] table-fixed text-left text-[12px]">
          <colgroup>
            <col className="w-[48%]" />
            <col className="w-[26%]" />
            <col className="w-[26%]" />
          </colgroup>
          <thead>
            <tr className="border-b border-border text-[10px] uppercase tracking-wider text-muted-foreground">
              <th className="px-4 py-2 font-bold">{isEs ? 'Actividad' : 'Activity'}</th>
              <th className="px-2 py-2 text-center font-bold">CHAT</th>
              <th className="px-2 py-2 pr-4 text-center font-bold">{isEs ? 'Uso Público' : 'Public Use'}</th>
            </tr>
          </thead>
          <tbody>
            {MATRIZ.map((m, i) => (
              <tr key={i} className={i % 2 ? 'bg-muted/20' : ''}>
                <td className="px-4 py-2 leading-snug text-foreground">{isEs ? m.act.es : m.act.en}</td>
                <td className="px-2 py-2 text-center"><Chip estado={m.chat} isEs={isEs} /></td>
                <td className="px-2 py-2 pr-4 text-center"><Chip estado={m.up} isEs={isEs} /></td>
              </tr>
            ))}
          </tbody>
        </table>
        </div>
        <p className="border-t border-border bg-amber-50 px-4 py-2.5 text-[11px] leading-snug text-amber-900">
          {isEs
            ? 'Síntesis orientativa de las páginas 123 a 127 del Programa de Manejo: no autoriza nada ni sustituye el texto íntegro. “Embarcaciones tradicionales” y “ecoturismo” no convierten en lícita una flota empresarial ni un restaurante: cuentan la actividad real, su escala y la infraestructura que exige.'
            : 'An indicative summary of pages 123 to 127 of the management program: it authorizes nothing and does not replace the full text. “Traditional boats” and “ecotourism” do not make a corporate fleet or a restaurant lawful: what matters is the real activity, its scale and the infrastructure it requires.'}
        </p>
      </div>
    </section>
  );
}