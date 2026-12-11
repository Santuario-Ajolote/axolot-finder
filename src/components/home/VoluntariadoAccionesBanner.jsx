import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, HandHeart, Users, Clock } from 'lucide-react';
import { useLang } from '@/lib/LanguageContext';

const IMAGES = {
  brigada: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/e180b6270_accioncomunitariadecolectadechilechicuaroteen5chinampas.jpeg',
  kits: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/0ad936823_entregadekitsagricolasparacempa.jpg',
  chinampa: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/0ed838bde_chinamparestaurada2.jpg',
  comunidad: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/6d18c1b14_Donagutinysuchilera.jpeg',
};

const PHOTOS = [
  { url: IMAGES.brigada, label: 'Brigadas' },
  { url: IMAGES.kits, label: 'Apoyo' },
  { url: IMAGES.chinampa, label: 'Chinampa' },
  { url: IMAGES.comunidad, label: 'Comunidad' },
];

export default function VoluntariadoAccionesBanner() {
  const { lang } = useLang();

  return (
    <section id="voluntariado" className="py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center gap-2 mb-4">
          <span className="w-2 h-6 bg-amber-500 rounded-full animate-pulse" />
          <span className="text-xs font-bold uppercase tracking-widest text-amber-700">
            {lang === 'es' ? 'Voluntariado · 2026' : 'Volunteering · 2026'}
          </span>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative rounded-3xl overflow-hidden shadow-2xl border border-amber-200/70"
        >
          {/* Top identity bar */}
          <div className="bg-gradient-to-r from-emerald-800 via-teal-800 to-emerald-900 px-5 sm:px-8 py-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-400 flex items-center justify-center flex-shrink-0">
              <HandHeart className="w-5 h-5 text-emerald-950" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-emerald-100 text-[10px] font-bold uppercase tracking-widest leading-none mb-0.5">
                Santuario Ajolote · Xochimilco
              </p>
              <p className="text-white font-heading font-bold text-sm sm:text-base leading-tight truncate">
                {lang === 'es' ? 'Programa de Voluntariado' : 'Volunteer Program'}
              </p>
            </div>
            <span className="hidden sm:inline-flex items-center gap-1 bg-amber-400 text-amber-950 text-[10px] font-black uppercase px-2.5 py-1 rounded-full flex-shrink-0">
              {lang === 'es' ? 'Abierto' : 'Open'}
            </span>
          </div>

          {/* Body — photo collage + text */}
          <div className="bg-white grid md:grid-cols-2 gap-0">
            <div className="grid grid-cols-2 gap-0.5 p-0.5">
              {PHOTOS.map((p, i) => (
                <div key={i} className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={p.url}
                    alt={p.label}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute bottom-1 left-1 bg-black/60 text-white text-[9px] font-semibold px-1.5 py-0.5 rounded">
                    {p.label}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex flex-col justify-center p-5 sm:p-7">
              <h3 className="font-heading text-xl sm:text-2xl font-black text-emerald-950 leading-tight mb-2">
                {lang === 'es' ? 'Únete y transforma' : 'Join and transform'}
                <br />
                <span className="text-emerald-600">
                  {lang === 'es' ? 'el humedal con otros' : 'the wetland with others'}
                </span>
              </h3>

              <div className="flex items-center gap-2 mb-3 rounded-xl bg-amber-50 border border-amber-200 px-3 py-2">
                <Clock className="w-4 h-4 text-amber-600 flex-shrink-0" />
                <p className="text-sm font-bold text-amber-900 leading-tight">
                  {lang === 'es'
                    ? 'Más de 3,000 horas de voluntariado en lo que va del 2026'
                    : 'Over 3,000 volunteer hours so far in 2026'}
                </p>
              </div>

              <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                {lang === 'es'
                  ? 'Brigadas presenciales en las chinampas y voluntariado remoto desde cualquier ciudad: restauración, monitoreo de agua, educación ambiental y comunicación. Tu tiempo se convierte en hábitat para el ajolote.'
                  : 'On-site brigades in the chinampas and remote volunteering from any city: restoration, water monitoring, environmental education and communication. Your time becomes habitat for the axolotl.'}
              </p>

              <div className="flex flex-wrap gap-2 mb-5">
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 bg-emerald-50 px-2 py-1 rounded-full border border-emerald-100">
                  <Users className="w-3 h-3" /> {lang === 'es' ? 'Brigadas' : 'Brigades'}
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-teal-700 bg-teal-50 px-2 py-1 rounded-full border border-teal-100">
                  <HandHeart className="w-3 h-3" /> {lang === 'es' ? 'Remoto' : 'Remote'}
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-700 bg-amber-50 px-2 py-1 rounded-full border border-amber-100">
                  <Clock className="w-3 h-3" /> 3,000+ hrs
                </span>
              </div>

              <Link
                to="/voluntariado"
                className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-amber-950 font-bold text-sm shadow-lg hover:shadow-amber-500/30 hover:scale-105 transition-all w-fit"
              >
                {lang === 'es' ? 'Quiero ser voluntario' : 'Become a volunteer'}
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}