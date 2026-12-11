import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, ChevronUp, AlertTriangle } from 'lucide-react';
import { useCollapseProgress } from '@/lib/useCollapseProgress';

const AMENAZAS = [
  {
    amenaza: 'Contaminación del agua',
    icono: '🧪',
    nivel: 'CRÍTICO',
    color: 'bg-red-100 border-red-300 text-red-900',
    badgeColor: 'bg-red-600',
    detalle: 'Metales pesados (plomo, cromo, cadmio), coliformes fecales 10,000× por encima del límite permitido, detergentes, agroquímicos de chinampas comerciales. Oxígeno disuelto <4 mg/L — por debajo del mínimo para reproducción del ajolote (>6 mg/L requerido).',
  },
  {
    amenaza: 'Especies invasoras (tilapia y carpa)',
    icono: '🐟',
    nivel: 'CRÍTICO',
    color: 'bg-red-100 border-red-300 text-red-900',
    badgeColor: 'bg-red-600',
    detalle: 'Introducidas en los 70s-80s para acuicultura. Consumen huevos, larvas y crías de ajolote. También compiten directamente por macroinvertebrados (alimento principal). La carpa remueve sedimentos destruyendo vegetación acuática esencial para reproducción. Densidad estimada: 200–800 tilapias/km².',
  },
  {
    amenaza: 'Urbanización y pérdida de hábitat',
    icono: '🏗️',
    nivel: 'ALTO',
    color: 'bg-orange-100 border-orange-300 text-orange-900',
    badgeColor: 'bg-orange-500',
    detalle: 'De ~2,000 ha de chinampas en 1900, solo ~800 ha permanecen activas en 2024. La expansión urbana de la CDMX ha sellado canales, fragmentado el humedal y cortado la conectividad hídrica entre las zonas de Xochimilco y Tláhuac — eliminando corredores genéticos entre poblaciones.',
  },
  {
    amenaza: 'Turismo masivo no regulado',
    icono: '🚤',
    nivel: 'ALTO',
    color: 'bg-orange-100 border-orange-300 text-orange-900',
    badgeColor: 'bg-orange-500',
    detalle: 'Más de 2 millones de visitantes anuales en las trajineras. Motores de gasolina (caso Arca Tierra, ya resuelto legalmente) generaron hidrocarburos directamente en el canal. Ruido, vibraciones y oleaje destruyen huevos y reducen fertilidad. El turismo ocurre en la misma zona donde se documenta el último reducto poblacional.',
  },
  {
    amenaza: 'Sobreextracción histórica',
    icono: '🎣',
    nivel: 'MODERADO',
    color: 'bg-amber-100 border-amber-300 text-amber-900',
    badgeColor: 'bg-amber-500',
    detalle: 'Captura histórica para consumo local (se vende en mercados de Xochimilco hasta los 70s), para exportación científica (miles de ejemplares/año hacia Europa y EE.UU.) y para mascotas. Hoy la captura está prohibida pero el daño poblacional genético persiste.',
  },
  {
    amenaza: 'Cambio climático',
    icono: '🌡️',
    nivel: 'EMERGENTE',
    color: 'bg-yellow-100 border-yellow-300 text-yellow-900',
    badgeColor: 'bg-yellow-500',
    detalle: 'Variaciones en temperatura del agua (+2–3°C proyectados a 2050) afectan ciclos reproductivos y viabilidad de huevos. Sequías extremas reducen el nivel del lago. Eventos de lluvia intensa arrastran contaminantes agrícolas en pulsos que colapsan el oxígeno disuelto temporalmente.',
  },
];

const ESTRATEGIAS = [
  {
    cat: 'Ex situ — Conservación en cautiverio',
    icono: '🏠',
    acciones: [
      'Banco genético con 11 familias silvestres de Xochimilco y Tláhuac (CIMA A.C.)',
      'Colonia de la Universidad de Kentucky: >1,000 ajolotes, 4 líneas genéticas',
      'Programa de criopreservación de esperma y embriones (UNAM, IMP Viena)',
      'Protocolo de reproducción controlada: ~800 individuos en 5 años (CIMA A.C.)',
      'Red internacional de intercambio genético para evitar consanguinidad',
    ],
    color: 'bg-blue-50 border-blue-200',
  },
  {
    cat: 'In situ — Restauración del hábitat',
    icono: '🌿',
    acciones: [
      'Reintroducción de macrófitas nativas: Ceratophyllum, Lemna, Potamogeton',
      'Eliminación manual de especies invasoras en zonas piloto (San Gregorio Atlapulco)',
      'Construcción de "refugios de ajolote": estructuras de PVC sumergidas con vegetación protegida',
      'Recuperación de chinampas tradicionales como buffer ecológico frente a urbanización',
      'Monitoreo con trampas Sherman y ADN ambiental (eDNA) cada 6 meses',
    ],
    color: 'bg-emerald-50 border-emerald-200',
  },
  {
    cat: 'Saneamiento hídrico',
    icono: '💧',
    acciones: [
      'Humedales artificiales (constructed wetlands) con macrófitas filtrantes',
      'Plantas de tratamiento de aguas residuales en afluentes de Xochimilco',
      'Biodigestores para residuos orgánicos de chinampas comerciales',
      'Monitoreo continuo de calidad del agua: O₂, pH, turbidez, coliformes',
      'Biofiltros con Eichhornia crassipes y Typha para remoción de metales pesados',
    ],
    color: 'bg-cyan-50 border-cyan-200',
  },
  {
    cat: 'Marco legal y gobernanza',
    icono: '⚖️',
    acciones: [
      'Área Natural Protegida Federal desde 1992 — pero con bajo nivel de cumplimiento',
      'Declaratoria Patrimonio de la Humanidad UNESCO (1987) — sin mecanismos de enforcement ambiental',
      'Denuncia CIMA A.C. ante PROFEPA por degradación del ANP (2020–2023)',
      'Acción legal exitosa contra Arca Tierra por motores de gasolina en humedal',
      'Propuesta de zona núcleo intangible en San Gregorio Atlapulco',
    ],
    color: 'bg-amber-50 border-amber-200',
  },
  {
    cat: 'Ciencia ciudadana y comunidad',
    icono: '👥',
    acciones: [
      'Red de chinamperos guardianes: >150 familias vinculadas (CIMA A.C.)',
      'Programa de educación ambiental en 20+ escuelas de Xochimilco y Tláhuac',
      'Aplicación AxolotFinder para registro ciudadano de avistamientos',
      'Talleres de permacultura y agricultura regenerativa para chinamperos',
      'Turismo científico responsable con ingresos para conservación local',
    ],
    color: 'bg-violet-50 border-violet-200',
  },
];

const NUMEROS_CRISIS = [
  { val: '6,000', sub: 'ajolotes/km² en 1998', color: 'text-emerald-600' },
  { val: '36', sub: 'ajolotes/km² en 2014', color: 'text-amber-600' },
  { val: '~6', sub: 'ajolotes/km² en 2023 (estimado)', color: 'text-red-600' },
  { val: '99.9%', sub: 'reducción en 25 años', color: 'text-red-700' },
];

export default function ConservacionSection() {
  const { collapseStr } = useCollapseProgress();
  const [openAmenaza, setOpenAmenaza] = useState(null);
  const [showStrategies, setShowStrategies] = useState(false);
  const [showNumbers, setShowNumbers] = useState(true);

  return (
    <div className="space-y-6">
      {/* Alerta crítica */}
      <div className="rounded-xl bg-red-50 border-2 border-red-300 p-4 flex gap-3">
        <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
        <div>
          <p className="font-bold text-red-800 text-sm">ESTADO CRÍTICO — Funcionalmente Extinto en la Mayor Parte de su Rango</p>
          <p className="text-xs text-red-700 mt-1 leading-relaxed">El censo CIMA A.C. 2019–2023 confirmó solo 2 avistamientos en 595 entrevistas en 3 zonas. El Índice de Integridad Biótica del humedal es 6/25. <strong>Progreso del colapso ecológico: {collapseStr}</strong> (desde 2019). La especie está listada como <strong>EN PELIGRO CRÍTICO (CR)</strong> por la IUCN y como <strong>P (Peligro de Extinción)</strong> en la NOM-059-SEMARNAT-2010.</p>
        </div>
      </div>

      {/* Colapso numérico */}
      <div>
        <button onClick={() => setShowNumbers(!showNumbers)}
          className="w-full flex items-center justify-between px-4 py-3 rounded-xl bg-red-50 border border-red-200 hover:bg-red-100 transition-colors text-sm font-bold text-red-800">
          📊 El Colapso en Números — Censos Históricos Comparados
          {showNumbers ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>
        {showNumbers && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-3 space-y-4">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {NUMEROS_CRISIS.map(n => (
                <div key={n.val} className="rounded-xl border bg-white p-3 text-center">
                  <p className={`font-heading font-bold text-2xl ${n.color}`}>{n.val}</p>
                  <p className="text-xs text-muted-foreground mt-1">{n.sub}</p>
                </div>
              ))}
            </div>
            <div className="rounded-lg bg-muted/30 border p-4 text-sm space-y-2">
              <p className="font-semibold text-sm">Fuentes de los censos históricos:</p>
              <ul className="space-y-1 text-xs text-muted-foreground">
                <li>• <strong>1998:</strong> Griffiths et al. — estudio de línea base publicado en Biological Conservation</li>
                <li>• <strong>2004:</strong> Contreras et al. (UNAM) — primer censo sistemático post-urbanización</li>
                <li>• <strong>2014:</strong> Kümp et al. — publicado en PLOS ONE — reducción confirmada del 99.4%</li>
                <li>• <strong>2019–2023:</strong> CIMA A.C. — censo multizonal con entrevistas y monitoreo eDNA</li>
              </ul>
            </div>
          </motion.div>
        )}
      </div>

      {/* Amenazas */}
      <div className="space-y-2">
        <h3 className="font-heading font-bold text-sm text-foreground px-1">⚠️ Amenazas Identificadas — Análisis por Categoría</h3>
        {AMENAZAS.map((a) => (
          <div key={a.amenaza} className={`rounded-xl border overflow-hidden ${a.color}`}>
            <button
              onClick={() => setOpenAmenaza(openAmenaza === a.amenaza ? null : a.amenaza)}
              className="w-full flex items-center justify-between px-4 py-3 text-left hover:opacity-80 transition-opacity"
            >
              <div className="flex items-center gap-2">
                <span>{a.icono}</span>
                <span className="font-semibold text-sm">{a.amenaza}</span>
                <span className={`text-xs px-2 py-0.5 rounded-full text-white font-bold ${a.badgeColor}`}>{a.nivel}</span>
              </div>
              {openAmenaza === a.amenaza ? <ChevronUp className="w-4 h-4 flex-shrink-0" /> : <ChevronDown className="w-4 h-4 flex-shrink-0" />}
            </button>
            {openAmenaza === a.amenaza && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="px-4 pb-4">
                <p className="text-xs leading-relaxed border-t border-current/10 pt-3">{a.detalle}</p>
              </motion.div>
            )}
          </div>
        ))}
      </div>

      {/* Estrategias de conservación */}
      <div>
        <button onClick={() => setShowStrategies(!showStrategies)}
          className="w-full flex items-center justify-between px-4 py-3 rounded-xl bg-emerald-50 border border-emerald-200 hover:bg-emerald-100 transition-colors text-sm font-bold text-emerald-800">
          🌱 Estrategias de Conservación Activas
          {showStrategies ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>
        {showStrategies && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-3 space-y-3">
            {ESTRATEGIAS.map(e => (
              <div key={e.cat} className={`rounded-xl border p-4 ${e.color}`}>
                <p className="font-heading font-bold text-sm mb-2 flex items-center gap-2">
                  <span>{e.icono}</span> {e.cat}
                </p>
                <ul className="space-y-1">
                  {e.acciones.map((acc, i) => (
                    <li key={i} className="text-xs flex gap-1.5 leading-relaxed text-muted-foreground">
                      <span className="text-primary mt-0.5 flex-shrink-0">•</span> {acc}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </motion.div>
        )}
      </div>

      {/* Llamada a la acción */}
      <div className="rounded-xl bg-primary/5 border border-primary/20 p-5 text-center space-y-3">
        <p className="font-heading font-bold text-lg">"No podemos salvar al ajolote si primero no salvamos el humedal."</p>
        <p className="text-xs text-muted-foreground">— CIMA A.C. · Santuario Ajolote, Xochimilco</p>
        <p className="text-sm text-foreground leading-relaxed">El ajolote es la especie clave (<em>keystone species</em>) del humedal de Xochimilco. Su desaparición indica el colapso funcional de un ecosistema que provee servicios ambientales críticos: captación de agua para 9 millones de personas, regulación climática, biodiversidad única y patrimonio cultural de la humanidad.</p>
      </div>
    </div>
  );
}