import React from 'react';
import { motion } from 'framer-motion';
import { Droplets, Leaf, Sun, Users } from 'lucide-react';
import { useLang } from '@/lib/LanguageContext';

export default function BiofiltrosHero() {
  const { lang } = useLang();

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-cyan-50 via-emerald-50/40 to-white">
      <div className="absolute top-20 right-10 w-72 h-72 bg-cyan-200/30 rounded-full blur-3xl" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-emerald-200/20 rounded-full blur-3xl" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <span className="inline-block bg-cyan-100 text-cyan-800 text-xs font-bold px-4 py-1.5 rounded-full mb-5 border border-cyan-200">
            {lang === 'es' ? '💧 Proyecto Integral · San Gregorio Atlapulco, Xochimilco' : '💧 Integral Project · San Gregorio Atlapulco, Xochimilco'}
          </span>
          <h1 className="font-heading text-3xl sm:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight text-foreground mb-6">
            {lang === 'es' ? (
              <>Red de Biofiltros, Humedales<br /><span className="text-cyan-700">y Estaciones Solares</span></>
            ) : (
              <>Biofilter Network, Wetlands<br /><span className="text-cyan-700">and Solar Stations</span></>
            )}
          </h1>
          <p className="text-base sm:text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed mb-8">
            {lang === 'es'
              ? 'Infraestructura ecológica de bajo costo para la restauración hídrica de San Gregorio Atlapulco. Combinación de procesos físicos, químicos y biológicos con materiales minerales locales, energía solar y participación comunitaria.'
              : 'Low-cost ecological infrastructure for water restoration in San Gregorio Atlapulco. Combining physical, chemical and biological processes with local mineral materials, solar energy and community participation.'}
          </p>
          <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
            {[
              { icon: Droplets, label: lang === 'es' ? 'Biofiltros' : 'Biofilters', color: 'text-cyan-600 bg-cyan-50' },
              { icon: Leaf, label: lang === 'es' ? 'Humedales' : 'Wetlands', color: 'text-emerald-600 bg-emerald-50' },
              { icon: Sun, label: lang === 'es' ? 'Energía solar' : 'Solar energy', color: 'text-amber-600 bg-amber-50' },
              { icon: Users, label: lang === 'es' ? 'Ciencia ciudadana' : 'Citizen science', color: 'text-purple-600 bg-purple-50' },
            ].map((item, i) => (
              <span key={i} className={`inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold px-3 py-1.5 rounded-full ${item.color}`}>
                <item.icon className="w-4 h-4" />
                {item.label}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}