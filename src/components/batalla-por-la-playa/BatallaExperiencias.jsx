import React from 'react';
import { motion } from 'framer-motion';
import { Home, Waves, Fish, Anchor, UtensilsCrossed, Plane, HeartHandshake, Music, AlertCircle, Tag } from 'lucide-react';
import { EXPERIENCIAS, IMAGES } from '@/lib/batallaPlayaContent';

const ICONS = { Home, Waves, Fish, Anchor, UtensilsCrossed, Plane, HeartHandshake, Music };

const CARD_COLORS = [
  { bg: 'from-cyan-50 to-white', border: 'border-cyan-200', icon: 'bg-cyan-100 text-cyan-600', btn: 'bg-cyan-500 hover:bg-cyan-600' },
  { bg: 'from-teal-50 to-white', border: 'border-teal-200', icon: 'bg-teal-100 text-teal-600', btn: 'bg-teal-500 hover:bg-teal-600' },
  { bg: 'from-emerald-50 to-white', border: 'border-emerald-200', icon: 'bg-emerald-100 text-emerald-600', btn: 'bg-emerald-500 hover:bg-emerald-600' },
  { bg: 'from-amber-50 to-white', border: 'border-amber-200', icon: 'bg-amber-100 text-amber-600', btn: 'bg-amber-500 hover:bg-amber-600' },
  { bg: 'from-orange-50 to-white', border: 'border-orange-200', icon: 'bg-orange-100 text-orange-600', btn: 'bg-orange-500 hover:bg-orange-600' },
  { bg: 'from-rose-50 to-white', border: 'border-rose-200', icon: 'bg-rose-100 text-rose-600', btn: 'bg-rose-500 hover:bg-rose-600' },
  { bg: 'from-purple-50 to-white', border: 'border-purple-200', icon: 'bg-purple-100 text-purple-600', btn: 'bg-purple-500 hover:bg-purple-600' },
  { bg: 'from-sky-50 to-white', border: 'border-sky-200', icon: 'bg-sky-100 text-sky-600', btn: 'bg-sky-500 hover:bg-sky-600' },
];

export default function BatallaExperiencias({ lang }) {
  const isEs = lang === 'es';
  return (
    <section id="experiencias" className="py-10 sm:py-14 bg-gradient-to-b from-white to-amber-50/40 scroll-mt-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-6">
          <span className="inline-flex items-center gap-1.5 bg-amber-400 text-amber-900 text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-2">
            <Tag className="w-3 h-3" /> {isEs ? 'Reserva tu experiencia' : 'Book your experience'}
          </span>
          <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-emerald-900 mb-2">
            {isEs ? 'Experiencias Turísticas' : 'Tourist Experiences'}
          </h2>
          <p className="text-xs sm:text-sm text-gray-600 max-w-2xl mx-auto">
            {isEs ? 'Cada experiencia conecta al visitante con la comunidad y el territorio. El ingreso fortalece la defensa de la playa.' : 'Each experience connects the visitor with the community and the territory. Income strengthens the defense of the beach.'}
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {EXPERIENCIAS.map((exp, i) => {
            const Icon = ICONS[exp.icon] || Home;
            const colors = CARD_COLORS[i % CARD_COLORS.length];
            const destacado = exp.destacado;
            return (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className={`rounded-xl shadow-md border p-4 flex flex-col bg-gradient-to-br ${colors.bg} ${destacado ? 'ring-2 ring-orange-400 ' + colors.border : colors.border}`}
              >
                <div className={`w-9 h-9 rounded-lg flex items-center justify-center mb-2 ${colors.icon}`}>
                  <Icon className="w-4 h-4" />
                </div>
                <h3 className="font-bold text-xs text-gray-900 mb-0.5 leading-tight">{isEs ? exp.titulo.es : exp.titulo.en}</h3>
                {exp.subtitulo && <p className="text-[10px] text-gray-400 italic mb-1">{isEs ? exp.subtitulo.es : exp.subtitulo.en}</p>}
                <p className="text-[11px] text-gray-600 leading-relaxed flex-grow">{isEs ? exp.descripcion.es : exp.descripcion.en}</p>
                {exp.nota && (
                  <div className="mt-2 flex items-start gap-1 bg-amber-50 rounded-lg p-1.5">
                    <AlertCircle className="w-2.5 h-2.5 text-amber-600 flex-shrink-0 mt-0.5" />
                    <p className="text-[9px] text-amber-700 leading-tight">{isEs ? exp.nota.es : exp.nota.en}</p>
                  </div>
                )}
                <div className="mt-2 pt-2 border-t border-gray-100 flex items-center justify-between">
                  <span className="text-[10px] text-gray-400">{isEs ? 'Precio' : 'Price'}</span>
                  <span className="font-bold text-xs text-emerald-700">{exp.precio || (isEs ? 'Próximamente' : 'Coming soon')}</span>
                </div>
                <button className={`mt-2 w-full text-white font-semibold text-[10px] py-1.5 rounded-lg transition-colors ${colors.btn}`}>
                  {isEs ? 'RESERVAR' : 'BOOK NOW'}
                </button>
              </motion.div>
            );
          })}
        </div>

        {/* Surf image divider */}
        <div className="mt-6 rounded-2xl overflow-hidden h-32 sm:h-40 relative">
          <img src={IMAGES.surf1} alt="Surf en Playa Las Cocinas, Punta de Mita" className="w-full h-full object-cover" loading="lazy" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-transparent flex items-center">
            <p className="text-white font-heading text-sm sm:text-lg font-bold px-4 max-w-xs">
              {isEs ? 'El océano conecta todo. Nosotros también.' : 'The ocean connects everything. So do we.'}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}