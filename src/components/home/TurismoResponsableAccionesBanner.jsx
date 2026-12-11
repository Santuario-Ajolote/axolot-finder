import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Sailboat as Boat, Leaf, Users } from 'lucide-react';
import { useLang } from '@/lib/LanguageContext';

const IMAGES = {
  canal: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/165dbce81_canaldelossabinos.jpeg',
  trajinera: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/7de240820_images.jpg',
  huerto: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/2c2aa8239_chilerasenbunasaludensuelochinampero.jpeg',
  comunidad: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/6d18c1b14_Donagutinysuchilera.jpeg',
};

const PHOTOS = [
  { url: IMAGES.canal, label: 'Canales' },
  { url: IMAGES.trajinera, label: 'Trajinera' },
  { url: IMAGES.huerto, label: 'Chinampa' },
  { url: IMAGES.comunidad, label: 'Comunidad' },
];

export default function TurismoResponsableAccionesBanner() {
  const { lang } = useLang();

  return (
    <section className="py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center gap-2 mb-4">
          <span className="w-2 h-6 bg-emerald-600 rounded-full animate-pulse" />
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-700">Proyectos en Curso · 2026</span>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative rounded-3xl overflow-hidden shadow-2xl border border-emerald-200/60"
        >
          {/* Top identity bar */}
          <div className="bg-gradient-to-r from-emerald-700 via-teal-700 to-emerald-800 px-5 sm:px-8 py-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center flex-shrink-0">
              <Boat className="w-5 h-5 text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-emerald-100 text-[10px] font-bold uppercase tracking-widest leading-none mb-0.5">Santuario Ajolote · Xochimilco</p>
              <p className="text-white font-heading font-bold text-sm sm:text-base leading-tight truncate">Turismo Responsable y Comunitario</p>
            </div>
            <span className="hidden sm:inline-flex items-center gap-1 bg-amber-400 text-amber-900 text-[10px] font-black uppercase px-2.5 py-1 rounded-full flex-shrink-0">
              En Curso
            </span>
          </div>

          {/* Body — photo collage + text */}
          <div className="bg-white grid md:grid-cols-2 gap-0">
            {/* Photo collage */}
            <div className="grid grid-cols-2 gap-0.5 p-0.5">
              {PHOTOS.map((p, i) => (
                <div key={i} className="relative aspect-[4/3] overflow-hidden">
                  <img src={p.url} alt={p.label} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                  <span className="absolute bottom-1 left-1 bg-black/60 text-white text-[9px] font-semibold px-1.5 py-0.5 rounded">{p.label}</span>
                </div>
              ))}
            </div>

            {/* Text + CTA */}
            <div className="flex flex-col justify-center p-5 sm:p-7">
              <h3 className="font-heading text-xl sm:text-2xl font-black text-emerald-950 leading-tight mb-2">
                Turismo que protege<br />
                <span className="text-emerald-600">al ajolote y al humedal</span>
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                {lang === 'es'
                  ? 'Recorre los canales en trajineras sin motor, siembra en chinampas vivas y conoce la comunidad que protege el humedal del ajolote. 100% sin fines de lucro, comercio justo y derrama económica directa a 300 familias.'
                  : 'Explore the canals on motorless trajineras, plant in living chinampas, and meet the community protecting the axolotl wetland. 100% non-profit, fair trade and direct economic spillover to 300 families.'}
              </p>
              <div className="flex flex-wrap gap-2 mb-5">
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 bg-emerald-50 px-2 py-1 rounded-full border border-emerald-100">
                  <Boat className="w-3 h-3" /> Trajineras
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-teal-700 bg-teal-50 px-2 py-1 rounded-full border border-teal-100">
                  <Leaf className="w-3 h-3" /> Restauración
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-700 bg-amber-50 px-2 py-1 rounded-full border border-amber-100">
                  <Users className="w-3 h-3" /> Comunidad
                </span>
              </div>
              <Link
                to="/turismo-responsable"
                className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-lg hover:shadow-emerald-500/30 hover:scale-105 transition-all w-fit"
              >
                {lang === 'es' ? 'Ver proyecto completo' : 'View project'}
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}