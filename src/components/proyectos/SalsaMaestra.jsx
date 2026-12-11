import React from 'react';
import { motion } from 'framer-motion';
import { ChefHat, Flame, Leaf, ShieldCheck } from 'lucide-react';

export const SALSA_MAESTRA_FOTO =
  'https://base44.app/api/apps/6a0001949163ade945a0c48b/files/mp/public/6a0001949163ade945a0c48b/b6d5ffe61_josefina-hernandez.png';

const ATRIBUTOS = [
  { icon: Leaf, title: 'Afrutado y vegetal', desc: 'El carácter del chile chicuarote' },
  { icon: Flame, title: 'Picor medio a fuerte', desc: 'Según el fruto y su preparación' },
  { icon: ChefHat, title: '4 ingredientes', desc: 'Sin conservadores añadidos' },
  { icon: ShieldCheck, title: 'Inocuidad', desc: 'Higiene y calidad artesanal' },
];

export default function SalsaMaestra() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="overflow-hidden rounded-2xl ring-1 ring-red-100 bg-white shadow-sm"
    >
      <div className="h-1 bg-gradient-to-r from-red-600 via-orange-500 to-amber-400" />

      <div className="flex flex-col sm:flex-row">
        {/* Retrato */}
        <div className="relative sm:w-44 flex-shrink-0 h-56 sm:h-auto">
          <img
            src={SALSA_MAESTRA_FOTO}
            alt="Doña Josefina Hernández, maestra cocinera lacustre y presidenta de la cooperativa Huerto Hurbano"
            className="absolute inset-0 w-full h-full object-cover object-center"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/10 to-slate-950/25" />
          <span className="absolute top-2 left-2 inline-flex items-center gap-1 rounded-full bg-white/90 px-1.5 py-0.5 text-[9px] font-black uppercase tracking-wide text-red-700">
            <ChefHat className="w-2.5 h-2.5" />
            Huerto Hurbano
          </span>
          <div className="absolute bottom-0 inset-x-0 p-2.5">
            <p className="font-heading text-sm font-bold text-white leading-tight">Josefina Hernández</p>
            <p className="text-[9px] font-semibold text-white/75 leading-tight">
              Presidenta · Cooperativa Huerto Hurbano
            </p>
          </div>
        </div>

        {/* Contenido */}
        <div className="flex-1 p-3.5 sm:p-4">
          <p className="text-[10px] font-black uppercase tracking-[0.16em] text-red-600 leading-none">
            Maestra de la cocina lacustre
          </p>
          <p className="text-xs sm:text-sm text-foreground leading-snug mt-1.5">
            La salsa nació en su cocina: cocina tradicional de Xochimilco con el
            <span className="font-bold"> chile chicuarote como protagonista</span>.
          </p>

          <div className="grid grid-cols-2 gap-1.5 mt-3">
            {ATRIBUTOS.map((a) => {
              const Icon = a.icon;
              return (
                <div key={a.title} className="rounded-xl bg-red-50/70 ring-1 ring-red-100 px-2 py-1.5">
                  <p className="flex items-center gap-1 text-[10px] font-black text-red-900 leading-tight">
                    <Icon className="w-3 h-3 text-red-600 flex-shrink-0" />
                    {a.title}
                  </p>
                  <p className="text-[9px] text-muted-foreground leading-tight mt-0.5">{a.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </motion.div>
  );
}