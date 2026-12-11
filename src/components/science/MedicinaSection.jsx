import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, ChevronUp } from 'lucide-react';

const APLICACIONES = [
  {
    area: 'Reparación de Médula Espinal',
    icon: '🦴',
    color: 'border-blue-200 bg-blue-50',
    headerColor: 'text-blue-900',
    items: [
      'Identificación de factores que evitan cicatriz glial (decorin, anti-CSPG)',
      'Protocolos de trasplante de células ependimogliales derivadas de ajolote',
      'Activación de vías Wnt en astrocitos humanos para inducir plasticidad',
      'Bioandamios de matriz extracelular inspirados en blastema medular',
    ]
  },
  {
    area: 'Regeneración Cardíaca',
    icon: '❤️',
    color: 'border-rose-200 bg-rose-50',
    headerColor: 'text-rose-900',
    items: [
      'El ajolote regenera hasta 25% del tejido ventricular dañado',
      'Células cardiomiocíticas del blastema recolonizan miocardio necrótico',
      'Factor PDGF-BB secretado por epicardio — posible terapia post-infarto',
      'Neovasculogénesis coordinada por VEGF y angiopoyetinas regenerativas',
    ]
  },
  {
    area: 'Cicatrización y Piel',
    icon: '🩹',
    color: 'border-amber-200 bg-amber-50',
    headerColor: 'text-amber-900',
    items: [
      'Enzima AmbLOXe (MHH Hannover) — acelera síntesis de colágeno sin fibrosis',
      'Regeneración de folículos pilosos y glándulas sebáceas completas',
      'Péptidos derivados del blastema cutáneo activan fibroblastos dérmicos humanos',
      'Bioimpresión 3D con hidrogeles inspirados en ECM regenerativa del ajolote',
    ]
  },
  {
    area: 'Oncología (Paradoja Anti-Tumoral)',
    icon: '🔬',
    color: 'border-violet-200 bg-violet-50',
    headerColor: 'text-violet-900',
    items: [
      'Proliferación masiva de células del blastema SIN formación de tumores',
      'Gen p53 hiperactivo con isoformas únicas no presentes en mamíferos',
      'Vía Hippo-YAP mantiene control de tamaño tisular durante regeneración',
      'Baja tasa de mutaciones somáticas por alta eficiencia de reparación del ADN',
      'Estudio de resistencia al cáncer podría inspirar terapias preventivas',
    ]
  },
  {
    area: 'Reconstrucción Ósea y Cartilaginosa',
    icon: '🦷',
    color: 'border-cyan-200 bg-cyan-50',
    headerColor: 'text-cyan-900',
    items: [
      'Regeneración de hasta 5 falanges completas incluyendo hueso, tendón y nervio',
      'Células periósticas actúan como progenitores osteogénicos del blastema',
      'BMP-2/7 regulados secuencialmente para evitar osificación prematura',
      'Posible aplicación en tratamientos de pseudoartrosis y fracturas complejas',
    ]
  },
  {
    area: 'Ingeniería de Tejidos y Bioimpresión',
    icon: '🖨️',
    color: 'border-emerald-200 bg-emerald-50',
    headerColor: 'text-emerald-900',
    items: [
      'Diseño de andamios biodegradables con geometría de blastema axolote',
      'Hidrogeles de ácido hialurónico + fibrina que mimetizan ECM regenerativa',
      'Co-cultivo de células humanas con secretoma del blastema del ajolote',
      'Órganos en chip (organ-on-chip) con señales moleculares del ajolote',
    ]
  },
];

const EMPRESAS = [
  { nombre: 'AquaBiome Technologies', pais: 'EE.UU.', linea: 'Extractos de secretoma del blastema para cicatrización', stage: 'Pre-clínico' },
  { nombre: 'RegeneRx Biopharmaceuticals', pais: 'EE.UU.', linea: 'Timosina β4 — factor de regeneración cardíaca identificado en ajolote', stage: 'Fase II' },
  { nombre: 'Axogen Inc.', pais: 'EE.UU.', linea: 'Conductos nerviosos inspirados en regeneración axonal del ajolote', stage: 'Comercial' },
  { nombre: 'MHH Bioregeneration Center', pais: 'Alemania', linea: 'AmbLOXe y enzimas de remodelado de ECM', stage: 'Pre-clínico' },
  { nombre: 'Hubrecht Institute — Otsuki Lab', pais: 'Países Bajos', linea: 'Principios de organización tisular regenerativa', stage: 'Investigación básica' },
];

export default function MedicinaSection() {
  const [showApps, setShowApps] = useState(true);
  const [showCompanies, setShowCompanies] = useState(false);
  const [showBlastema, setShowBlastema] = useState(false);

  return (
    <div className="space-y-6">
      {/* Stat cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { val: '6', label: 'Áreas médicas', sub: 'Con investigación activa inspirada en ajolote', color: 'bg-rose-50 border-rose-200 text-rose-900' },
          { val: '25%', label: 'Corazón regenerado', sub: 'Del ventrículo dañado puede reconstruirse', color: 'bg-pink-50 border-pink-200 text-pink-900' },
          { val: 'AmbLOXe', label: 'Enzima clave', sub: 'Cicatrización sin fibrosis — MHH Hannover', color: 'bg-amber-50 border-amber-200 text-amber-900' },
          { val: '0', label: 'Tumores', sub: 'Observados durante regeneración masiva', color: 'bg-emerald-50 border-emerald-200 text-emerald-900' },
        ].map(c => (
          <div key={c.val} className={`rounded-xl border p-3 ${c.color}`}>
            <p className="font-heading font-bold text-xl">{c.val}</p>
            <p className="text-xs font-semibold mt-0.5">{c.label}</p>
            <p className="text-xs opacity-70 mt-0.5">{c.sub}</p>
          </div>
        ))}
      </div>

      {/* Mecanismo de Regeneración */}
      <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4 space-y-3">
        <p className="font-heading font-bold text-sm text-emerald-900 flex items-center gap-2">⚡ Mecanismo de Regeneración — Cómo Funciona el Proceso</p>
        <div className="grid sm:grid-cols-2 gap-2">
          {[
            { num: '1', title: 'Apical Epithelial Cap (AEC)', desc: 'Células epidérmicas migran y cubren la herida en horas. Producen señales moleculares esenciales: FGF, BMP, Wnt. Sin el AEC no hay regeneración.' },
            { num: '2', title: 'Desdiferenciación Celular', desc: 'Células maduras pierden parcialmente su especialización y adquieren capacidad proliferativa. Clave: conservan memoria tisular (músculo → músculo, hueso → hueso).' },
            { num: '3', title: 'Formación del Blastema', desc: 'Masa de células progenitoras regenerativas — el núcleo funcional de la regeneración. Los macrófagos coordinan inflamación controlada y temporal.' },
            { num: '4', title: 'Morfogénesis y Reintegración', desc: 'Gradientes de señalización Wnt y FGF determinan identidad posicional. El tejido regenerado se integra perfectamente sin cicatriz.' },
          ].map(step => (
            <div key={step.num} className="flex gap-3 bg-white rounded-lg border border-emerald-100 p-3">
              <div className="w-7 h-7 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold text-xs flex-shrink-0">{step.num}</div>
              <div>
                <p className="font-semibold text-xs text-emerald-900">{step.title}</p>
                <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
        <p className="text-xs text-emerald-800 font-medium">A diferencia de los mamíferos, el ajolote puede regenerar huesos, músculos, nervios, vasos sanguíneos, corazón y piel de manera integrada y funcional.</p>
      </div>

      {/* Intro */}
      <div className="space-y-3 text-sm leading-7">
        <p>La medicina regenerativa es quizás el campo científico que más puede beneficiarse del estudio del ajolote. El organismo demuestra que la <strong>regeneración perfecta de tejidos complejos</strong> — incluyendo sistema nervioso, músculo, hueso y corazón — es biológicamente posible en vertebrados con columna vertebral. La pregunta que impulsa décadas de investigación es: ¿por qué perdimos esa capacidad? ¿Y podemos recuperarla?</p>
        <p>La respuesta provisional de la ciencia actual es que los genes están ahí — los humanos conservamos ~85% del genoma del ajolote — pero están <strong>silenciados epigenéticamente</strong> o bloqueados por respuestas inflamatorias cicatrizantes que evolucionaron para protegernos de infecciones a costa de la regeneración. El ajolote encontró un equilibrio diferente entre inmunidad y regeneración.</p>
      </div>

      {/* Blastema como medicina */}
      <div>
        <button onClick={() => setShowBlastema(!showBlastema)}
          className="w-full flex items-center justify-between px-4 py-3 rounded-xl bg-rose-50 border border-rose-200 hover:bg-rose-100 transition-colors text-sm font-bold text-rose-800">
          🧫 El Blastema — Farmacia Molecular Natural
          {showBlastema ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>
        {showBlastema && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-3 space-y-3">
            <p className="text-sm leading-relaxed px-1">El blastema regenerativo del ajolote secreta cientos de moléculas bioactivas que coordinan regeneración. El <strong>"secretoma del blastema"</strong> es uno de los cocktails moleculares más investigados en biomedicina actual. Entre sus componentes más estudiados:</p>
            <div className="grid sm:grid-cols-2 gap-2">
              {[
                { mol: 'nAG (newt Anterior Gradient)', acc: 'Proteína secretada por el AEC. Señal de supervivencia del blastema. Activa proliferación mesenquimal.' },
                { mol: 'Timosina β4 (Tβ4)', acc: 'Molécula de regeneración cardíaca. En Fase II clínica para infartos. Identificada en secretoma del ajolote.' },
                { mol: 'MARCKS', acc: 'Proteína de señalización que coordina migración de células del blastema al sitio de amputación.' },
                { mol: 'Decorin', acc: 'Inhibidor de TGF-β que previene fibrosis. Candidato terapéutico para cicatrización sin cicatriz.' },
                { mol: 'FGF-2 / FGF-8', acc: 'Factores de crecimiento fibroblástico esenciales para mantenimiento y proliferación del blastema.' },
                { mol: 'Wnt5a / Wnt3a', acc: 'Gradientes de señalización que establecen identidad posicional proximal-distal durante morfogénesis.' },
              ].map(m => (
                <div key={m.mol} className="rounded-lg border border-rose-200 bg-white p-3">
                  <p className="font-semibold text-xs text-rose-900">{m.mol}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{m.acc}</p>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </div>

      {/* Áreas de aplicación */}
      <div>
        <button onClick={() => setShowApps(!showApps)}
          className="w-full flex items-center justify-between px-4 py-3 rounded-xl bg-primary/5 border border-primary/20 hover:bg-primary/10 transition-colors text-sm font-bold text-primary">
          💊 6 Áreas de Medicina Regenerativa Inspiradas en el Ajolote
          {showApps ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>
        {showApps && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-3 grid sm:grid-cols-2 gap-3">
            {APLICACIONES.map(a => (
              <div key={a.area} className={`rounded-xl border p-4 ${a.color}`}>
                <p className="font-heading font-bold text-sm mb-2 flex items-center gap-2">
                  <span>{a.icon}</span>
                  <span className={a.headerColor}>{a.area}</span>
                </p>
                <ul className="space-y-1">
                  {a.items.map((item, i) => (
                    <li key={i} className="text-xs flex gap-1.5 leading-relaxed text-muted-foreground">
                      <span className="text-primary mt-0.5 flex-shrink-0">•</span> {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </motion.div>
        )}
      </div>

      {/* Empresas / laboratorios */}
      <div>
        <button onClick={() => setShowCompanies(!showCompanies)}
          className="w-full flex items-center justify-between px-4 py-3 rounded-xl bg-emerald-50 border border-emerald-200 hover:bg-emerald-100 transition-colors text-sm font-bold text-emerald-800">
          🏢 Empresas y Centros Aplicando Conocimiento del Ajolote
          {showCompanies ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>
        {showCompanies && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-3 overflow-x-auto">
            <table className="w-full text-xs border-collapse">
              <thead>
                <tr className="bg-muted/40">
                  <th className="text-left px-3 py-2 font-bold">Institución</th>
                  <th className="text-left px-3 py-2 font-bold">País</th>
                  <th className="text-left px-3 py-2 font-bold">Línea de investigación</th>
                  <th className="text-left px-3 py-2 font-bold">Etapa</th>
                </tr>
              </thead>
              <tbody>
                {EMPRESAS.map((e, i) => (
                  <tr key={e.nombre} className={i % 2 === 0 ? 'bg-white' : 'bg-muted/20'}>
                    <td className="px-3 py-2 font-semibold">{e.nombre}</td>
                    <td className="px-3 py-2">{e.pais}</td>
                    <td className="px-3 py-2 text-muted-foreground">{e.linea}</td>
                    <td className="px-3 py-2">
                      <span className={`px-2 py-0.5 rounded-full font-bold ${
                        e.stage === 'Comercial' ? 'bg-emerald-100 text-emerald-800' :
                        e.stage === 'Fase II' ? 'bg-blue-100 text-blue-800' :
                        e.stage === 'Pre-clínico' ? 'bg-amber-100 text-amber-800' :
                        'bg-muted text-muted-foreground'
                      }`}>{e.stage}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>
        )}
      </div>

      {/* Reflexión final */}
      <div className="rounded-xl bg-primary/5 border border-primary/20 p-4">
        <p className="text-xs font-bold text-primary mb-2">🌍 REFLEXIÓN — El Ajolote como Farmacia de la Naturaleza</p>
        <p className="text-sm text-foreground leading-relaxed">Cada año que el ajolote silvestre se acerca a la extinción, perdemos acceso a 350 millones de años de evolución que perfeccionaron los mecanismos regenerativos más sofisticados del reino animal. <strong>La paradoja del siglo XXI</strong>: mientras la medicina occidental gasta miles de millones intentando recrear en laboratorio lo que el ajolote hace en sus canales de Xochimilco, aquellos canales están siendo envenenados, y el ajolote está desapareciendo.</p>
      </div>
    </div>
  );
}