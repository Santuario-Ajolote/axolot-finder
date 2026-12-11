import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Beaker, Leaf, Microscope, Network, ChevronDown, ChevronUp, Atom } from 'lucide-react';
import { useLang } from '@/lib/LanguageContext';

const SECCIONES = [
  {
    id: 'fisicoquimico',
    icon: Beaker,
    color: 'from-blue-600 to-cyan-600',
    bg: 'bg-blue-50',
    border: 'border-blue-200',
    accent: 'text-blue-700',
    chip: 'bg-blue-100 text-blue-800',
    title_es: '🔬 El Motor Fisicoquímico: Retención e Intercambio Iónico',
    title_en: '🔬 The Physicochemical Engine: Retention and Ionic Exchange',
    intro_es: 'Gran parte de la limpieza inicial ocurre sin intervención directa de las plantas, a través de procesos fisicoquímicos que actúan sobre los contaminantes disueltos y en suspensión.',
    intro_en: 'Much of the initial cleaning occurs without direct plant intervention, through physicochemical processes acting on dissolved and suspended contaminants.',
    bloques: [
      {
        titulo_es: 'Sedimentación y Filtración',
        titulo_en: 'Sedimentation and Filtration',
        cuerpo_es: 'El diseño del humedal ralentiza el flujo del agua. Esta baja velocidad permite que las partículas sólidas en suspensión se sedimenten por gravedad. Además, el denso entramado de raíces y el propio sustrato actúan como un filtro físico que atrapa estas partículas.',
        cuerpo_en: 'The wetland design slows water flow. This low velocity allows suspended solid particles to settle by gravity. Additionally, the dense root network and substrate itself act as a physical filter trapping these particles.',
      },
      {
        titulo_es: 'Adsorción e Intercambio Iónico',
        titulo_en: 'Adsorption and Ionic Exchange',
        cuerpo_es: 'Este es uno de los procesos más importantes para la retención de metales pesados y nutrientes. El sustrato del humedal (grava, arena, arcilla) y la materia orgánica que se acumula tienen superficies con cargas eléctricas. Los iones metálicos disueltos en el agua, como el cadmio (Cd²⁺), el plomo (Pb²⁺) o el cobre (Cu²⁺), son atraídos electrostáticamente y se adhieren a estas superficies. Este proceso se conoce como adsorción.',
        cuerpo_en: 'This is one of the most important processes for retaining heavy metals and nutrients. The wetland substrate (gravel, sand, clay) and accumulated organic matter have electrically charged surfaces. Dissolved metal ions such as cadmium (Cd²⁺), lead (Pb²⁺) or copper (Cu²⁺) are electrostatically attracted and adhere to these surfaces. This process is known as adsorption.',
      },
      {
        titulo_es: 'Intercambio Iónico con Zeolitas',
        titulo_en: 'Ionic Exchange with Zeolites',
        cuerpo_es: 'Un caso particular y muy eficiente es el intercambio iónico. Materiales como las zeolitas (a veces añadidas al sustrato) tienen una estructura porosa con una alta capacidad de intercambio catiónico. Los iones metálicos contaminantes son capturados por la zeolita, que libera a cambio iones no tóxicos como el sodio (Na⁺) o el calcio (Ca²⁺). La capacidad de retención por intercambio iónico está fuertemente influenciada por el pH; en general, un pH más alto (menos ácido) favorece la precipitación y adsorción de los metales, mientras que un pH bajo tiende a mantenerlos disueltos y móviles.',
        cuerpo_en: 'A particularly efficient case is ionic exchange. Materials such as zeolites (sometimes added to the substrate) have a porous structure with high cation exchange capacity. Contaminating metal ions are captured by the zeolite, which releases non-toxic ions such as sodium (Na⁺) or calcium (Ca²⁺) in exchange. Retention capacity by ionic exchange is strongly influenced by pH; generally, a higher pH (less acidic) favors metal precipitation and adsorption, while a low pH tends to keep them dissolved and mobile.',
      },
      {
        titulo_es: 'Precipitación y Coprecipitación',
        titulo_en: 'Precipitation and Coprecipitation',
        cuerpo_es: 'Los contaminantes también pueden ser eliminados del agua al formar compuestos sólidos insolubles. Por ejemplo, el fósforo, un nutriente clave causante de eutrofización, puede precipitar al reaccionar con iones de calcio, hierro o aluminio presentes en el agua o el sustrato, formando compuestos que se depositan en el fondo. La coprecipitación es un proceso similar donde un ion contaminante se incorpora a la estructura cristalina de otro mineral que está precipitando, quedando así inmovilizado en el sedimento.',
        cuerpo_en: 'Contaminants can also be removed from water by forming insoluble solid compounds. For example, phosphorus, a key nutrient causing eutrophication, can precipitate by reacting with calcium, iron or aluminum ions present in the water or substrate, forming compounds that deposit at the bottom. Coprecipitation is a similar process where a contaminant ion incorporates into the crystalline structure of another mineral that is precipitating, thus becoming immobilized in the sediment.',
      },
    ],
  },
  {
    id: 'plantas',
    icon: Leaf,
    color: 'from-emerald-600 to-green-600',
    bg: 'bg-emerald-50',
    border: 'border-emerald-200',
    accent: 'text-emerald-700',
    chip: 'bg-emerald-100 text-emerald-800',
    title_es: '🌿 La Acción Iónica de las Plantas: Fitoextracción y Rizofiltración',
    title_en: '🌿 The Ionic Action of Plants: Phytoextraction and Rhizofiltration',
    intro_es: 'Las plantas son el componente activo que extrae los contaminantes que han sido retenidos o que aún permanecen disueltos. Su acción se puede entender como un proceso de "minería" iónica.',
    intro_en: 'Plants are the active component that extracts contaminants that have been retained or remain dissolved. Their action can be understood as an ionic "mining" process.',
    bloques: [
      {
        titulo_es: 'Rizofiltración',
        titulo_en: 'Rhizofiltration',
        cuerpo_es: 'Es la adsorción, precipitación o acumulación de contaminantes directamente en las raíces de las plantas. Este es el primer paso de contacto. Las raíces, a través de sus paredes celulares, tienen una gran afinidad por ciertos iones metálicos. La planta puede también modificar el pH a su alrededor (rizosfera) para inducir la precipitación de metales en su superficie radicular.',
        cuerpo_en: 'It is the adsorption, precipitation or accumulation of contaminants directly on plant roots. This is the first contact step. Roots, through their cell walls, have a great affinity for certain metal ions. The plant can also modify the pH around it (rhizosphere) to induce metal precipitation on its root surface.',
      },
      {
        titulo_es: 'Fitoextracción (o Fitoacumulación)',
        titulo_en: 'Phytoextraction (or Phytoaccumulation)',
        cuerpo_es: 'Una vez que los iones metálicos están en la superficie de la raíz, la planta los absorbe activamente. Para esto, utiliza proteínas transportadoras especializadas incrustadas en la membrana celular, que funcionan como bombas de protones y canales que facilitan la entrada de los iones al interior de la célula. Una vez dentro, el metal es secuestrado y acumulado en los tejidos de la planta, principalmente en las raíces, pero también puede ser translocado a los tallos y hojas.',
        cuerpo_en: 'Once metal ions are on the root surface, the plant actively absorbs them. For this, it uses specialized transporter proteins embedded in the cell membrane, which function as proton pumps and channels facilitating ion entry into the cell. Once inside, the metal is sequestered and accumulated in plant tissues, mainly in roots, but can also be translocated to stems and leaves.',
      },
    ],
  },
  {
    id: 'microorganismos',
    icon: Microscope,
    color: 'from-purple-600 to-fuchsia-600',
    bg: 'bg-purple-50',
    border: 'border-purple-200',
    accent: 'text-purple-700',
    chip: 'bg-purple-100 text-purple-800',
    title_es: '🦠 La Fuerza Biológica: El Papel de los Microorganismos',
    title_en: '🦠 The Biological Force: The Role of Microorganisms',
    intro_es: 'El verdadero poder de un humedal no reside solo en las plantas, sino en la rizosfera, la zona del suelo influenciada por las raíces. Aquí, las bacterias y hongos realizan las transformaciones químicas más importantes.',
    intro_en: 'The true power of a wetland lies not only in plants, but in the rhizosphere, the soil zone influenced by roots. Here, bacteria and fungi carry out the most important chemical transformations.',
    bloques: [
      {
        titulo_es: 'El Ciclo del Nitrógeno — Nitrificación (Aerobia)',
        titulo_en: 'The Nitrogen Cycle — Nitrification (Aerobic)',
        cuerpo_es: 'Las bacterias nitrificantes, que necesitan oxígeno, transforman el amonio (NH₄⁺) en nitrito (NO₂⁻) y luego en nitrato (NO₃⁻). Este proceso ocurre en zonas oxigenadas de la rizosfera.',
        cuerpo_en: 'Nitrifying bacteria, which need oxygen, transform ammonium (NH₄⁺) into nitrite (NO₂⁻) and then into nitrate (NO₃⁻). This process occurs in oxygenated zones of the rhizosphere.',
      },
      {
        titulo_es: 'El Ciclo del Nitrógeno — Desnitrificación (Anóxica)',
        titulo_en: 'The Nitrogen Cycle — Denitrification (Anoxic)',
        cuerpo_es: 'En zonas con poco oxígeno, otras bacterias utilizan el nitrato como fuente de oxígeno y lo convierten en nitrógeno gas (N₂), que se libera a la atmósfera, eliminando así el nitrógeno del sistema acuático.',
        cuerpo_en: 'In low-oxygen zones, other bacteria use nitrate as an oxygen source and convert it into nitrogen gas (N₂), which is released into the atmosphere, thus removing nitrogen from the aquatic system.',
      },
      {
        titulo_es: 'Biosorción y Bioacumulación Microbiana',
        titulo_en: 'Microbial Biosorption and Bioaccumulation',
        cuerpo_es: 'Las bacterias también actúan como potentes biosorbentes. Sus paredes celulares tienen una gran cantidad de grupos funcionales que capturan iones metálicos, retirándolos del agua de manera pasiva. Además, al igual que las plantas, pueden acumularlos internamente.',
        cuerpo_en: 'Bacteria also act as powerful biosorbents. Their cell walls have a large number of functional groups that capture metal ions, removing them from water passively. Additionally, like plants, they can accumulate them internally.',
      },
    ],
  },
];

export default function MotorFisicoquimico() {
  const { lang } = useLang();
  const lng = lang === 'en' ? 'en' : 'es';
  const [expanded, setExpanded] = useState('fisicoquimico');

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-slate-50 to-white">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest mb-4">
            <Atom className="w-3.5 h-3.5" />
            {lng === 'en' ? 'Scientific Mechanism' : 'Mecanismo Científico'}
          </div>
          <h2 className="font-heading text-2xl sm:text-4xl font-bold text-foreground mb-4 leading-tight">
            {lng === 'en'
              ? 'How a Wetland Really Cleans Water'
              : 'Cómo Limpia Realmente el Agua un Humedal'}
          </h2>
          <p className="text-sm text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            {lng === 'en'
              ? 'The wetland is not just a "green pond". It is a reactive system where physics, chemistry and biology converge to remove contaminants through sedimentation, adsorption, ionic exchange, phytoremediation and microbial transformation.'
              : 'El humedal no es solo un "estanque verde". Es un sistema reactivo donde la física, la química y la biología convergen para eliminar contaminantes mediante sedimentación, adsorción, intercambio iónico, fitorremediación y transformación microbiana.'}
          </p>
        </motion.div>

        {/* Secciones colapsables */}
        <div className="space-y-5">
          {SECCIONES.map((sec) => {
            const Icon = sec.icon;
            const isOpen = expanded === sec.id;
            return (
              <div
                key={sec.id}
                className={`rounded-2xl border-2 ${sec.border} ${sec.bg} overflow-hidden shadow-sm`}
              >
                {/* Header */}
                <button
                  onClick={() => setExpanded(isOpen ? null : sec.id)}
                  className="w-full flex items-center justify-between gap-3 px-5 py-4 text-left hover:bg-white/40 transition-colors"
                >
                  <div className="flex items-center gap-3 flex-1 min-w-0">
                    <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${sec.color} flex items-center justify-center flex-shrink-0`}>
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="font-heading font-bold text-sm sm:text-base text-foreground leading-snug">
                      {lng === 'en' ? sec.title_en : sec.title_es}
                    </h3>
                  </div>
                  {isOpen
                    ? <ChevronUp className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                    : <ChevronDown className="w-5 h-5 text-muted-foreground flex-shrink-0" />}
                </button>

                {/* Content */}
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-5">
                        <p className="text-sm text-foreground/70 leading-relaxed mb-4 italic">
                          {lng === 'en' ? sec.intro_en : sec.intro_es}
                        </p>
                        <div className="space-y-3">
                          {sec.bloques.map((bloque, i) => (
                            <div key={i} className="rounded-xl bg-white/70 border border-border/40 p-4">
                              <h4 className={`font-bold text-sm mb-2 ${sec.accent}`}>
                                {lng === 'en' ? bloque.titulo_en : bloque.titulo_es}
                              </h4>
                              <p className="text-sm text-foreground/75 leading-relaxed">
                                {lng === 'en' ? bloque.cuerpo_en : bloque.cuerpo_es}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Sinergia — bloque final destacado */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-8 rounded-3xl overflow-hidden shadow-xl"
        >
          <div className="bg-gradient-to-br from-primary via-teal-700 to-emerald-800 p-6 sm:p-8 text-white">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-xl bg-white/15 flex items-center justify-center">
                <Network className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-heading text-lg sm:text-xl font-bold">
                {lng === 'en' ? '💧 The Synergy in Action: The Wetland as a Whole' : '💧 La Sinergia en Acción: El Humedal como un Todo'}
              </h3>
            </div>
            <div className="space-y-3 text-sm leading-relaxed text-white/90">
              <p>
                {lng === 'en'
                  ? 'The artificial wetland functions as an integrated whole. Plants transport oxygen through their tissue (aerenchyma) to the roots, releasing it into the rhizosphere. This creates aerobic microzones that allow nitrifying bacteria activity. At the same time, oxygen-free (anoxic) zones in the substrate are the perfect habitat for denitrifying bacteria.'
                  : 'El humedal artificial funciona como un todo integrado. Las plantas transportan oxígeno a través de su tejido (aerénquima) hasta las raíces, liberándolo en la rizosfera. Esto crea microzonas aerobias que permiten la actividad de las bacterias nitrificantes. Al mismo tiempo, las zonas sin oxígeno (anóxicas) en el sustrato son el hábitat perfecto para las bacterias desnitrificantes.'}
              </p>
              <p>
                {lng === 'en'
                  ? 'Contaminants are retained by the substrate (adsorption, precipitation), absorbed by plant roots (rhizofiltration, phytoextraction) and transformed by microorganisms (nitrification, denitrification). This combination of physical, chemical and biological pathways is what makes artificial wetlands such effective and sustainable treatment systems.'
                  : 'Los contaminantes son retenidos por el sustrato (adsorción, precipitación), absorbidos por las raíces de las plantas (rizofiltración, fitoextracción) y transformados por los microorganismos (nitrificación, desnitrificación). Esta combinación de vías físicas, químicas y biológicas es lo que hace que los humedales artificiales sean sistemas de tratamiento tan eficaces y sostenibles.'}
              </p>
            </div>

            {/* Diagrama de sinergia */}
            <div className="mt-6 grid grid-cols-3 gap-3">
              {[
                { icon: '🪨', label_es: 'Sustrato', label_en: 'Substrate', proc_es: 'Adsorción · Precipitación', proc_en: 'Adsorption · Precipitation' },
                { icon: '🌱', label_es: 'Plantas', label_en: 'Plants', proc_es: 'Rizofiltración · Fitoextracción', proc_en: 'Rhizofiltration · Phytoextraction' },
                { icon: '🦠', label_es: 'Microbios', label_en: 'Microbes', proc_es: 'Nitrificación · Desnitrificación', proc_en: 'Nitrification · Denitrification' },
              ].map((c, i) => (
                <div key={i} className="rounded-xl bg-white/10 border border-white/20 p-3 text-center">
                  <div className="text-2xl mb-1">{c.icon}</div>
                  <p className="text-xs font-bold text-white">{lng === 'en' ? c.label_en : c.label_es}</p>
                  <p className="text-[10px] text-white/70 leading-tight mt-1">{lng === 'en' ? c.proc_en : c.proc_es}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}