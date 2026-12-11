import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Clock, MessageCircle, ChevronDown } from 'lucide-react';
import { useLang } from '@/lib/LanguageContext';
import { TOURS, WHATSAPP_URL } from '@/lib/turismoContent';
import { Greca } from '@/components/turismo/TurismoOrnaments';

export default function TurismoToursGrid() {
  const { lang } = useLang();
  const [expanded, setExpanded] = useState(null);

  return (
    <section id="tours" className="py-14 px-4 sm:px-6 lg:px-8 relative overflow-hidden scroll-mt-24 bg-gradient-to-b from-red-50 via-emerald-50/70 to-amber-50/60 dark:from-red-950/20 dark:via-emerald-950/20 dark:to-amber-950/10">
      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-red-200 to-emerald-200 text-emerald-900 text-xs font-bold uppercase tracking-widest mb-3 border border-red-300/50">
            ✦ {lang === 'es' ? `${TOURS.length} Experiencias` : `${TOURS.length} Experiences`} ✦
          </div>
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-foreground mb-2">
            {lang === 'es' ? 'Nuestras Propuestas Turísticas' : 'Our Tourism Experiences'}
          </h2>
          <p className="text-sm text-muted-foreground max-w-xl mx-auto">
            {lang === 'es'
              ? 'Trajineras con remo manual · 5am–19:00 hrs · 365 días al año'
              : 'Trajineras con remo manual · 5am–7pm · 365 days a year'}
          </p>
          <Greca className="mx-auto mt-3 h-2 w-40 opacity-50" color="#B91C1C" />
        </motion.div>

        {/* Compact grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {TOURS.map((tour, i) => {
            const isOpen = expanded === tour.id;
            return (
              <motion.div
                key={tour.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (i % 3) * 0.08 }}
                className="rounded-xl overflow-hidden bg-card border-2 border-emerald-200 dark:border-emerald-900/40 shadow-sm hover:shadow-lg hover:border-red-400 dark:hover:border-red-600 transition-all"
              >
                {/* Compact image */}
                <div className="relative h-28 overflow-hidden">
                  <img
                    src={tour.image}
                    alt={lang === 'es' ? tour.nombre_es : tour.nombre_en}
                    className="w-full h-full object-cover"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t ${tour.color} opacity-25 mix-blend-multiply`} />
                  <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/70 via-black/30 to-transparent" />
                  <div className="absolute top-2 left-2 w-6 h-6 rounded-full bg-gradient-to-br from-red-600 to-amber-500 text-white font-bold flex items-center justify-center text-xs shadow">
                    {tour.num}
                  </div>
                  <div className="absolute top-2 right-2 text-xs text-amber-300">✦</div>
                  <div className="absolute bottom-1.5 left-2 right-2">
                    <h3 className="font-bold text-white text-xs leading-tight drop-shadow line-clamp-2">
                      {lang === 'es' ? tour.nombre_es : tour.nombre_en}
                    </h3>
                  </div>
                </div>

                {/* Compact body */}
                <div className="p-3 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 text-[11px] text-emerald-700 dark:text-emerald-400 font-medium">
                      <Clock className="w-3 h-3" />
                      {lang === 'es' ? tour.duracion_es : tour.duracion_en}
                    </span>
                    <span className="font-heading text-sm font-bold text-emerald-700 dark:text-emerald-400">
                      {tour.precio_principal}
                    </span>
                  </div>
                  <div className="text-[10px] text-muted-foreground leading-tight">
                    {lang === 'es' ? tour.precio_detalle_es : tour.precio_detalle_en}
                  </div>

                  {/* Expandable details */}
                  <button
                    onClick={() => setExpanded(isOpen ? null : tour.id)}
                    className="w-full flex items-center justify-center gap-1 text-[11px] text-muted-foreground hover:text-foreground transition-colors py-1"
                  >
                    {isOpen
                      ? (lang === 'es' ? 'Ver menos' : 'Show less')
                      : (lang === 'es' ? 'Ver detalles' : 'Show details')}
                    <ChevronDown className={`w-3 h-3 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                  </button>

                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="space-y-2 pt-1 border-t border-border"
                    >
                      <p className="text-[11px] text-muted-foreground leading-relaxed">
                        {lang === 'es' ? tour.desc_es : tour.desc_en}
                      </p>
                      <div className="space-y-0.5">
                        {tour.incluye_es.map((item, idx) => (
                          <div key={idx} className="flex items-start gap-1 text-[10px] text-muted-foreground">
                            <span className="text-emerald-600 mt-0.5">✓</span>
                            <span>{lang === 'es' ? item : tour.incluye_en[idx]}</span>
                          </div>
                        ))}
                      </div>
                      <div className="text-[10px] text-muted-foreground">
                        {lang === 'es' ? tour.precio_detalle_es : tour.precio_detalle_en}
                      </div>
                      {tour.precio_grupal && (
                        <div className="text-[10px] font-semibold text-amber-700 dark:text-amber-500">
                          {lang === 'es' ? 'Grupales: ' : 'Group: '}{tour.precio_grupal}
                        </div>
                      )}
                      {tour.fechas_es && (
                        <div className="text-[10px] text-red-600 dark:text-red-400 font-medium">
                          {lang === 'es' ? tour.fechas_es : tour.fechas_en}
                        </div>
                      )}
                      {tour.extras.length > 0 && (
                        <div className="space-y-0.5 pt-1">
                          {tour.extras.map((ex, idx) => (
                            <div key={idx} className="text-[10px] text-muted-foreground flex justify-between">
                              <span>{lang === 'es' ? ex.idioma_es : ex.idioma_en}</span>
                              <span className="font-medium">{ex.precio}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </motion.div>
                  )}

                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold transition-colors"
                  >
                    <MessageCircle className="w-3 h-3" />
                    {lang === 'es' ? 'Reservar' : 'Book'}
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}