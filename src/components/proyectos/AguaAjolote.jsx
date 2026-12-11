import React from 'react';
import { motion } from 'framer-motion';
import { Droplets, Waves, Leaf, Shield, Fish, Check } from 'lucide-react';

const REQUISITOS = [
  { icon: Droplets, label: 'Agua de calidad adecuada' },
  { icon: Waves, label: 'Canales funcionales' },
  { icon: Leaf, label: 'Vegetación acuática' },
  { icon: Shield, label: 'Refugios' },
  { icon: Fish, label: 'Alimento y reproducción' },
];

export default function AguaAjolote() {
  return (
    <div className="space-y-3">
      <h3 className="font-heading text-lg sm:text-xl font-bold text-foreground leading-snug pt-2 border-l-4 border-cyan-500 pl-3">
        ¿Por qué esto ayuda al ajolote?
      </h3>

      <p className="text-sm text-slate-600 leading-relaxed">
        El ajolote mexicano no puede conservarse únicamente mediante su reproducción en cautiverio. La supervivencia de sus poblaciones
        silvestres requiere un ecosistema capaz de sostener su vida:
      </p>

      <div className="grid grid-cols-2 gap-1.5">
        {REQUISITOS.map((r, i) => (
          <motion.div
            key={r.label}
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            className="flex items-center gap-2 rounded-xl border border-cyan-200 bg-cyan-50/70 px-2.5 py-2"
          >
            <r.icon className="w-3.5 h-3.5 text-cyan-800 flex-shrink-0" />
            <p className="text-[11px] font-semibold text-cyan-950 leading-tight">{r.label}</p>
          </motion.div>
        ))}
      </div>

      <p className="text-sm text-slate-600 leading-relaxed">
        Por eso nuestro trabajo va más allá del cultivo de chile: buscamos mantener un paisaje chinampero productivo, reducir las presiones
        de contaminación y generar condiciones favorables para la recuperación ambiental. La red de biofiltros y la producción
        agroecológica son dos componentes complementarios de ese esfuerzo.
      </p>

      {/* Lo que sí afirmamos */}
      <div className="grid gap-2">
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3">
          <p className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.1em] text-emerald-800 mb-1.5">
            <Check className="w-3 h-3" />
            Sí afirmamos
          </p>
          <p className="text-[11px] text-emerald-900 leading-snug">
            Que cada botella contribuye a mantener dos acciones concretas: la producción chinampera del chile chicuarote y la
            infraestructura de biofiltración que mejora el agua del humedal.
          </p>
        </div>
      </div>
    </div>
  );
}