import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Heart, Users, Scale, Sprout, ArrowRight } from 'lucide-react';
import { useLang } from '@/lib/LanguageContext';
import { IMAGES } from '@/lib/turismoContent';

export default function TurismoMission() {
  const { lang } = useLang();

  const values = [
    {
      icon: Heart,
      title_es: '100% Sin Fines de Lucro',
      title_en: '100% Non-Profit',
      desc_es: 'Somos una Asociación Civil. El 100% de las ganancias nutren nuestros proyectos de conservación del ajolote y restauración del humedal.',
      desc_en: 'We are a Civil Association. 100% of profits nourish our axolotl conservation and wetland restoration projects.',
      color: 'bg-rose-100 text-rose-700',
    },
    {
      icon: Scale,
      title_es: 'Comercio Justo (Fair Trade)',
      title_en: 'Fair Trade',
      desc_es: 'Nuestros precios son Fair Trade. Trabajamos con la comunidad y sus cooperativas garantizando ingresos justos para remeros, chinamperos y guías.',
      desc_en: 'Our prices are Fair Trade. We work with the community and its cooperatives, ensuring fair income for rowers, chinamperos and guides.',
      color: 'bg-amber-100 text-amber-700',
    },
    {
      icon: Users,
      title_es: 'Derrama Económica Comunitaria',
      title_en: 'Community Economic Spillover',
      desc_es: 'Nuestra operación turística representa derrama económica directa a 300 familias: cooperativas, chinamperos, remeros, ajolotario y prestadores de servicios.',
      desc_en: 'Our tourism operation represents direct economic spillover to 300 families: cooperatives, chinamperos, rowers, axolotlary and service providers.',
      color: 'bg-emerald-100 text-emerald-700',
    },
    {
      icon: Sprout,
      title_es: 'Causa Ecológica Real',
      title_en: 'Real Ecological Cause',
      desc_es: 'Conociendo Xochimilco con nosotros estás ayudando realmente al rescate del ajolote mexicano. Tu visita tiene impacto medible.',
      desc_en: 'By visiting Xochimilco with us you are truly helping the rescue of the Mexican axolotl. Your visit has measurable impact.',
      color: 'bg-teal-100 text-teal-700',
    },
  ];

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-foreground mb-4">
            {lang === 'es' ? 'Nuestro Turismo es Comunitario' : 'Our Tourism is Community-Based'}
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            {lang === 'es'
              ? 'La derrama económica es para la comunidad, no para una empresa. Somos una Asociación Civil sin fines de lucro, por lo cual el 100% de las ganancias nutren nuestros proyectos.'
              : 'The economic spillover goes to the community, not to a company. We are a non-profit Civil Association, so 100% of profits nourish our projects.'}
          </p>
        </motion.div>

        {/* Values grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
          {values.map((v, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="rounded-2xl bg-card border-2 border-border p-6 shadow-sm hover:shadow-lg transition-shadow"
            >
              <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl mb-4 ${v.color}`}>
                <v.icon className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-foreground mb-2 text-sm leading-tight">
                {lang === 'es' ? v.title_es : v.title_en}
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {lang === 'es' ? v.desc_es : v.desc_en}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Image + text block */}
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative rounded-3xl overflow-hidden shadow-xl"
          >
            <img
              src={IMAGES.ajolote1}
              alt="Ajolote mexicano en el hábitat de Xochimilco"
              className="w-full h-72 sm:h-80 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/40 to-transparent" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-5"
          >
            <h3 className="font-heading text-2xl sm:text-3xl font-bold text-foreground">
              {lang === 'es' ? 'Conocer Xochimilco con nosotros es ayudar al rescate del ajolote' : 'Visiting Xochimilco with us helps rescue the axolotl'}
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              {lang === 'es'
                ? 'Los recursos generados por nuestras actividades de turismo se destinan a financiar proyectos de conservación y restauración del humedal de Xochimilco y del hábitat del ajolote mexicano.'
                : 'The resources generated by our tourism activities are allocated to fund conservation and restoration projects for the Xochimilco wetland and the habitat of the Mexican axolotl.'}
            </p>
            <Link
              to="/acciones-2026"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-md transition-colors"
            >
              {lang === 'es' ? 'Conoce nuestros Proyectos 2026' : 'See our 2026 Projects'}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}