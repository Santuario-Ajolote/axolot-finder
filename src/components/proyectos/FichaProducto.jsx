import React from 'react';
import { MapPin, Sprout, ChefHat, Leaf, ShieldCheck, Utensils, Flame, Droplets, Package, Sparkles } from 'lucide-react';

const TONES = {
  emerald: 'bg-emerald-100 text-emerald-700',
  amber: 'bg-amber-100 text-amber-700',
  rose: 'bg-rose-100 text-rose-700',
  red: 'bg-red-100 text-red-700',
  sky: 'bg-sky-100 text-sky-700',
  slate: 'bg-slate-100 text-slate-700',
};

const SPECS = [
  { icon: MapPin, label: 'Origen del chile', value: 'San Gregorio Atlapulco, Xochimilco, Ciudad de México', tone: 'emerald' },
  { icon: Sprout, label: 'Productor chinampero', value: 'Agustín Galicia y su familia', tone: 'emerald' },
  { icon: ChefHat, label: 'Elaboración', value: 'Maestra cocinera lacustre Josefina Hernández · cooperativa Huerto Hurbano', tone: 'amber' },
  { icon: Leaf, label: 'Ingredientes', value: 'Chile chicuarote, agua, sal y vinagre', tone: 'emerald' },
  { icon: ShieldCheck, label: 'Formulación', value: 'Sin conservadores añadidos, colorantes ni saborizantes artificiales', tone: 'sky' },
  { icon: Utensils, label: 'Sabor', value: 'Afrutado, con notas vegetales y acidez de salsa avinagrada', tone: 'rose' },
  { icon: Droplets, label: 'Estilo', value: 'Salsa botanera de consistencia fluida', tone: 'amber' },
  { icon: Package, label: 'Presentación', value: 'Botella de 150 ml', tone: 'slate' },
  { icon: Sparkles, label: 'Producción 2026', value: 'Edición limitada de 800 botellas', tone: 'red' },
];

const STATS = [
  { valor: '150', unidad: 'ml', etiqueta: 'por botella' },
  { valor: '4', unidad: 'ingredientes', etiqueta: 'sin conservadores' },
  { valor: '800', unidad: 'botellas', etiqueta: 'edición limitada' },
];

export default function FichaProducto() {
  return (
    <div className="rounded-3xl overflow-hidden border border-red-100 bg-gradient-to-br from-amber-50 via-white to-red-50 shadow-sm">
      {/* Encabezado */}
      <div className="px-4 sm:px-5 pt-4 pb-3 border-b border-red-100/80">
        <div className="flex items-center gap-2">
          <span className="w-8 h-8 rounded-xl bg-red-600 text-white flex items-center justify-center shadow-sm">
            <Flame className="w-4 h-4" />
          </span>
          <div>
            <p className="font-heading text-base sm:text-lg font-black text-slate-900 leading-none">
              Perfil del producto
            </p>
            <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-red-600 mt-1">
              Ficha técnica · Salsa Botanera de Chile Chicuarote
            </p>
          </div>
        </div>
      </div>

      {/* Ficha de datos */}
      <div className="p-3 sm:p-4 grid grid-cols-1 sm:grid-cols-2 gap-2">
        {SPECS.map((s) => (
          <div
            key={s.label}
            className="flex items-start gap-2.5 rounded-xl bg-white/90 border border-slate-200/80 px-2.5 py-2 shadow-sm"
          >
            <span className={`w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 ${TONES[s.tone]}`}>
              <s.icon className="w-3.5 h-3.5" />
            </span>
            <div className="min-w-0">
              <p className="text-[9px] font-black uppercase tracking-[0.1em] text-slate-500 leading-none">
                {s.label}
              </p>
              <p className="text-[11px] sm:text-xs font-semibold text-slate-800 leading-snug mt-1">{s.value}</p>
            </div>
          </div>
        ))}

        {/* Picor con escala gráfica */}
        <div className="flex items-start gap-2.5 rounded-xl bg-red-600 px-2.5 py-2 shadow-sm">
          <span className="w-7 h-7 rounded-lg bg-white/20 flex items-center justify-center flex-shrink-0">
            <Flame className="w-3.5 h-3.5 text-white" />
          </span>
          <div className="min-w-0">
            <p className="text-[9px] font-black uppercase tracking-[0.1em] text-red-100 leading-none">Picor</p>
            <p className="text-[11px] sm:text-xs font-bold text-white leading-snug mt-1">De medio a fuerte</p>
            <span className="flex items-center gap-0.5 mt-1.5">
              {[0, 1, 2, 3, 4].map((i) => (
                <Flame
                  key={i}
                  className={`w-3 h-3 ${i < 3 ? 'text-amber-300' : 'text-white/30'}`}
                  fill={i < 3 ? 'currentColor' : 'none'}
                />
              ))}
              <span className="text-[9px] font-bold text-red-100 ml-1">3/5</span>
            </span>
          </div>
        </div>
      </div>

      {/* Cifras clave */}
      <div className="grid grid-cols-3 divide-x divide-red-100 border-t border-red-100 bg-white/70">
        {STATS.map((st) => (
          <div key={st.unidad} className="px-2 py-2.5 text-center">
            <p className="font-heading text-lg sm:text-xl font-black text-red-700 leading-none">{st.valor}</p>
            <p className="text-[9px] font-black uppercase tracking-[0.08em] text-slate-700 leading-none mt-1">
              {st.unidad}
            </p>
            <p className="text-[9px] text-slate-500 leading-none mt-1">{st.etiqueta}</p>
          </div>
        ))}
      </div>
    </div>
  );
}