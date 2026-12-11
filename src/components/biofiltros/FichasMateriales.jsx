import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { useLang } from '@/lib/LanguageContext';
import { FICHAS_MATERIALES } from '@/lib/biofiltrosContent';

export default function FichasMateriales() {
  const { lang } = useLang();
  const lng = lang === 'en' ? 'en' : 'es';
  const [expanded, setExpanded] = useState(null);

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-6xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-10">
          <h2 className="font-heading text-2xl sm:text-4xl font-bold text-foreground mb-3">
            {lng === 'en' ? 'Filter Media Catalog' : 'Catálogo de Materiales Filtrantes'}
          </h2>
          <p className="text-sm text-muted-foreground max-w-2xl mx-auto">
            {lng === 'en'
              ? '12 technical sheets of filter materials. We distinguish between physical filtration, adsorption, ionic exchange, biological support and demonstrated removal.'
              : '12 fichas técnicas de materiales filtrantes. Distinguimos entre filtración física, adsorción, intercambio iónico, soporte biológico y remoción demostrada.'}
          </p>
        </motion.div>

        <div className="space-y-3">
          {FICHAS_MATERIALES.map((ficha, i) => (
            <div key={ficha.num} className="rounded-xl border-2 border-border/50 overflow-hidden bg-card">
              <button
                onClick={() => setExpanded(expanded === i ? null : i)}
                className="w-full flex items-center justify-between gap-3 px-4 sm:px-5 py-3.5 text-left hover:bg-accent/30 transition-colors"
              >
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  <span className="flex-shrink-0 w-8 h-8 rounded-full bg-cyan-600 text-white text-xs font-bold flex items-center justify-center">
                    {ficha.num}
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-bold text-sm text-foreground leading-tight">
                      {lng === 'en' ? ficha.nombre_en : ficha.nombre}
                    </h3>
                    <p className="text-[11px] text-muted-foreground truncate">{lng === 'en' ? ficha.tipo_en : ficha.tipo_es}</p>
                  </div>
                </div>
                {expanded === i ? <ChevronUp className="w-4 h-4 text-cyan-600 flex-shrink-0" /> : <ChevronDown className="w-4 h-4 text-cyan-600 flex-shrink-0" />}
              </button>

              <AnimatePresence>
                {expanded === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    <div className="px-4 sm:px-5 pb-5 pt-1 border-t border-border/40 space-y-3">
                      <Field label={lng === 'en' ? 'Function' : 'Función'} value={lng === 'en' ? ficha.funcion_en : ficha.funcion_es} />
                      <Field label={lng === 'en' ? 'What it retains' : 'Qué retiene'} value={lng === 'en' ? ficha.retiene_en : ficha.retiene_es} />
                      <Field label={lng === 'en' ? 'Advantage' : 'Ventaja'} value={lng === 'en' ? ficha.ventaja_en : ficha.ventaja_es} />
                      <Field label={lng === 'en' ? 'Limitation' : 'Limitación'} value={lng === 'en' ? ficha.limitacion_en : ficha.limitacion_es} />
                      <Field label={lng === 'en' ? 'Proposed location' : 'Ubicación propuesta'} value={lng === 'en' ? ficha.ubicacion_en : ficha.ubicacion_es} />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Field({ label, value }) {
  return (
    <div>
      <p className="text-[11px] font-bold text-muted-foreground uppercase tracking-wide mb-0.5">{label}</p>
      <p className="text-xs text-foreground/80 leading-relaxed">{value}</p>
    </div>
  );
}