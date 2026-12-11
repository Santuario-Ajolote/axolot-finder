import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Gavel, Car, Anchor, Store, Leaf } from 'lucide-react';
import { useLang } from '@/lib/LanguageContext';
import { FOLIO, TITULAR, CIFRAS, INFOGRAFIAS, DENUNCIA_PUNTOS } from '@/lib/legalContent';

const ICONS = [Leaf, Car, Anchor, Store];

export default function AccionesLegales2026Banner() {
  const { lang } = useLang();
  const isEs = lang !== 'en';
  const [principal, ...resto] = INFOGRAFIAS;

  return (
    <section className="mx-auto max-w-5xl">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="overflow-hidden rounded-2xl border border-red-900/30 bg-card shadow-sm"
      >
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 bg-red-950 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.16em] text-red-50">
          <span className="flex items-center gap-1.5">
            <Gavel className="h-3 w-3" /> {isEs ? 'Acciones legales 2026' : 'Legal actions 2026'}
          </span>
          <span className="text-red-400">·</span>
          <span>CIMA A.C. · Santuario Ajolote</span>
          <span className="ml-auto rounded-full bg-amber-400 px-2 py-0.5 text-[9px] font-black text-amber-950">
            {isEs ? 'Folio PROFEPA' : 'PROFEPA folio'} {FOLIO}
          </span>
        </div>

        <div className="grid gap-6 p-4 sm:p-6 md:grid-cols-[1.05fr_0.95fr] md:items-start">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-red-700">
              {isEs ? 'Expediente · Cuemanco, Xochimilco' : 'Case file · Cuemanco, Xochimilco'}
            </p>
            <h2 className="mt-1.5 font-heading text-[22px] font-black leading-[1.12] text-foreground sm:text-[27px]">
              {isEs ? TITULAR.es : TITULAR.en}
            </h2>
            <p className="mt-2.5 text-[13px] leading-relaxed text-muted-foreground">
              {isEs
                ? 'Una chinampa ribereña del Antiguo Canal de Cuemanco dejó de ser superficie de cultivo: perdió suelo, arbolado y borde de agua para operar como estacionamiento y embarcadero turístico dentro del ANP de Xochimilco. El beneficio es para algunas empresas turísticas señaladas por otras prácticas nocivas para el humedal, como el uso de motores de gasolina.'
                : 'A riverside chinampa on the Antiguo Canal de Cuemanco stopped being farmland: it lost soil, trees and its water edge to operate as a parking lot and tourist pier inside the Xochimilco Protected Area. The benefit goes to a few tour companies flagged for other practices harmful to the wetland, such as the use of gasoline engines.'}
            </p>

            <ul className="mt-4 space-y-1.5">
              {DENUNCIA_PUNTOS.map((p, i) => {
                const Icon = ICONS[i] || Gavel;
                return (
                  <li key={i} className="flex items-start gap-2 text-[12px] leading-snug text-foreground">
                    <Icon className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-red-700" />
                    {isEs ? p.es : p.en}
                  </li>
                );
              })}
            </ul>

            <div className="mt-5 flex flex-wrap items-center gap-2">
              <Link
                to="/legal"
                className="group inline-flex items-center gap-2 rounded-xl bg-red-700 px-4 py-2.5 text-[13px] font-bold text-white shadow-lg transition hover:scale-105 hover:bg-red-800"
              >
                <Gavel className="h-4 w-4" /> {isEs ? 'Ver el expediente completo' : 'View the full case file'}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <span className="text-[11px] font-semibold text-muted-foreground">
                {isEs ? 'Hechos, marco jurídico y evidencia satelital' : 'Facts, legal framework and satellite evidence'}
              </span>
            </div>
          </div>

          <figure>
            <img
              src={principal.url}
              alt={isEs ? principal.title.es : principal.title.en}
              className="w-full rounded-xl border border-border object-contain"
              loading="lazy"
            />
            <figcaption className="mt-2 text-[11px] leading-snug text-muted-foreground">
              <strong className="font-bold text-foreground">{isEs ? principal.title.es : principal.title.en}.</strong>{' '}
              {isEs ? principal.caption.es : principal.caption.en}
            </figcaption>
          </figure>
        </div>

        <div className="border-t border-border bg-muted/30 px-4 py-4 sm:px-6">
          <p className="text-[10px] font-black uppercase tracking-[0.18em] text-red-700">
            {isEs ? 'Piezas gráficas del expediente' : 'Case-file graphics'}
          </p>
          <div className="mt-2.5 grid gap-3 sm:grid-cols-2">
            {resto.map((inf) => (
              <figure key={inf.id} className="overflow-hidden rounded-xl border border-border bg-card">
                <img src={inf.url} alt={isEs ? inf.title.es : inf.title.en} className="w-full object-contain" loading="lazy" />
                <figcaption className="border-t border-border p-2.5 text-[11px] leading-snug text-muted-foreground">
                  <strong className="font-bold text-foreground">{isEs ? inf.title.es : inf.title.en}.</strong>{' '}
                  {isEs ? inf.caption.es : inf.caption.en}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-px border-t border-border bg-border sm:grid-cols-4">
          {CIFRAS.map((c) => (
            <div key={c.valor} className="bg-card px-3 py-2.5 text-center">
              <p className="font-heading text-base font-black leading-none text-red-900">{c.valor}</p>
              <p className="mt-1 text-[10px] font-semibold leading-tight text-muted-foreground">{isEs ? c.es : c.en}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}