import React from 'react';
import { motion } from 'framer-motion';
import { Gift, MessageCircle, Snowflake, Star } from 'lucide-react';
import { Greca } from '@/components/turismo/TurismoOrnaments';

const IMAGEN_NAVIDAD =
  'https://media.base44.com/images/public/6a0001949163ade945a0c48b/2768e3dc1_generated_image.png';

const WHATSAPP_NAVIDAD =
  'https://api.whatsapp.com/send/?phone=5215555031691&text=%C2%A1Hola%21+Quiero+reservar+un+tour+de+Navidad+en+Xochimilco&type=phone_number&app_absent=0';

const COPOS = [
  { top: '8%', left: '4%', size: 34, rot: 15 },
  { top: '22%', left: '12%', size: 22, rot: -10 },
  { top: '58%', left: '6%', size: 40, rot: 25 },
  { top: '78%', left: '14%', size: 26, rot: -18 },
  { top: '12%', left: '88%', size: 30, rot: 10 },
  { top: '48%', left: '94%', size: 24, rot: -22 },
  { top: '76%', left: '86%', size: 36, rot: 18 },
  { top: '88%', left: '52%', size: 20, rot: -8 },
];

export default function NavidadBanner() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-red-800 via-emerald-900 to-emerald-950">
      {/* Copos de nieve — fondo decorativo */}
      <div className="pointer-events-none absolute inset-0 opacity-20">
        {COPOS.map((copo, i) => (
          <Snowflake
            key={i}
            className="absolute text-emerald-100"
            strokeWidth={1.5}
            style={{
              top: copo.top,
              left: copo.left,
              width: `${copo.size}px`,
              height: 'auto',
              transform: `rotate(${copo.rot}deg)`,
            }}
          />
        ))}
      </div>

      {/* Banderín superior */}
      <div className="relative z-10 flex h-3">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="flex-1"
            style={{
              clipPath: 'polygon(50% 100%, 0 0, 100% 0)',
              background: i % 3 === 0 ? '#b91c1c' : i % 3 === 1 ? '#facc15' : '#065f46',
            }}
          />
        ))}
      </div>
      <Greca className="relative z-10 h-2 w-full opacity-60" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 py-4 sm:px-6 sm:py-5">
        <div className="flex flex-col items-center gap-5 sm:flex-row sm:gap-6">
          {/* Trajinera navideña */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="h-44 w-32 flex-shrink-0 overflow-hidden rounded-2xl border-4 border-yellow-200 shadow-2xl sm:h-64 sm:w-48"
          >
            <img
              src={IMAGEN_NAVIDAD}
              alt="Trajinera iluminada con nochebuenas en los canales de Xochimilco en Navidad"
              className="h-full w-full object-cover object-center"
              loading="lazy"
            />
          </motion.div>

          {/* Texto */}
          <div className="flex-1 text-center sm:text-left">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-red-950/40 px-3 py-1 backdrop-blur-sm"
            >
              <Snowflake className="h-3.5 w-3.5 text-yellow-100" />
              <span className="text-xs font-bold uppercase tracking-wide text-white">
                Temporada navideña · Xochimilco
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.05 }}
              className="font-heading text-2xl font-bold leading-tight text-white drop-shadow-lg sm:text-4xl"
            >
              Navidad
              <span className="mt-0.5 block text-xl text-yellow-100 sm:text-2xl">
                en los canales de Xochimilco
              </span>
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="mt-3 inline-flex items-center gap-2 rounded-full bg-yellow-300 px-4 py-1.5 text-sm font-extrabold text-emerald-950 shadow-lg sm:text-base"
            >
              <Gift className="h-4 w-4" />
              <span className="uppercase tracking-wide">Posadas en trajinera</span>
              <Star className="h-4 w-4" />
            </motion.div>

            <p className="mt-2 max-w-md text-sm leading-snug text-white/90">
              Trajineras iluminadas, nochebuenas y posadas entre chinampas. Turismo que conserva al ajolote.
            </p>
          </div>

          {/* CTAs verticales */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="flex w-full flex-col gap-2 sm:w-auto"
          >
            <a
              href={WHATSAPP_NAVIDAD}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-green-600 px-8 py-4 text-base font-bold text-white shadow-lg transition-all hover:scale-105 hover:bg-green-500"
            >
              <MessageCircle className="h-4 w-4" />
              Reservar
            </a>
            <a
              href="#tours"
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-red-700 px-8 py-4 text-base font-bold text-white shadow-lg transition-all hover:scale-105 hover:bg-red-600"
            >
              <Star className="h-4 w-4" />
              Ver tours
            </a>
          </motion.div>
        </div>
      </div>

      {/* Banderín inferior */}
      <div className="relative z-10 flex h-3">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="flex-1"
            style={{
              clipPath: 'polygon(50% 0, 0 100%, 100% 100%)',
              background: i % 3 === 0 ? '#b91c1c' : i % 3 === 1 ? '#facc15' : '#065f46',
            }}
          />
        ))}
      </div>
    </section>
  );
}