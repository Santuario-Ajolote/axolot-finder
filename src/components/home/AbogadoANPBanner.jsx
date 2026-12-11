import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Scale, Landmark, Gavel, Droplets } from 'lucide-react';
import { base44 } from '@/api/base44Client';

const FOTO =
  'https://media.base44.com/images/public/6a0001949163ade945a0c48b/67fc1810f_generated_image.png';

const COPY = {
  es: {
    badge: 'Compendio Legal Virtual',
    title: 'Habla con el abogado del ANP',
    lead: 'Invasiones, motores de gasolina y espectáculos en Xochimilco: qué dice la ley, quién vigila y cómo denunciar.',
    cta: 'Preguntar al abogado',
    cta2: 'Ver directorio legal',
    cards: [
      {
        icon: Scale,
        title: 'Qué dice la ley',
        text: 'LGEEPA art. 27 y 60 TER · Programa de Manejo ANP-119 · NOM-001 (descargas) · NOM-081 (ruido) · art. 420 CPF.',
      },
      {
        icon: Landmark,
        title: 'Quién vigila',
        text: 'PAOT y SEDEMA en la CDMX, PROFEPA en lo federal, CONAGUA en descargas y Fiscalía Ambiental para delitos.',
      },
      {
        icon: Gavel,
        title: 'Qué puedes denunciar',
        text: 'Construcción irregular en zona de chinampas, motores y aceites en el canal, música con bocinas fuera de norma.',
      },
    ],
    note: 'Orientación legal gratuita, 24 h · No sustituye a un abogado',
    alt: 'Motores de gasolina, construcciones irregulares y espectáculos en los canales de Xochimilco',
  },
  en: {
    badge: 'Virtual Legal Compendium',
    title: 'Talk to the protected area lawyer',
    lead: 'Invasions, gas engines and loud events in Xochimilco: what the law says, who enforces it and how to file a complaint.',
    cta: 'Ask the lawyer',
    cta2: 'See legal directory',
    cards: [
      {
        icon: Scale,
        title: 'What the law says',
        text: 'LGEEPA art. 27 and 60 TER · ANP-119 management plan · NOM-001 (discharges) · NOM-081 (noise) · CPF art. 420.',
      },
      {
        icon: Landmark,
        title: 'Who enforces it',
        text: 'PAOT and SEDEMA in Mexico City, PROFEPA at federal level, CONAGUA for discharges, Environmental Prosecutor for crimes.',
      },
      {
        icon: Gavel,
        title: 'What you can report',
        text: 'Illegal building on chinampa land, gas engines and oil in the canal, loudspeakers above the permitted level.',
      },
    ],
    note: 'Free legal guidance, 24 h · Does not replace a lawyer',
    alt: 'Gas engines, illegal construction and party events in the Xochimilco canals',
  },
};

export default function AbogadoANPBanner({ lang = 'es' }) {
  const c = COPY[lang === 'en' ? 'en' : 'es'];

  return (
    <section className="py-5 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative rounded-3xl overflow-hidden shadow-xl border border-emerald-900/20 bg-emerald-950"
        >
          <img
            src={FOTO}
            alt={c.alt}
            className="absolute inset-0 w-full h-full object-cover object-center opacity-70"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-emerald-950 via-emerald-950/92 to-emerald-950/70 sm:bg-gradient-to-br sm:from-emerald-950/97 sm:via-emerald-950/90 sm:to-emerald-950/45" />

          <div className="relative p-4 sm:p-7">
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 sm:gap-6 mb-4">
              <div className="min-w-0">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-400 text-emerald-950 text-[10px] sm:text-[11px] font-black uppercase tracking-wider mb-2 shadow">
                  <Scale className="w-3 h-3" />
                  {c.badge}
                </span>
                <h2 className="font-heading text-xl sm:text-3xl font-bold text-white leading-tight mb-1 drop-shadow">
                  {c.title}
                </h2>
                <p className="text-white/85 text-xs sm:text-sm max-w-lg leading-snug drop-shadow">
                  {c.lead}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 flex-shrink-0">
                <Link
                  to="/asistente-legal-anp"
                  onClick={() =>
                    base44.analytics.track({
                      eventName: 'anp_agent_cta_click',
                      properties: { source: 'home_banner' },
                    })
                  }
                >
                  <motion.span
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-emerald-950 font-black text-xs sm:text-sm shadow-lg"
                  >
                    {c.cta}
                    <ArrowRight className="w-4 h-4" />
                  </motion.span>
                </Link>
                <Link to="/asistente-legal-anp">
                  <span className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-xl border border-white/35 text-white/90 hover:bg-white/10 font-semibold text-[11px] sm:text-xs">
                    <Droplets className="w-3.5 h-3.5" />
                    {c.cta2}
                  </span>
                </Link>
              </div>
            </div>

            <div className="grid sm:grid-cols-3 gap-2 sm:gap-3">
              {c.cards.map((card) => (
                <div
                  key={card.title}
                  className="rounded-2xl bg-white/10 backdrop-blur-sm border border-white/15 p-3"
                >
                  <p className="flex items-center gap-1.5 text-[11px] sm:text-xs font-black uppercase tracking-wide text-amber-300 mb-1">
                    <card.icon className="w-3.5 h-3.5" />
                    {card.title}
                  </p>
                  <p className="text-[11px] sm:text-xs leading-snug text-white/80">{card.text}</p>
                </div>
              ))}
            </div>

            <p className="mt-3 text-[10px] sm:text-[11px] text-white/55">{c.note}</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}