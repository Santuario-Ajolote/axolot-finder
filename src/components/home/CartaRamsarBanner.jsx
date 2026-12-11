import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Globe2, Clock, Waves } from 'lucide-react';

const PHOTOS = [
  {
    url: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/9d6992b8e_arcatierra2.JPG',
    label: 'Motor en canal protegido',
  },
  {
    url: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/62f6c9bab_ajolotesmueriendo.JPG',
    label: 'Ajolotes expuestos',
  },
  {
    url: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/c3570bdd7_arcatierrarecorriddemotor.JPG',
    label: 'Recorrido con motor',
  },
  {
    url: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/f63d04e03_ajolotonbrugada.JPG',
    label: 'Polémica "Ajolotón"',
  },
];

export default function CartaRamsarBanner() {
  return (
    <section className="py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center gap-2 mb-4">
          <span className="w-2 h-6 bg-cyan-600 rounded-full animate-pulse" />
          <span className="text-xs font-bold uppercase tracking-widest text-cyan-700">Alerta Internacional · Sitio Ramsar</span>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative rounded-3xl overflow-hidden shadow-2xl border border-cyan-200/60"
        >
          {/* Top identity bar */}
          <div className="bg-gradient-to-r from-blue-700 via-cyan-600 to-teal-600 px-5 sm:px-8 py-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center flex-shrink-0">
              <Globe2 className="w-5 h-5 text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-cyan-100 text-[10px] font-bold uppercase tracking-widest leading-none mb-0.5">CIMA A.C. · Convención Ramsar</p>
              <p className="text-white font-heading font-bold text-sm sm:text-base leading-tight truncate">Carta a la Convención Ramsar</p>
            </div>
            <span className="hidden sm:inline-flex items-center gap-1 bg-amber-400 text-amber-900 text-[10px] font-black uppercase px-2.5 py-1 rounded-full flex-shrink-0">
              <Clock className="w-3 h-3" /> Sin respuesta
            </span>
          </div>

          {/* Body — photo collage + text */}
          <div className="bg-white grid md:grid-cols-2 gap-0">
            {/* Photo collage */}
            <div className="grid h-[200px] min-h-0 grid-cols-2 grid-rows-2 gap-0.5 overflow-hidden p-0.5 md:h-full">
              {PHOTOS.map((p, i) => (
                <div key={i} className="relative min-h-0 overflow-hidden">
                  <img src={p.url} alt={p.label} className="absolute inset-0 h-full w-full object-cover hover:scale-105 transition-transform duration-500" />
                  <span className="absolute bottom-1 left-1 bg-black/60 text-white text-[9px] font-semibold px-1.5 py-0.5 rounded">{p.label}</span>
                </div>
              ))}
            </div>

            {/* Text + CTA */}
            <div className="flex flex-col justify-center p-5 sm:p-7">
              <h3 className="font-heading text-xl sm:text-2xl font-black text-blue-950 leading-tight mb-2">
                Pedimos ayuda urgente<br />
                <span className="text-cyan-600">a la Convención Ramsar</span>
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                Carta formal a la Convención Ramsar por el deterioro del Sitio Ramsar Xochimilco y San Gregorio Atlapulco: colapso del hábitat del ajolote, más de 17,000 drenajes al canal y motores de gasolina dentro del Área Natural Protegida.
              </p>
              <div className="flex flex-wrap gap-2 mb-5">
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-cyan-700 bg-cyan-50 px-2 py-1 rounded-full border border-cyan-100">
                  <Globe2 className="w-3 h-3" /> Sitio Ramsar
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 bg-blue-50 px-2 py-1 rounded-full border border-blue-100">
                  <Waves className="w-3 h-3" /> Humedal
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-700 bg-amber-50 px-2 py-1 rounded-full border border-amber-100">
                  <Clock className="w-3 h-3" /> 3 idiomas
                </span>
              </div>
              <Link
                to="/carta-ramsar"
                className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white font-bold text-sm shadow-lg hover:shadow-cyan-500/30 hover:scale-105 transition-all w-fit"
              >
                Ver la Carta Ramsar
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}