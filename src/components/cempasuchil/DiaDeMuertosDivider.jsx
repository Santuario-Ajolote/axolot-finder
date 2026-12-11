import React from 'react';
import { motion } from 'framer-motion';

// Calavera Catrina decorativa en SVG
function CatrinaSVG({ className = '' }) {
  return (
    <svg viewBox="0 0 100 120" className={className} fill="currentColor">
      <circle cx="50" cy="35" r="28" />
      <circle cx="40" cy="32" r="4" fill="white" />
      <circle cx="60" cy="32" r="4" fill="white" />
      <path d="M35 45 Q50 55 65 45" stroke="white" strokeWidth="2" fill="none" />
      <path d="M42 48 L42 52 M50 50 L50 54 M58 48 L58 52" stroke="white" strokeWidth="1.5" />
      <path d="M30 15 Q50 0 70 15 Q65 10 50 8 Q35 10 30 15" />
      <path d="M20 65 Q50 80 80 65 Q75 95 50 100 Q25 95 20 65" opacity="0.7" />
    </svg>
  );
}

function PapelPicadoSVG({ className = '' }) {
  return (
    <svg viewBox="0 0 200 40" className={className} fill="currentColor">
      <rect x="0" y="0" width="200" height="30" />
      <path d="M0 30 L10 38 L20 30 L30 38 L40 30 L50 38 L60 30 L70 38 L80 30 L90 38 L100 30 L110 38 L120 30 L130 38 L140 30 L150 38 L160 30 L170 38 L180 30 L190 38 L200 30" stroke="currentColor" strokeWidth="0" />
      <circle cx="20" cy="12" r="4" fill="white" opacity="0.6" />
      <circle cx="60" cy="12" r="4" fill="white" opacity="0.6" />
      <circle cx="100" cy="12" r="4" fill="white" opacity="0.6" />
      <circle cx="140" cy="12" r="4" fill="white" opacity="0.6" />
      <circle cx="180" cy="12" r="4" fill="white" opacity="0.6" />
    </svg>
  );
}

export default function DiaDeMuertosDivider({ title = 'Continúa la investigación', color = 'orange' }) {
  const colors = {
    orange: { bg: 'bg-orange-600', text: 'text-amber-100', catrina: 'text-orange-300' },
    rose: { bg: 'bg-rose-700', text: 'text-rose-100', catrina: 'text-rose-300' },
    amber: { bg: 'bg-amber-600', text: 'text-amber-100', catrina: 'text-amber-300' },
  };
  const c = colors[color] || colors.orange;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="relative my-6"
    >
      {/* Papel picado superior */}
      <div className={`absolute -top-3 left-0 right-0 flex justify-center ${c.text} opacity-30`}>
        <PapelPicadoSVG className="w-full max-w-md h-6" />
      </div>

      <div className={`${c.bg} px-6 py-4 rounded-xl flex items-center gap-3 shadow-md`}>
        <CatrinaSVG className={`w-8 h-10 ${c.catrina} flex-shrink-0`} />
        <div className="flex-1">
          <p className={`font-heading text-sm sm:text-base font-bold ${c.text}`}>{title}</p>
        </div>
        <CatrinaSVG className={`w-8 h-10 ${c.catrina} flex-shrink-0 scale-x-[-1]`} />
      </div>
    </motion.div>
  );
}