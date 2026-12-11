import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Building2, Sprout, Gift, X } from 'lucide-react';
import { useLang } from '@/lib/LanguageContext';
import DonationButton from '@/components/donations/DonationButton';
import BiofilterRequestForm from './BiofilterRequestForm';

const WHATSAPP_NUMBER = '5215555031691';
const WHATSAPP_MSG = 'Hola, me gustaría donar un biofiltro a un chinampero de Xochimilco. ¿Cómo puedo coordinarlo?';

export default function BiofiltrosCTA() {
  const { lang } = useLang();
  const lng = lang === 'en' ? 'en' : 'es';
  const [formOpen, setFormOpen] = useState(null);

  const openWhatsApp = () => {
    window.open(`https://api.whatsapp.com/send/?phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent(WHATSAPP_MSG)}&type=phone_number`, '_blank');
  };

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-emerald-50/30 to-white">
      <div className="max-w-6xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-8">
          <h2 className="font-heading text-2xl sm:text-4xl font-bold text-foreground mb-3">
            {lng === 'en' ? 'Join the Network' : 'Únete a la Red'}
          </h2>
          <p className="text-sm text-muted-foreground max-w-2xl mx-auto">
            {lng === 'en'
              ? 'Four ways to support the restoration of water in Xochimilco.'
              : 'Cuatro formas de apoyar la restauración del agua en Xochimilco.'}
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-4">
          {/* Donación ciudadana */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl border-2 border-rose-200 bg-gradient-to-br from-rose-50 to-white p-5 text-center shadow-sm"
          >
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-rose-500 mb-3">
              <Heart className="w-6 h-6 text-white" />
            </div>
            <h3 className="font-bold text-sm text-foreground mb-2">
              {lng === 'en' ? 'Citizen Donation' : 'Donación Ciudadana'}
            </h3>
            <p className="text-xs text-muted-foreground mb-4 leading-relaxed">
              {lng === 'en'
                ? 'Support the construction and maintenance of biofilters in Xochimilco.'
                : 'Apoya la construcción y mantenimiento de biofiltros en Xochimilco.'}
            </p>
            <DonationButton variant="default" size="sm" />
          </motion.div>

          {/* Empresa de ayuda */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08 }}
            className="rounded-2xl border-2 border-blue-200 bg-gradient-to-br from-blue-50 to-white p-5 text-center shadow-sm"
          >
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-blue-600 mb-3">
              <Building2 className="w-6 h-6 text-white" />
            </div>
            <h3 className="font-bold text-sm text-foreground mb-2">
              {lng === 'en' ? 'Corporate Help' : 'Empresa de Ayuda'}
            </h3>
            <p className="text-xs text-muted-foreground mb-4 leading-relaxed">
              {lng === 'en'
                ? 'Companies can contribute with materials, funding or volunteer teams.'
                : 'Las empresas pueden contribuir con materiales, financiamiento o equipos de voluntariado.'}
            </p>
            <button
              onClick={() => setFormOpen('empresa')}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs transition-colors"
            >
              <Building2 className="w-4 h-4" />
              {lng === 'en' ? 'Contact us' : 'Contáctanos'}
            </button>
          </motion.div>

          {/* Chinampero */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.16 }}
            className="rounded-2xl border-2 border-emerald-200 bg-gradient-to-br from-emerald-50 to-white p-5 text-center shadow-sm"
          >
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-emerald-600 mb-3">
              <Sprout className="w-6 h-6 text-white" />
            </div>
            <h3 className="font-bold text-sm text-foreground mb-2">
              {lng === 'en' ? 'I am a chinampero' : 'Soy chinampero'}
            </h3>
            <p className="text-xs text-muted-foreground mb-4 leading-relaxed">
              {lng === 'en'
                ? 'My water is contaminated. I want to apply for a biofilter on my chinampa.'
                : 'Mi agua está contaminada. Quiero aplicar para un biofiltro en mi chinampa.'}
            </p>
            <button
              onClick={() => setFormOpen('chinampero')}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs transition-colors"
            >
              <Sprout className="w-4 h-4" />
              {lng === 'en' ? 'Apply now' : 'Aplicar ahora'}
            </button>
          </motion.div>

          {/* Donar un biofiltro */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.24 }}
            className="rounded-2xl border-2 border-amber-200 bg-gradient-to-br from-amber-50 to-white p-5 text-center shadow-sm"
          >
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-amber-500 mb-3">
              <Gift className="w-6 h-6 text-white" />
            </div>
            <h3 className="font-bold text-sm text-foreground mb-2">
              {lng === 'en' ? 'Donate a biofilter' : 'Donar un biofiltro'}
            </h3>
            <p className="text-xs text-muted-foreground mb-4 leading-relaxed">
              {lng === 'en'
                ? 'I would like to donate a biofilter to a chinampero.'
                : 'Me gustaría donar un biofiltro a un chinampero.'}
            </p>
            <button
              onClick={openWhatsApp}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs transition-colors"
            >
              <Gift className="w-4 h-4" />
              {lng === 'en' ? 'Coordinate via WhatsApp' : 'Coordinar por WhatsApp'}
            </button>
          </motion.div>
        </div>
      </div>

      <AnimatePresence>
        {formOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
            onClick={() => setFormOpen(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-2xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between p-4 border-b border-border">
                <h3 className="font-bold text-sm text-foreground">
                  {formOpen === 'chinampero'
                    ? (lng === 'en' ? 'Apply for a biofilter' : 'Solicitar un biofiltro')
                    : (lng === 'en' ? 'Corporate help' : 'Ayuda empresarial')}
                </h3>
                <button onClick={() => setFormOpen(null)} className="text-muted-foreground hover:text-foreground">
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="p-4">
                <BiofilterRequestForm type={formOpen} onSuccess={() => setFormOpen(null)} />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}