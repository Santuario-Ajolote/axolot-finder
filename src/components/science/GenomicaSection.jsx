import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Badge } from '@/components/ui/badge';
import { Dna, ChevronDown, ChevronUp } from 'lucide-react';

const GENES = [
  { name: 'Wnt / β-catenina', role: 'Proliferación del blastema, patrón proximal-distal', color: 'bg-blue-100 text-blue-800' },
  { name: 'FGF / FGFR', role: 'Mantenimiento del blastema, señalización AEC→mesénquima', color: 'bg-emerald-100 text-emerald-800' },
  { name: 'BMP / TGF-β', role: 'Osificación, diferenciación condral, control de cicatrización', color: 'bg-violet-100 text-violet-800' },
  { name: 'Sox2 / Pax7', role: 'Células madre musculares, regeneración de tejido nervioso', color: 'bg-amber-100 text-amber-800' },
  { name: 'YAP / Hippo', role: 'Control de tamaño tisular, supresión tumoral durante proliferación', color: 'bg-rose-100 text-rose-800' },
  { name: 'Notch / Delta', role: 'Diferenciación celular, mantenimiento de progenitores', color: 'bg-cyan-100 text-cyan-800' },
  { name: 'Shh (Sonic Hedgehog)', role: 'Patronización eje antero-posterior, morfogénesis dedos', color: 'bg-orange-100 text-orange-800' },
  { name: 'PRRX1 / HAND2', role: 'Identidad posicional de células mesenquimales del blastema', color: 'bg-pink-100 text-pink-800' },
];

const CRISPR_APPS = [
  { emoji: '🧬', title: 'Knockout génico preciso', desc: 'Eliminación de genes individuales para mapear función regenerativa in vivo' },
  { emoji: '🟢', title: 'Proteínas fluorescentes (GFP)', desc: 'Marcado de linajes celulares para observar regeneración en tiempo real' },
  { emoji: '✏️', title: 'Base editing', desc: 'Corrección de mutaciones puntuales sin cortar doble cadena de ADN' },
  { emoji: '📊', title: 'CRISPRi / CRISPRa', desc: 'Activación o represión génica sin alterar la secuencia de ADN permanentemente' },
  { emoji: '🗺️', title: 'Spatial transcriptomics', desc: 'Mapeo de expresión génica con resolución espacial en el tejido regenerante' },
  { emoji: '🔬', title: 'Single-cell RNA-seq', desc: 'Identificación de subpoblaciones celulares raras durante cada etapa del blastema' },
];

const EPIGENETIC_ITEMS = [
  { title: 'Metilación del ADN (5mC)', desc: 'Silenciamiento reversible de genes durante diferenciación — se "borra" localmente durante desdiferenciación del blastema', icon: '🔒' },
  { title: 'Histonas H3K27me3 / H3K4me3', desc: 'Marcas de cromatina que regulan accesibilidad de genes regenerativos — cambian dinámicamente en horas post-amputación', icon: '🎯' },
  { title: 'ARN no codificantes (lncRNA)', desc: 'Moléculas reguladoras largas que coordinan la expresión de miles de genes simultáneamente durante regeneración', icon: '🔗' },
  { title: 'microRNA (miRNA)', desc: 'miR-21, miR-210 y miR-133 modulan inflamación, proliferación y diferenciación del blastema', icon: '⚡' },
  { title: 'Remodelado de cromatina (SWI/SNF)', desc: 'Complejos proteicos que abren o cierran regiones del genoma para acceso de factores de transcripción', icon: '🔑' },
];

export default function GenomicaSection() {
  const [showGenes, setShowGenes] = useState(true);
  const [showCrispr, setShowCrispr] = useState(false);
  const [showEpigen, setShowEpigen] = useState(false);

  return (
    <div className="space-y-6">
      {/* Hero stat cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { val: '32 Gb', label: 'Tamaño del genoma', sub: '10× mayor que el humano', color: 'bg-blue-50 border-blue-200 text-blue-900' },
          { val: '~23,000', label: 'Genes codificantes', sub: 'Similar a humanos', color: 'bg-emerald-50 border-emerald-200 text-emerald-900' },
          { val: '~65%', label: 'Elementos repetitivos', sub: 'Transposones y retrotransposones', color: 'bg-violet-50 border-violet-200 text-violet-900' },
          { val: '2018', label: 'Ensamblaje completo', sub: 'Nowoshilow et al. — Nature', color: 'bg-amber-50 border-amber-200 text-amber-900' },
        ].map(c => (
          <div key={c.val} className={`rounded-xl border p-3 ${c.color}`}>
            <p className="font-heading font-bold text-xl">{c.val}</p>
            <p className="text-xs font-semibold mt-0.5">{c.label}</p>
            <p className="text-xs opacity-70 mt-0.5">{c.sub}</p>
          </div>
        ))}
      </div>

      {/* Intro text */}
      <div className="space-y-3 text-sm leading-7">
        <p>El genoma de <em>Ambystoma mexicanum</em> es uno de los más grandes y complejos jamás secuenciados en vertebrados. Con <strong>~32 gigabases</strong>, supera al genoma humano en un factor de 10. Este tamaño colosal no implica mayor número de genes codificantes — ambas especies tienen alrededor de 23,000 — sino una expansión masiva de <strong>intrones gigantes, elementos transponibles y secuencias regulatorias no codificantes</strong> que dotan al ajolote de una plasticidad epigenómica sin paralelo.</p>
        <p>El ensamblaje completo fue publicado por Nowoshilow et al. en <em>Nature</em> (2018) usando la plataforma MARVEL (Multiple Alignment using Reference Virtual Evolutionary Lines), un algoritmo diseñado específicamente para este genoma dado que los métodos estándar colapsaban ante su complejidad. Esta hazaña técnica abrió la era moderna de la investigación genómica en salamandras.</p>
      </div>

      {/* Paradoja del tamaño */}
      <div className="rounded-xl bg-blue-50 border border-blue-200 p-4">
        <p className="text-xs font-bold text-blue-800 mb-1">🧩 PARADOJA DEL TAMAÑO GENÓMICO (C-value paradox)</p>
        <p className="text-sm text-blue-900 leading-relaxed">El tamaño del genoma no correlaciona con complejidad biológica. El trigo hexaploide tiene ~17 Gb, el maíz ~2.4 Gb, el ajolote ~32 Gb y el humano ~3.2 Gb. En el ajolote, el tamaño extra proviene principalmente de <strong>intrones que pueden superar 1 Mb</strong> en genes clave como DNMT3 — lo que impone restricciones evolutivas únicas sobre la velocidad de transcripción y procesamiento del ARN.</p>
      </div>

      {/* Genes clave */}
      <div>
        <button onClick={() => setShowGenes(!showGenes)}
          className="w-full flex items-center justify-between px-4 py-3 rounded-xl bg-primary/5 border border-primary/20 hover:bg-primary/10 transition-colors text-sm font-bold text-primary">
          🧬 Genes Clave en la Biología Regenerativa del Ajolote
          {showGenes ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>
        {showGenes && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-3 grid sm:grid-cols-2 gap-2">
            {GENES.map(g => (
              <div key={g.name} className={`rounded-lg border px-3 py-2.5 ${g.color}`}>
                <p className="font-heading font-bold text-xs">{g.name}</p>
                <p className="text-xs mt-0.5 opacity-80">{g.role}</p>
              </div>
            ))}
          </motion.div>
        )}
      </div>

      {/* CRISPR */}
      <div>
        <button onClick={() => setShowCrispr(!showCrispr)}
          className="w-full flex items-center justify-between px-4 py-3 rounded-xl bg-violet-50 border border-violet-200 hover:bg-violet-100 transition-colors text-sm font-bold text-violet-800">
          ✂️ CRISPR-Cas9 en el Ajolote — Revolución Experimental
          {showCrispr ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>
        {showCrispr && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-3 space-y-3">
            <p className="text-sm leading-relaxed px-1">TU Dresden, Max Planck Institute y Vienna Biocenter publicaron en 2018 (<em>Nature Protocols</em>) los primeros protocolos funcionales de edición CRISPR en ajolote. La implementación requirió adaptar los métodos de inyección en oocitos y desarrollar sistemas de selección específicos para este genoma gigante.</p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2">
              {CRISPR_APPS.map(a => (
                <div key={a.title} className="rounded-lg border border-violet-200 bg-white p-3">
                  <p className="text-base mb-1">{a.emoji}</p>
                  <p className="font-semibold text-xs text-violet-900">{a.title}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{a.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </div>

      {/* Epigenética */}
      <div>
        <button onClick={() => setShowEpigen(!showEpigen)}
          className="w-full flex items-center justify-between px-4 py-3 rounded-xl bg-emerald-50 border border-emerald-200 hover:bg-emerald-100 transition-colors text-sm font-bold text-emerald-800">
          🔬 Epigenómica — El Código Encima del Código
          {showEpigen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>
        {showEpigen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-3 space-y-2">
            <p className="text-sm leading-relaxed px-1">La regulación epigenética es el mecanismo central que explica por qué células adultas del ajolote pueden "olvidar" su identidad diferenciada y volver a un estado proliferativo durante la regeneración — sin convertirse en células cancerosas.</p>
            {EPIGENETIC_ITEMS.map(e => (
              <div key={e.title} className="flex gap-3 rounded-lg border border-emerald-200 bg-white p-3">
                <span className="text-lg flex-shrink-0">{e.icon}</span>
                <div>
                  <p className="font-semibold text-xs text-emerald-900">{e.title}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{e.desc}</p>
                </div>
              </div>
            ))}
          </motion.div>
        )}
      </div>

      {/* Implicación humana */}
      <div className="rounded-xl bg-amber-50 border border-amber-200 p-4">
        <p className="text-xs font-bold text-amber-800 mb-2">💡 IMPLICACIÓN PARA MEDICINA HUMANA</p>
        <p className="text-sm text-amber-900 leading-relaxed">Los humanos conservamos ~85% de los genes presentes en el ajolote. La diferencia no está en los genes, sino en <strong>cómo se regulan</strong>. Estudiar el epigenoma regenerativo del ajolote podría revelar "interruptores moleculares" latentes en células humanas que, si se activaran correctamente, permitirían inducir regeneración parcial en tejidos lesionados sin riesgo tumoral.</p>
      </div>
    </div>
  );
}