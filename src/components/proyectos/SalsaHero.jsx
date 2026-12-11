import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft, Flame, MessageCircle, Play, Sparkles } from 'lucide-react';
import { CHILE_MEDIA } from '@/lib/chileChicuaroteContent';
import { SALSA_HERO } from '@/lib/salsaChicuaroteProyecto';

const WHATSAPP =
  'https://api.whatsapp.com/send/?phone=5215555031691&text=%C2%A1Hola%21+Quiero+pedir+la+salsa+de+chile+chicuarote&type=phone_number&app_absent=0';

const TIRA = [
  { src: CHILE_MEDIA.donAgustin, alt: 'Don Agustín en su chinampa de San Gregorio Atlapulco' },
  { src: CHILE_MEDIA.harvest, alt: 'Recolecta a mano del chile chicuarote' },
  { src: CHILE_MEDIA.volunteers, alt: 'Cosecha comunitaria con voluntariado' },
];

export default function SalsaHero() {
  return (
    <section className="relative bg-slate-950">
      {/* Foto de fondo: cosecha comunitaria en las chinampas */}
      <div className="relative overflow-hidden">
        <img
          src={CHILE_MEDIA.hero}
          alt="Cosecha comunitaria de chile chicuarote en las chinampas de San Gregorio Atlapulco"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/80 via-slate-950/70 to-slate-950" />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/80 to-transparent" />

        <div className="relative w-full min-h-[470px] sm:min-h-[560px] max-w-5xl mx-auto px-4 sm:px-6 pt-10 pb-20 sm:pt-20 sm:pb-24 flex flex-col justify-center">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/70 hover:text-white transition-colors mb-3 w-fit"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Volver al inicio
          </Link>

          <span className="inline-flex items-center gap-1.5 bg-red-600 text-white text-[10px] sm:text-xs font-black uppercase tracking-[0.14em] px-3 py-1.5 rounded-full w-fit shadow-lg">
            <Flame className="w-3.5 h-3.5" />
            {SALSA_HERO.badge}
          </span>

          <h1 className="font-heading text-4xl sm:text-6xl font-black text-white leading-[0.98] mt-4 max-w-xl">
            Compra una botella.
            <span className="block bg-gradient-to-r from-amber-300 via-orange-400 to-red-500 bg-clip-text text-transparent">
              Salva al ajolote.
            </span>
          </h1>

          <p className="text-sm sm:text-lg text-white/85 font-medium leading-relaxed mt-4 max-w-lg">
            {SALSA_HERO.subtitle}
          </p>

          <div className="flex flex-wrap items-center gap-2 mt-5">
            <span className="inline-flex items-center gap-1.5 bg-white/10 backdrop-blur border border-white/25 text-white text-[11px] font-bold px-2.5 py-1 rounded-full">
              <Sparkles className="w-3 h-3 text-amber-300" /> 800 botellas
            </span>
            <span className="inline-flex items-center gap-1.5 bg-amber-400 text-slate-900 text-[11px] font-black px-2.5 py-1 rounded-full">
              Caja de 24 · $85 c/u
            </span>
            <span className="inline-flex items-center gap-1.5 bg-white/10 backdrop-blur border border-white/25 text-white text-[11px] font-bold px-2.5 py-1 rounded-full">
              Pieza · $150
            </span>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 mt-6">
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-green-500 hover:bg-green-400 text-white font-black text-sm shadow-xl transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              Realiza un pedido
            </a>
            <a
              href="#cronica"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-white/10 backdrop-blur border border-white/30 text-white font-bold text-sm hover:bg-white/20 transition-colors"
            >
              <Play className="w-4 h-4" fill="currentColor" />
              Ver la crónica en video
            </a>
          </div>
        </div>
      </div>

      {/* Tira fotográfica del territorio */}
      <div className="relative -mt-10 px-4 sm:px-6 pb-8">
        <div className="max-w-4xl mx-auto grid grid-cols-3 gap-2 sm:gap-3">
          {TIRA.map((foto, i) => (
            <motion.img
              key={foto.src}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 + i * 0.1 }}
              src={foto.src}
              alt={foto.alt}
              className="w-full h-24 sm:h-40 object-cover rounded-2xl ring-4 ring-slate-950 shadow-2xl"
              loading="lazy"
            />
          ))}
        </div>
        <p className="max-w-4xl mx-auto text-center text-[10px] sm:text-[11px] text-white/50 mt-3 leading-relaxed">
          {SALSA_HERO.credit}
        </p>
      </div>
    </section>
  );
}