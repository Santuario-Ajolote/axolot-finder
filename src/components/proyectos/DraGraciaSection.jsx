import React from 'react';
import { motion } from 'framer-motion';
import { Award, BookOpen, Microscope } from 'lucide-react';
import { TORTUGA_MEDIA } from '@/lib/tortugaCasquitoContent';

export default function DraGraciaSection({ lng, setCvOpen }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="my-5 rounded-2xl overflow-hidden border border-teal-200 shadow-lg bg-gradient-to-br from-teal-50/50 to-white"
    >
      <div className="grid sm:grid-cols-2 gap-0">
        {/* Dra. Photo */}
        <div className="relative aspect-[3/4] sm:aspect-auto bg-muted overflow-hidden">
          <img
            src={TORTUGA_MEDIA.draPhoto}
            alt="Dra. Gracia Patricia González-Porter"
            className="w-full h-full object-cover"
          />
        </div>

        {/* CIMA logo + position + CV button */}
        <div className="flex flex-col justify-center p-5 sm:p-6">
          <div className="flex items-center gap-3 mb-4">
            <img
              src={TORTUGA_MEDIA.cimaLogo}
              alt="CIMA Asociación Civil"
              className="h-14 w-auto object-contain"
            />
          </div>

          <div className="inline-flex items-center gap-2 bg-teal-100 text-teal-700 text-xs font-bold px-3 py-1 rounded-full mb-3 w-fit">
            <Microscope className="w-3 h-3" />
            {lng === 'en' ? 'Head of Ecological Restoration Laboratory' : 'Jefa del Laboratorio de Restauración Ecológica'}
          </div>

          <h3 className="font-heading text-lg font-bold text-foreground mb-1">
            Dra. Gracia Patricia González-Porter
          </h3>
          <p className="text-sm text-teal-700 mb-2 font-semibold">CIMA A.C.</p>
          <p className="text-xs text-muted-foreground leading-relaxed mb-4">
            {lng === 'en'
              ? 'World eminence in genetic conservation of turtles. PhD in Biological Sciences from UNAM. Research at the Smithsonian Conservation Biology Institute.'
              : 'Eminencia mundial en conservación genética de tortugas. Doctorada en Ciencias Biológicas por la UNAM. Investigación en el Smithsonian Conservation Biology Institute.'}
          </p>

          <button
            onClick={() => setCvOpen(true)}
            className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-sm shadow-lg hover:shadow-teal-500/30 hover:scale-105 transition-all w-fit"
          >
            <Award className="w-4 h-4" />
            {lng === 'en' ? 'View Full Academic CV' : 'Ver Currículum Académico Completo'}
            <BookOpen className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}