import React from 'react';
import { motion } from 'framer-motion';
import { Archive, Sprout, Wheat, Users } from 'lucide-react';

const ETAPAS = [
  {
    year: '2024',
    title: 'Economía circular',
    icon: Archive,
    metric: '8',
    unit: 'bancos de semilla',
    desc: 'De familias chinamperas. Recuperar su genética y devolverla al campo.',
  },
  {
    year: '2025',
    title: 'Recuperación productiva',
    icon: Sprout,
    metric: '30 mil',
    unit: 'plantas',
    desc: 'En cuatro chinampas, con trabajo comunitario y técnicas tradicionales.',
  },
  {
    year: '2026',
    title: 'Consolidación',
    icon: Wheat,
    metric: '300 mil',
    unit: 'semillas',
    desc: 'Seleccionadas, más 10 mil plántulas entre cinco productores.',
  },
];

const CIFRAS = [
  { n: '$450 mil', l: 'invertidos a fondo perdido por CIMA A.C.' },
  { n: '0', l: 'intereses ni dividendos privados' },
  { n: '2027', l: 'el proyecto se sostiene con su cosecha' },
];

export default function HistoriaTresAnios() {
  return (
    <div className="rounded-2xl overflow-hidden ring-1 ring-red-100 bg-white shadow-sm">
      <div className="h-1 bg-gradient-to-r from-red-600 via-orange-500 to-amber-400" />

      <div className="px-3.5 py-4 sm:px-5">
        {/* Línea de tiempo */}
        <ol className="relative space-y-3">
          <span className="absolute left-[15px] top-3 bottom-3 w-px bg-red-100" aria-hidden="true" />
          {ETAPAS.map((e, i) => {
            const Icon = e.icon;
            return (
              <motion.li
                key={e.year}
                initial={{ opacity: 0, x: -8 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="relative flex gap-3"
              >
                <span className="relative z-10 flex-shrink-0 w-8 h-8 rounded-full bg-white ring-2 ring-red-200 flex items-center justify-center">
                  <Icon className="w-3.5 h-3.5 text-red-600" />
                </span>
                <div className="min-w-0 flex-1 rounded-xl bg-red-50/60 ring-1 ring-red-100 px-3 py-2">
                  <div className="flex items-baseline gap-2">
                    <span className="text-[10px] font-black tracking-[0.12em] text-red-600 leading-none">{e.year}</span>
                    <span className="text-[9px] font-bold uppercase tracking-[0.1em] text-foreground/60 leading-none">
                      {e.title}
                    </span>
                  </div>
                  <p className="font-heading text-lg sm:text-2xl font-black text-foreground leading-none mt-1.5">
                    {e.metric}{' '}
                    <span className="font-body text-[9px] sm:text-[10px] font-bold uppercase tracking-wide text-muted-foreground">
                      {e.unit}
                    </span>
                  </p>
                  <p className="text-[11px] text-muted-foreground leading-snug mt-1">{e.desc}</p>
                </div>
              </motion.li>
            );
          })}
        </ol>

        {/* Cifras de inversión */}
        <div className="grid grid-cols-3 divide-x divide-white/10 rounded-xl bg-gradient-to-br from-slate-900 to-emerald-950 px-1.5 py-2.5 mt-3.5">
          {CIFRAS.map((c) => (
            <div key={c.n} className="px-1.5 text-center">
              <p className="font-heading text-sm sm:text-lg font-black text-amber-300 leading-none">{c.n}</p>
              <p className="text-[8px] sm:text-[9px] font-semibold text-white/70 leading-tight mt-1">{c.l}</p>
            </div>
          ))}
        </div>

        {/* Saber chinampero */}
        <div className="flex items-start gap-1.5 mt-3">
          <Users className="w-3 h-3 text-red-600 flex-shrink-0 mt-0.5" />
          <p className="text-[10px] text-muted-foreground leading-snug">
            El conocimiento que no está en los libros: suelo chinampero, almácigos y ciclos del agua,
            de la mano del <span className="font-bold text-foreground">maestro Agustín Galicia y su familia</span>.
          </p>
        </div>
      </div>
    </div>
  );
}