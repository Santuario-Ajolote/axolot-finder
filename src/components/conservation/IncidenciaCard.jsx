import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MapPin, Calendar, AlertTriangle, Layers, Tag, FileText, User, Microscope, Scale, Droplets, BookOpen } from 'lucide-react';

const SEVERITY_CONFIG = {
  critical: { label: { es: 'Crítico', en: 'Critical' }, color: 'bg-red-600', text: 'text-red-700', bg: 'bg-red-50 border-red-300', dot: 'bg-red-600', bar: 'bg-red-600' },
  high:     { label: { es: 'Alto',    en: 'High'     }, color: 'bg-orange-500', text: 'text-orange-700', bg: 'bg-orange-50 border-orange-300', dot: 'bg-orange-500', bar: 'bg-orange-500' },
  moderate: { label: { es: 'Moderado',en: 'Moderate' }, color: 'bg-yellow-500', text: 'text-yellow-700', bg: 'bg-yellow-50 border-yellow-300', dot: 'bg-yellow-500', bar: 'bg-yellow-500' },
  low:      { label: { es: 'Bajo',    en: 'Low'      }, color: 'bg-green-500',  text: 'text-green-700',  bg: 'bg-green-50 border-green-300',   dot: 'bg-green-500', bar: 'bg-green-500' },
};

const STATUS_CONFIG = {
  pending:  { label: { es: 'Pendiente',  en: 'Pending'  }, color: 'bg-yellow-100 text-yellow-800 border-yellow-300' },
  verified: { label: { es: 'Verificado', en: 'Verified' }, color: 'bg-green-100 text-green-800 border-green-300' },
  reported: { label: { es: 'Reportado',  en: 'Reported' }, color: 'bg-blue-100 text-blue-800 border-blue-300' },
};

const TYPE_META = {
  alcantarilla:        { emoji: '🚧', es: 'Alcantarillas y Drenajes', en: 'Sewers & Drains' },
  drenaje:             { emoji: '🚽', es: 'Drenaje', en: 'Sewage' },
  drenaje_domestico:   { emoji: '🏠', es: 'Drenaje doméstico', en: 'Domestic Sewage' },
  drenaje_mixto:       { emoji: '🔀', es: 'Drenaje mixto', en: 'Mixed Drainage' },
  colector_clandestino:{ emoji: '🔴', es: 'Colector clandestino', en: 'Clandestine Collector' },
  colector_regional:   { emoji: '🔴', es: 'Colector regional', en: 'Regional Collector' },
  aguas_negras:        { emoji: '☣️', es: 'Aguas negras', en: 'Black Water' },
  mezcla_agricola_urbana:{ emoji: '🌾', es: 'Mezcla agrícola-urbana', en: 'Agricultural-urban Mix' },
  descarga_restaurante:{ emoji: '🍽️', es: 'Descarga restaurante', en: 'Restaurant Discharge' },
  turismo:             { emoji: '⛵', es: 'Turismo', en: 'Tourism' },
  conexion_irregular:  { emoji: '🔌', es: 'Conexión irregular', en: 'Irregular Connection' },
  pluvial_sanitario:   { emoji: '🌧️', es: 'Pluvial-sanitario', en: 'Storm-sanitary' },
  contaminacion_agua:  { emoji: '☣️', es: 'Contaminación del agua', en: 'Water Contamination' },
  basura:              { emoji: '🗑️', es: 'Basura', en: 'Waste' },
  ruido:               { emoji: '🔊', es: 'Ruido', en: 'Noise' },
  lanchas_motor:       { emoji: '⛵', es: 'Lanchas de motor', en: 'Motorboats' },
  violencia:           { emoji: '⚡', es: 'Violencia', en: 'Violence' },
  tala:                { emoji: '🪚', es: 'Tala', en: 'Logging' },
  invasion_suelo:      { emoji: '🏚️', es: 'Invasión de suelo', en: 'Land Invasion' },
  incendio:            { emoji: '🔥', es: 'Incendio', en: 'Fire' },
  descarga_quimica:    { emoji: '🧪', es: 'Descarga química', en: 'Chemical Discharge' },
  pesca_ilegal:        { emoji: '🎣', es: 'Pesca ilegal', en: 'Illegal Fishing' },
  maltrato_animal:     { emoji: '🐾', es: 'Maltrato animal', en: 'Animal Abuse' },
  noticia_relevante:   { emoji: '📰', es: 'Noticia relevante', en: 'Relevant News' },
  otra:                { emoji: '📋', es: 'Otra incidencia', en: 'Other Incident' },
};

// Información científica y legal contextual según tipo
const SCIENTIFIC_CONTEXT = {
  alcantarilla: {
    es: {
      ecological: 'Las descargas directas de alcantarillas al sistema lacustre aportan coliformes fecales hasta 800 veces por encima del límite legal NOM-001-SEMARNAT-1996. El exceso de nutrientes (nitrógeno y fósforo) provoca eutrofización acelerada, proliferación de lirio acuático y reducción del oxígeno disuelto, causando mortalidad masiva en el hábitat del ajolote silvestre (Ambystoma mexicanum).',
      legal: 'Infracción a LGEEPA Art. 117-122 (descarga en ANP), Ley de Aguas Nacionales Art. 96 (descarga sin concesión CONAGUA) y Código Penal Federal Art. 420 (daño a hábitat de especie protegida). Xochimilco es ANP desde 1992 y Sitio RAMSAR 1363 desde 2004.',
      impact: 'Cada litro de aguas negras sin tratar contiene ~10⁸ coliformes fecales. A escala regional, 1.2–1.8 millones de personas contribuyen ~180–270 millones de litros diarios al sistema. El ajolote silvestre ha disminuido 99.4% desde 1998.'
    },
    en: {
      ecological: 'Direct sewer discharges into the lake system introduce fecal coliforms up to 800 times above the legal limit (NOM-001-SEMARNAT-1996). Excess nutrients (nitrogen and phosphorus) accelerate eutrophication, promote water hyacinth growth, and reduce dissolved oxygen, causing mass mortality in the wild axolotl habitat (Ambystoma mexicanum).',
      legal: 'Violation of LGEEPA Art. 117-122 (discharge in ANP), National Waters Law Art. 96 (discharge without CONAGUA permit) and Federal Penal Code Art. 420 (damage to protected species habitat). Xochimilco has been an ANP since 1992 and RAMSAR Site 1363 since 2004.',
      impact: 'Each liter of untreated sewage contains ~10⁸ fecal coliforms. Regionally, 1.2–1.8 million people contribute ~180–270 million liters daily to the system. The wild axolotl population has declined 99.4% since 1998.'
    }
  },
  contaminacion_agua: {
    es: {
      ecological: 'La contaminación del agua en los canales de Xochimilco destruye la cadena trófica acuática. Metales pesados (plomo, mercurio, arsénico) y microplásticos se bioacumulan en los organismos. La pérdida de macroinvertebrados —base alimentaria del ajolote— genera hambruna silenciosa en la población silvestre.',
      legal: 'Violación de NOM-001-SEMARNAT-1996 (límites máximos permisibles), NOM-002-SEMARNAT-1996 (aguas residuales municipales) y Convenio RAMSAR sobre integridad ecológica de humedales.',
      impact: 'El 70% de los canales monitoreados superan los límites de DBO (demanda biológica de oxígeno), indicando contaminación orgánica severa. El OD (oxígeno disuelto) ha caído a niveles hipóxicos (<2 mg/L) en zonas críticas.'
    },
    en: {
      ecological: 'Water contamination in Xochimilco canals destroys the aquatic food chain. Heavy metals (lead, mercury, arsenic) and microplastics bioaccumulate in organisms. The loss of macroinvertebrates —the axolotl\'s food base— causes silent starvation in the wild population.',
      legal: 'Violation of NOM-001-SEMARNAT-1996 (maximum permissible limits), NOM-002-SEMARNAT-1996 (municipal wastewater) and the RAMSAR Convention on the ecological integrity of wetlands.',
      impact: '70% of monitored canals exceed BOD (biological oxygen demand) limits, indicating severe organic contamination. DO (dissolved oxygen) has dropped to hypoxic levels (<2 mg/L) in critical zones.'
    }
  },
  tala: {
    es: {
      ecological: 'La tala en zonas de humedal elimina la vegetación riparia que estabiliza los bordes de canales, filtra sedimentos y provee hábitat reproductivo para el ajolote. La pérdida de árboles acelera la erosión y el azolvamiento de los canales.',
      legal: 'Infracción a LGEEPA Art. 60 (protección de ecosistemas costeros y lacustres), Ley General de Desarrollo Forestal Sustentable y normativa específica del ANP Xochimilco.',
      impact: 'Los canales que han perdido vegetación riparia presentan tasas de sedimentación 3–5 veces mayores que los canales con vegetación conservada. Esto reduce la profundidad y calidad del hábitat acuático.'
    },
    en: {
      ecological: 'Logging in wetland zones eliminates riparian vegetation that stabilizes canal edges, filters sediments, and provides reproductive habitat for the axolotl. Tree loss accelerates erosion and canal silting.',
      legal: 'Violation of LGEEPA Art. 60 (protection of coastal and lake ecosystems), General Law on Sustainable Forest Development and specific ANP Xochimilco regulations.',
      impact: 'Canals that have lost riparian vegetation show sedimentation rates 3–5 times higher than canals with conserved vegetation. This reduces the depth and quality of aquatic habitat.'
    }
  },
  pesca_ilegal: {
    es: {
      ecological: 'La introducción y pesca de especies invasoras como la carpa y la tilapia es devastadora. Estas especies compiten directamente con el ajolote por alimento, depredan sus larvas y alteran el sustrato del fondo. La carpa (Cyprinus carpio) fue uno de los factores documentados del colapso poblacional.',
      legal: 'Infracción a Ley General de Pesca y Acuacultura Sustentables, NOM-059 (protección de Ambystoma mexicanum), y regulaciones del ANP Xochimilco sobre extracción de recursos naturales.',
      impact: 'Las especies invasoras ya representan más del 90% de la biomasa de peces en los canales de Xochimilco, desplazando casi completamente a la fauna nativa. La densidad de ajolotes silvestres cayó de 6,000/km² en 1998 a ~36/km² en 2014 (UNAM).'
    },
    en: {
      ecological: 'The introduction and fishing of invasive species such as carp and tilapia is devastating. These species directly compete with the axolotl for food, prey on its larvae, and alter the bottom substrate. Carp (Cyprinus carpio) was one of the documented factors in the population collapse.',
      legal: 'Violation of the General Law on Sustainable Fishing and Aquaculture, NOM-059 (protection of Ambystoma mexicanum), and ANP Xochimilco regulations on natural resource extraction.',
      impact: 'Invasive species already represent more than 90% of fish biomass in Xochimilco canals, almost completely displacing native fauna. Wild axolotl density fell from 6,000/km² in 1998 to ~36/km² in 2014 (UNAM).'
    }
  },
  invasion_suelo: {
    es: {
      ecological: 'La invasión y urbanización sobre chinampas y humedales destruye de forma irreversible el sustrato acuático. El relleno de canales con escombros elimina directamente el hábitat. El 70% de las chinampas históricas han sido afectadas. Los suelos lacustres urbanizados se hunden hasta 30 cm/año.',
      legal: 'Violación del Programa de Manejo del ANP Xochimilco, LGEEPA Art. 44 (actividades prohibidas en ANP), Ley de Asentamientos Humanos y normativas de usos de suelo de la CDMX.',
      impact: 'Desde 1970, la mancha urbana ha absorbido más del 60% de la superficie original del sistema lacustre Xochimilco-Chalco-Tláhuac. La pérdida de superficie acuática directamente reduce la capacidad de carga del ecosistema para el ajolote.'
    },
    en: {
      ecological: 'Invasion and urbanization on chinampas and wetlands irreversibly destroys the aquatic substrate. Filling canals with rubble directly eliminates habitat. 70% of historical chinampas have been affected. Urbanized lake soils sink up to 30 cm/year.',
      legal: 'Violation of the ANP Xochimilco Management Program, LGEEPA Art. 44 (prohibited activities in ANP), Human Settlements Law and Mexico City land use regulations.',
      impact: 'Since 1970, urban sprawl has absorbed more than 60% of the original surface area of the Xochimilco-Chalco-Tláhuac lake system. The loss of aquatic surface directly reduces the ecosystem\'s carrying capacity for the axolotl.'
    }
  },
  default: {
    es: {
      ecological: 'Esta incidencia contribuye al deterioro del ecosistema lacustre de Xochimilco, hábitat crítico del ajolote mexicano (Ambystoma mexicanum), especie en peligro crítico según la UICN. El sistema Xochimilco–Tláhuac–Chalco es el único hábitat silvestre remanente de esta especie endémica.',
      legal: 'Las actividades que dañan el ANP Xochimilco están sujetas a sanciones bajo la LGEEPA, la Ley de Aguas Nacionales y el Código Penal Federal Art. 420. Xochimilco es Sitio RAMSAR 1363 y Patrimonio de la Humanidad UNESCO.',
      impact: 'El ajolote silvestre ha experimentado una reducción poblacional del 99.4% desde 1998. Cada incidencia no atendida suma presión acumulada sobre un ecosistema que ya opera en el límite de su capacidad de recuperación.'
    },
    en: {
      ecological: 'This incident contributes to the deterioration of the Xochimilco lake ecosystem, critical habitat of the Mexican axolotl (Ambystoma mexicanum), a critically endangered species according to the IUCN. The Xochimilco–Tláhuac–Chalco system is the only remaining wild habitat of this endemic species.',
      legal: 'Activities that damage the ANP Xochimilco are subject to sanctions under LGEEPA, the National Waters Law and Federal Penal Code Art. 420. Xochimilco is RAMSAR Site 1363 and UNESCO World Heritage Site.',
      impact: 'The wild axolotl has experienced a 99.4% population reduction since 1998. Each unaddressed incident adds cumulative pressure on an ecosystem already operating at the limit of its recovery capacity.'
    }
  }
};

function getScientificContext(types = [], lang = 'es') {
  const primaryType = types[0] || 'otra';
  const baseType = primaryType.includes('alcantarilla') || primaryType.includes('drenaje') || primaryType.includes('aguas_negras') || primaryType.includes('colector')
    ? 'alcantarilla'
    : primaryType.includes('contaminacion') ? 'contaminacion_agua'
    : primaryType.includes('tala') ? 'tala'
    : primaryType.includes('pesca') ? 'pesca_ilegal'
    : primaryType.includes('invasion') ? 'invasion_suelo'
    : 'default';
  return SCIENTIFIC_CONTEXT[baseType]?.[lang] || SCIENTIFIC_CONTEXT.default[lang];
}

function detectLang() {
  const l = navigator.language?.toLowerCase() || 'es';
  return l.startsWith('en') ? 'en' : 'es';
}

export default function IncidenciaCard({ report }) {
  const [open, setOpen] = useState(false);
  const lang = detectLang();

  const severity = SEVERITY_CONFIG[report.severity_level] || SEVERITY_CONFIG.moderate;
  const status = STATUS_CONFIG[report.status] || STATUS_CONFIG.pending;
  const primaryType = (report.contamination_types || [])[0] || 'otra';
  const typeInfo = TYPE_META[primaryType] || TYPE_META.otra;
  const sci = getScientificContext(report.contamination_types, lang);

  const formatDate = (d) => {
    if (!d) return lang === 'en' ? 'No date' : 'Sin fecha';
    return new Date(d).toLocaleDateString(lang === 'en' ? 'en-US' : 'es-MX', { year: 'numeric', month: 'long', day: 'numeric' });
  };

  const labels = {
    description: lang === 'en' ? 'Description' : 'Descripción',
    location: lang === 'en' ? 'Location' : 'Ubicación',
    date: lang === 'en' ? 'Date reported' : 'Fecha del reporte',
    types: lang === 'en' ? 'Contamination types' : 'Tipos de contaminación',
    areas: lang === 'en' ? 'Affected areas' : 'Áreas afectadas',
    source: lang === 'en' ? 'Source' : 'Fuente',
    ecological: lang === 'en' ? 'Ecological Impact' : 'Impacto Ecológico',
    legal: lang === 'en' ? 'Legal Framework' : 'Marco Legal',
    magnitude: lang === 'en' ? 'Scale & Magnitude' : 'Escala y Magnitud',
    evidence: lang === 'en' ? 'Photographic Evidence' : 'Evidencia Fotográfica',
    registered: lang === 'en' ? 'Registered' : 'Registrado',
    detail: lang === 'en' ? 'View detail →' : 'Ver detalle →',
    coordinates: lang === 'en' ? 'Coordinates' : 'Coordenadas',
    close: lang === 'en' ? 'Close' : 'Cerrar',
  };

  return (
    <>
      {/* Banner / Card */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className={`relative rounded-xl border-2 p-4 cursor-pointer hover:shadow-md transition-all group ${severity.bg}`}
        onClick={() => setOpen(true)}
      >
        <div className={`absolute top-3 right-3 w-2.5 h-2.5 rounded-full ${severity.dot}`} />
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-lg bg-white/70 flex items-center justify-center text-xl flex-shrink-0 shadow-sm">
            {typeInfo.emoji}
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-bold text-sm leading-snug line-clamp-2 pr-4">{report.title}</h3>
            <p className="text-xs text-muted-foreground mt-0.5 flex items-center gap-1">
              <MapPin className="w-3 h-3 flex-shrink-0" />
              <span className="truncate">{report.location || (lang === 'en' ? 'Location not specified' : 'Ubicación no especificada')}</span>
            </p>
            <div className="flex flex-wrap gap-1.5 mt-2">
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full text-white ${severity.color}`}>
                {severity.label[lang]}
              </span>
              <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${status.color}`}>
                {status.label[lang]}
              </span>
            </div>
          </div>
        </div>
        <div className="mt-3 pt-3 border-t border-border/30 flex items-center justify-between">
          <span className="text-[10px] text-muted-foreground">{typeInfo[lang] || typeInfo.es}</span>
          <span className="text-[10px] font-semibold text-primary group-hover:underline">{labels.detail}</span>
        </div>
      </motion.div>

      {/* Popup Modal */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
            onClick={() => setOpen(false)}
          >
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />

            <motion.div
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 60 }}
              transition={{ type: 'spring', damping: 28, stiffness: 320 }}
              className="relative bg-white rounded-t-3xl sm:rounded-2xl shadow-2xl w-full sm:max-w-2xl max-h-[92vh] overflow-y-auto"
              onClick={e => e.stopPropagation()}
            >
              {/* Handle bar móvil */}
              <div className="sm:hidden flex justify-center pt-3 pb-1">
                <div className="w-10 h-1 rounded-full bg-gray-300" />
              </div>

              {/* Header */}
              <div className={`sticky top-0 z-10 rounded-t-3xl sm:rounded-t-2xl px-5 py-4 ${severity.bg} border-b border-border/40`}>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3 flex-1 min-w-0">
                    <div className="w-12 h-12 rounded-xl bg-white/80 flex items-center justify-center text-2xl shadow-sm flex-shrink-0">
                      {typeInfo.emoji}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h2 className="font-heading font-bold text-base leading-tight">{report.title}</h2>
                      <div className="flex flex-wrap gap-1.5 mt-1.5">
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full text-white ${severity.color}`}>
                          ● {severity.label[lang]}
                        </span>
                        <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${status.color}`}>
                          {status.label[lang]}
                        </span>
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => setOpen(false)}
                    className="w-8 h-8 rounded-full bg-white/70 hover:bg-white flex items-center justify-center flex-shrink-0 transition-colors mt-0.5"
                    aria-label={labels.close}
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Body */}
              <div className="p-5 space-y-5">

                {/* Descripción */}
                <section>
                  <div className="flex items-center gap-2 mb-2">
                    <FileText className="w-4 h-4 text-muted-foreground" />
                    <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">{labels.description}</span>
                  </div>
                  <p className="text-sm leading-relaxed text-foreground">{report.description || '—'}</p>
                </section>

                {/* Metadatos en grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="rounded-xl bg-muted/40 p-3 border border-border/40">
                    <div className="flex items-center gap-1.5 mb-1">
                      <MapPin className="w-3.5 h-3.5 text-muted-foreground" />
                      <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">{labels.location}</span>
                    </div>
                    <p className="text-xs font-semibold">{report.location || '—'}</p>
                    {report.latitude && report.longitude && (
                      <p className="text-[10px] text-muted-foreground mt-0.5 font-mono">
                        {labels.coordinates}: {report.latitude.toFixed(4)}, {report.longitude.toFixed(4)}
                      </p>
                    )}
                  </div>
                  <div className="rounded-xl bg-muted/40 p-3 border border-border/40">
                    <div className="flex items-center gap-1.5 mb-1">
                      <Calendar className="w-3.5 h-3.5 text-muted-foreground" />
                      <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">{labels.date}</span>
                    </div>
                    <p className="text-xs font-semibold">{formatDate(report.date_reported || report.created_date)}</p>
                  </div>
                </div>

                {/* Tipos de contaminación */}
                {report.contamination_types?.length > 0 && (
                  <section>
                    <div className="flex items-center gap-2 mb-2">
                      <Tag className="w-4 h-4 text-muted-foreground" />
                      <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">{labels.types}</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {report.contamination_types.map((t, i) => {
                        const m = TYPE_META[t] || TYPE_META.otra;
                        return (
                          <span key={i} className="flex items-center gap-1.5 text-xs px-2.5 py-1 bg-red-50 border border-red-200 rounded-full font-semibold text-red-800">
                            {m.emoji} {m[lang] || m.es}
                          </span>
                        );
                      })}
                    </div>
                  </section>
                )}

                {/* Áreas afectadas */}
                {report.affected_areas?.length > 0 && (
                  <section>
                    <div className="flex items-center gap-2 mb-2">
                      <Layers className="w-4 h-4 text-muted-foreground" />
                      <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">{labels.areas}</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {report.affected_areas.map((a, i) => (
                        <span key={i} className="text-xs px-2.5 py-1 bg-orange-50 border border-orange-200 rounded-full font-semibold text-orange-800">
                          📍 {a}
                        </span>
                      ))}
                    </div>
                  </section>
                )}

                {/* Fuente */}
                {report.source && (
                  <section>
                    <div className="flex items-center gap-2 mb-1.5">
                      <User className="w-4 h-4 text-muted-foreground" />
                      <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">{labels.source}</span>
                    </div>
                    <p className="text-xs font-semibold text-foreground/80 bg-muted/30 px-3 py-2 rounded-lg border border-border/30">{report.source}</p>
                  </section>
                )}

                {/* Divider */}
                <div className="border-t border-border/40 pt-1">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-4">
                    {lang === 'en' ? '— Scientific & Legal Context —' : '— Contexto Científico y Legal —'}
                  </p>

                  {/* Impacto ecológico */}
                  <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4 mb-3">
                    <div className="flex items-center gap-2 mb-2">
                      <Microscope className="w-4 h-4 text-emerald-700" />
                      <span className="text-xs font-bold uppercase tracking-wider text-emerald-800">{labels.ecological}</span>
                    </div>
                    <p className="text-xs leading-relaxed text-emerald-900">{sci.ecological}</p>
                  </div>

                  {/* Marco legal */}
                  <div className="rounded-2xl bg-blue-50 border border-blue-200 p-4 mb-3">
                    <div className="flex items-center gap-2 mb-2">
                      <Scale className="w-4 h-4 text-blue-700" />
                      <span className="text-xs font-bold uppercase tracking-wider text-blue-800">{labels.legal}</span>
                    </div>
                    <p className="text-xs leading-relaxed text-blue-900">{sci.legal}</p>
                  </div>

                  {/* Escala y magnitud */}
                  <div className="rounded-2xl bg-red-50 border border-red-200 p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Droplets className="w-4 h-4 text-red-700" />
                      <span className="text-xs font-bold uppercase tracking-wider text-red-800">{labels.magnitude}</span>
                    </div>
                    <p className="text-xs leading-relaxed text-red-900">{sci.impact}</p>
                  </div>
                </div>

                {/* Fotos */}
                {report.media_urls?.length > 0 && (
                  <section>
                    <div className="flex items-center gap-2 mb-2">
                      <BookOpen className="w-4 h-4 text-muted-foreground" />
                      <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">{labels.evidence}</span>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      {report.media_urls.slice(0, 6).map((url, i) => (
                        <img key={i} src={url} alt={`${labels.evidence} ${i + 1}`}
                          className="w-full h-20 object-cover rounded-lg border border-border" />
                      ))}
                    </div>
                  </section>
                )}

                {/* Footer con ID */}
                <div className="rounded-lg bg-muted/30 px-3 py-2 border border-border/30 flex flex-wrap gap-3 justify-between text-[10px] text-muted-foreground font-mono">
                  <span>ID: {report.id}</span>
                  <span>{labels.registered}: {formatDate(report.created_date)}</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}