import React from 'react';
import { motion } from 'framer-motion';
import { PartyPopper, CalendarClock, Bell } from 'lucide-react';
import { useLang } from '@/lib/LanguageContext';

export default function SegundaGeneracionBanner() {
  const { lang } = useLang();
  const isEs = lang === 'en' ? false : true;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-white rounded-3xl border border-emerald-100 shadow-xl overflow-hidden max-w-2xl mx-auto"
    >
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-700 to-teal-700 px-6 py-5 text-center">
        <PartyPopper className="w-8 h-8 text-amber-300 mx-auto mb-2" />
        <h3 className="font-heading text-lg font-bold text-white mb-1">
          {isEs ? '¡Felicidades, Primera Generación!' : 'Congratulations, First Generation!'}
        </h3>
        <p className="text-emerald-100 text-sm">
          {isEs ? 'Las inscripciones presenciales han cerrado' : 'In-person registrations are now closed'}
        </p>
      </div>

      <div className="p-6 sm:p-8 text-center space-y-4">
        {/* Congrats message */}
        <div className="bg-emerald-50 rounded-2xl p-4">
          <p className="text-sm text-emerald-800 leading-relaxed">
            {isEs
              ? '🎉 Gracias a las 40 personas que conforman la primera generación de brigadistas del Santuario Ajolote. Su compromiso de 6 meses con el humedal de Xochimilco es el inicio de una comunidad de conservación real.'
              : '🎉 Thanks to the 40 people who make up the first generation of Santuario Ajolote brigade members. Their 6-month commitment to the Xochimilco wetland is the beginning of a real conservation community.'}
          </p>
        </div>

        {/* Second gen announcement */}
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Bell className="w-4 h-4 text-amber-600" />
            <span className="text-xs font-bold uppercase tracking-wide text-amber-700">
              {isEs ? 'Próximamente' : 'Coming Soon'}
            </span>
          </div>
          <h4 className="font-heading text-base font-bold text-amber-900 mb-1">
            {isEs ? 'Segunda Generación de Brigadistas' : 'Second Generation of Brigade Members'}
          </h4>
          <div className="flex items-center justify-center gap-1.5 text-amber-800">
            <CalendarClock className="w-4 h-4" />
            <span className="text-sm font-semibold">
              {isEs ? 'Apertura de inscripciones: Noviembre 2026' : 'Registration opens: November 2026'}
            </span>
          </div>
          <p className="text-xs text-amber-700 mt-2 leading-relaxed">
            {isEs
              ? 'Mantente atento a nuestras redes sociales. Próximamente abriremos el registro para la segunda generación.'
              : 'Stay tuned to our social media. Soon we will open registration for the second generation.'}
          </p>
        </div>
      </div>
    </motion.div>
  );
}