import React from 'react';
import { motion } from 'framer-motion';
import { IMAGES } from '@/lib/batallaPlayaContent';

export default function BatallaQueOcurrio({ lang }) {
  const isEs = lang === 'es';
  return (
    <section id="que-ocurrio" className="py-12 sm:py-16 bg-white scroll-mt-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-8">
          <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-emerald-900 mb-4">
            {isEs ? '¿Qué ocurrió?' : 'What happened?'}
          </h2>
        </div>

        <div className="prose prose-sm sm:prose-base max-w-none text-gray-700 space-y-4">
          <p className="text-sm sm:text-base leading-relaxed">
            {isEs
              ? 'Playa Las Cocinas se encuentra en Punta de Mita, municipio de Bahía de Banderas, Nayarit. El conflicto se relaciona con la intervención de la Zona Federal Marítimo Terrestre (ZOFEMAT), el acceso público, las obras de protección costera, la modificación de la dinámica natural de la playa y las preocupaciones ambientales expresadas por habitantes y defensores.'
              : 'Playa Las Cocinas is located in Punta de Mita, municipality of Bahía de Banderas, Nayarit. The conflict relates to the intervention of the Federal Maritime Land Zone (ZOFEMAT), public access, coastal protection works, modification of the natural dynamics of the beach, and environmental concerns expressed by residents and defenders.'}
          </p>
          <p className="text-sm sm:text-base leading-relaxed">
            {isEs
              ? 'Es importante explicar que una concesión permite determinados usos bajo condiciones específicas, pero no convierte automáticamente el espacio federal en propiedad privada ni autoriza cualquier obra. La investigación proporcionada indica que posteriormente SEMARNAT determinó incumplimientos a las condiciones de la concesión y revocó la concesión de Cantiles de Mita.'
              : 'It is important to explain that a concession allows certain uses under specific conditions, but does not automatically convert federal land into private property or authorize any work. The investigation indicates that SEMARNAT subsequently determined non-compliance with the concession conditions and revoked the Cantiles de Mita concession.'}
          </p>
        </div>

        {/* Imagen panorámica */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mt-8 rounded-2xl overflow-hidden shadow-lg">
          <img src={IMAGES.panoramica} alt="Vista aérea de Playa Las Cocinas Punta de Mita Nayarit con enrocamiento y zona de construcción" className="w-full h-auto" loading="lazy" />
          <p className="text-xs text-gray-500 p-3 bg-gray-50">
            {isEs
              ? 'Vista aérea de Playa Las Cocinas, Punta de Mita. Se aprecia el enrocamiento (escollera) y la zona de construcción sobre la costa.'
              : 'Aerial view of Playa Las Cocinas, Punta de Mita. The riprap and construction area on the coast are visible.'}
          </p>
        </motion.div>

        {/* Clausura PROFEPA */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mt-6 rounded-2xl overflow-hidden shadow-lg">
          <img src={IMAGES.clausurado} alt="PROFEPA clausura obra ilegal en Playa Las Cocinas Punta de Mita Nayarit" className="w-full h-auto" loading="lazy" />
          <p className="text-xs text-gray-500 p-3 bg-gray-50">
            {isEs
              ? 'PROFEPA clausura la obra ilegal en Playa Las Cocinas. El sello de clausura oficial se coloca sobre las rocas del enrocamiento.'
              : 'PROFEPA closes the illegal construction at Playa Las Cocinas. The official closure seal is placed on the riprap rocks.'}
          </p>
        </motion.div>
      </div>
    </section>
  );
}