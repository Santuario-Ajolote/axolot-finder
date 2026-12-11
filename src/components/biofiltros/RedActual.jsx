import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Scissors } from 'lucide-react';
import { useLang } from '@/lib/LanguageContext';
import { RED_ACTUAL } from '@/lib/biofiltrosContent';

export default function RedActual() {
  const { lang } = useLang();
  const lng = lang === 'en' ? 'en' : 'es';

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-6xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-10">
          <h2 className="font-heading text-2xl sm:text-4xl font-bold text-foreground mb-3">
            {lng === 'en' ? 'Current Network' : 'Red Actual'}
          </h2>
          <p className="text-sm text-muted-foreground max-w-2xl mx-auto">
            {lng === 'en'
              ? 'Biofilters currently installed in Xochimilco, plus a pilot project using hair booms.'
              : 'Biofiltros actualmente instalados en Xochimilco, más un proyecto piloto con booms de pelo.'}
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-3 gap-4 mb-8">
          {RED_ACTUAL.map((sitio, i) => (
            <motion.div
              key={sitio.nombre}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="rounded-2xl border-2 border-cyan-100 bg-gradient-to-br from-cyan-50/50 to-white p-5 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex items-center gap-2 mb-2">
                <MapPin className="w-4 h-4 text-cyan-600" />
                <h3 className="font-bold text-sm text-foreground">{sitio.nombre}</h3>
              </div>
              <p className="font-heading text-2xl font-bold text-cyan-700 mb-2">{sitio.longitud}</p>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {lng === 'en' ? sitio.detalle_en : sitio.detalle_es}
              </p>
              <p className="text-[10px] text-muted-foreground/60 font-mono mt-2">{sitio.coords}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-2xl border-2 border-amber-200 bg-gradient-to-r from-amber-50 to-yellow-50 p-5 sm:p-6"
        >
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-full bg-amber-500 flex items-center justify-center flex-shrink-0">
              <Scissors className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="font-heading font-bold text-amber-900 mb-1">
                {lng === 'en' ? 'Pilot Project: Hair Booms' : 'Proyecto Piloto: Booms de Pelo'}
              </h3>
              <p className="text-sm text-amber-800 leading-relaxed">
                {lng === 'en'
                  ? 'Experimental project using hair booms to test their effectiveness in water decontamination. An innovative approach to explore natural absorbent materials for canal water treatment.'
                  : 'Proyecto experimental utilizando booms de pelo para evaluar su efectividad en la descontaminación del agua. Una propuesta innovadora para explorar materiales absorbentes naturales para el tratamiento del agua de los canales.'}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}