import React from 'react';
import { motion } from 'framer-motion';
import { Info, ExternalLink } from 'lucide-react';

export default function BatallaZofemat({ lang }) {
  const isEs = lang === 'es';
  const pasos = [
    { label: isEs ? 'MAR' : 'SEA', color: 'bg-blue-500', textColor: 'text-white' },
    { label: isEs ? 'PLAYA' : 'BEACH', color: 'bg-amber-300', textColor: 'text-amber-900' },
    { label: 'ZOFEMAT', color: 'bg-[#E65C3D]', textColor: 'text-white' },
    { label: isEs ? 'TERRENO' : 'LAND', color: 'bg-emerald-600', textColor: 'text-white' },
  ];

  return (
    <section id="zofemat" className="py-12 sm:py-16 bg-gradient-to-b from-blue-50/30 to-white scroll-mt-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-8">
          <span className="inline-flex items-center gap-1.5 text-[#E65C3D] text-xs font-bold uppercase tracking-wider mb-2">
            <Info className="w-4 h-4" /> {isEs ? 'Sección Educativa' : 'Educational Section'}
          </span>
          <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-emerald-900 mb-3">
            {isEs ? '¿Qué son los 20 metros?' : 'What are the 20 meters?'}
          </h2>
          <p className="text-sm sm:text-base text-gray-600 max-w-2xl mx-auto">
            {isEs
              ? 'La Zona Federal Marítimo Terrestre (ZOFEMAT) es una franja de 20 metros de ancho medida desde la línea de marea alta hacia tierra firme. Es un bien de uso público.'
              : 'The Federal Maritime Land Zone (ZOFEMAT) is a 20-meter wide strip measured from the high tide line inland. It is a public use asset.'}
          </p>
        </div>

        {/* Ilustración MAR → PLAYA → ZOFEMAT → TERRENO */}
        <div className="flex flex-col sm:flex-row items-stretch gap-2 mb-8 max-w-3xl mx-auto">
          {pasos.map((paso, i) => (
            <React.Fragment key={i}>
              <div className={`flex-1 ${paso.color} ${paso.textColor} rounded-xl p-4 text-center font-bold text-sm flex items-center justify-center min-h-[80px]`}>
                {paso.label}
              </div>
              {i < pasos.length - 1 && <div className="flex items-center justify-center text-gray-300 text-xl">→</div>}
            </React.Fragment>
          ))}
        </div>

        {/* CONCESIÓN ≠ PROPIEDAD */}
        <div className="grid sm:grid-cols-2 gap-4 mb-6">
          <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="bg-white rounded-xl shadow-md border border-red-100 p-5 text-center">
            <p className="font-heading text-lg font-bold text-red-700 mb-1">
              {isEs ? 'CONCESIÓN ≠ PROPIEDAD' : 'CONCESSION ≠ OWNERSHIP'}
            </p>
            <p className="text-xs text-gray-600">
              {isEs
                ? 'Una concesión permite determinados usos bajo condiciones específicas, pero no convierte automáticamente el espacio federal en propiedad privada.'
                : 'A concession allows certain uses under specific conditions, but does not automatically convert federal land into private property.'}
            </p>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="bg-white rounded-xl shadow-md border border-amber-100 p-5 text-center">
            <p className="font-heading text-lg font-bold text-amber-700 mb-1">
              {isEs ? 'CONCESIÓN ≠ AUTORIZACIÓN PARA CUALQUIER OBRA' : 'CONCESSION ≠ AUTHORIZATION FOR ANY WORK'}
            </p>
            <p className="text-xs text-gray-600">
              {isEs
                ? 'Una concesión no autoriza automáticamente cualquier tipo de obra. Las obras requieren evaluación de impacto ambiental y permisos específicos.'
                : 'A concession does not automatically authorize any type of work. Works require environmental impact assessment and specific permits.'}
            </p>
          </motion.div>
        </div>

        <div className="text-center">
          <a href="https://www.gob.mx/profepa" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm text-blue-600 hover:text-blue-800 font-semibold">
            <ExternalLink className="w-4 h-4" /> {isEs ? 'Fuente oficial: PROFEPA / SEMARNAT' : 'Official source: PROFEPA / SEMARNAT'}
          </a>
        </div>
      </div>
    </section>
  );
}