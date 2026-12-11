import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const BANNER_IMG = 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/de9b39b36_generated_image.png';

export default function LeyendaBanner() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="relative overflow-hidden rounded-2xl border border-amber-300/60 bg-gradient-to-br from-amber-50 via-orange-50 to-amber-100 shadow-sm hover:shadow-md transition-shadow"
    >
      <div className="flex items-stretch">
        <div className="hidden sm:block w-28 sm:w-32 flex-shrink-0">
          <img
            src={BANNER_IMG}
            alt="Ilustración de la leyenda de Xóchitl y Huitzilin"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="flex-1 p-4 sm:p-5 flex flex-col justify-center">
          <span className="inline-flex items-center gap-1.5 text-amber-700 text-xs font-bold uppercase tracking-wider mb-1.5">
            <BookOpen className="w-3.5 h-3.5" /> Leyenda Mexica
          </span>
          <h3 className="font-heading text-lg sm:text-xl font-bold text-amber-950 mb-1 leading-tight">
            Xóchitl y Huitzilin: la flor de veinte pétalos
          </h3>
          <p className="text-sm text-amber-900/70 mb-3 leading-relaxed">
            El amor que dio origen al cempasúchil y al colibrí, según la tradición oral mexica.
          </p>
          <Link
            to="/leyenda-cempasuchil"
            className="inline-flex items-center gap-1.5 self-start px-4 py-2 rounded-full bg-amber-600 text-white text-sm font-semibold shadow-sm hover:bg-amber-700 transition-colors"
          >
            Leer la historia completa
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}