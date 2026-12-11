import React from 'react';
import { motion } from 'framer-motion';
import { IMAGES, CONTENT } from '@/lib/quienesSomosContent';
import { useLang } from '@/lib/LanguageContext';
import { Shield, Eye, AlertTriangle, Sprout, Heart, Megaphone } from 'lucide-react';

const STEP_ICONS = [Eye, AlertTriangle, Sprout, Heart, Megaphone];

export default function WhoWeAreGuardian() {
  const { lang } = useLang();
  const c = CONTENT[lang] || CONTENT.es;
  const g = c.guardian;

  return (
    <section className="py-8 sm:py-10 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-primary/5 to-transparent">
      <div className="max-w-3xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="relative rounded-2xl overflow-hidden shadow-xl border border-primary/20">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/95 via-emerald-900/95 to-teal-900/95" />

          <div className="relative z-10 p-5 sm:p-6">
            <div className="flex items-center gap-2 mb-3">
              <Shield className="w-5 h-5 text-amber-300 flex-shrink-0" />
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-amber-400/20 text-amber-300 text-[10px] font-bold uppercase tracking-widest">
                {g.badge}
              </span>
              <h2 className="font-heading text-lg sm:text-xl font-bold text-white">{g.title}</h2>
            </div>

            <div className="grid grid-cols-[1fr_auto] gap-4 items-center">
              <div>
                <p className="text-xs sm:text-sm text-white/85 leading-relaxed mb-3 line-clamp-4">
                  {g.desc}
                </p>

                <h3 className="font-heading text-sm font-bold text-amber-300 mb-2">{g.how}</h3>
                <div className="space-y-1 mb-3">
                  {g.steps.map((s, i) => {
                    const Icon = STEP_ICONS[i] || Eye;
                    return (
                      <div key={i} className="flex items-center gap-2 rounded-lg bg-white/10 px-2.5 py-1.5">
                        <Icon className="w-3.5 h-3.5 text-amber-300 flex-shrink-0" />
                        <p className="text-[11px] text-white/90 font-medium leading-tight">{s.text}</p>
                      </div>
                    );
                  })}
                </div>

                <div className="flex items-center gap-2 rounded-lg bg-amber-400/10 border border-amber-400/30 px-2.5 py-2">
                  <Shield className="w-4 h-4 text-amber-300 flex-shrink-0" />
                  <p className="text-[11px] text-amber-100 font-medium leading-tight">{g.note}</p>
                </div>
              </div>

              <div className="flex flex-col items-center gap-2">
                <img
                  src={IMAGES.certificadoGuardian}
                  alt={g.title}
                  className="w-24 h-24 sm:w-28 sm:h-28 object-contain"
                />
                <img
                  src={IMAGES.cimaLogo}
                  alt="CIMA Asociación Civil"
                  className="w-20 sm:w-24 object-contain"
                />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}