import React from 'react';
import { motion } from 'framer-motion';
import { Building2, MessageCircle, ArrowRight } from 'lucide-react';
import { BRIGADAS_CONTENT } from '@/lib/brigadasContent';
import { useLang } from '@/lib/LanguageContext';

export default function VoluntariadoEmpresarialBanner() {
  const { lang } = useLang();
  const lng = lang === 'en' ? 'en' : 'es';
  const c = BRIGADAS_CONTENT[lng].empresarial;

  const waText = encodeURIComponent(
    lng === 'en'
      ? 'Hello! I have a company and want to help Santuario Ajolote with corporate volunteering.'
      : '¡Hola! Tengo una empresa y quiero ayudar al Santuario Ajolote con voluntariado empresarial.'
  );
  const waPhone = '5215555031691';
  const waLink = `https://api.whatsapp.com/send/?phone=${waPhone}&text=${waText}&type=phone_number&app_absent=0`;

  return (
    <section className="px-4 sm:px-6 pb-12 sm:pb-16">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-800 via-emerald-900 to-teal-900 shadow-2xl shadow-emerald-800/20"
        >
          {/* Decorative shapes */}
          <div className="absolute top-0 right-0 w-40 h-40 bg-emerald-400/10 rounded-full blur-2xl" />
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-amber-300/10 rounded-full blur-2xl" />

          <div className="relative z-10 px-6 sm:px-10 py-8 sm:py-10 text-center">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.4, delay: 0.6, type: 'spring' }}
              className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-emerald-400/20 backdrop-blur-sm mb-4"
            >
              <Building2 className="w-7 h-7 text-emerald-300" />
            </motion.div>

            <span className="inline-block bg-emerald-400/20 text-emerald-200 text-xs font-bold px-4 py-1.5 rounded-full mb-3 uppercase tracking-widest">
              {c.badge}
            </span>

            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white mb-3">
              {c.title}
            </h2>
            <p className="text-sm sm:text-base text-emerald-50 leading-relaxed max-w-xl mx-auto mb-6">
              {c.body}
            </p>

            {/* Benefits chips */}
            <div className="flex flex-wrap justify-center gap-2 mb-6">
              {c.chips.map((chip, i) => (
                <span
                  key={i}
                  className="px-3 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-medium text-emerald-50"
                >
                  {chip}
                </span>
              ))}
            </div>

            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 sm:px-8 py-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-white font-bold text-sm sm:text-base shadow-lg transition-colors"
            >
              <MessageCircle className="w-5 h-5" />
              {c.cta}
              <ArrowRight className="w-4 h-4" />
            </a>

            <p className="mt-4 text-xs text-emerald-200/70">
              {c.note}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}