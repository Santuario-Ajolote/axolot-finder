import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Flame, Recycle, Sprout } from 'lucide-react';
import { CHILE_MEDIA } from '@/lib/chileChicuaroteContent';

const PHOTOS = [
  { url: CHILE_MEDIA.fresh, label: 'Cosecha' },
  { url: CHILE_MEDIA.donAgustin, label: 'Chinampero' },
  { url: CHILE_MEDIA.product, label: 'Producto' },
  { url: CHILE_MEDIA.packaged, label: 'Comercialización' },
];

export default function ChileChicuaroteBanner() {
  return (
    <section className="py-6 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center gap-2 mb-3">
          <span className="w-2 h-6 bg-red-600 rounded-full animate-pulse" />
          <span className="text-xs font-bold uppercase tracking-widest text-red-700">Proyectos en Curso · 2026</span>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative rounded-3xl overflow-hidden shadow-2xl border border-red-200/60"
        >
          {/* Top identity bar */}
          <div className="bg-gradient-to-r from-red-700 via-orange-600 to-red-700 px-5 sm:px-7 py-3 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center flex-shrink-0">
              <Flame className="w-5 h-5 text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-red-100 text-[10px] font-bold uppercase tracking-widest leading-none mb-0.5">Santuario Ajolote · San Gregorio Atlapulco</p>
              <p className="text-white font-heading font-bold text-sm sm:text-base leading-tight truncate">Rescate del Chile Chicuarote · Economía Circular</p>
            </div>
            <span className="hidden sm:inline-flex items-center gap-1 bg-amber-400 text-amber-900 text-[10px] font-black uppercase px-2.5 py-1 rounded-full flex-shrink-0">
              En Curso
            </span>
          </div>

          {/* Body — photo collage + text */}
          <div className="bg-white grid md:grid-cols-2 gap-0">
            {/* Photo collage */}
            <div className="grid grid-cols-2 gap-0.5 p-0.5">
              {PHOTOS.map((p, i) => (
                <div key={i} className="relative aspect-[3/2] overflow-hidden">
                  <img src={p.url} alt={p.label} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                  <span className="absolute bottom-1 left-1 bg-black/60 text-white text-[9px] font-semibold px-1.5 py-0.5 rounded">{p.label}</span>
                </div>
              ))}
            </div>

            {/* Text + CTA */}
            <div className="flex flex-col justify-center p-5 sm:p-6">
              <p className="text-[9px] font-black uppercase tracking-[0.2em] text-red-600">
                Economía circular · San Gregorio Atlapulco
              </p>
              <h3 className="mt-1.5 font-heading text-lg font-black leading-[1.1] text-red-950 sm:text-[22px]">
                Proyecto de rescate del chile chicuarote 2023 / 2026
              </h3>
              <p className="mt-1 font-heading text-[13px] font-bold text-red-600 sm:text-sm">
                Salvar la semilla, salvar el humedal
              </p>
              <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">
                Conservación biocultural y economía circular del chile nativo de Xochimilco. Ocho bancos de semillas, familias chinamperas y un ciclo que conecta el cultivo con el hábitat del ajolote.
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-red-700 bg-red-50 px-2 py-1 rounded-full border border-red-100">
                  <Recycle className="w-3 h-3" /> Economía Circular
                </span>
                <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-1 rounded-full border border-emerald-100">
                  <Sprout className="w-3 h-3" /> Biodiversidad
                </span>
                <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-amber-700 bg-amber-50 px-2 py-1 rounded-full border border-amber-100">
                  <Flame className="w-3 h-3" /> Patrimonio
                </span>
              </div>
              <Link
                to="/proyectos/chile-chicuarote"
                className="group mt-4 inline-flex w-fit items-center gap-2 px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-sm shadow-lg hover:shadow-red-500/30 hover:scale-105 transition-all"
              >
                Ver proyecto completo
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}