import React from 'react';
import { motion } from 'framer-motion';
import { Sun, Droplets, Wind, Sprout } from 'lucide-react';
import { useLang } from '@/lib/LanguageContext';

const ESTACION_IMG = "https://media.base44.com/images/public/6a0001949163ade945a0c48b/29fa2f0e6_etcionsolardefiltrado.JPG";

const FUNCIONES = [
  { icon: Droplets, color: 'text-cyan-600', bg: 'bg-cyan-50', border: 'border-cyan-200', num_es: '1,800 L', num_en: '1,800 L', label_es: 'cada 4 horas de filtración', label_en: 'every 4 hours of filtration' },
  { icon: Wind, color: 'text-sky-600', bg: 'bg-sky-50', border: 'border-sky-200', num_es: 'Oxigenación', num_en: 'Oxygenation', label_es: 'del sistema de canales', label_en: 'of the canal system' },
  { icon: Sprout, color: 'text-emerald-600', bg: 'bg-emerald-50', border: 'border-emerald-200', num_es: 'Riego', num_en: 'Irrigation', label_es: 'estación de riego solar', label_en: 'solar irrigation station' },
];

export default function EstacionSolar() {
  const { lang } = useLang();
  const lng = lang === 'en' ? 'en' : 'es';

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-amber-50/30 to-white">
      <div className="max-w-5xl mx-auto">
        {/* Tarjeta principal con foto */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-3xl overflow-hidden shadow-2xl"
        >
          {/* Foto con overlay */}
          <div className="relative h-64 sm:h-80">
            <img src={ESTACION_IMG} alt="Estación solar de filtrado" className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/90 text-black text-xs font-bold uppercase tracking-widest mb-3">
                <Sun className="w-3.5 h-3.5" />
                {lng === 'en' ? 'Off-Grid Technology' : 'Tecnología Off-Grid'}
              </div>
              <h2 className="font-heading text-2xl sm:text-4xl font-bold text-white leading-tight mb-2">
                {lng === 'en' ? 'Solar Filtration Station' : 'Estación Solar de Filtrado'}
              </h2>
              <p className="text-white/80 text-sm max-w-lg leading-relaxed">
                {lng === 'en'
                  ? 'A solar-powered station installed directly in the field that filters, oxygenates and irrigates — all without conventional electricity.'
                  : 'Una estación alimentada por energía solar instalada directamente en campo que filtra, oxigena y riega — todo sin electricidad convencional.'}
              </p>
            </div>
          </div>

          {/* Tarjetas de funciones */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-px bg-border/40">
            {FUNCIONES.map((f, i) => {
              const Icon = f.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className={`p-5 text-center ${f.bg} ${f.border} border-t-2 sm:border-t-0 sm:border-l-2`}
                >
                  <div className={`inline-flex items-center justify-center w-10 h-10 rounded-full bg-white ${f.color} mb-2`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <p className="font-heading text-lg font-bold text-foreground">{lng === 'en' ? f.num_en : f.num_es}</p>
                  <p className="text-xs text-muted-foreground leading-tight mt-0.5">{lng === 'en' ? f.label_en : f.label_es}</p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}