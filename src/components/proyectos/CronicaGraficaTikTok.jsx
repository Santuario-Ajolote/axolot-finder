import React from 'react';
import { motion } from 'framer-motion';
import { Play, Music2, ExternalLink, Images } from 'lucide-react';
import { CRONICA_DESTACADOS, CRONICA_CLIPS, CRONICA_PERFIL } from '@/lib/salsaTikTokCronica';

function TikTokMark() {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-black/85 backdrop-blur px-2 py-0.5">
      <span className="relative flex items-center justify-center">
        <Music2 className="absolute w-3 h-3 text-cyan-400 -translate-x-[0.5px]" />
        <Music2 className="absolute w-3 h-3 text-rose-500 translate-x-[0.5px]" />
        <Music2 className="relative w-3 h-3 text-white" />
      </span>
      <span className="text-[9px] font-black tracking-wide text-white leading-none">TikTok</span>
    </span>
  );
}

function Tarjeta({ item, destacado = false, index = 0 }) {
  return (
    <motion.a
      href={item.href}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: Math.min(index * 0.03, 0.3) }}
      className={`group relative block overflow-hidden rounded-2xl ring-1 ring-white/15 bg-slate-800 shadow-lg ${
        destacado ? 'aspect-[4/5] sm:aspect-[9/13]' : 'aspect-[9/14]'
      }`}
      aria-label={`Abrir en TikTok: ${item.titulo || `clip ${item.numero}`}`}
    >
      <img
        src={item.poster}
        alt={item.titulo || item.etiqueta || 'Crónica visual del proyecto chicuarote'}
        className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
        loading="lazy"
      />
      <span className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-black/35" />

      <span className="absolute top-2 left-2">
        <TikTokMark />
      </span>

      <span className="absolute inset-0 flex items-center justify-center">
        <span
          className={`rounded-full bg-white/95 flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform ${
            destacado ? 'w-14 h-14' : 'w-10 h-10'
          }`}
        >
          {item.tipo === 'photo' ? (
            <Images className={`${destacado ? 'w-6 h-6' : 'w-4 h-4'} text-slate-900`} />
          ) : (
            <Play
              className={`${destacado ? 'w-6 h-6' : 'w-4 h-4'} text-red-600 translate-x-[1px]`}
              fill="currentColor"
            />
          )}
        </span>
      </span>

      <span className="absolute bottom-0 left-0 right-0 p-2.5 sm:p-3">
        {destacado ? (
          <>
            <span className="block text-[9px] font-black uppercase tracking-[0.16em] text-cyan-300">
              {item.titulo}
            </span>
            <span className="block font-heading text-sm sm:text-base font-bold text-white leading-snug mt-0.5">
              {item.descripcion}
            </span>
          </>
        ) : (
          <span className="block text-[10px] font-bold text-white/85 leading-none">
            {item.etiqueta || `Clip ${item.numero}`}
          </span>
        )}
      </span>
    </motion.a>
  );
}

export default function CronicaGraficaTikTok() {
  return (
    <section id="cronica" className="scroll-mt-20 bg-slate-950 px-4 sm:px-6 py-12 sm:py-16">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-7"
        >
          <div className="flex items-center justify-center gap-2 mb-3">
            <TikTokMark />
            <span className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.18em] text-cyan-300">
              Crónica gráfica del proyecto
            </span>
          </div>
          <h2 className="font-heading text-2xl sm:text-4xl font-black text-white leading-tight">
            Tres años de trabajo, en imágenes
          </h2>
          <p className="text-sm text-white/70 mt-2 max-w-2xl mx-auto">
            La cosecha en la chinampa, el agua de los biofiltros, la elaboración artesanal y la campaña de las 800 botellas,
            documentados en nuestro perfil de TikTok.
          </p>
        </motion.div>

        {/* Videos principales */}
        <div className="grid sm:grid-cols-2 gap-3 sm:gap-5 mb-4">
          {CRONICA_DESTACADOS.map((item, i) => (
            <Tarjeta key={item.id} item={item} destacado index={i} />
          ))}
        </div>

        {/* Resto de la crónica */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-3">
          {CRONICA_CLIPS.map((item, i) => (
            <Tarjeta key={item.id} item={item} index={i} />
          ))}
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-8">
          <a
            href={CRONICA_PERFIL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white text-slate-900 font-black text-sm shadow-lg hover:scale-105 transition-transform"
          >
            <Music2 className="w-4 h-4" />
            Ver todo en TikTok @santuarioajolote
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
          <p className="text-[11px] text-white/55 text-center max-w-sm">
            Cada tarjeta muestra la portada original de su publicación y abre el video completo en TikTok.
          </p>
        </div>
      </div>
    </section>
  );
}