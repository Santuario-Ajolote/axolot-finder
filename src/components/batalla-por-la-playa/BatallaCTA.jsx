import React from 'react';
import { motion } from 'framer-motion';
import { HeartHandshake, Users, BookOpen, Compass } from 'lucide-react';

export default function BatallaCTA({ lang }) {
  const isEs = lang === 'es';
  return (
    <section className="py-16 sm:py-20 bg-gradient-to-br from-emerald-800 via-teal-800 to-emerald-900 text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 leading-tight">
            {isEs ? 'La playa no se defiende sola' : 'The beach doesn\'t defend itself'}
          </h2>
          <div className="space-y-1 mb-8 text-sm sm:text-base text-white/90">
            <p>{isEs ? 'Puedes conocerla.' : 'You can get to know it.'}</p>
            <p>{isEs ? 'Puedes visitarla.' : 'You can visit it.'}</p>
            <p>{isEs ? 'Puedes escuchar a su comunidad.' : 'You can listen to its community.'}</p>
            <p>{isEs ? 'Puedes ayudar a limpiarla.' : 'You can help clean it.'}</p>
            <p>{isEs ? 'Puedes consumir local.' : 'You can buy local.'}</p>
            <p>{isEs ? 'Puedes compartir su historia.' : 'You can share its story.'}</p>
            <p>{isEs ? 'Puedes ayudar a que quienes protegen el territorio puedan continuar haciéndolo.' : 'You can help those who protect the territory continue doing so.'}</p>
          </div>
          <div className="flex flex-wrap gap-3 justify-center">
            <a href="#experiencias" className="inline-flex items-center gap-2 bg-[#E65C3D] hover:bg-[#d04a2d] text-white font-bold px-6 py-3 rounded-xl text-sm transition-colors">
              <HeartHandshake className="w-4 h-4" /> {isEs ? 'QUIERO APOYAR' : 'I WANT TO SUPPORT'}
            </a>
            <a href="#experiencias" className="inline-flex items-center gap-2 bg-white text-emerald-900 font-bold px-6 py-3 rounded-xl text-sm hover:bg-white/90 transition-colors">
              <Users className="w-4 h-4" /> {isEs ? 'QUIERO SER ACTIVISTA POR UN DÍA' : 'I WANT TO BE AN ACTIVIST FOR A DAY'}
            </a>
            <a href="#que-ocurrio" className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white font-semibold px-6 py-3 rounded-xl text-sm border border-white/30 hover:bg-white/20 transition-colors">
              <BookOpen className="w-4 h-4" /> {isEs ? 'CONOCE LA HISTORIA' : 'KNOW THE STORY'}
            </a>
          </div>
        </motion.div>
      </div>

      {/* Frase final */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 mt-16 text-center">
        <p className="font-heading text-xl sm:text-2xl lg:text-3xl font-bold text-amber-300 mb-3 italic">
          {isEs ? '"La batalla por la playa también es una batalla por el futuro."' : '"The battle for the beach is also a battle for the future."'}
        </p>
        <p className="text-sm text-white/70">
          {isEs ? 'Playa Las Cocinas · Punta de Mita · Nayarit · México' : 'Playa Las Cocinas · Punta de Mita · Nayarit · Mexico'}
        </p>
        <p className="text-xs text-white/50 mt-1">
          {isEs ? 'Turismo responsable · Justicia ambiental · Comunidad · Restauración' : 'Responsible tourism · Environmental justice · Community · Restoration'}
        </p>
      </div>
    </section>
  );
}