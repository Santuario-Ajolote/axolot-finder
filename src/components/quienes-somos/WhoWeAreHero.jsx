import React from 'react';
import { motion } from 'framer-motion';
import { TriangleAlert } from 'lucide-react';
import { useLang } from '@/lib/LanguageContext';

const CRISIS_IMG = 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/166738265_MURTEDELAJOLOTE.jpg';

const STATS_ES = [
  { value: '3,000+', label: 'árboles reforestados' },
  { value: '2', label: 'cooperativas creadas' },
  { value: '2', label: 'ajolotarios' },
  { value: '40+', label: 'demandas legales' },
];

const STATS_EN = [
  { value: '3,000+', label: 'trees reforested' },
  { value: '2', label: 'cooperatives created' },
  { value: '2', label: 'axolotl refuges' },
  { value: '40+', label: 'legal actions' },
];

const ACTIONS_ES = [
  { icon: '🌳', text: 'Reforestación' },
  { icon: '💧', text: 'Biofiltros' },
  { icon: '🤝', text: '2 Cooperativas' },
  { icon: '🦎', text: '2 Ajolotarios' },
  { icon: '🐢', text: 'Rescate de tortugas' },
  { icon: '🌾', text: 'Chinampas desde cero' },
  { icon: '🌶️', text: 'Chile Chicuarote' },
  { icon: '⚖️', text: '40+ Demandas legales' },
  { icon: '🔬', text: 'Investigación científica' },
];

const ACTIONS_EN = [
  { icon: '🌳', text: 'Reforestation' },
  { icon: '💧', text: 'Biofilters' },
  { icon: '🤝', text: '2 Cooperatives' },
  { icon: '🦎', text: '2 Axolotl refuges' },
  { icon: '🐢', text: 'Turtle rescue' },
  { icon: '🌾', text: 'Chinampas from scratch' },
  { icon: '🌶️', text: 'Chile Chicuarote' },
  { icon: '⚖️', text: '40+ Legal actions' },
  { icon: '🔬', text: 'Scientific research' },
];

export default function WhoWeAreHero() {
  const { lang } = useLang();
  const stats = lang === 'en' ? STATS_EN : STATS_ES;
  const actions = lang === 'en' ? ACTIONS_EN : ACTIONS_ES;

  return (
    <section className="relative overflow-hidden">
      {/* Background image */}
      <img src={CRISIS_IMG} alt="Crisis ambiental en Xochimilco" className="absolute inset-0 w-full h-full object-cover" />
      {/* Red-yellow urgency overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-purple-950/95 via-purple-900/90 to-amber-900/70" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30" />

      {/* Content */}
      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 w-full">
        {/* Warning badge */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex justify-center mb-4"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-yellow-400 text-red-950 text-xs font-black uppercase tracking-widest shadow-lg">
            <TriangleAlert className="w-4 h-4" />
            {lang === 'en' ? 'Environmental Crisis' : 'Crisis Ambiental'}
          </span>
        </motion.div>

        {/* Main heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-center"
        >
          <h1 className="font-heading text-3xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.1] tracking-tight">
            {lang === 'en' ? 'Who We Are' : '¿Quiénes Somos?'}
          </h1>
          <p className="mt-3 text-lg sm:text-2xl font-bold text-yellow-300">
            {lang === 'en'
              ? 'A community that decided not to stand by.'
              : 'Una comunidad que decidió no quedarse con los brazos cruzados.'}
          </p>
        </motion.div>

        {/* Data stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-4"
        >
          {stats.map((s, i) => (
            <div key={i} className="rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 px-3 py-3 text-center">
              <p className="text-xl sm:text-3xl font-black text-yellow-300 leading-none">{s.value}</p>
              <p className="mt-1 text-[10px] sm:text-xs text-white/80 font-medium leading-tight">{s.label}</p>
            </div>
          ))}
        </motion.div>

        {/* Sub message */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-5 text-center text-sm sm:text-base text-white/85 max-w-2xl mx-auto leading-relaxed"
        >
          {lang === 'en'
            ? 'The axolotl is dying in polluted waters. But we refused to watch it disappear. Santuario Ajolote · CIMA A.C. works to restore its habitat, its water, and its future.'
            : 'El ajolote está muriendo en aguas contaminadas. Pero nos negamos a verlo desaparecer. Santuario Ajolote · CIMA A.C. trabaja para restaurar su hábitat, su agua y su futuro.'}
        </motion.p>

        {/* Action chips */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-5 flex flex-wrap justify-center gap-2"
        >
          {actions.map((a, i) => (
            <span key={i} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-purple-500/30 border border-purple-300/40 text-xs font-medium text-white backdrop-blur-sm">
              <span>{a.icon}</span>
              {a.text}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}