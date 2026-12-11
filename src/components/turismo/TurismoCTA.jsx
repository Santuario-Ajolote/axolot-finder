import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { MessageCircle, ArrowRight, Leaf, Heart, Scale, ShieldCheck } from 'lucide-react';
import { useLang } from '@/lib/LanguageContext';
import { WHATSAPP_URL, IMAGES } from '@/lib/turismoContent';
import { Greca, Nochebuena } from '@/components/turismo/TurismoOrnaments';

export default function TurismoCTA() {
  const { lang } = useLang();

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* WhatsApp CTA — Reservas humanas */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative rounded-3xl overflow-hidden shadow-2xl mb-8"
        >
          <img
            src={IMAGES.pelicanos}
            alt="Pelicanos en los canales de Xochimilco"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-950/95 via-emerald-900/90 to-teal-900/80" />
          <div className="relative z-10 p-8 sm:p-12 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400 text-amber-900 text-xs font-bold uppercase tracking-widest mb-4">
              <Heart className="w-3.5 h-3.5" />
              {lang === 'es' ? 'Reservas 100% Humanas' : '100% Human Bookings'}
            </div>
            <h3 className="font-heading text-3xl sm:text-4xl font-bold text-white mb-3 leading-tight">
              {lang === 'es'
                ? '¿Listo para visitar Xochimilco?'
                : 'Ready to visit Xochimilco?'}
            </h3>
            <p className="text-white/90 text-sm sm:text-base mb-5 leading-relaxed">
              {lang === 'es'
                ? 'Para nosotros es muy importante la gente. Detrás de cada servicio hay una persona viva, no una máquina. Nuestro sistema de reservas es 100% de confianza y humano: detrás del número encontrarás a nuestro staff listo para atenderlos.'
                : 'People matter to us. Behind every service there is a living person, not a machine. Our booking system is 100% trustworthy and human: behind the number you will find our staff ready to help you.'}
            </p>

            <div className="grid sm:grid-cols-3 gap-3 mb-6">
              <div className="rounded-xl bg-white/10 backdrop-blur-sm p-3 flex items-start gap-2">
                <ShieldCheck className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
                <p className="text-white/90 text-xs leading-snug">
                  {lang === 'es'
                    ? '100% Confianza y trato humano'
                    : '100% Trust & human treatment'}
                </p>
              </div>
              <div className="rounded-xl bg-white/10 backdrop-blur-sm p-3 flex items-start gap-2">
                <Scale className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
                <p className="text-white/90 text-xs leading-snug">
                  {lang === 'es'
                    ? 'Precios Fair Trade'
                    : 'Fair Trade prices'}
                </p>
              </div>
              <div className="rounded-xl bg-white/10 backdrop-blur-sm p-3 flex items-start gap-2">
                <Leaf className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
                <p className="text-white/90 text-xs leading-snug">
                  {lang === 'es'
                    ? '100% ganancias al Santuario Ajolote'
                    : '100% profits to Axolotl Sanctuary'}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                <span className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-white font-bold text-sm shadow-lg transition-colors">
                  <MessageCircle className="w-5 h-5" />
                  WhatsApp · +52 5555031691
                </span>
              </a>
              <Link to="/acciones-2026">
                <span className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-amber-900 font-bold text-sm shadow-lg transition-colors">
                  {lang === 'es' ? 'Proyectos 2026' : '2026 Projects'}
                  <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
            </div>
          </div>
        </motion.div>

        {/* Final message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto"
        >
          <div className="mb-4 flex items-center justify-center gap-3">
            <Nochebuena className="h-7 w-7" />
            <Greca className="h-2 w-32 opacity-50" color="#B91C1C" />
            <Nochebuena className="h-7 w-7" />
          </div>
          <p className="font-heading text-lg sm:text-xl text-foreground italic">
            {lang === 'es'
              ? '"Conociendo Xochimilco con nosotros, estás ayudando realmente al rescate del ajolote mexicano."'
              : '"By visiting Xochimilco with us, you are truly helping the rescue of the Mexican axolotl."'}
          </p>
          <p className="text-xs text-muted-foreground mt-2">
            {lang === 'es' ? 'Santuario Ajolote · CIMA A.C.' : 'Sanctuary Axolotl · CIMA A.C.'}
          </p>
        </motion.div>
      </div>
    </section>
  );
}