import React from 'react';
import { motion } from 'framer-motion';
import { Leaf, Recycle, Fuel, Star, Flame } from 'lucide-react';
import { useLang } from '@/lib/LanguageContext';
import { IMAGES } from '@/lib/turismoContent';
import { Nochebuena, Greca } from '@/components/turismo/TurismoOrnaments';

const BUTTONS = [
  {
    icon: Recycle,
    label_es: 'Economía Circular',
    label_en: 'Circular Economy',
    color: 'bg-emerald-600 hover:bg-emerald-700',
  },
  {
    icon: Leaf,
    label_es: 'Turismo Ecológico',
    label_en: 'Ecological Tourism',
    color: 'bg-amber-600 hover:bg-amber-700',
  },
  {
    icon: Fuel,
    label_es: 'No usamos motores de gasolina',
    label_en: 'No gasoline motors',
    color: 'bg-teal-700 hover:bg-teal-800',
  },
];

export default function TurismoHero() {
  const { lang } = useLang();

  return (
    <section className="relative overflow-hidden">
      {/* Fondo: posada en trajinera */}
      <div className="absolute inset-0">
        <img
          src={IMAGES.hero}
          alt="Posada navideña en trajinera por los canales de Xochimilco"
          className="h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-emerald-950/60 to-black/85" />
      </div>

      {/* Nochebuenas decorativas */}
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2 }}
        className="pointer-events-none absolute left-2 top-16 h-12 w-12 rotate-12 opacity-90 sm:h-16 sm:w-16"
      >
        <Nochebuena className="h-full w-full" />
      </motion.div>
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3 }}
        className="pointer-events-none absolute right-2 top-20 h-10 w-10 -rotate-6 opacity-85 sm:h-14 sm:w-14"
      >
        <Nochebuena className="h-full w-full" />
      </motion.div>
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.4 }}
        className="pointer-events-none absolute bottom-24 left-1 h-8 w-8 rotate-45 opacity-75 sm:h-12 sm:w-12"
      >
        <Nochebuena className="h-full w-full" />
      </motion.div>

      {/* Aviso de temporada de posadas */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="absolute left-0 right-0 top-0 z-10"
      >
        <div className="bg-gradient-to-r from-red-800 via-red-700 to-emerald-800 px-4 py-2 text-center">
          <div className="flex flex-wrap items-center justify-center gap-2">
            <Star className="h-4 w-4 shrink-0 text-amber-300" />
            <span className="text-xs font-bold tracking-wide text-white sm:text-sm">
              {lang === 'es'
                ? '✦ Temporada de Posadas — Diciembre en Xochimilco ✦'
                : '✦ Posada Season — December in Xochimilco ✦'}
            </span>
            <Star className="h-4 w-4 shrink-0 text-amber-300" />
          </div>
        </div>
        <Greca className="h-2 w-full opacity-60" />
      </motion.div>

      <div className="relative mx-auto max-w-6xl px-4 pb-14 pt-24 sm:px-6 sm:pb-16 sm:pt-28 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl"
        >
          <div className="mb-4 flex items-center gap-2">
            <Nochebuena className="h-8 w-8 shrink-0" />
            <div className="inline-flex items-center gap-2 rounded-full bg-emerald-600/90 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-white">
              <Leaf className="h-3.5 w-3.5" />
              {lang === 'es' ? 'Turismo Comunitario · Xochimilco' : 'Community Tourism · Xochimilco'}
            </div>
            <Nochebuena className="h-8 w-8 shrink-0" />
          </div>

          <h1 className="mb-3 font-heading text-4xl font-bold leading-[1.1] text-white drop-shadow-lg sm:text-5xl lg:text-6xl">
            {lang === 'es' ? 'Turismo que rescata al' : 'Tourism that rescues the'}
            <span className="block text-amber-300">
              {lang === 'es' ? 'Ajolote Mexicano' : 'Mexican Axolotl'}
            </span>
          </h1>

          <p className="mb-6 max-w-2xl text-lg leading-relaxed text-white/90">
            {lang === 'es'
              ? 'Recorre los canales de Xochimilco en trajineras, de la mano de guías expertos y comunidades locales. Conoce el hermoso humedal de Xochimilco.'
              : 'Explore the canals of Xochimilco on trajineras, alongside expert guides and local communities. Discover the beautiful wetland of Xochimilco.'}
          </p>

          {/* Posadas: temporada navideña */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
            className="mb-7 inline-flex items-center gap-3 rounded-xl border border-amber-400/50 bg-red-950/60 px-4 py-2.5 backdrop-blur-sm"
          >
            <Flame className="h-6 w-6 shrink-0 text-amber-300" />
            <p className="text-xs font-medium text-amber-100 sm:text-sm">
              {lang === 'es'
                ? '✦ Vive las posadas en trajinera: luces, ponche y nochebuenas — Reserva en diciembre ✦'
                : '✦ Live the posadas by trajinera: lights, ponche and poinsettias — Book in December ✦'}
            </p>
          </motion.div>

          {/* 3 botones */}
          <div className="flex flex-col gap-3 sm:flex-row">
            {BUTTONS.map((btn, i) => (
              <motion.button
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + i * 0.1 }}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className={`inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-bold text-white shadow-lg transition-colors ${btn.color}`}
              >
                <btn.icon className="h-4 w-4 shrink-0" />
                <span className="text-center leading-tight">{lang === 'es' ? btn.label_es : btn.label_en}</span>
              </motion.button>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Greca prehispánica + nochebuenas al pie */}
      <div className="absolute bottom-0 left-0 right-0">
        <div className="flex items-end justify-around pb-1 opacity-40">
          {[...Array(8)].map((_, i) => (
            <Nochebuena key={i} className="h-6 w-6 sm:h-10 sm:w-10" />
          ))}
        </div>
        <Greca className="h-3 w-full opacity-70" />
      </div>
    </section>
  );
}