import React from 'react';
import { motion } from 'framer-motion';
import { HeartPulse, Tent } from 'lucide-react';
import { BRIGADAS_CONTENT } from '@/lib/brigadasContent';
import { useLang } from '@/lib/LanguageContext';

export default function ParamedicosScoutBanner() {
  const { lang } = useLang();
  const lng = lang === 'en' ? 'en' : 'es';
  const c = BRIGADAS_CONTENT[lng].paramedicos;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="max-w-2xl mx-auto rounded-2xl border border-rose-200 bg-gradient-to-r from-rose-50 to-orange-50 px-4 sm:px-5 py-4 mb-8"
    >
      <div className="flex items-center gap-3 sm:gap-4">
        <div className="flex items-center gap-2 flex-shrink-0">
          <div className="w-9 h-9 rounded-xl bg-rose-100 flex items-center justify-center">
            <HeartPulse className="w-5 h-5 text-rose-600" />
          </div>
          <div className="w-9 h-9 rounded-xl bg-orange-100 flex items-center justify-center">
            <Tent className="w-5 h-5 text-orange-600" />
          </div>
        </div>
        <div>
          <h4 className="font-heading text-sm font-bold text-rose-800">
            {c.title}
          </h4>
          <p className="text-xs text-rose-700 leading-relaxed mt-0.5">
            {c.body}
          </p>
        </div>
      </div>
    </motion.div>
  );
}