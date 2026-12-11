import React from 'react';
import { motion } from 'framer-motion';
import { IMAGES, CONTENT } from '@/lib/quienesSomosContent';
import { useLang } from '@/lib/LanguageContext';

export default function WhoWeAreStory() {
  const { lang } = useLang();
  const c = CONTENT[lang] || CONTENT.es;

  return (
    <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Work list */}
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="grid sm:grid-cols-2 gap-3">
          {c.workIntro.items.map((item, i) => (
            <div key={i} className="flex items-start gap-2 rounded-xl bg-muted/50 px-4 py-3">
              <span className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
              <p className="text-sm text-foreground font-medium">{item}</p>
            </div>
          ))}
        </motion.div>

        {/* Identity paragraphs */}
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}
          className="space-y-5">
          <p className="text-base text-muted-foreground leading-relaxed">{c.identity.p1}</p>
          <p className="text-base text-muted-foreground leading-relaxed">{c.identity.p2}</p>
          <p className="text-base text-muted-foreground leading-relaxed">{c.identity.p3}</p>
        </motion.div>

        {/* Banner */}
        <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
          className="relative rounded-2xl overflow-hidden">
          <img src={IMAGES.muerte} alt="Crisis del ajolote" className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/75 to-black/60" />
          <div className="relative z-10 px-6 py-8 sm:px-10 sm:py-10">
            <div className="flex items-center gap-3 mb-2">
              <img src={IMAGES.iconRojo} alt="" className="w-10 h-10 rounded-lg flex-shrink-0" />
              <p className="font-heading text-xl sm:text-2xl font-bold text-white leading-tight">
                {c.identity.banner}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}