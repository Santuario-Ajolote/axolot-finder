import React from 'react';
import { motion } from 'framer-motion';
import { Heart, ArrowRight, MessageCircle } from 'lucide-react';
import { useLang } from '@/lib/LanguageContext';

const WHATSAPP_NUMBER = '5215555031691';
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Hola, quiero apoyar al Santuario Ajolote 💚')}`;

export default function VoluntariadoApoyoBanner() {
  const { lang } = useLang();
  const lng = lang === 'en' ? 'en' : 'es';

  const title = lng === 'en' ? 'Donate with Love' : 'Dona con Amor';
  const body = lng === 'en'
    ? 'Every contribution counts to rescue the axolotl and restore Xochimilco. Write to us and become part of this mission.'
    : 'Cada aportación cuenta para rescatar al ajolote y restaurar Xochimilco. Escríbenos por WhatsApp y sé parte de esta misión.';
  const btn = lng === 'en' ? 'Contact us here' : 'Dona aquí por WhatsApp';

  return (
    <section className="px-4 sm:px-6 pb-10 sm:pb-14">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="max-w-3xl mx-auto"
      >
        <div className="group block relative overflow-hidden rounded-3xl bg-gradient-to-br from-rose-500 via-pink-600 to-rose-700 p-8 sm:p-10 shadow-2xl hover:scale-[1.02] transition-all duration-300 ring-2 ring-rose-300/40">
          {/* Decorative hearts */}
          <div className="absolute top-0 right-0 w-40 h-40 bg-rose-300/20 rounded-full blur-3xl" />
          <Heart className="absolute top-6 left-6 w-6 h-6 text-rose-200/40" />
          <Heart className="absolute bottom-8 right-10 w-8 h-8 text-rose-200/30" />
          <Heart className="absolute top-12 right-16 w-4 h-4 text-rose-100/40" />

          <div className="relative z-10 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white/20 border border-white/30 mb-4">
              <Heart className="w-8 h-8 text-white" />
            </div>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white mb-2">
              {title} 💖
            </h2>
            <p className="text-sm sm:text-base text-rose-50/90 leading-relaxed max-w-xl mx-auto mb-5">
              {body} 💚🤍
            </p>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-white text-rose-700 text-sm font-bold shadow-md group-hover:bg-rose-50 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              {btn}
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}