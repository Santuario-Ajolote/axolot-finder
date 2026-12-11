import React from 'react';
import { motion } from 'framer-motion';
import { useLang } from '@/lib/LanguageContext';
import { VEGETACION_FICHAS, TECH_IMAGES } from '@/lib/biofiltrosContent';

export default function VegetacionFiltrante() {
  const { lang } = useLang();
  const lng = lang === 'en' ? 'en' : 'es';

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-emerald-50/30 to-white">
      <div className="max-w-6xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-8">
          <span className="inline-block bg-emerald-100 text-emerald-800 text-xs font-bold px-4 py-1.5 rounded-full mb-4 border border-emerald-200">
            {lng === 'en' ? '🌿 How each plant cleans the water' : '🌿 Cómo cada planta limpia el agua'}
          </span>
          <h2 className="font-heading text-2xl sm:text-4xl font-bold text-foreground mb-3">
            {lng === 'en' ? 'Filtering Vegetation' : 'Vegetación Filtrante'}
          </h2>
          <p className="text-sm text-muted-foreground max-w-2xl mx-auto mb-6">
            {lng === 'en'
              ? 'Six aquatic plant species with documented phytoremediation capacity for heavy metals, nutrients and bacteria in constructed wetlands.'
              : 'Seis especies de plantas acuáticas con capacidad de fitorremediación documentada para metales pesados, nutrientes y bacterias en humedales construidos.'}
          </p>
          <img
            src={TECH_IMAGES.vegetacionFiltrante}
            alt={lng === 'en' ? 'Filtering vegetation gallery' : 'Galería de vegetación filtrante'}
            className="w-full max-h-80 object-contain rounded-2xl shadow-md mx-auto mb-8 bg-white"
          />
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-5">
          {VEGETACION_FICHAS.map((planta, i) => (
            <motion.div
              key={planta.nombre_cientifico}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="rounded-2xl border-2 border-emerald-100 bg-white overflow-hidden shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="bg-gradient-to-r from-emerald-50 to-cyan-50 p-4 border-b border-emerald-100">
                <h3 className="font-heading font-bold text-base text-emerald-900 leading-tight">{planta.nombre_comun}</h3>
                <p className="text-xs italic text-emerald-700">{planta.nombre_cientifico}</p>
                <div className="flex flex-wrap gap-2 mt-1">
                  <span className="text-[10px] font-semibold text-muted-foreground bg-white/60 px-2 py-0.5 rounded-full">{planta.familia}</span>
                </div>
              </div>
              <div className="p-4 space-y-3">
                <div>
                  <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wide mb-0.5">
                    {lng === 'en' ? 'Habitat' : 'Hábitat'}
                  </p>
                  <p className="text-xs text-foreground/80">{lng === 'en' ? planta.habitat_en : planta.habitat_es}</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wide mb-0.5">
                    {lng === 'en' ? 'How it cleans water' : 'Cómo limpia el agua'}
                  </p>
                  <p className="text-xs text-foreground/80 leading-relaxed">{lng === 'en' ? planta.accion_en : planta.accion_es}</p>
                </div>
                <div className="rounded-lg bg-cyan-50 border border-cyan-100 p-2">
                  <p className="text-[10px] font-bold text-cyan-700 uppercase tracking-wide mb-0.5">
                    {lng === 'en' ? 'Documented efficiency' : 'Eficiencia documentada'}
                  </p>
                  <p className="text-xs text-cyan-900">{lng === 'en' ? planta.eficiencia_en : planta.eficiencia_es}</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wide mb-0.5">
                    {lng === 'en' ? 'Placement in wetland' : 'Ubicación en el humedal'}
                  </p>
                  <p className="text-xs text-foreground/80">{lng === 'en' ? planta.ubicacion_en : planta.ubicacion_es}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}