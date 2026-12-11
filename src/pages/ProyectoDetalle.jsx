import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ExternalLink, ArrowRight } from 'lucide-react';
import { getProyecto } from '@/lib/proyectosContent';
import { useLang } from '@/lib/LanguageContext';
import SeoHead from '@/components/SEO/SeoHead';
import { getPageSeo, buildCanonical } from '@/lib/seoConfig';

export default function ProyectoDetalle() {
  const { slug } = useParams();
  const { lang } = useLang();
  const lng = lang === 'en' ? 'en' : 'es';
  const p = getProyecto(slug);

  if (!p) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="text-center">
          <p className="text-lg font-semibold text-muted-foreground mb-4">
            {lng === 'en' ? 'Project not found' : 'Proyecto no encontrado'}
          </p>
          <Link to="/" className="text-primary font-bold hover:underline">
            {lng === 'en' ? '← Back to home' : '← Volver al inicio'}
          </Link>
        </div>
      </div>
    );
  }

  const baseSeo = getPageSeo('proyectoDetalle', lng);
  const seo = {
    ...baseSeo,
    title: `${p.title[lng]} | Santuario Ajolote`,
    description: p.short[lng],
    canonical: buildCanonical(`/proyectos/${p.slug}`),
    ogImage: p.image,
    ogType: 'article',
  };
  if (seo.schema) {
    seo.schema.name = p.title[lng];
    seo.schema.description = p.short[lng];
    seo.schema.url = seo.canonical;
    seo.schema.image = p.image;
  }

  return (
    <div className="min-h-screen bg-white">
      <SeoHead {...seo} lang={lng} />

      {/* Hero */}
      <section className="relative h-[40vh] sm:h-[50vh] overflow-hidden">
        <img
          src={p.image}
          alt={p.title[lng]}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-black/30" />
        <div className="absolute inset-0 flex items-end">
          <div className="max-w-4xl mx-auto w-full px-4 sm:px-6 pb-8">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-white/80 hover:text-white transition-colors mb-4"
            >
              <ArrowLeft className="w-4 h-4" />
              {lng === 'en' ? 'Back to home' : 'Volver al inicio'}
            </Link>
            <span className={`inline-block ${p.badgeColor} text-xs font-bold px-3 py-1 rounded-full mb-3`}>
              {lng === 'en' ? '🌿 Santuario Ajolote · Project 2026' : '🌿 Santuario Ajolote · Proyecto 2026'}
            </span>
            <h1 className="font-heading text-2xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
              {p.title[lng]}
            </h1>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-10 sm:py-16 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <p className="text-lg text-muted-foreground leading-relaxed mb-10">
            {p.short[lng]}
          </p>

          {p.sections.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="mb-8"
            >
              <h2 className="font-heading text-xl sm:text-2xl font-bold text-foreground mb-3">
                {s.title[lng]}
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed whitespace-pre-line">
                {s.body[lng]}
              </p>
            </motion.div>
          ))}

          {p.externalLink && (
            <motion.a
              href={p.externalLink}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-primary text-primary-foreground font-bold text-sm shadow-lg hover:scale-105 transition-transform"
            >
              {lng === 'en' ? 'Visit official page' : 'Visitar página oficial'}
              <ExternalLink className="w-4 h-4" />
            </motion.a>
          )}

          <div className="mt-12 pt-8 border-t border-border/50">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-sm font-bold text-primary hover:text-primary/80 transition-colors"
            >
              <ArrowRight className="w-4 h-4 rotate-180" />
              {lng === 'en' ? 'Back to all projects' : 'Volver a todos los proyectos'}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}