import React from 'react';
import { Droplets, Layers, Bird, Trash2, TrendingUp, AlertTriangle } from 'lucide-react';
import { IMPACTOS, INDICADORES } from '@/lib/legalSocioambiental';

const ICONOS = {
  agua: Droplets,
  suelo: Layers,
  fauna: Bird,
  residuos: Trash2,
  acumulado: TrendingUp,
};

export default function LegalImpactos({ isEs }) {
  return (
    <section className="mt-12 border-t border-border pt-8">
      <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-red-700">
        {isEs ? 'V. Impactos del modelo' : 'V. Impacts of the model'}
      </p>
      <h2 className="mt-1 font-heading text-2xl font-black sm:text-3xl">
        {isEs ? 'Cinco presiones que no se ven en una foto' : 'Five pressures a photo does not show'}
      </h2>
      <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">
        {isEs
          ? 'Un muelle, una terraza o un estacionamiento pueden parecer menores por separado. El daño aparece cuando se suman: agua, suelo, fauna, residuos y el efecto de precedente que invita a replicar el modelo.'
          : 'One pier, one terrace or one parking lot can look minor alone. The damage appears when they add up: water, soil, wildlife, waste and the precedent that invites imitation.'}
      </p>

      <div className="mt-5 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {IMPACTOS.map((im) => {
          const Icono = ICONOS[im.icon];
          return (
            <article key={im.icon} className="flex flex-col rounded-xl border border-border bg-card p-3.5">
              <div className="flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-900 text-white">
                  <Icono className="h-4 w-4" />
                </span>
                <h3 className="font-heading text-[13px] font-bold leading-tight text-foreground">{isEs ? im.es : im.en}</h3>
              </div>
              <p className="mt-2 text-[12px] leading-snug text-muted-foreground">{isEs ? im.texto.es : im.texto.en}</p>
              <p className="mt-2 border-t border-dashed border-border pt-2 text-[11px] font-semibold leading-snug text-emerald-900">
                {isEs ? im.dato.es : im.dato.en}
              </p>
            </article>
          );
        })}
        <article className="flex flex-col justify-center rounded-xl border border-amber-300 bg-amber-50 p-3.5">
          <AlertTriangle className="h-5 w-5 text-amber-700" />
          <p className="mt-2 font-heading text-[13px] font-bold leading-tight text-amber-950">
            {isEs ? 'La legalidad es un piso mínimo, no una prueba de sostenibilidad' : 'Legality is a floor, not proof of sustainability'}
          </p>
          <p className="mt-1 text-[11px] leading-snug text-amber-900">
            {isEs
              ? 'Cumplir un trámite no vuelve deseable un proyecto si el ecosistema y la comunidad absorben el costo.'
              : 'Completing a form does not make a project desirable if the ecosystem and community absorb the cost.'}
          </p>
        </article>
      </div>

      {/* Semáforo de evaluación */}
      <div className="mt-6 overflow-hidden rounded-2xl border border-border bg-card">
        <div className="border-b border-border bg-muted/50 px-4 py-2">
          <p className="text-[11px] font-bold uppercase tracking-wider text-foreground">
            {isEs ? 'Cómo evaluar cualquier negocio en el humedal' : 'How to assess any business in the wetland'}
          </p>
        </div>
        <div className="overflow-x-auto">
        <table className="w-full min-w-[26rem] table-fixed text-left text-[11px]">
          <colgroup>
            <col className="w-[20%]" />
            <col className="w-[44%]" />
            <col className="w-[36%]" />
          </colgroup>
          <thead>
            <tr className="border-b border-border text-[9px] uppercase tracking-wider text-muted-foreground">
              <th className="px-3 py-1.5 font-bold">{isEs ? 'Dimensión' : 'Dimension'}</th>
              <th className="px-2 py-1.5 font-bold">{isEs ? 'Qué se mide' : 'What is measured'}</th>
              <th className="px-3 py-1.5 font-bold">{isEs ? 'Señal de alerta' : 'Warning sign'}</th>
            </tr>
          </thead>
          <tbody>
            {INDICADORES.map((r, i) => (
              <tr key={i} className={i % 2 ? 'bg-muted/20' : ''}>
                <td className="px-3 py-1.5 font-bold leading-snug text-foreground">{isEs ? r.dim.es : r.dim.en}</td>
                <td className="px-2 py-1.5 leading-snug text-muted-foreground">{isEs ? r.ind.es : r.ind.en}</td>
                <td className="px-3 py-1.5 leading-snug text-red-800">{isEs ? r.alerta.es : r.alerta.en}</td>
              </tr>
            ))}
          </tbody>
        </table>
        </div>
      </div>
    </section>
  );
}