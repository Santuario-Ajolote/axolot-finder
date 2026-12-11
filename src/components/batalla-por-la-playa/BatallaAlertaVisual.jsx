import React from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, Megaphone } from 'lucide-react';
import { IMAGES } from '@/lib/batallaPlayaContent';

export default function BatallaAlertaVisual({ lang }) {
  const isEs = lang === 'es';
  return (
    <section className="py-6 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-4">
          <span className="inline-flex items-center gap-1.5 bg-red-600 text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">
            <AlertTriangle className="w-3 h-3" /> {isEs ? 'Playa en Alerta' : 'Beach on Alert'}
          </span>
          <h2 className="font-heading text-lg sm:text-2xl font-bold text-emerald-900 mt-2">
            {isEs ? 'La comunidad se organizó y defendió su playa' : 'The community organized and defended its beach'}
          </h2>
        </div>

        {/* Compact visual grid */}
        <div className="grid sm:grid-cols-2 gap-3">
          {/* Image 1: Protest signs */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="relative h-40 sm:h-48 rounded-xl overflow-hidden shadow-lg group"
          >
            <img src={IMAGES.protesta} alt="Pobladores defienden Playa Las Cocinas con cartulinas" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-3">
              <span className="inline-block bg-amber-400 text-amber-900 text-[9px] font-bold uppercase px-2 py-0.5 rounded mb-1">
                {isEs ? 'Resistencia' : 'Resistance'}
              </span>
              <p className="text-white text-xs sm:text-sm font-bold leading-tight drop-shadow">
                {isEs ? '"La playa no se vende, se defiende"' : '"The beach is not sold, it is defended"'}
              </p>
            </div>
          </motion.div>

          {/* Image 2: March */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="relative h-40 sm:h-48 rounded-xl overflow-hidden shadow-lg group"
          >
            <img src={IMAGES.alerta} alt="Marcha contra la privatización de playas en Punta de Mita" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-t from-blue-900/80 via-blue-900/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-3">
              <span className="inline-block bg-orange-500 text-white text-[9px] font-bold uppercase px-2 py-0.5 rounded mb-1">
                {isEs ? 'Movilización' : 'Mobilization'}
              </span>
              <p className="text-white text-xs sm:text-sm font-bold leading-tight drop-shadow">
                {isEs ? 'Pobladores marchan contra la privatización de sus playas' : 'Residents march against the privatization of their beaches'}
              </p>
            </div>
          </motion.div>
        </div>

        {/* Compact info bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="mt-3 bg-emerald-900 rounded-xl p-3 sm:p-4 flex items-start gap-3"
        >
          <Megaphone className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
          <p className="text-cyan-50 text-[11px] sm:text-xs leading-relaxed">
            {isEs
              ? 'Ante la construcción ilegal y el cierre del acceso público, los habitantes de Punta de Mita se organizaron, denunciaron y lograron la revocación de la concesión. La defensa continúa hasta lograr la restauración.'
              : 'Faced with illegal construction and the closure of public access, the residents of Punta de Mita organized, denounced, and achieved the revocation of the concession. The defense continues until restoration is achieved.'}
          </p>
        </motion.div>
      </div>
    </section>
  );
}