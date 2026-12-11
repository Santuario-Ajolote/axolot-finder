import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, ExternalLink } from 'lucide-react';
import { TIMELINE } from '@/lib/batallaPlayaContent';

const ETIQUETA_COLORS = {
  'HECHO DOCUMENTADO': 'bg-emerald-100 text-emerald-700 border-emerald-300',
  'DECLARACIÓN DE LA COMUNIDAD': 'bg-blue-100 text-blue-700 border-blue-300',
  'VERSIÓN DE LA EMPRESA': 'bg-amber-100 text-amber-700 border-amber-300',
  'INFORMACIÓN EN INVESTIGACIÓN': 'bg-purple-100 text-purple-700 border-purple-300',
};

export default function BatallaTimeline({ lang }) {
  const isEs = lang === 'es';
  return (
    <section id="timeline" className="py-12 sm:py-16 bg-white scroll-mt-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-8">
          <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-emerald-900 mb-3">
            {isEs ? 'Cronología del Conflicto' : 'Timeline of the Conflict'}
          </h2>
          <p className="text-sm text-gray-500">
            {isEs ? 'OBRA → PROTESTA → ORGANIZACIÓN → DENUNCIA → AMPAROS → INVESTIGACIÓN → REVOCACIÓN → RESTAURACIÓN' : 'CONSTRUCTION → PROTEST → ORGANIZATION → COMPLAINT → AMPAROS → INVESTIGATION → REVOCATION → RESTORATION'}
          </p>
        </div>

        <div className="relative">
          {/* Línea vertical */}
          <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-0.5 bg-emerald-200 -translate-x-1/2" />

          {TIMELINE.map((event, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className={`relative mb-8 flex ${i % 2 === 0 ? 'sm:flex-row' : 'sm:flex-row-reverse'} items-start`}
            >
              {/* Punto */}
              <div className="absolute left-4 sm:left-1/2 w-4 h-4 rounded-full bg-[#E65C3D] border-4 border-white shadow -translate-x-1/2 z-10 mt-2" />
              {/* Contenido */}
              <div className={`ml-12 sm:ml-0 sm:w-1/2 ${i % 2 === 0 ? 'sm:pr-8 sm:text-right' : 'sm:pl-8'}`}>
                <div className="bg-white rounded-xl shadow-md border border-emerald-100 p-4">
                  <span className={`inline-block text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border mb-2 ${ETIQUETA_COLORS[event.etiqueta] || 'bg-gray-100 text-gray-600 border-gray-300'}`}>
                    {event.etiqueta}
                  </span>
                  <p className="text-xs font-bold text-[#E65C3D] mb-1">{isEs ? event.periodo.es : event.periodo.en}</p>
                  <h3 className="font-bold text-sm text-emerald-900 mb-1">{isEs ? event.titulo.es : event.titulo.en}</h3>
                  <p className="text-xs text-gray-600 leading-relaxed">{isEs ? event.descripcion.es : event.descripcion.en}</p>
                  {event.link && (
                    <a href={event.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs text-blue-600 hover:text-blue-800 mt-2 font-semibold">
                      <ExternalLink className="w-3 h-3" /> {event.linkTexto}
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}