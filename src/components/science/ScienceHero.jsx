import React from 'react';
import { motion } from 'framer-motion';
import { Microscope, BookOpen, Scale, Landmark } from 'lucide-react';

const IMG = {
  main: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/faa85d842_Ajolote_02.jpg',
  wild: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/26f4afb9a_Ajolote.jpg',
  fund: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/7849bda3f_urnpublicidaporg4f004dd6c1ae9170ec4795860c71b270Mexico_Axolotl_Fundraiser_05303.webp',
  canal: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/165dbce81_canaldelossabinos.jpeg',
  responsable: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/a5dcb4803_ajoloteresponsable.jpeg',
  brugada: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/f63d04e03_ajolotonbrugada.JPG',
};

const TAGS = [
  { icon: Microscope, label: 'Ciencia', ring: 'border-yellow-300/40 bg-yellow-300/15 text-yellow-100' },
  { icon: BookOpen, label: 'Academia', ring: 'border-sky-300/40 bg-sky-300/15 text-sky-100' },
  { icon: Scale, label: 'Gobierno', ring: 'border-rose-300/40 bg-rose-300/15 text-rose-100' },
  { icon: Landmark, label: 'Historia', ring: 'border-emerald-300/40 bg-emerald-300/15 text-emerald-100' },
];

const MOSAIC = [
  { url: IMG.main, label: 'Ambystoma mexicanum', span: 'col-span-2 row-span-2' },
  { url: IMG.wild, label: 'Branquias externas', span: '' },
  { url: IMG.fund, label: 'Especie en peligro crítico', span: '' },
];

const STRIP = [
  { url: IMG.canal, label: 'Canales de Xochimilco' },
  { url: IMG.responsable, label: 'Conservación in situ' },
  { url: IMG.brugada, label: 'Ciencia mexicana' },
  { url: IMG.fund, label: 'Hábitat en riesgo' },
];

export default function ScienceHero({ collapse }) {
  const stats = [
    { n: '18', label: 'Publicaciones' },
    { n: '9', label: 'Países' },
    { n: '32 Gb', label: 'Genoma' },
    { n: '99.4%', label: 'Declive' },
    { n: '60+', label: 'Labs globales' },
    { n: '1864', label: 'Neotenia' },
    { n: `${collapse.toFixed(2)}%`, label: 'Colapso' },
    { n: '2', label: 'Avistamientos' },
    { n: '11', label: 'Familias gen.' },
    { n: '800+', label: 'Reproducidos' },
    { n: '34', label: 'A París 1863' },
    { n: '10×', label: 'vs humano' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="mb-8 overflow-hidden rounded-[2rem] shadow-2xl ring-1 ring-primary/20"
    >
      <div className="relative">
        {/* Fondo: fotografía + capas de color */}
        <img
          src={IMG.main}
          alt="Ajolote mexicano en su hábitat"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/95 via-teal-900/90 to-blue-950/85" />
        <div
          className="absolute inset-0 opacity-30"
          style={{ backgroundImage: 'radial-gradient(circle at 15% 20%, rgba(251,191,36,0.55), transparent 55%)' }}
        />

        <div className="relative z-10 grid gap-6 px-5 py-7 sm:px-8 sm:py-9 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <div className="mb-4 flex flex-wrap gap-1.5">
              {TAGS.map((t) => {
                const Icon = t.icon;
                return (
                  <span
                    key={t.label}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] backdrop-blur-sm ${t.ring}`}
                  >
                    <Icon className="h-3 w-3" />
                    {t.label}
                  </span>
                );
              })}
            </div>

            <h1 className="font-heading text-[1.75rem] font-bold leading-[1.06] text-white sm:text-4xl lg:text-[2.65rem]">
              Historia, Academia,
              <br className="hidden sm:block" /> Ciencia y Gobierno
            </h1>
            <p className="mt-3 max-w-lg text-xs leading-relaxed text-white/75 sm:text-sm">
              Enciclopedia científica · Investigaciones internacionales · Acciones legales · Gobierno del{' '}
              <em className="font-semibold text-white">Ambystoma mexicanum</em>
            </p>

            <div className="mt-5 grid grid-cols-3 gap-1.5 sm:grid-cols-6">
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="rounded-lg border border-white/15 bg-white/10 px-1.5 py-1.5 text-center backdrop-blur-sm transition-colors hover:border-white/35 hover:bg-white/20"
                >
                  <p className="font-heading text-[13px] font-bold leading-tight text-white">{s.n}</p>
                  <p className="mt-0.5 text-[8px] leading-tight text-white/65">{s.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Mosaico de fotos */}
          <div className="grid h-[210px] grid-cols-3 grid-rows-2 gap-1.5 sm:h-[240px]">
            {MOSAIC.map((m, i) => (
              <motion.div
                key={m.url}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.15 + i * 0.1, duration: 0.45 }}
                className={`group relative overflow-hidden rounded-xl ring-1 ring-white/25 ${m.span}`}
              >
                <img
                  src={m.url}
                  alt={m.label}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <p className="absolute inset-x-2 bottom-1.5 text-[9px] font-bold uppercase leading-tight tracking-wider text-white/90">
                  {m.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Tira fotográfica a sangre */}
      <div className="grid grid-cols-2 gap-px bg-white/10 sm:grid-cols-4">
        {STRIP.map((s) => (
          <div key={s.url + s.label} className="group relative overflow-hidden">
            <img
              src={s.url}
              alt={s.label}
              loading="lazy"
              className="h-24 w-full object-cover transition-transform duration-700 group-hover:scale-110 sm:h-28"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/5 to-transparent" />
            <p className="absolute inset-x-2 bottom-1.5 text-[9px] font-bold uppercase leading-tight tracking-wider text-white/85">
              {s.label}
            </p>
          </div>
        ))}
      </div>
    </motion.div>
  );
}