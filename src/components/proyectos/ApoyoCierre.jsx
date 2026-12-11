import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Heart,
  MessageCircle,
  Sprout,
  Wheat,
  UtensilsCrossed,
  Store,
  Waves,
  ArrowRight,
  Check,
} from 'lucide-react';

const WHATSAPP =
  'https://api.whatsapp.com/send/?phone=5215555031691&text=%C2%A1Hola%21+Me+interesa+apoyar+al+Proyecto+del+Chile+Chicuarote+como+empresa&type=phone_number&app_absent=0';

const HOY = ['Semillas', 'Chinampas', 'Agricultores', 'Agua', 'Cocina', '800 botellas'];

const RETO = [
  { icon: Sprout, label: 'Semillas' },
  { icon: Wheat, label: 'Chinampería' },
  { icon: UtensilsCrossed, label: 'Cocina' },
  { icon: Store, label: 'Venta' },
  { icon: Waves, label: 'Agua' },
];

export default function ApoyoCierre({ lng = 'es' }) {
  const en = lng === 'en';

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="max-w-3xl mx-auto"
    >
      <div className="relative overflow-hidden rounded-3xl bg-white ring-1 ring-red-100 shadow-[0_12px_40px_-18px_rgba(220,38,38,0.45)]">
        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-red-600 via-orange-500 to-amber-400" />
        <Sprout className="absolute -right-6 -bottom-8 w-32 h-32 text-red-500/[0.05]" />

        <div className="relative px-4 py-5 sm:px-7 sm:py-6">
          {/* Encabezado */}
          <div className="flex items-center gap-3">
            <span className="flex-shrink-0 w-9 h-9 rounded-xl bg-gradient-to-br from-red-600 to-orange-500 flex items-center justify-center shadow-md shadow-red-500/25">
              <Heart className="w-4 h-4 text-white" fill="currentColor" />
            </span>
            <div className="min-w-0">
              <p className="text-[10px] font-black uppercase tracking-[0.18em] text-red-600 leading-none">
                2024 → 2027 · {en ? 'Three years' : 'Tres años'}
              </p>
              <h2 className="font-heading text-base sm:text-2xl font-bold text-foreground leading-tight mt-1">
                {en ? 'Be part of the 2027 planting' : 'Sé parte de la siembra de 2027'}
              </h2>
            </div>
          </div>

          {/* Cifras */}
          <div className="grid grid-cols-3 divide-x divide-red-100 rounded-2xl bg-red-50/60 ring-1 ring-red-100 mt-4 py-2.5">
            {[
              { n: '$450 mil', l: en ? 'invested by CIMA A.C.' : 'invertidos por CIMA A.C.' },
              { n: '800', l: en ? 'bottles 2026' : 'botellas 2026' },
              { n: '100 %', l: en ? 'back to the field' : 'regresa al campo' },
            ].map((s) => (
              <div key={s.n} className="px-1.5 text-center">
                <p className="font-heading text-base sm:text-2xl font-black text-red-700 leading-none">{s.n}</p>
                <p className="text-[9px] sm:text-[10px] font-semibold text-red-900/70 leading-tight mt-1">{s.l}</p>
              </div>
            ))}
          </div>

          {/* Hoy tenemos */}
          <p className="text-[10px] font-black uppercase tracking-[0.18em] text-muted-foreground mt-4 mb-1.5">
            {en ? 'Today we have' : 'Hoy tenemos'}
          </p>
          <div className="flex flex-wrap gap-1">
            {HOY.map((t) => (
              <span
                key={t}
                className="inline-flex items-center gap-1 rounded-full bg-red-50 px-2 py-0.5 text-[10px] font-bold text-red-900"
              >
                <Check className="w-2.5 h-2.5 text-red-600" />
                {t}
              </span>
            ))}
          </div>

          {/* Reto 2027 */}
          <div className="mt-4 rounded-2xl bg-gradient-to-br from-slate-900 to-emerald-950 px-3 py-3">
            <div className="flex items-baseline justify-between">
              <p className="text-[10px] font-black uppercase tracking-[0.18em] text-amber-300 leading-none">
                {en ? '2027 challenge' : 'El reto 2027'}
              </p>
              <ArrowRight className="w-3.5 h-3.5 text-amber-300/70" />
            </div>
            <div className="flex items-start justify-between gap-1 mt-2.5">
              {RETO.map((r) => {
                const Icon = r.icon;
                return (
                  <div key={r.label} className="flex flex-col items-center gap-1 flex-1">
                    <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/10 ring-1 ring-white/15 flex items-center justify-center">
                      <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-300" />
                    </span>
                    <span className="text-[8px] sm:text-[9px] font-bold uppercase tracking-wide text-white/80 text-center leading-tight">
                      {r.label}
                    </span>
                  </div>
                );
              })}
            </div>
            <p className="text-[10px] text-amber-100/85 leading-snug mt-2 text-center">
              {en
                ? 'One same cycle: seed, land, kitchen, market and restored water.'
                : 'Un mismo ciclo: semilla, tierra, cocina, mercado y agua restaurada.'}
            </p>
          </div>

          {/* Acciones */}
          <div className="grid grid-cols-2 gap-2 mt-4">
            <Link
              to="/santuario-ajolote"
              className="inline-flex items-center justify-center gap-1.5 h-10 rounded-xl bg-gradient-to-r from-red-600 to-orange-500 text-white font-bold text-xs sm:text-sm shadow-md shadow-red-500/25 hover:shadow-lg hover:-translate-y-0.5 transition-all"
            >
              <Heart className="w-3.5 h-3.5" fill="currentColor" />
              {en ? 'Donate' : 'Donar'}
            </Link>
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 h-10 rounded-xl bg-white ring-1 ring-emerald-200 text-emerald-800 font-bold text-xs sm:text-sm hover:bg-emerald-50 hover:ring-emerald-300 transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              {en ? 'Corporate' : 'Empresas'}
              <ArrowRight className="w-3 h-3 opacity-60" />
            </a>
          </div>

          <p className="text-[10px] text-muted-foreground text-center mt-2.5">
            {en
              ? 'Every bottle funds seeds, biofilters and clean water. No private profit.'
              : 'Cada botella financia semillas, biofiltros y agua limpia. Sin fines de lucro privado.'}
          </p>
        </div>
      </div>
    </motion.div>
  );
}