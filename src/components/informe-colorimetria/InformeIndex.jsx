import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { List, Download, ChevronDown } from 'lucide-react';
import { INDICE_SECCIONES } from '@/lib/informeColorimetriaContent';

export default function InformeIndex() {
  const [open, setOpen] = useState(false);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setOpen(false);
  };

  return (
    <div className="sticky top-16 z-30 bg-white/95 backdrop-blur-lg border-b border-emerald-200 shadow-sm print:hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between py-3">
          <button
            onClick={() => setOpen(!open)}
            className="flex items-center gap-2 text-sm font-bold text-emerald-800 hover:text-emerald-600 transition-colors"
          >
            <List className="w-4 h-4" />
            Índice del informe
            <ChevronDown className={`w-4 h-4 transition-transform ${open ? 'rotate-180' : ''}`} />
          </button>
          <button
            onClick={() => window.print()}
            className="flex items-center gap-1.5 text-xs font-semibold text-emerald-600 hover:text-emerald-800 transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            Descargar / Imprimir
          </button>
        </div>
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-1 pb-4">
                {INDICE_SECCIONES.map((sec) => (
                  <button
                    key={sec.id}
                    onClick={() => scrollTo(sec.id)}
                    className="text-left text-xs sm:text-sm text-emerald-700 hover:bg-emerald-50 rounded-lg px-2.5 py-1.5 transition-colors"
                  >
                    <span className="font-bold text-emerald-500">{sec.num}.</span> {sec.titulo}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}