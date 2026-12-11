import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Flame } from 'lucide-react';
import useVisitorLanguage from '@/hooks/useVisitorLanguage';
import SeoHead from '@/components/SEO/SeoHead';
import { getPageSeo, PRIMARY_DOMAIN } from '@/lib/seoConfig';
import SalsaChicuaroteBanner from '@/components/proyectos/SalsaChicuaroteBanner';
import SalsaProyecto from '@/components/proyectos/SalsaProyecto';
import SalsaHero from '@/components/proyectos/SalsaHero';
import CronicaGraficaTikTok from '@/components/proyectos/CronicaGraficaTikTok';
import SalsaCierre from '@/components/proyectos/SalsaCierre';
import ApoyoCierre from '@/components/proyectos/ApoyoCierre';
import SalsaPuntosVenta from '@/components/proyectos/SalsaPuntosVenta';
import { SALSA_IMAGES, SALSA_PUNTOS_VENTA_INTRO, SALSA_PUNTOS_VENTA_INTRO_EN } from '@/lib/salsaChicuaroteProyecto';

const GALERIA_PRODUCTO = [
  {
    url: SALSA_IMAGES.principal,
    alt: 'Botella de salsa botanera de chile chicuarote en la mano',
    caption: 'Salsa botanera de chile chicuarote · botella de 150 ml',
  },
  {
    url: SALSA_IMAGES.grupo,
    alt: 'Botellas de salsa de chile chicuarote de la edición limitada 2026',
    caption: 'Edición limitada 2026 · 800 botellas',
  },
  {
    url: SALSA_IMAGES.cajas,
    alt: 'Caja de 24 piezas de salsa de chile chicuarote',
    caption: 'Caja de 24 piezas · $85 por botella',
  },
];

const VENTA_SCHEMA = {
  '@type': 'Product',
  name: 'Salsa Botanera de Chile Chicuarote 150 ml',
  alternateName: 'Salsa artesanal de chile chicuarote de San Gregorio Atlapulco',
  description:
    'Salsa botanera artesanal elaborada con chile chicuarote nativo cultivado en las chinampas de San Gregorio Atlapulco, Xochimilco. Edición limitada 2026 de 800 botellas, cuatro ingredientes y sin conservadores añadidos.',
  image: [SALSA_IMAGES.principal, SALSA_IMAGES.grupo, SALSA_IMAGES.cajas],
  category: 'Salsa artesanal de chile nativo · producto agroecológico',
  sku: 'SCC-2026-150',
  brand: { '@type': 'Brand', name: 'Santuario Ajolote · CIMA A.C.' },
  countryOfOrigin: { '@type': 'Country', name: 'México' },
  offers: [
    {
      '@type': 'Offer',
      name: 'Botella individual de 150 ml',
      price: '150',
      priceCurrency: 'MXN',
      availability: 'https://schema.org/InStock',
      itemCondition: 'https://schema.org/NewCondition',
      url: `${PRIMARY_DOMAIN}/proyectos/chile-chicuarote`,
      seller: { '@type': 'Organization', name: 'Santuario Ajolote · CIMA A.C.', url: PRIMARY_DOMAIN },
    },
    {
      '@type': 'Offer',
      name: 'Caja de 24 botellas de 150 ml',
      price: '2040',
      priceCurrency: 'MXN',
      availability: 'https://schema.org/InStock',
      itemCondition: 'https://schema.org/NewCondition',
      url: `${PRIMARY_DOMAIN}/proyectos/chile-chicuarote`,
      seller: { '@type': 'Organization', name: 'Santuario Ajolote · CIMA A.C.', url: PRIMARY_DOMAIN },
    },
  ],
};

export default function ChileChicuarote() {
  // Español por defecto; inglés solo si la IP es extranjera
  const lng = useVisitorLanguage();

  const seo = getPageSeo('chileChicuarote', lng);
  const schema = seo.schema
    ? { ...seo.schema, '@graph': [...seo.schema['@graph'], VENTA_SCHEMA] }
    : { '@context': 'https://schema.org', '@graph': [VENTA_SCHEMA] };

  return (
    <div className="min-h-screen bg-white">
      <SeoHead
        {...seo}
        ogImage={SALSA_IMAGES.principal}
        ogType="article"
        schema={schema}
        lang={lng}
      />

      <SalsaHero />

      {/* Banner de compra */}
      <SalsaChicuaroteBanner lng={lng} />

      {/* Dónde comprarla · puntos de venta */}
      <section className="px-4 sm:px-6 py-8 sm:py-10 bg-gradient-to-b from-amber-50/70 to-white">
        <div className="max-w-3xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-heading text-2xl sm:text-3xl font-black text-foreground leading-tight text-center mb-4"
          >
            {lng === 'en' ? 'Where to buy chicuarote chili salsa?' : '¿Dónde comprar la salsa de chile chicuarote?'}
          </motion.h2>
          <SalsaPuntosVenta lng={lng} />
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mt-4 text-center">
            {lng === 'en' ? SALSA_PUNTOS_VENTA_INTRO_EN : SALSA_PUNTOS_VENTA_INTRO}
          </p>
        </div>
      </section>

      {/* Proyecto completo */}
      <section className="px-4 sm:px-6 py-8 sm:py-12">
        <div className="max-w-3xl mx-auto text-center mb-8">
          <div className="inline-flex items-center gap-2 bg-red-50 text-red-700 text-xs font-bold px-3 py-1 rounded-full mb-3 border border-red-100">
            <Flame className="w-3.5 h-3.5" />
            Proyecto completo · 2024 → 2027
          </div>
          <h2 className="font-heading text-2xl sm:text-4xl font-black text-foreground leading-tight">
            Proyecto de Rescate del Chile Chicuarote
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground mt-2 max-w-2xl mx-auto">
            Tres años de trabajo con el maestro chinampero Agustín Galicia y su familia: semillas, agua, biofiltros, cocina tradicional y una
            campaña para seguir sembrando en 2027.
          </p>
        </div>
        <SalsaProyecto />
      </section>

      {/* Galería del producto (imágenes secundarias) */}
      <section className="px-4 sm:px-6 py-10 sm:py-14 bg-gradient-to-b from-amber-50/60 to-white">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-7"
          >
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-foreground">
              El producto
            </h2>
            <p className="text-sm text-muted-foreground mt-1">
              Botella, caja de 24 piezas y presentación de la edición limitada 2026
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-3 gap-3 sm:gap-4">
            {GALERIA_PRODUCTO.map((img, i) => (
              <motion.figure
                key={img.url}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="rounded-2xl overflow-hidden bg-white shadow-lg ring-1 ring-border"
              >
                <img src={img.url} alt={img.alt} className="w-full h-56 sm:h-64 object-cover" loading="lazy" />
                <figcaption className="text-[11px] font-semibold text-muted-foreground px-3 py-2 text-center">
                  {img.caption}
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </div>
      </section>

      {/* Crónica en video · TikTok */}
      <CronicaGraficaTikTok />

      {/* Cierre integrado · resultados, reto 2027 y apoyo */}
      <section className="py-8 sm:py-10 px-4 sm:px-6 bg-gradient-to-b from-red-50/60 to-white">
        <ApoyoCierre lng={lng} />
      </section>

      {/* Firma */}
      <section className="px-4 sm:px-6 pb-10 sm:pb-14 bg-white">
        <SalsaCierre />
      </section>

      {/* Back link */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 pb-12">
        <div className="pt-8 border-t border-border/50">
          <Link to="/" className="inline-flex items-center gap-2 text-sm font-bold text-primary hover:text-primary/80 transition-colors">
            <ArrowRight className="w-4 h-4 rotate-180" />
            {lng === 'en' ? 'Back to all projects' : 'Volver a todos los proyectos'}
          </Link>
        </div>
      </div>
    </div>
  );
}