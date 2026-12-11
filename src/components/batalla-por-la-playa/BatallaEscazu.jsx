import React from 'react';
import { motion } from 'framer-motion';
import { Scale, FileText, Users, ShieldCheck } from 'lucide-react';

export default function BatallaEscazu({ lang }) {
  const isEs = lang === 'es';
  const pilares = [
    { icon: FileText, titulo: { es: 'Acceso a la información ambiental', en: 'Access to environmental information' } },
    { icon: Users, titulo: { es: 'Participación pública', en: 'Public participation' } },
    { icon: Scale, titulo: { es: 'Acceso a la justicia ambiental', en: 'Access to environmental justice' } },
    { icon: ShieldCheck, titulo: { es: 'Protección de personas defensoras ambientales', en: 'Protection of environmental defenders' } },
  ];

  return (
    <section id="escazu" className="py-12 sm:py-16 bg-gradient-to-b from-white to-blue-50/30 scroll-mt-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-8">
          <span className="inline-flex items-center gap-1.5 text-blue-600 text-xs font-bold uppercase tracking-wider mb-2">
            <Scale className="w-4 h-4" /> {isEs ? 'Justicia Ambiental' : 'Environmental Justice'}
          </span>
          <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-emerald-900 mb-3">
            {isEs ? 'El Acuerdo de Escazú' : 'The Escazú Agreement'}
          </h2>
          <p className="text-sm text-gray-600 max-w-2xl mx-auto">
            {isEs
              ? 'El Acuerdo de Escazú es un tratado regional de América Latina y el Caribe que garantiza los derechos de acceso a la información, la participación y la justicia en asuntos ambientales.'
              : 'The Escazú Agreement is a regional treaty of Latin America and the Caribbean that guarantees rights of access to information, participation, and justice in environmental matters.'}
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-3 mb-6">
          {pilares.map((p, i) => {
            const Icon = p.icon;
            return (
              <motion.div key={i} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} className="bg-white rounded-xl shadow-md border border-blue-100 p-4 flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-blue-100 flex items-center justify-center flex-shrink-0">
                  <Icon className="w-4 h-4 text-blue-600" />
                </div>
                <p className="text-xs font-semibold text-gray-700">{isEs ? p.titulo.es : p.titulo.en}</p>
              </motion.div>
            );
          })}
        </div>

        <div className="bg-blue-50 border-l-4 border-blue-500 rounded-r-xl p-4">
          <p className="text-xs text-gray-700 leading-relaxed">
            {isEs
              ? 'El Acuerdo de Escazú no resuelve automáticamente un conflicto, pero funciona como marco regional de derechos y participación. En el caso de Playa Las Cocinas, estos principios se conectan directamente con el derecho de la comunidad a acceder a información, participar en decisiones y buscar justicia ambiental.'
              : 'The Escazú Agreement does not automatically resolve a conflict, but serves as a regional framework of rights and participation. In the case of Playa Las Cocinas, these principles connect directly with the community\'s right to access information, participate in decisions, and seek environmental justice.'}
          </p>
        </div>
      </div>
    </section>
  );
}