import React from 'react';
import { motion } from 'framer-motion';
import { IMAGES, CONTENT } from '@/lib/quienesSomosContent';
import { useLang } from '@/lib/LanguageContext';

export default function WhoWeAreWhy() {
  const { lang } = useLang();
  const c = CONTENT[lang] || CONTENT.es;

  return (
    <section className="relative py-16 sm:py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Soft background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-purple-50 via-white to-amber-50" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-purple-200/20 blur-3xl" />

      <div className="relative max-w-4xl mx-auto">
        {/* Icon */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="flex justify-center mb-6"
        >
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-purple-100 to-amber-100 shadow-lg ring-4 ring-white">
            <img src={IMAGES.iconAmarillo} alt="" className="w-12 h-12 rounded-lg" />
          </div>
        </motion.div>

        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="font-heading text-3xl sm:text-4xl font-bold text-center mb-3"
        >
          {c.whyTitle}
        </motion.h2>

        {/* Subtitle — the mission of hope */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="text-lg sm:text-xl text-primary font-semibold text-center mb-10 max-w-2xl mx-auto leading-snug"
        >
          {c.whySubtitle}
        </motion.p>

        {/* Body paragraphs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="space-y-5 max-w-2xl mx-auto"
        >
          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">{c.whyP1}</p>
          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">{c.whyP2}</p>
          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">{c.whyP3}</p>
          <p className="text-base sm:text-lg text-foreground font-medium leading-relaxed">{c.whyP4}</p>
          <p className="text-base sm:text-lg text-foreground font-medium leading-relaxed italic border-l-4 border-primary pl-4">{c.whyP5}</p>
        </motion.div>

        {/* Pillars grid */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="mt-12"
        >
          <h3 className="font-heading text-xl sm:text-2xl font-bold text-center mb-6">{c.whyPillarsTitle}</h3>
          <div className="grid sm:grid-cols-2 gap-4">
            {c.whyPillars.map((p, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.3 + i * 0.1 }}
                className="rounded-2xl bg-white/80 backdrop-blur-sm border border-purple-100 shadow-sm p-5 hover:shadow-md transition-shadow"
              >
                <div className="flex items-start gap-3">
                  <span className="text-2xl flex-shrink-0">{p.icon}</span>
                  <div>
                    <h4 className="font-semibold text-foreground text-sm sm:text-base mb-1">{p.title}</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">{p.body}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}