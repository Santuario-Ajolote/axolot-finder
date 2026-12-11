import React from 'react';
import { motion } from 'framer-motion';

const LOGOS = [
  {
    url: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/afe9fc9a1_Logotipopositivo3.png',
    alt: 'Santuario Ajolote',
    className: 'h-10 sm:h-12',
  },
  {
    url: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/bdd5a0a28_CIMA_LOGO_f-01.png',
    alt: 'CIMA Asociación Civil',
    className: 'h-12 sm:h-14',
  },
  {
    url: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/b7ba370cc_logocircularilustrativotiendavegatalesverde.jpg',
    alt: 'Guardián del Ajolote Certificado CIMA A.C.',
    className: 'h-14 sm:h-16 rounded-full',
  },
];

export default function QuienesSomosLogos() {
  return (
    <section className="bg-white py-6 px-4 sm:px-6 border-b border-border/40">
      <div className="max-w-4xl mx-auto flex flex-col items-center gap-4">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
          className="text-xs font-bold uppercase tracking-widest text-muted-foreground"
        >
          Una iniciativa de
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex flex-wrap items-center justify-center gap-6 sm:gap-10"
        >
          {LOGOS.map((logo, i) => (
            <React.Fragment key={i}>
              {i > 0 && <span className="hidden sm:inline-block w-px h-12 bg-border" />}
              <img
                src={logo.url}
                alt={logo.alt}
                className={`${logo.className} w-auto object-contain`}
              />
            </React.Fragment>
          ))}
        </motion.div>
      </div>
    </section>
  );
}