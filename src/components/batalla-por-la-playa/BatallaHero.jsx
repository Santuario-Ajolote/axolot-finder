import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Users, HeartHandshake, BookOpen, Waves, Globe } from 'lucide-react';
import { META, IMAGES } from '@/lib/batallaPlayaContent';

export default function BatallaHero({ lang }) {
  const isEs = lang === 'es';
  return (
    <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
      {/* Background: aerial beach photo */}
      <div className="absolute inset-0">
        <img src={IMAGES.aerea} alt="Vista aérea de Playa Las Cocinas, Punta de Mita, Nayarit" className="w-full h-full object-cover" loading="eager" />
        <div className="absolute inset-0 bg-gradient-to-b from-cyan-900/50 via-teal-800/40 to-emerald-900/70" />
      </div>

      {/* Decorative waves */}
      <div className="absolute bottom-0 left-0 right-0 z-10">
        <svg viewBox="0 0 1440 80" className="w-full h-12 sm:h-16" preserveAspectRatio="none">
          <path fill="#fef3c7" d="M0,40 C240,80 480,0 720,30 C960,60 1200,20 1440,50 L1440,80 L0,80 Z" />
          <path fill="#fcd34d" opacity="0.6" d="M0,50 C240,30 480,70 720,45 C960,20 1200,60 1440,40 L1440,80 L0,80 Z" />
        </svg>
      </div>

      <div className="relative z-20 max-w-5xl mx-auto px-4 sm:px-6 text-center py-16">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          {/* Logo */}
          <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.2, duration: 0.6 }} className="flex justify-center mb-4">
            <img src={IMAGES.logo} alt="Logo Batalla por la Playa" className="w-28 h-28 sm:w-36 sm:h-36 rounded-full shadow-2xl border-4 border-white object-cover" />
          </motion.div>

          {/* Badge */}
          <span className="inline-flex items-center gap-1.5 bg-amber-400 text-amber-900 text-[10px] sm:text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-3 shadow-lg">
            <Globe className="w-3 h-3" /> {isEs ? 'Turismo Responsable · Nayarit, México' : 'Responsible Tourism · Nayarit, Mexico'}
          </span>

          {/* Title */}
          <h1 className="font-heading text-3xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-2 text-white drop-shadow-xl">
            {isEs ? 'Batalla por la Playa' : 'Battle for the Beach'}
          </h1>
          <p className="text-sm sm:text-lg text-amber-100 font-semibold mb-3">
            {isEs ? 'Playa Las Cocinas · Punta de Mita · Nayarit' : 'Playa Las Cocinas · Punta de Mita · Nayarit'}
          </p>
          <p className="text-xs sm:text-base text-white/85 max-w-xl mx-auto mb-5 leading-relaxed">
            {isEs
              ? 'Una comunidad se organizó para defender 20 metros de playa. El turismo responsable ahora alimenta la lucha por restaurar la costa mexicana.'
              : 'A community organized to defend 20 meters of beach. Responsible tourism now fuels the fight to restore the Mexican coast.'}
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap gap-2 justify-center">
            <a href="#historia" className="inline-flex items-center gap-1.5 bg-white text-teal-800 font-bold px-4 py-2 rounded-lg text-xs sm:text-sm hover:bg-amber-50 transition-colors shadow-lg">
              <BookOpen className="w-3.5 h-3.5" /> {isEs ? 'Conoce la Historia' : 'Know the Story'}
            </a>
            <a href="#turismo" className="inline-flex items-center gap-1.5 bg-orange-500 text-white font-bold px-4 py-2 rounded-lg text-xs sm:text-sm hover:bg-orange-600 transition-colors shadow-lg">
              <Waves className="w-3.5 h-3.5" /> {isEs ? 'Turismo que Protege' : 'Tourism that Protects'}
            </a>
            <a href="#comunidad" className="inline-flex items-center gap-1.5 bg-white/15 backdrop-blur-sm text-white font-semibold px-4 py-2 rounded-lg text-xs sm:text-sm border border-white/40 hover:bg-white/25 transition-colors">
              <Users className="w-3.5 h-3.5" /> {isEs ? 'La Comunidad' : 'The Community'}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}