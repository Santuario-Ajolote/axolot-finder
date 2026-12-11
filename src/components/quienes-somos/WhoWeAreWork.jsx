import React from 'react';
import { motion } from 'framer-motion';
import { IMAGES, CONTENT } from '@/lib/quienesSomosContent';
import { useLang } from '@/lib/LanguageContext';

const FRONT_ICONS = [IMAGES.iconAmarillo, IMAGES.iconManoVerdePos, IMAGES.iconHombreVerdePos, IMAGES.iconRosa];

export default function WhoWeAreWork() {
  const { lang } = useLang();
  const c = CONTENT[lang] || CONTENT.es;

  return (
    <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="max-w-5xl mx-auto">
        <h2 className="font-heading text-2xl sm:text-3xl font-bold text-center mb-8 sm:mb-10">{c.frontsTitle}</h2>

        <div className="grid sm:grid-cols-2 gap-5">
          {c.fronts.map((f, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
              className="rounded-2xl bg-card border border-border/50 p-6 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center gap-3 mb-3">
                <img src={FRONT_ICONS[i]} alt="" className="w-10 h-10 rounded-lg flex-shrink-0" />
                <h3 className="font-heading text-lg font-bold flex items-center gap-1.5">
                  <span>{f.icon}</span> {f.title}
                </h3>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">{f.body}</p>
              <p className="text-sm text-foreground leading-relaxed mt-2">{f.detail}</p>
            </motion.div>
          ))}
        </div>

        {/* Legal defense */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="mt-8 rounded-2xl bg-destructive/5 border border-destructive/20 p-6 sm:p-8">
          <h3 className="font-heading text-xl sm:text-2xl font-bold text-destructive mb-3">{c.legalTitle}</h3>
          <p className="text-sm text-muted-foreground leading-relaxed mb-3">{c.legalIntro}</p>
          <p className="text-sm text-foreground leading-relaxed mb-3">{c.legalP1}</p>
          <p className="text-sm text-foreground leading-relaxed mb-4">{c.legalP2}</p>
          <ul className="grid sm:grid-cols-2 gap-2 mb-4">
            {c.legalList.map((item, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-foreground">
                <span className="w-1.5 h-1.5 rounded-full bg-destructive mt-1.5 flex-shrink-0" />
                {item}
              </li>
            ))}
          </ul>
          <p className="text-sm text-muted-foreground leading-relaxed italic">{c.legalConviction}</p>
          <div className="mt-4 pt-4 border-t border-destructive/20">
            <p className="text-xs text-muted-foreground">{c.legalNote}</p>
          </div>
        </motion.div>

        {/* Community */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="mt-8 rounded-2xl bg-emerald-50 border border-emerald-200 p-6 sm:p-8">
          <h3 className="font-heading text-xl sm:text-2xl font-bold text-emerald-800 mb-3">{c.communityTitle}</h3>
          <p className="text-sm text-emerald-900/80 leading-relaxed mb-3">{c.communityP1}</p>
          <p className="text-sm text-emerald-900/80 leading-relaxed mb-3">{c.communityP2}</p>
          <p className="text-sm text-emerald-900 leading-relaxed font-medium">{c.communityExample}</p>
        </motion.div>

        {/* Tourism */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="mt-8 rounded-2xl bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-200 p-6 sm:p-8">
          <h3 className="font-heading text-xl sm:text-2xl font-bold text-amber-800 mb-3">{c.tourismTitle}</h3>
          <p className="text-sm text-amber-900/80 leading-relaxed mb-4">{c.tourismP1}</p>
          <div className="flex flex-wrap gap-2 mb-4">
            {c.tourismList.map((item, i) => (
              <span key={i} className="px-3 py-1.5 rounded-full bg-white/70 text-xs font-medium text-amber-800 border border-amber-200">
                {item}
              </span>
            ))}
          </div>
          <p className="text-sm text-amber-900/80 leading-relaxed">{c.tourismP2}</p>
        </motion.div>

        {/* Water + Chinampa + Conserve + Science */}
        <div className="mt-8 space-y-6">
          {[
            { title: c.waterTitle, body: c.waterBody, icon: IMAGES.iconAmarillo },
            { title: c.chinampaTitle, body: c.chinampaBody, icon: IMAGES.iconHombreVerdePos },
            { title: c.conserveTitle, body: c.conserveBody, icon: IMAGES.iconRojo },
            { title: c.scienceTitle, body: c.scienceBody, icon: IMAGES.iconRosa },
          ].map((s, i) => (
            <motion.div key={i} initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}
              className="flex items-start gap-4">
              <img src={s.icon} alt="" className="w-10 h-10 rounded-lg flex-shrink-0 mt-1" />
              <div>
                <h4 className="font-heading text-lg font-bold mb-1">{s.title}</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">{s.body}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}