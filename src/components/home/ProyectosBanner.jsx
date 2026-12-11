import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { PROYECTOS } from '@/lib/proyectosContent';
import { useLang } from '@/lib/LanguageContext';

export default function ProyectosBanner() {
  const { lang } = useLang();
  const lng = lang === 'en' ? 'en' : 'es';

  return (
    <section className="py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-8"
        >
          <span className="inline-block bg-primary/10 text-primary text-xs font-bold px-4 py-1.5 rounded-full mb-3">
            {lng === 'en' ? '🌿 Santuario Ajolote · Projects 2026' : '🌿 Santuario Ajolote · Proyectos 2026'}
          </span>
          <h2 className="font-heading text-2xl sm:text-4xl font-bold text-foreground mb-2">
            {lng === 'en' ? 'Our Conservation Projects' : 'Nuestros Proyectos de Conservación'}
          </h2>
          <p className="text-sm text-muted-foreground max-w-2xl mx-auto">
            {lng === 'en'
              ? 'Six initiatives for the axolotl, the wetland, and the community of Xochimilco.'
              : 'Seis iniciativas por el ajolote, el humedal y la comunidad de Xochimilco.'}
          </p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
          {PROYECTOS.map((p, i) => (
            <motion.div
              key={p.slug}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
            >
              <Link
                to={p.route || `/proyectos/${p.slug}`}
                className="group block h-full rounded-2xl overflow-hidden border border-border/60 shadow-sm hover:shadow-lg transition-all"
              >
                <div className={`relative bg-gradient-to-br ${p.color} p-4 sm:p-5 h-full flex flex-col items-center text-center`}>
                  <span className="text-3xl sm:text-4xl mb-2">{p.icon}</span>
                  <h3 className="font-heading text-xs sm:text-sm font-bold text-white leading-tight mb-1">
                    {p.title[lng]}
                  </h3>
                  <span className="inline-flex items-center gap-1 text-[10px] sm:text-xs font-semibold text-white/80 mt-auto pt-1">
                    {lng === 'en' ? 'View project' : 'Ver proyecto'}
                    <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}