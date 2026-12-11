import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ExternalLink, ShieldAlert, TriangleAlert, MapPin } from 'lucide-react';
import { CONTAM_IMAGES, SEMARNAT_URL } from '@/lib/contaminacionSanGregorioContent';

export default function ContaminacionSanGregorioBanner() {
  return (
    <section className="py-3 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center gap-2 mb-2">
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75" />
            <span className="relative inline-flex rounded-full h-3 w-3 bg-red-600" />
          </span>
          <span className="text-[11px] font-bold uppercase tracking-widest text-red-700">Alerta Crítica · Comunicado Técnico Urgente</span>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative rounded-2xl overflow-hidden shadow-xl border border-red-300"
        >
          <div className="bg-gradient-to-r from-red-800 via-red-700 to-amber-700 px-3 sm:px-4 py-2.5 flex items-center gap-3">
            <TriangleAlert className="w-9 h-9 text-amber-300 flex-shrink-0 animate-pulse" />
            <div className="flex-1 min-w-0">
              <p className="text-red-100 text-[9px] font-bold uppercase tracking-widest leading-none mb-0.5">CIMA A.C. · San Gregorio Atlapulco</p>
              <p className="text-white font-heading font-bold text-xs sm:text-sm leading-tight truncate">Contaminación en los Canales · Solicitud de Muestreo Urgente</p>
            </div>
            <span className="inline-flex items-center gap-1 bg-red-950 text-red-100 text-[9px] font-black uppercase px-2 py-0.5 rounded-full flex-shrink-0 border border-amber-400/50">
              Crítico
            </span>
          </div>

          <div className="bg-white px-4 sm:px-5 py-3 flex flex-col sm:flex-row items-center gap-3">
            <p className="text-xs text-foreground leading-relaxed flex-1 text-center sm:text-left">
              <strong className="text-red-950">Bromo y cloro al límite de la escala, ácido cianúrico detectado.</strong> CIMA A.C. detectó resultados colorimétricos preocupantes en los canales de San Gregorio Atlapulco tras las lluvias del 2 de septiembre y solicita muestreo oficial urgente a las autoridades.
            </p>
            <div className="flex flex-wrap gap-2 justify-center sm:justify-end flex-shrink-0">
              <Link
                to="/denuncia-contaminacion-san-gregorio"
                className="group inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-700 hover:bg-red-800 text-white font-bold text-[11px] shadow-lg transition-all"
              >
                Ver comunicado
                <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-1" />
              </Link>
              <a
                href={SEMARNAT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border-2 border-amber-500 text-amber-800 bg-amber-50 hover:bg-amber-100 font-semibold text-[11px] transition-colors"
              >
                <ExternalLink className="w-3 h-3" />
                SEMARNAT
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}