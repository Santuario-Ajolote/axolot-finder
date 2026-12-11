import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, ChevronUp } from 'lucide-react';

const BRAIN_REGIONS = [
  { region: 'Telencéfalo', capacidad: 'Regeneración completa tras lesión mecánica severa', tiempo: '4–8 semanas', color: 'bg-purple-100 border-purple-200 text-purple-900' },
  { region: 'Médula espinal', capacidad: 'Reconexión axonal y restauración de función motora', tiempo: '6–12 semanas', color: 'bg-blue-100 border-blue-200 text-blue-900' },
  { region: 'Retina', capacidad: 'Regeneración de fotorreceptores y ganglión óptico', tiempo: '3–6 semanas', color: 'bg-cyan-100 border-cyan-200 text-cyan-900' },
  { region: 'Nervio óptico', capacidad: 'Regrowth axonal y reconexión visual funcional', tiempo: '8–16 semanas', color: 'bg-teal-100 border-teal-200 text-teal-900' },
  { region: 'Cerebelo', capacidad: 'Restauración parcial de circuitos de coordinación', tiempo: '6–10 semanas', color: 'bg-violet-100 border-violet-200 text-violet-900' },
  { region: 'Bulbo olfativo', capacidad: 'Neurogénesis contínua durante toda la vida', tiempo: 'Continua', color: 'bg-pink-100 border-pink-200 text-pink-900' },
];

const CELL_TYPES = [
  { name: 'Células ependimogliales', desc: 'Recubren los ventrículos cerebrales y el canal medular. Actúan como células madre neurales quiescentes. Tras lesión, proliferan, migran y generan nuevas neuronas y glía.', icon: '🔵' },
  { name: 'Células de Müller (retina)', desc: 'Células de soporte retiniano que pueden desdiferenciarse y actuar como progenitores de fotorreceptores y células ganglionares.', icon: '👁️' },
  { name: 'Astrocitos reactivos', desc: 'A diferencia de mamíferos, los astrocitos del ajolote no forman cicatriz glial permanente — responden a la lesión de forma transitoria y permiten regeneración axonal.', icon: '⭐' },
  { name: 'Oligodendrocitos', desc: 'Células mielinizadoras que se regeneran junto con los axones, restaurando conducción nerviosa funcional en la médula espinal lesionada.', icon: '🔶' },
  { name: 'Macrófagos neurales', desc: 'Fundamentales para limpiar detritos celulares y secretar factores neurotróficos (BDNF, NGF, CNTF) que promueven survival neuronal y axogénesis.', icon: '🛡️' },
];

const AXOBRAIN_DATA = [
  { label: 'Financiamiento', val: 'ERC Synergy Grant ~€10M', icon: '💶' },
  { label: 'Instituciones', val: 'IMP Viena + EMBL + MPI Dresde', icon: '🏛️' },
  { label: 'Método principal', val: 'Single-cell multiomics + Conectómica 3D', icon: '🔬' },
  { label: 'Meta', val: 'Atlas neuronal completo del ajolote adulto', icon: '🗺️' },
  { label: 'Aplicación clínica', val: 'Alzheimer, Parkinson, SLA, trauma medular', icon: '🏥' },
  { label: 'Duración', val: '2023–2029', icon: '📅' },
];

const ENFERMEDADES = [
  { enfermedad: 'Lesión medular', mecanismo: 'Regeneración axonal + remielinización', potencial: 'Alto', color: 'text-emerald-700 bg-emerald-50' },
  { enfermedad: 'Alzheimer', mecanismo: 'Neurogénesis endógena + clearance amiloide', potencial: 'Medio', color: 'text-amber-700 bg-amber-50' },
  { enfermedad: 'Parkinson', mecanismo: 'Regeneración dopaminérgica en sustancia nigra', potencial: 'Medio', color: 'text-amber-700 bg-amber-50' },
  { enfermedad: 'Esclerosis múltiple', mecanismo: 'Remielinización por oligodendrocitos regenerados', potencial: 'Alto', color: 'text-emerald-700 bg-emerald-50' },
  { enfermedad: 'Retinitis pigmentosa', mecanismo: 'Regeneración de fotorreceptores desde células de Müller', potencial: 'Alto', color: 'text-emerald-700 bg-emerald-50' },
  { enfermedad: 'Trauma craneoencefálico', mecanismo: 'Neurogénesis de reemplazo + revascularización', potencial: 'Bajo-Medio', color: 'text-rose-700 bg-rose-50' },
];

export default function NeurobiologiaSection() {
  const [showRegions, setShowRegions] = useState(true);
  const [showCells, setShowCells] = useState(false);
  const [showAxobrain, setShowAxobrain] = useState(false);
  const [showDiseases, setShowDiseases] = useState(false);

  return (
    <div className="space-y-6">
      {/* Stat cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { val: '100%', label: 'Médula espinal regenerada', sub: 'Con función motora restaurada', color: 'bg-purple-50 border-purple-200 text-purple-900' },
          { val: '6', label: 'Regiones cerebrales', sub: 'Con capacidad regenerativa documentada', color: 'bg-blue-50 border-blue-200 text-blue-900' },
          { val: '≤8 sem', label: 'Regeneración telencéfalo', sub: 'Tras lesión mecánica severa', color: 'bg-cyan-50 border-cyan-200 text-cyan-900' },
          { val: '€10M', label: 'Proyecto AxoBrain', sub: 'ERC Synergy Grant 2023–2029', color: 'bg-violet-50 border-violet-200 text-violet-900' },
        ].map(c => (
          <div key={c.val} className={`rounded-xl border p-3 ${c.color}`}>
            <p className="font-heading font-bold text-xl">{c.val}</p>
            <p className="text-xs font-semibold mt-0.5">{c.label}</p>
            <p className="text-xs opacity-70 mt-0.5">{c.sub}</p>
          </div>
        ))}
      </div>

      {/* Intro */}
      <div className="space-y-3 text-sm leading-7">
        <p>La neuroregeneración del ajolote es el fenómeno más asombroso de la neurociencia contemporánea. Mientras los mamíferos responden a lesiones del sistema nervioso central con <strong>cicatriz glial permanente</strong> — tejido cicatricial que bloquea físicamente la reconexión axonal — el ajolote activa programas embrionarios quiescentes que permiten reconstrucción funcional completa del tejido dañado.</p>
        <p>El mecanismo central involucra a las <strong>células ependimogliales</strong>: células de soporte que normalmente recubren el canal central de la médula. Tras una lesión, estas células se desdiferencian parcialmente, proliferan masivamente y migran al sitio de daño, generando nuevas neuronas, oligodendrocitos y astrocitos. Este proceso imita la neurogenesis embrionaria con precisión sorprendente.</p>
      </div>

      {/* Regiones cerebrales */}
      <div>
        <button onClick={() => setShowRegions(!showRegions)}
          className="w-full flex items-center justify-between px-4 py-3 rounded-xl bg-purple-50 border border-purple-200 hover:bg-purple-100 transition-colors text-sm font-bold text-purple-800">
          🧠 Regiones Cerebrales con Capacidad Regenerativa Documentada
          {showRegions ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>
        {showRegions && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-3 space-y-2">
            {BRAIN_REGIONS.map(r => (
              <div key={r.region} className={`rounded-lg border p-3 flex items-start justify-between gap-3 ${r.color}`}>
                <div>
                  <p className="font-heading font-bold text-sm">{r.region}</p>
                  <p className="text-xs mt-0.5 opacity-80">{r.capacidad}</p>
                </div>
                <span className="text-xs font-bold whitespace-nowrap px-2 py-1 rounded-full bg-white/60">{r.tiempo}</span>
              </div>
            ))}
          </motion.div>
        )}
      </div>

      {/* Tipos celulares */}
      <div>
        <button onClick={() => setShowCells(!showCells)}
          className="w-full flex items-center justify-between px-4 py-3 rounded-xl bg-blue-50 border border-blue-200 hover:bg-blue-100 transition-colors text-sm font-bold text-blue-800">
          🔵 Tipos Celulares Clave en la Neuroregeneración
          {showCells ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>
        {showCells && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-3 space-y-2">
            {CELL_TYPES.map(c => (
              <div key={c.name} className="flex gap-3 rounded-lg border bg-white p-3">
                <span className="text-xl flex-shrink-0">{c.icon}</span>
                <div>
                  <p className="font-semibold text-sm">{c.name}</p>
                  <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">{c.desc}</p>
                </div>
              </div>
            ))}
          </motion.div>
        )}
      </div>

      {/* AxoBrain Project */}
      <div>
        <button onClick={() => setShowAxobrain(!showAxobrain)}
          className="w-full flex items-center justify-between px-4 py-3 rounded-xl bg-violet-50 border border-violet-200 hover:bg-violet-100 transition-colors text-sm font-bold text-violet-800">
          🚀 Proyecto AxoBrain — La Gran Apuesta Europea
          {showAxobrain ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>
        {showAxobrain && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-3 space-y-3">
            <p className="text-sm leading-relaxed px-1">El proyecto AxoBrain (2023–2029), financiado con un ERC Synergy Grant de ~€10 millones, es el mayor esfuerzo científico coordinado para descifrar los mecanismos moleculares de la neuroregeneración en vertebrados. Su objetivo es construir el primer <strong>atlas celular completo del cerebro adulto del ajolote</strong>, mapeando cada tipo celular, su estado transcriptómico y sus conexiones.</p>
            <div className="grid sm:grid-cols-2 gap-2">
              {AXOBRAIN_DATA.map(d => (
                <div key={d.label} className="flex items-center gap-3 rounded-lg border border-violet-200 bg-white p-3">
                  <span className="text-xl">{d.icon}</span>
                  <div>
                    <p className="text-xs text-muted-foreground">{d.label}</p>
                    <p className="text-sm font-semibold text-violet-900">{d.val}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </div>

      {/* Enfermedades humanas */}
      <div>
        <button onClick={() => setShowDiseases(!showDiseases)}
          className="w-full flex items-center justify-between px-4 py-3 rounded-xl bg-rose-50 border border-rose-200 hover:bg-rose-100 transition-colors text-sm font-bold text-rose-800">
          🏥 Aplicaciones Potenciales en Neurología Humana
          {showDiseases ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>
        {showDiseases && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-3 overflow-x-auto">
            <table className="w-full text-xs border-collapse">
              <thead>
                <tr className="bg-muted/40">
                  <th className="text-left px-3 py-2 font-bold">Enfermedad</th>
                  <th className="text-left px-3 py-2 font-bold">Mecanismo inspirado en ajolote</th>
                  <th className="text-left px-3 py-2 font-bold">Potencial terapéutico</th>
                </tr>
              </thead>
              <tbody>
                {ENFERMEDADES.map((e, i) => (
                  <tr key={e.enfermedad} className={i % 2 === 0 ? 'bg-white' : 'bg-muted/20'}>
                    <td className="px-3 py-2 font-semibold">{e.enfermedad}</td>
                    <td className="px-3 py-2 text-muted-foreground">{e.mecanismo}</td>
                    <td className="px-3 py-2"><span className={`px-2 py-0.5 rounded-full text-xs font-bold ${e.color}`}>{e.potencial}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>
        )}
      </div>

      {/* Diferencia clave vs mamíferos */}
      <div className="rounded-xl bg-amber-50 border border-amber-200 p-4">
        <p className="text-xs font-bold text-amber-800 mb-2">⚠️ DIFERENCIA FUNDAMENTAL: AJOLOTE vs MAMÍFERO ANTE LESIÓN NEURAL</p>
        <div className="grid sm:grid-cols-2 gap-3 text-xs">
          <div className="bg-red-50 border border-red-200 rounded-lg p-3">
            <p className="font-bold text-red-800 mb-1">🐭 Mamífero (incluyendo humanos)</p>
            <ul className="space-y-1 text-red-700">
              <li>• Astrocitos forman cicatriz glial permanente</li>
              <li>• Axones no regeneran a través de la cicatriz</li>
              <li>• Inflamación crónica daña tejido sano</li>
              <li>• Pérdida funcional permanente</li>
            </ul>
          </div>
          <div className="bg-green-50 border border-green-200 rounded-lg p-3">
            <p className="font-bold text-green-800 mb-1">🫧 Ajolote</p>
            <ul className="space-y-1 text-green-700">
              <li>• Sin cicatriz glial permanente</li>
              <li>• Axones reconectan en semanas</li>
              <li>• Inflamación controlada y transitoria</li>
              <li>• Función motora completamente restaurada</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}