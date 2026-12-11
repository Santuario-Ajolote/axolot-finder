import React from 'react';
import { motion } from 'framer-motion';
import { Users, UtensilsCrossed, Store, Building2, GraduationCap, UsersRound, X } from 'lucide-react';

const ALIADOS = [
  { icon: Users, label: 'Familias' },
  { icon: UtensilsCrossed, label: 'Restaurantes' },
  { icon: Store, label: 'Pequeños negocios' },
  { icon: Building2, label: 'Empresas' },
  { icon: GraduationCap, label: 'Universidades' },
  { icon: UsersRound, label: 'Colectivos' },
];

export default function MetaSociedadCivil() {
  return (
    <div className="rounded-3xl overflow-hidden bg-gradient-to-br from-emerald-900 via-teal-900 to-emerald-950 shadow-xl">
      <div className="p-4 sm:p-6">
        <p className="text-[10px] font-black uppercase tracking-[0.16em] text-emerald-400">
          Llamado a la sociedad civil
        </p>

        {/* Ecuación visual */}
        <div className="mt-3 flex items-center gap-2 sm:gap-3">
          <div className="text-center flex-shrink-0">
            <p className="font-heading text-4xl sm:text-5xl font-black text-white leading-none">800</p>
            <p className="text-[9px] font-bold uppercase tracking-wider text-emerald-300 mt-1">botellas</p>
          </div>
          <span className="text-2xl sm:text-3xl font-black text-emerald-500 leading-none">=</span>
          <div className="text-center flex-shrink-0">
            <p className="font-heading text-4xl sm:text-5xl font-black text-amber-300 leading-none">800</p>
            <p className="text-[9px] font-bold uppercase tracking-wider text-emerald-300 mt-1">personas</p>
          </div>
          <span className="text-2xl sm:text-3xl font-black text-emerald-500 leading-none">×</span>
          <div className="text-center flex-1 rounded-xl bg-white/10 border border-white/15 py-2 px-1">
            <p className="font-heading text-xl sm:text-2xl font-black text-white leading-none">1</p>
            <p className="text-[9px] font-bold uppercase tracking-wider text-emerald-200 mt-1 leading-tight">botella cada una</p>
          </div>
        </div>

        <p className="text-xs sm:text-sm text-emerald-50/90 leading-relaxed mt-4">
          Si 800 personas adquieren una botella, alcanzamos la meta de ventas de la cosecha 2026. No necesitamos un solo
          gran comprador: necesitamos una comunidad.
        </p>

        {/* Quiénes pueden sumarse */}
        <div className="grid grid-cols-3 gap-1.5 mt-4">
          {ALIADOS.map((a, i) => (
            <motion.div
              key={a.label}
              initial={{ opacity: 0, scale: 0.94 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="rounded-xl bg-white/10 border border-white/15 px-1.5 py-2 text-center"
            >
              <a.icon className="w-4 h-4 text-emerald-300 mx-auto" />
              <p className="text-[9px] font-bold text-white leading-tight mt-1">{a.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Lo que no es */}
        <div className="mt-4 flex items-start gap-2 rounded-xl bg-amber-400/10 border border-amber-300/30 px-2.5 py-2">
          <X className="w-3.5 h-3.5 text-amber-300 flex-shrink-0 mt-0.5" />
          <p className="text-[11px] text-amber-100 leading-snug">
            No buscamos un mecenas que financie todo el proyecto. Buscamos una economía colectiva.
          </p>
        </div>
      </div>
    </div>
  );
}