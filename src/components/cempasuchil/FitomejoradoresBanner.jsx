import React from 'react';
import { Link } from 'react-router-dom';
import { Users, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const BANNER_IMG = 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/f7adf2976_generated_image.png';

export default function FitomejoradoresBanner() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="relative overflow-hidden rounded-2xl border border-purple-300/60 bg-gradient-to-br from-purple-50 via-violet-50 to-indigo-50 shadow-sm hover:shadow-md transition-shadow"
    >
      <div className="flex items-stretch">
        <div className="hidden sm:block w-28 sm:w-32 flex-shrink-0">
          <img
            src={BANNER_IMG}
            alt="Ilustración de David Burpee y Alice Vonk"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="flex-1 p-4 sm:p-5 flex flex-col justify-center">
          <span className="inline-flex items-center gap-1.5 text-purple-700 text-xs font-bold uppercase tracking-wider mb-1.5">
            <Users className="w-3.5 h-3.5" /> Expediente biográfico
          </span>
          <h3 className="font-heading text-lg sm:text-xl font-bold text-purple-950 mb-1 leading-tight">
            David Burpee y Alice Vonk: extractivismo europeo y apropiación económica
          </h3>
          <p className="text-sm text-purple-900/70 mb-3 leading-relaxed">
            La transición de la flor sagrada mesoamericana a la industria global de semillas, contada como historia del extractivismo.
          </p>
          <Link
            to="/fitomejoradores"
            className="inline-flex items-center gap-1.5 self-start px-4 py-2 rounded-full bg-purple-700 text-white text-sm font-semibold shadow-sm hover:bg-purple-800 transition-colors"
          >
            Leer el reportaje
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}