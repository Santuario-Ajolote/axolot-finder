import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, Package, Flame, Sparkles } from 'lucide-react';
import { SALSA_IMAGES, SALSA_PRODUCTO } from '@/lib/salsaChicuaroteProyecto';

const WHATSAPP =
  'https://api.whatsapp.com/send/?phone=5215555031691&text=%C2%A1Hola%21+Quiero+pedir+la+salsa+de+chile+chicuarote&type=phone_number&app_absent=0';

const c = {
  es: {
    eyebrow: 'Campaña 2026 · 800 botellas',
    title: 'Compra directa con los productores',
    intro:
      'Salsa botanera artesanal de chile chicuarote de San Gregorio Atlapulco. El 100 % de los ingresos se reinvierte en la siembra de 2027 y en el mantenimiento de la red de biofiltros.',
    caja: 'Caja de 24 piezas',
    cajaPrecio: '$2,040',
    cajaDetalle: '$85 por botella · 150 ml',
    pieza: 'Pieza individual',
    piezaPrecio: '$150',
    piezaDetalle: 'Botella de 150 ml',
    cta: 'Realiza un pedido',
    nota: 'Elaborada por la maestra cocinera lacustre Josefina Hernández (cooperativa Huerto Hurbano) con chile de la familia Galicia.',
  },
  en: {
    eyebrow: '2026 campaign · 800 bottles',
    title: 'Buy directly from the producers',
    intro:
      'Artisanal chicuarote chili sauce from San Gregorio Atlapulco. 100% of sales are reinvested in the 2027 planting season and the maintenance of the biofilter network.',
    caja: 'Case of 24',
    cajaPrecio: '$2,040',
    cajaDetalle: '$85 per bottle · 150 ml',
    pieza: 'Single bottle',
    piezaPrecio: '$150',
    piezaDetalle: '150 ml bottle',
    cta: 'Place an order',
    nota: 'Made by lacustrine cook Josefina Hernández (Huerto Hurbano cooperative) with chili from the Galicia family.',
  },
};

export default function SalsaChicuaroteBanner({ lng = 'es' }) {
  const t = c[lng === 'en' ? 'en' : 'es'];

  return (
    <section className="bg-gradient-to-b from-slate-950 to-slate-900 px-4 sm:px-6 py-10 sm:py-14">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-5xl mx-auto rounded-3xl overflow-hidden bg-white shadow-2xl grid sm:grid-cols-2"
      >
        {/* Imagen: caja con botella */}
        <div className="relative min-h-[220px] sm:min-h-[320px]">
          <img
            src={SALSA_IMAGES.cajaBotella}
            alt="Caja de salsa de chile chicuarote con botella de 150 ml"
            className="absolute inset-0 w-full h-full object-cover"
            loading="lazy"
          />
          <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 bg-red-600 text-white text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full shadow-lg">
            <Flame className="w-3 h-3" />
            {SALSA_PRODUCTO.volumen}
          </span>
          <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 bg-white/95 text-slate-900 text-[10px] font-black px-2.5 py-1 rounded-full shadow-lg">
            <Package className="w-3 h-3" />
            {SALSA_PRODUCTO.piezasCaja} pzas
          </span>
        </div>

        {/* Ficha de compra */}
        <div className="p-5 sm:p-7 flex flex-col justify-center">
          <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.16em] text-red-600 mb-1.5">
            <Sparkles className="w-3 h-3" />
            {t.eyebrow}
          </span>
          <h2 className="font-heading text-xl sm:text-2xl font-black text-slate-900 leading-tight">{t.title}</h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mt-2">{t.intro}</p>

          <div className="grid grid-cols-2 gap-2 mt-4">
            <div className="rounded-xl border-2 border-red-200 bg-red-50/60 px-3 py-2.5">
              <p className="text-[10px] font-bold uppercase tracking-wide text-red-700 leading-none">{t.caja}</p>
              <p className="font-heading text-xl font-black text-slate-900 mt-1 leading-none">{t.cajaPrecio}</p>
              <p className="text-[10px] text-slate-600 mt-1 leading-tight">{t.cajaDetalle}</p>
            </div>
            <div className="rounded-xl border-2 border-amber-200 bg-amber-50/70 px-3 py-2.5">
              <p className="text-[10px] font-bold uppercase tracking-wide text-amber-800 leading-none">{t.pieza}</p>
              <p className="font-heading text-xl font-black text-slate-900 mt-1 leading-none">{t.piezaPrecio}</p>
              <p className="text-[10px] text-slate-600 mt-1 leading-tight">{t.piezaDetalle}</p>
            </div>
          </div>

          <a
            href={WHATSAPP}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-green-500 hover:bg-green-600 text-white font-black text-sm shadow-lg transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            {t.cta}
          </a>

          <p className="text-[10px] text-slate-500 leading-relaxed mt-3">{t.nota}</p>
        </div>
      </motion.div>
    </section>
  );
}