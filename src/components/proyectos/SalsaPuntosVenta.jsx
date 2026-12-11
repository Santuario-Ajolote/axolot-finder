import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Instagram as InstagramIcon, ArrowUpRight, Sparkles, MessageCircle } from 'lucide-react';
import { SALSA_PRODUCTO, SALSA_PUNTOS_VENTA } from '@/lib/salsaChicuaroteProyecto';

const COPY = {
  es: {
    badge: 'Edición limitada 2026 · 800 botellas',
    heading: 'Aquí puedes comprarla',
    subtitle: 'Dos puntos de venta solidarios en la Ciudad de México',
    pieza: 'pieza individual',
    caja: 'c/u en caja de',
    comoLlegar: 'Cómo llegar',
    whatsapp: 'Pedir por WhatsApp',
    waMessage: 'Hola, quiero comprar la salsa de chile chicuarote',
    mapAlt: 'Mapa de',
  },
  en: {
    badge: '2026 limited edition · 800 bottles',
    heading: 'Buy it here',
    subtitle: 'Two solidarity points of sale in Mexico City',
    pieza: 'single bottle',
    caja: 'each in a box of',
    comoLlegar: 'Directions',
    whatsapp: 'Order on WhatsApp',
    waMessage: 'Hi, I would like to buy the chicuarote chili salsa',
    mapAlt: 'Map of',
  },
};

export default function SalsaPuntosVenta({ lng = 'es' }) {
  const c = COPY[lng === 'en' ? 'en' : 'es'];
  const wa = `https://wa.me/${SALSA_PRODUCTO.whatsapp}?text=${encodeURIComponent(c.waMessage)}`;

  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-red-700 via-red-600 to-orange-500 p-3.5 sm:p-5 shadow-2xl">
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -top-16 -right-12 w-48 h-48 rounded-full bg-amber-300/40 blur-3xl"
        animate={{ scale: [1, 1.3, 1], opacity: [0.4, 0.85, 0.4] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -bottom-20 -left-14 w-52 h-52 rounded-full bg-red-900/40 blur-3xl"
        animate={{ scale: [1.15, 1, 1.15], opacity: [0.5, 0.3, 0.5] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="relative">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 ring-1 ring-white/30 px-2.5 py-1 text-[10px] font-black uppercase tracking-wider text-white">
            <Sparkles className="w-3 h-3 text-amber-200" />
            {c.badge}
          </span>
          <h3 className="font-heading text-2xl sm:text-4xl font-black text-white leading-none mt-2">
            {c.heading}
          </h3>
          <p className="text-[11px] sm:text-sm font-semibold text-white/85 mt-1.5">{c.subtitle}</p>
          <div className="flex flex-wrap items-center justify-center gap-1.5 mt-2.5">
            <span className="rounded-full bg-white text-red-700 px-2.5 py-1 text-[10px] font-black">
              ${SALSA_PRODUCTO.precioPieza} {c.pieza}
            </span>
            <span className="rounded-full bg-white/20 ring-1 ring-white/40 text-white px-2.5 py-1 text-[10px] font-black">
              ${SALSA_PRODUCTO.precioCajaPieza} {c.caja} {SALSA_PRODUCTO.piezasCaja}
            </span>
          </div>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-2.5 sm:gap-3 mt-4">
          {SALSA_PUNTOS_VENTA.map((p, i) => (
            <motion.div
              key={p.nombre}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.08 * i, duration: 0.45 }}
              className="overflow-hidden rounded-2xl bg-white shadow-xl"
            >
              <div className="relative h-28 sm:h-32 bg-secondary">
                <iframe
                  title={`${c.mapAlt} ${p.nombre}`}
                  src={p.embed}
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                <span className="absolute top-1.5 left-1.5 inline-flex items-center gap-1 rounded-full bg-red-600 px-2 py-0.5 text-[9px] font-black uppercase tracking-wide text-white shadow">
                  <MapPin className="w-2.5 h-2.5" />
                  {p.zona}
                </span>
                <motion.span
                  className="absolute bottom-1.5 right-1.5 w-2.5 h-2.5 rounded-full bg-red-600 ring-2 ring-white"
                  animate={{ scale: [1, 1.5, 1], opacity: [1, 0.6, 1] }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                />
              </div>

              <div className="p-2.5">
                <p className="font-heading text-sm font-black text-foreground leading-tight">{p.nombre}</p>
                <p className="text-[10px] text-muted-foreground leading-snug mt-0.5">{p.direccion}</p>
                <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1.5 mt-2">
                  <a
                    href={p.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[10px] font-bold text-fuchsia-700 hover:text-fuchsia-900"
                  >
                    <InstagramIcon className="w-3 h-3" />
                    {p.instagramLabel}
                  </a>
                  <a
                    href={p.maps}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-0.5 rounded-full bg-red-50 px-2 py-0.5 text-[10px] font-black text-red-700 hover:bg-red-100"
                  >
                    {c.comoLlegar}
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.a
          href={wa}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="mt-3 flex items-center justify-center gap-1.5 rounded-full bg-white px-4 py-2.5 text-sm font-black text-red-700 shadow-lg"
        >
          <MessageCircle className="w-4 h-4" />
          {c.whatsapp}
        </motion.a>
      </div>
    </div>
  );
}