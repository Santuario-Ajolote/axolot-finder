import React from 'react';
import { motion } from 'framer-motion';
import { Droplets, Microscope, Thermometer } from 'lucide-react';
import { useLang } from '@/lib/LanguageContext';
import { HUMEDAL_EXPLICACION } from '@/lib/biofiltrosContent';

export default function HumedalArtificial() {
  const { lang } = useLang();
  const lng = lang === 'en' ? 'en' : 'es';
  const parrafos = lng === 'en' ? HUMEDAL_EXPLICACION.parrafos_en : HUMEDAL_EXPLICACION.parrafos_es;

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-cyan-50/40 to-white">
      <div className="max-w-4xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <div className="flex items-center gap-2 mb-4">
            <Droplets className="w-5 h-5 text-cyan-600" />
            <span className="text-xs font-bold uppercase tracking-widest text-cyan-700">
              {lng === 'en' ? 'Scientific basis' : 'Base científica'}
            </span>
          </div>
          <h2 className="font-heading text-2xl sm:text-4xl font-bold text-foreground mb-6">
            {lng === 'en' ? HUMEDAL_EXPLICACION.titulo_en : HUMEDAL_EXPLICACION.titulo_es}
          </h2>

          <div className="space-y-4 text-sm text-muted-foreground leading-relaxed mb-8">
            {parrafos.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          <div className="grid sm:grid-cols-3 gap-4 mb-8">
            {HUMEDAL_EXPLICACION.stats.map((stat, i) => (
              <div key={i} className="rounded-xl bg-cyan-50 border border-cyan-200 p-4 text-center">
                <p className="font-heading text-xl font-bold text-cyan-700">{stat.valor}</p>
                <p className="text-xs text-cyan-800 font-semibold">{lng === 'en' ? stat.label_en : stat.label_es}</p>
              </div>
            ))}
          </div>

          <div className="grid sm:grid-cols-3 gap-4">
            <div className="rounded-xl border border-border/50 bg-card p-4 text-center">
              <Droplets className="w-6 h-6 text-cyan-600 mx-auto mb-2" />
              <p className="text-xs font-bold text-foreground">{lng === 'en' ? 'Subsurface flow' : 'Flujo subsuperficial'}</p>
              <p className="text-[11px] text-muted-foreground mt-0.5">{lng === 'en' ? 'Water never exposed to air' : 'Agua nunca expuesta al aire'}</p>
            </div>
            <div className="rounded-xl border border-border/50 bg-card p-4 text-center">
              <Microscope className="w-6 h-6 text-emerald-600 mx-auto mb-2" />
              <p className="text-xs font-bold text-foreground">{lng === 'en' ? 'Bacterial biofilm' : 'Biofilm bacteriano'}</p>
              <p className="text-[11px] text-muted-foreground mt-0.5">{lng === 'en' ? 'Decomposes organic matter' : 'Descompone materia orgánica'}</p>
            </div>
            <div className="rounded-xl border border-border/50 bg-card p-4 text-center">
              <Thermometer className="w-6 h-6 text-amber-600 mx-auto mb-2" />
              <p className="text-xs font-bold text-foreground">{lng === 'en' ? 'Year-round active' : 'Activo todo el año'}</p>
              <p className="text-[11px] text-muted-foreground mt-0.5">{lng === 'en' ? 'Roots + microbes in winter' : 'Raíces + microbios en invierno'}</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}