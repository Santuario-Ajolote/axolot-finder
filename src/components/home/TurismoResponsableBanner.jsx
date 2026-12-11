import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Leaf, Users, Sailboat as Boat, Sprout } from 'lucide-react';
import { useLang } from '@/lib/LanguageContext';

const IMAGES = {
  canal: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/165dbce81_canaldelossabinos.jpeg',
  pelicanos: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/8c4844023_pelicanosborregnesavemigratorias.jpeg',
  trajinera: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/7de240820_images.jpg',
  huerto: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/2c2aa8239_chilerasenbunasaludensuelochinampero.jpeg',
  comunidad: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/6d18c1b14_Donagutinysuchilera.jpeg',
  frijoles: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/a8874908d_amancr.JPG',
  ninos: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/757c3721c_WhatsAppImage2026-09-08at220822.jpeg',
  ajolote: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/a5dcb4803_ajoloteresponsable.jpeg',
};

const PILLS = [
  { icon: Boat, label: 'Trajineras sin motor' },
  { icon: Leaf, label: 'Restauración ecológica' },
  { icon: Users, label: 'Apoyo a comunidades' },
  { icon: Sprout, label: 'Chinampas vivas' },
];

export default function TurismoResponsableBanner() {
  const { lang } = useLang();

  return (
    <section className="py-6 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center gap-2 mb-3">
          <span className="w-2 h-5 bg-emerald-600 rounded-full animate-pulse" />
          <span className="text-[11px] font-bold uppercase tracking-widest text-emerald-700">Turismo Comunitario · Xochimilco</span>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative rounded-3xl overflow-hidden shadow-2xl border border-emerald-200/50"
        >
          {/* Hero background image */}
          <div className="relative">
            <img
              src={IMAGES.trajinera}
              alt="Trajinera en los canales de Xochimilco"
              className="w-full h-[260px] sm:h-[340px] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/20" />

            {/* Title overlay */}
            <div className="absolute inset-0 flex flex-col justify-end p-5 sm:p-8">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                <h2 className="font-heading text-2xl sm:text-4xl font-bold text-white leading-tight mb-2 drop-shadow-lg">
                  Turismo Responsable
                  <span className="block text-emerald-300 text-lg sm:text-2xl">en Xochimilco</span>
                </h2>
                <p className="text-white/85 text-sm sm:text-base max-w-lg leading-relaxed mb-4 drop-shadow">
                  {lang === 'es'
                    ? 'Recorre los canales en trajineras sin motor, siembra en chinampas vivas y conoce la comunidad que protege el humedal del ajolote.'
                    : 'Explore the canals on motorless trajineras, plant in living chinampas, and meet the community protecting the axolotl wetland.'}
                </p>
              </motion.div>

              {/* Pills */}
              <div className="flex flex-wrap gap-2 mb-4">
                {PILLS.map((p, i) => (
                  <span key={i} className="inline-flex items-center gap-1.5 text-[10px] sm:text-xs font-semibold text-white bg-white/15 backdrop-blur-sm px-2.5 py-1 rounded-full border border-white/20">
                    <p.icon className="w-3 h-3" />
                    {p.label}
                  </span>
                ))}
              </div>

              <Link to="/turismo-responsable">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-white font-bold text-sm shadow-lg transition-colors"
                >
                  {lang === 'es' ? 'Explorar' : 'Explore'}
                  <ArrowRight className="w-4 h-4" />
                </motion.button>
              </Link>
            </div>
          </div>

          {/* Photo collage strip */}
          <div className="grid grid-cols-4 sm:grid-cols-7 gap-0.5 bg-emerald-950 p-0.5">
            {[
              { url: IMAGES.canal, label: 'Canales' },
              { url: IMAGES.huerto, label: 'Huerto' },
              { url: IMAGES.comunidad, label: 'Comunidad' },
              { url: IMAGES.frijoles, label: 'Siembra' },
              { url: IMAGES.pelicanos, label: 'Fauna' },
              { url: IMAGES.ninos, label: 'Educación' },
              { url: IMAGES.ajolote, label: 'Ajolote' },
            ].map((img, i) => (
              <div key={i} className="relative group overflow-hidden aspect-square">
                <img
                  src={img.url}
                  alt={img.label}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                  <span className="text-white text-[9px] sm:text-[10px] font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                    {img.label}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}