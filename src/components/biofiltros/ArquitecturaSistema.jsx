import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { useLang } from '@/lib/LanguageContext';
import { TECH_IMAGES, SISTEMA_FLUJO } from '@/lib/biofiltrosContent';

const ILUSTRACIONES = [
  { img: TECH_IMAGES.canalSinBiofiltro, title_es: 'B. Canal sin biofiltro', title_en: 'B. Canal without biofilter', desc_es: 'Sección transversal base del canal antes de la instalación.', desc_en: 'Base cross-section of the canal before installation.' },
  { img: TECH_IMAGES.detalleTransversal, title_es: 'Corte transversal del módulo', title_en: 'Module cross-section', desc_es: 'Estructura con polines, malla galvanizada y capas filtrantes.', desc_en: 'Structure with posts, galvanized mesh and filter layers.' },
  { img: TECH_IMAGES.vistaIsometrica, title_es: 'Vista isométrica', title_en: 'Isometric view', desc_es: 'Módulo de biofiltro en zanja con entrada y salida de agua.', desc_en: 'Biofilter module in trench with water inlet and outlet.' },
  { img: TECH_IMAGES.corteLongitudinal, title_es: 'Corte longitudinal A-A\'', title_en: 'Longitudinal section A-A\'', desc_es: 'Sistema completo: entrada, 4 biofiltros, humedal y salida (10 m).', desc_en: 'Complete system: inlet, 4 biofilters, wetland and outlet (10 m).' },
  { img: TECH_IMAGES.estructuraMateriales, title_es: 'Estructura y materiales', title_en: 'Structure and materials', desc_es: 'Polines de madera .12×.12×2.5, malla de alambre galvanizado, pijas 3" y rondanas ovaladas.', desc_en: 'Wooden posts .12×.12×2.5, galvanized wire mesh, 3" screws and oval washers.' },
  { img: TECH_IMAGES.materialesFiltrantes, title_es: 'Materiales filtrantes', title_en: 'Filter materials', desc_es: 'Capas de carbón activado, tepojal 1" y tezontle 5" en el módulo.', desc_en: 'Activated carbon, tepojal 1" and tezontle 5" layers in the module.' },
  { img: TECH_IMAGES.medidasBiofiltros, title_es: 'Plano de levantamiento de medidas', title_en: 'Measurement survey plan', desc_es: 'Longitud general: 202 m. Tramo principal: 139 m. Zanjas A-A\', B-B\', C, D, E y F.', desc_en: 'Total length: 202 m. Main section: 139 m. Ditches A-A\', B-B\', C, D, E and F.' },
  { img: TECH_IMAGES.biofiltrosSanGregorio, title_es: 'Zanjas beneficiadas', title_en: 'Benefited ditches', desc_es: 'Mapa de la red de biofiltros en San Gregorio: zanjas A-A\', B-B\', C, D, E y F con puntos de biofiltración.', desc_en: 'Map of the biofilter network in San Gregorio: ditches A-A\', B-B\', C, D, E and F with biofiltration points.' },
];

export default function ArquitecturaSistema() {
  const { lang } = useLang();
  const lng = lang === 'en' ? 'en' : 'es';

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-cyan-50/30">
      <div className="max-w-6xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-10">
          <h2 className="font-heading text-2xl sm:text-4xl font-bold text-foreground mb-3">
            {lng === 'en' ? 'System Architecture' : 'Arquitectura del Sistema'}
          </h2>
          <p className="text-sm text-muted-foreground max-w-2xl mx-auto">
            {lng === 'en'
              ? 'The network is organized as a succession of modules. Not all systems need all layers — selection depends on water quality, flow and treatment goals.'
              : 'La Red se organiza como una sucesión de módulos. No todos los sistemas necesitan todas las capas — la selección depende de la calidad del agua, el caudal y los objetivos de tratamiento.'}
          </p>
        </motion.div>

        {/* Flujo del sistema */}
        <div className="rounded-2xl bg-slate-800 p-5 sm:p-6 mb-10 overflow-x-auto">
          <h3 className="text-white font-bold text-sm mb-4 text-center">
            {lng === 'en' ? 'Water treatment flow' : 'Flujo de tratamiento del agua'}
          </h3>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {SISTEMA_FLUJO.map((paso, i) => (
              <React.Fragment key={i}>
                <span className="text-[10px] sm:text-xs font-semibold text-white bg-white/10 backdrop-blur px-2.5 py-1.5 rounded-lg border border-white/20 whitespace-nowrap">
                  {paso}
                </span>
                {i < SISTEMA_FLUJO.length - 1 && <ArrowDown className="w-3 h-3 text-cyan-400 rotate-[-90deg]" />}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Ilustraciones técnicas */}
        <div className="grid sm:grid-cols-2 gap-6">
          {ILUSTRACIONES.map((ilus, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="rounded-2xl overflow-hidden border border-border/50 shadow-md bg-white"
            >
              <div className="bg-slate-50 p-2 flex items-center justify-center">
                <img
                  src={ilus.img}
                  alt={lng === 'en' ? ilus.title_en : ilus.title_es}
                  className="w-full max-h-64 object-contain"
                />
              </div>
              <div className="p-4">
                <h4 className="font-bold text-sm text-foreground mb-1">{lng === 'en' ? ilus.title_en : ilus.title_es}</h4>
                <p className="text-xs text-muted-foreground leading-relaxed">{lng === 'en' ? ilus.desc_en : ilus.desc_es}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}