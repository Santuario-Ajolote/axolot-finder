import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, MessageCircle, Flame, Leaf, Package, Sprout, ShieldCheck } from 'lucide-react';
import { SALSA_IMAGES, SALSA_PRODUCTO } from '@/lib/salsaChicuaroteProyecto';

const AGUSTIN = 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/1f2ffacb7_Agustin_galicia_.jpg';

const CAMPO = {
  cosecha: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/6d18c1b14_Donagutinysuchilera.jpeg',
  secado: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/eb48e7822_tuneldesecadodechile.jpeg',
};

const COPY = {
  es: {
    eyebrow: 'Campaña 2026 · Chile Chicuarote',
    badge: 'Primer cosecha 2026',
    kicker: 'Rescate del chile chicuarote 2023 / 2026',
    title: 'Compra una botella.',
    titleAccent: 'Salva al ajolote.',
    lead: 'Salsa artesanal de chile chicuarote de San Gregorio Atlapulco: edición limitada de 800 botellas para seguir sembrando las chinampas y mantener limpio el agua del humedal.',
    meta: '800 botellas · 4 ingredientes · 100% a la siembra 2027',
    price: `$${SALSA_PRODUCTO.precioPieza}`,
    priceUnit: '/ botella 150 ml',
    pesticide: 'Libre de pesticidas · Etiqueta chinampera · Agustín Galicia e hijos',
    box: `Caja de 24 · $${SALSA_PRODUCTO.precioCajaPieza} c/u`,
    promoTitle: 'Promo caja de 24 botellas',
    promoText: `$${SALSA_PRODUCTO.precioCajaPieza} c/u · $${SALSA_PRODUCTO.precioCajaPieza * 24} en total`,
    ctaBuy: 'Pedir por WhatsApp',
    ctaProject: 'Ver el proyecto',
    wa: 'Hola, quiero comprar la salsa de chile chicuarote',
    alt: 'Cajas de salsa de chile chicuarote con botellas de la edición 2026',
    photos: [
      { url: AGUSTIN, label: 'Don Agustín' },
      { url: SALSA_IMAGES.cajas, label: 'Edición 2026' },
      { url: SALSA_IMAGES.principal, label: 'Botella' },
      { url: CAMPO.cosecha, label: 'Cosecha' },
      { url: CAMPO.secado, label: 'Secado' },
    ],
  },
  en: {
    eyebrow: '2026 Campaign · Chicuarote Chili',
    badge: 'First 2026 harvest',
    kicker: 'Chicuarote chili rescue 2023 / 2026',
    title: 'Buy one bottle.',
    titleAccent: 'Save the axolotl.',
    lead: 'Artisanal chicuarote chili salsa from San Gregorio Atlapulco: a limited edition of 800 bottles to keep the chinampas planted and the wetland water clean.',
    meta: '800 bottles · 4 ingredients · 100% to the 2027 planting',
    price: `$${SALSA_PRODUCTO.precioPieza}`,
    priceUnit: '/ 150 ml bottle',
    pesticide: 'Pesticide-free · Chinampera label · Agustín Galicia e hijos',
    box: `Box of 24 · $${SALSA_PRODUCTO.precioCajaPieza} each`,
    promoTitle: '24-bottle box promo',
    promoText: `$${SALSA_PRODUCTO.precioCajaPieza} each · $${SALSA_PRODUCTO.precioCajaPieza * 24} total`,
    ctaBuy: 'Order on WhatsApp',
    ctaProject: 'See the project',
    wa: 'Hi, I would like to buy the chicuarote chili salsa',
    alt: 'Boxes of chicuarote chili salsa with 2026 edition bottles',
    photos: [
      { url: AGUSTIN, label: 'Don Agustín' },
      { url: SALSA_IMAGES.cajas, label: '2026 edition' },
      { url: SALSA_IMAGES.principal, label: 'Bottle' },
      { url: CAMPO.cosecha, label: 'Harvest' },
      { url: CAMPO.secado, label: 'Drying' },
    ],
  },
};

export default function SalsaChicuaroteBanner({ lang = 'es' }) {
  const c = COPY[lang === 'en' ? 'en' : 'es'];
  const wa = `https://wa.me/${SALSA_PRODUCTO.whatsapp}?text=${encodeURIComponent(c.wa)}`;

  return (
    <section className="px-4 py-5 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <div className="mb-2 flex flex-wrap items-center gap-2">
          <span className="h-4 w-2 animate-pulse rounded-full bg-red-600" />
          <span className="text-[10px] font-bold uppercase tracking-widest text-red-700 sm:text-xs">{c.eyebrow}</span>
          <span className="inline-flex items-center gap-1 rounded-full bg-amber-400 px-2.5 py-1 text-[10px] font-black uppercase tracking-wide text-purple-950 shadow sm:text-[11px]">
            <Flame className="h-3.5 w-3.5" />
            {c.badge}
          </span>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="overflow-hidden rounded-2xl border-4 border-red-600 bg-rose-50 shadow-lg"
        >
          {/* Tira de fotos del proyecto */}
          <div className="relative grid grid-cols-5 gap-0.5 bg-emerald-950">
            {c.photos.map((p, i) => (
              <div key={i} className="relative h-[78px] overflow-hidden sm:h-[92px]">
                <img
                  src={p.url}
                  alt={p.label}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                />
                <span className="absolute bottom-1 left-1 rounded bg-black/60 px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-wide text-white sm:text-[9px]">
                  {p.label}
                </span>
              </div>
            ))}
          </div>

          {/* Texto izquierda · botones derecha */}
          <div className="grid gap-3 p-4 sm:grid-cols-[1fr_auto] sm:items-center sm:gap-5">
            <div className="min-w-0">
              <p className="text-[11px] font-black uppercase tracking-[0.14em] text-red-700 sm:text-xs">{c.kicker}</p>
              <h2 className="mt-1 font-heading text-xl font-bold leading-snug text-emerald-950 sm:text-2xl">
                {c.title} <span className="text-red-700">{c.titleAccent}</span>
              </h2>
              <p className="mt-1.5 text-[13px] leading-snug text-emerald-950/70 sm:text-[15px]">
                {c.lead}
              </p>
              <p className="mt-1.5 text-[10px] font-semibold uppercase tracking-wide text-emerald-800/75 sm:text-[11px]">
                {c.meta}
              </p>
              <p className="mt-1 flex items-start gap-1.5 text-[10px] font-semibold leading-snug text-emerald-800/75 sm:text-[11px]">
                <ShieldCheck className="mt-px h-3.5 w-3.5 flex-shrink-0 text-emerald-600" />
                {c.pesticide}
              </p>
            </div>

            <div className="flex flex-col gap-2 sm:min-w-[250px] sm:items-stretch">
              <span className="inline-flex items-baseline justify-center gap-1.5 rounded-lg bg-red-700 px-4 py-1.5 font-heading text-xl font-black leading-none text-white sm:text-2xl">
                {c.price}
                <span className="text-[10px] font-bold opacity-90 sm:text-[11px]">{c.priceUnit}</span>
              </span>
              <div className="rounded-lg border-2 border-dashed border-red-600 bg-white px-2.5 py-1.5 text-center">
                <p className="text-[10px] font-black uppercase tracking-wide text-red-700 sm:text-[11px]">{c.promoTitle}</p>
                <p className="text-[13px] font-bold text-emerald-950 sm:text-sm">{c.promoText}</p>
              </div>
              <motion.a
                href={wa}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-green-600 px-5 py-3 text-sm font-bold text-white shadow transition-colors hover:bg-green-500 sm:text-base"
              >
                <MessageCircle className="h-4 w-4 sm:h-5 sm:w-5" />
                {c.ctaBuy}
              </motion.a>
              <Link
                to="/proyectos/chile-chicuarote"
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg border-2 border-red-700 px-5 py-3 text-sm font-bold text-red-700 transition-colors hover:bg-red-700 hover:text-white sm:text-base"
              >
                {c.ctaProject}
                <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5" />
              </Link>
            </div>
          </div>
        </motion.div>

        <p className="mt-1.5 text-center text-[10px] text-muted-foreground sm:text-[11px]">
          {c.box} · {lang === 'en' ? 'Every purchase returns to the chinampa' : 'Cada compra regresa a la chinampa'}
        </p>
      </div>
    </section>
  );
}