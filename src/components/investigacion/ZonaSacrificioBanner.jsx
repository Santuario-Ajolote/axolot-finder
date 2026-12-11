import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp, AlertTriangle, ExternalLink } from 'lucide-react';
import ZonaSacrificio from './ZonaSacrificio';

export default function ZonaSacrificioBanner() {
  const [open, setOpen] = useState(false);

  return (
    <div className="rounded-2xl overflow-hidden border-2 shadow-xl" style={{background: 'linear-gradient(135deg, #1a0038 0%, #3b0058 25%, #7f1d1d 60%, #78350f 85%, #451a03 100%)', borderColor: '#8b21a0'}}>
      {/* Banner header — siempre visible */}
      <div className="px-6 pt-6 pb-4">
        {/* Etiqueta superior */}
        <div className="flex items-center gap-2 mb-3">
          <AlertTriangle className="w-4 h-4 text-red-400" />
          <p className="text-xs font-bold uppercase tracking-widest text-red-400">
            Investigación Especial · <span className="text-red-300">Santuario Ajolote · CIMA A.C.</span>
          </p>
        </div>

        <h2 className="font-heading text-3xl sm:text-4xl font-black text-white leading-tight mb-1 flex items-center gap-3">
          <AlertTriangle className="w-8 h-8 text-yellow-400 flex-shrink-0" /> Xochimilco:
        </h2>
        <h2 className="font-heading text-3xl sm:text-4xl font-black text-red-500 leading-tight mb-3">
          Zona de Sacrificio
        </h2>
        <p className="text-red-100/80 text-sm sm:text-base leading-relaxed mb-2">
          Un análisis histórico, ambiental y sociopolítico de la injusticia ecológica en el humedal del ajolote
        </p>


        {/* Stats row */}
        <div className="grid grid-cols-3 gap-3 mb-4">
          {[
            { val: '99.4%', label: 'Declive del ajolote silvestre desde 1998', color: 'text-red-400' },
            { val: '10', label: 'Criterios de zona de sacrificio cumplidos', color: 'text-orange-400' },
            { val: '500+ años', label: 'De extractivismo territorial documentado', color: 'text-amber-400' },
          ].map((s) => (
            <div key={s.val} className="rounded-xl p-4" style={{background: 'rgba(80, 10, 10, 0.7)', border: '1px solid rgba(220, 38, 38, 0.35)'}}>
              <p className={`font-black text-lg leading-none mb-2 ${s.color}`}>{s.val}</p>
              <p className="text-xs leading-snug text-red-200/70">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Toggle button */}
        <div className="flex justify-end">
          <button
            onClick={() => setOpen(!open)}
            className="py-2.5 px-5 rounded-xl font-bold text-sm transition-all flex items-center gap-2 bg-yellow-500/20 hover:bg-yellow-500/40 text-yellow-300 border-2 border-yellow-500/70 hover:border-yellow-400"
          >
            {open ? (
              <><ChevronUp className="w-4 h-4" /> Ocultar investigación completa</>
            ) : (
              <>Leer investigación completa <ChevronDown className="w-4 h-4" /></>
            )}
          </button>
        </div>
      </div>

      {/* Contenido expandible */}
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: 'easeInOut' }}
            className="overflow-hidden border-t border-red-800/50"
          >
            <ZonaSacrificio />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}