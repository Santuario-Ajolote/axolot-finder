import React from 'react';
import { motion } from 'framer-motion';
import { Package, ShoppingBag, ArrowRight, HeartHandshake, Check } from 'lucide-react';

export default function PrecioJusto() {
  return (
    <div className="space-y-3">
      <p className="text-sm text-slate-600 leading-relaxed">
        Establecimos dos formas de compra pensadas para acercar este producto a más personas, manteniendo un valor justo
        para el trabajo agrícola, la elaboración artesanal y la finalidad social del proyecto:
      </p>

      <div className="grid sm:grid-cols-2 gap-3">
        {/* Caja de 24 — opción destacada */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative rounded-2xl overflow-hidden border-2 border-red-300 bg-white shadow-lg"
        >
          <div className="bg-red-600 px-3 py-1.5 flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.12em] text-white">
              <Package className="w-3.5 h-3.5" />
              Caja de 24 piezas
            </span>
            <span className="bg-white text-red-700 text-[9px] font-black uppercase px-1.5 py-0.5 rounded">
              Mejor precio
            </span>
          </div>

          <div className="p-4">
            <div className="flex items-end gap-1.5">
              <span className="font-heading text-3xl sm:text-4xl font-black text-slate-900 leading-none">$2,040</span>
              <span className="text-[11px] font-bold text-slate-500 mb-1">MXN la caja</span>
            </div>
            <p className="text-xs font-black text-red-700 mt-1.5">$85 pesos por botella</p>

            <div className="mt-3 space-y-1.5">
              {['Familias y celebraciones', 'Restaurantes y cocinas', 'Comercios y espacios culturales'].map((t) => (
                <p key={t} className="flex items-start gap-1.5 text-[11px] text-slate-700 leading-snug">
                  <Check className="w-3.5 h-3.5 text-red-600 flex-shrink-0 mt-px" />
                  {t}
                </p>
              ))}
            </div>

            <div className="mt-3 rounded-lg bg-red-50 border border-red-100 px-2.5 py-1.5">
              <p className="text-[10px] font-bold text-red-800 leading-snug">
                Ahorro de $1,560 frente a la compra individual
              </p>
            </div>
          </div>
        </motion.div>

        {/* Pieza individual */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.08 }}
          className="rounded-2xl overflow-hidden border-2 border-amber-200 bg-white shadow-md"
        >
          <div className="bg-amber-100 px-3 py-1.5">
            <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.12em] text-amber-900">
              <ShoppingBag className="w-3.5 h-3.5" />
              Pieza individual
            </span>
          </div>

          <div className="p-4">
            <div className="flex items-end gap-1.5">
              <span className="font-heading text-3xl sm:text-4xl font-black text-slate-900 leading-none">$150</span>
              <span className="text-[11px] font-bold text-slate-500 mb-1">MXN la botella</span>
            </div>
            <p className="text-xs font-black text-amber-800 mt-1.5">Botella de 150 ml</p>

            <div className="mt-3 space-y-1.5">
              {['Para probarla por primera vez', 'Para regalarla', 'Para una comida especial'].map((t) => (
                <p key={t} className="flex items-start gap-1.5 text-[11px] text-slate-700 leading-snug">
                  <Check className="w-3.5 h-3.5 text-amber-600 flex-shrink-0 mt-px" />
                  {t}
                </p>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Sello de comercio social */}
      <div className="flex items-start gap-2.5 rounded-2xl bg-emerald-900 px-3.5 py-3">
        <span className="w-8 h-8 rounded-xl bg-emerald-700 text-white flex items-center justify-center flex-shrink-0">
          <HeartHandshake className="w-4 h-4" />
        </span>
        <div>
          <p className="text-[10px] font-black uppercase tracking-[0.14em] text-emerald-300">Comercio social · precio justo</p>
          <p className="text-xs sm:text-sm font-semibold text-emerald-50 leading-snug mt-1 flex items-center gap-1.5 flex-wrap">
            El 100 % de los ingresos regresa al territorio
            <ArrowRight className="w-3.5 h-3.5 text-emerald-400" />
            semillas, biofiltros y trabajo chinampero
          </p>
        </div>
      </div>
    </div>
  );
}