import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, TrendingDown, Dna, Droplets, Fish, FlaskConical, Info, Database } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';
import { useCollapseProgress } from '@/lib/useCollapseProgress';

// ─── Datos fijos del censo CIMA A.C. 2019-2023 ───────────────────────────────
const CIMA_CENSUS = {
  iib: 6,           // IIB total (sobre 25)
  iibMax: 25,
  sightings: 2,     // avistamientos confirmados en 5 años
  zones_with_sightings: 1,
  zones_total: 3,
  period_years: 5,
};

// ─── Datos del censo 2024-2025 con eDNA (UNAM) ────────────────────────────────
const EDNA_CENSUS_2025 = {
  traditional_capture: 0,      // captura directa: 0 ejemplares
  edna_detected: true,         // ADN ambiental: presente en múltiples puntos
  edna_zones_positive: 3,      // puntos positivos del humedal
  edna_zones_total: 6,         // total de puntos monitoreados
  edna_success_rate: 50,       // % de puntos positivos
  refuges_with_edna: 'chinampas restauradas y zonas menos perturbadas',
  implication: 'supervivencia en poblaciones microscópicas, restauración funciona',
};

const EXTINCTION_DATE = new Date('2027-11-01');

// Calcula IRBA dinámicamente con datos de la BD
function calcIRBA(dbSightings) {
  const wildSightings = dbSightings.filter(s =>
    s.habitat_type !== 'captive' && s.habitat_type !== 'laboratory'
  );
  const verifiedWild = wildSightings.filter(s => s.status === 'verified');
  const totalSpecimens = dbSightings.reduce((sum, s) => sum + (s.specimen_count || 1), 0);
  const wildSpecimens = wildSightings.reduce((sum, s) => sum + (s.specimen_count || 1), 0);

  // P: población relativa (censo CIMA base + señal de BD)
  // MVP mínimo = 50, óptimo = 500
  const cimaSightings = CIMA_CENSUS.sightings;
  const totalWild = cimaSightings + verifiedWild.length;
  const P = Math.min(1, totalWild / 50); // fracción del MVP mínimo

  // H: calidad del hábitat (IIB normalizado) + ligero bonus si hay avistamientos en humedal
  const wetlandSightings = wildSightings.filter(s => s.habitat_type === 'wetland').length;
  const H = (CIMA_CENSUS.iib / CIMA_CENSUS.iibMax) + (wetlandSightings * 0.01);

  // G: diversidad genética (base fija: <30 fundadores, pero bonus si hay morfos distintos)
  const uniqueMorphs = new Set(dbSightings.map(s => s.color_morph).filter(Boolean)).size;
  const G = 0.22 + Math.min(0.08, uniqueMorphs * 0.015);

  // C: contaminación (fija, basada en censo)
  const C = 8.5;

  // I: especies invasoras (fija)
  const I = 4.2;

  const raw = (P * H * G) / (C + I);
  return {
    score: Math.min(100, Math.max(0, raw * 1000)),
    P, H, G, C, I,
    wildSightings: wildSightings.length,
    verifiedWild: verifiedWild.length,
    totalSpecimens,
    wildSpecimens,
    uniqueMorphs,
  };
}

// P(t) = A·e^(-kt) — supervivencia actual
function survivalProbability(irbaScore) {
  const A = 6 + (irbaScore * 0.1); // leve mejora si IRBA sube
  const k = 0.6;
  return Math.max(0, A * Math.exp(-k * 0));
}

function getTimeRemaining() {
  const now = new Date();
  const diff = EXTINCTION_DATE - now;
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0, total: 0 };
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
    minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
    seconds: Math.floor((diff % (1000 * 60)) / 1000),
    total: diff,
  };
}

function getCollapseProgress() {
  const start = new Date('2019-01-01').getTime();
  const end = EXTINCTION_DATE.getTime();
  const now = Date.now();
  return Math.min(100, Math.max(0, ((now - start) / (end - start)) * 100));
}

const statusColors = {
  critical: { bg: 'bg-red-50', border: 'border-red-200', text: 'text-red-700', dot: 'bg-red-500', badge: 'bg-red-100 text-red-800' },
  danger:   { bg: 'bg-orange-50', border: 'border-orange-200', text: 'text-orange-700', dot: 'bg-orange-400', badge: 'bg-orange-100 text-orange-800' },
  hope:     { bg: 'bg-emerald-50', border: 'border-emerald-200', text: 'text-emerald-700', dot: 'bg-emerald-500', badge: 'bg-emerald-100 text-emerald-800' },
};

function DigitBlock({ value, label }) {
  const str = String(value).padStart(2, '0');
  return (
    <div className="flex flex-col items-center">
      <div className="flex gap-1">
        {str.split('').map((d, i) => (
          <div key={i} className="w-10 h-12 sm:w-14 sm:h-16 bg-gray-900 rounded-lg flex items-center justify-center shadow-lg border border-gray-700">
            <span className="font-mono font-bold text-xl sm:text-3xl text-red-400">{d}</span>
          </div>
        ))}
      </div>
      <span className="text-xs text-gray-400 mt-1.5 uppercase tracking-wider">{label}</span>
    </div>
  );
}

export default function ExtinctionClock() {
  const [time, setTime] = useState(getTimeRemaining());
  const [openVar, setOpenVar] = useState(null);

  useEffect(() => {
    const t = setInterval(() => setTime(getTimeRemaining()), 1000);
    return () => clearInterval(t);
  }, []);

  const { data: rawSightings = [] } = useQuery({
    queryKey: ['extinction-sightings'],
    queryFn: () => base44.entities.Sighting.list('-date_observed', 100),
  });

  const sightings = rawSightings.map(s => s.data || s);

  const { collapseStr, collapse: collapseRaw } = useCollapseProgress();
  const irbaData = calcIRBA(sightings);
  const irba = irbaData.score.toFixed(2);
  const survival = survivalProbability(irbaData.score).toFixed(1);
  const collapse = collapseRaw.toFixed(1);
  const isExtinct = time.total <= 0;

  const wildTotal = irbaData.wildSightings;
  const captiveSightings = sightings.filter(s => s.habitat_type === 'captive' || s.habitat_type === 'laboratory');
  const captiveTotal = captiveSightings.length;
  const captiveSpecimens = captiveSightings.reduce((sum, s) => sum + (s.specimen_count || 1), 0);

  const VARIABLES = [
    {
      icon: Fish,
      label: 'Población silvestre combinada',
      value: `${CIMA_CENSUS.sightings + irbaData.verifiedWild} avistamientos`,
      subvalue: `${irbaData.verifiedWild} verificados en BD + ${CIMA_CENSUS.sightings} censo CIMA 2019-2023`,
      status: 'critical',
      detail: `Censo CIMA A.C. 2019-2023: solo 2 avistamientos confirmados en 5 años (de 595 entrevistas). 
BD AxolotFinder: ${wildTotal} avistamientos silvestres registrados, ${irbaData.verifiedWild} verificados, ${irbaData.wildSpecimens} ejemplares. 
Umbral MVP mínimo: 50 individuos · Óptimo: 500+`,
    },
    {
      icon: TrendingDown,
      label: 'Índice IIB (Integridad Biótica)',
      value: `${CIMA_CENSUS.iib} / ${CIMA_CENSUS.iibMax}`,
      subvalue: 'Baja integridad — Ecosistema gravemente alterado',
      status: 'critical',
      detail: 'Censo CIMA A.C. 2019-2023: IIB = 6/25. Zonas sin avistamientos: 2 de 3. San Gregorio Atlapulco fue la única zona con presencia confirmada. Escala: 0-5 Pobre · 6-10 Baja · 11-15 Moderada.',
    },
    {
      icon: Dna,
      label: 'Diversidad genética',
      value: `${irbaData.uniqueMorphs} morfos en BD`,
      subvalue: '<30 fundadores históricos · >90% material compartido',
      status: 'critical',
      detail: `BD AxolotFinder registra ${irbaData.uniqueMorphs} morfos distintos en los avistamientos. A nivel histórico, las líneas mundiales de laboratorio provienen de <30 ejemplares del siglo XX, con endogamia severa documentada. Regla genética: 50 ind. mínimo / 500 ind. viable.`,
    },
    {
      icon: Droplets,
      label: 'Calidad del hábitat',
      value: `${(CIMA_CENSUS.iib / CIMA_CENSUS.iibMax * 100).toFixed(0)}% funcional`,
      subvalue: 'Canales de Xochimilco degradados',
      status: 'danger',
      detail: 'Contaminación severa, aguas residuales, pérdida de chinampas y presencia de especies invasoras (tilapia, carpa). IIB de 6/25 refleja ecosistema gravemente alterado.',
    },
    {
      icon: Database,
      label: 'Registros AxolotFinder',
      value: `${sightings.length} totales`,
      subvalue: `${wildTotal} silvestres · ${captiveTotal} cautiverio`,
      status: sightings.length > 5 ? 'hope' : 'danger',
      detail: `La plataforma AxolotFinder tiene ${sightings.length} avistamientos registrados. De estos, ${wildTotal} son en hábitat silvestre (canal, humedal, río) y ${captiveTotal} en cautiverio. Ejemplares totales reportados: ${irbaData.totalSpecimens}.`,
    },
    {
      icon: FlaskConical,
      label: 'Familias en conservación — CIMA A.C.',
      value: '11 familias',
      subvalue: '~800 ajolotes reproducidos · Santuario Ajolote',
      status: 'hope',
      detail: 'CIMA A.C. ha rescatado 11 familias genéticas históricas de Xochimilco y Tláhuac, con ~800 ejemplares reproducidos en 5 años. Estos datos representan la señal de esperanza más importante para la especie.',
    },
    {
      icon: Database,
      label: 'Censo 2024–2025: Captura tradicional (UNAM)',
      value: `${EDNA_CENSUS_2025.traditional_capture} ejemplares`,
      subvalue: 'Redes y trampas no detectaron ejemplares',
      status: 'critical',
      detail: `Censo 2024–2025 de la UNAM mediante métodos tradicionales (redes, trampas) no registró ejemplares en las zonas monitoreadas. Representa la línea de detección más pesimista de la supervivencia silvestre actual.`,
    },
    {
      icon: Fish,
      label: 'Población en Cautiverio Institucional',
      value: `${captiveSpecimens} ejemplares`,
      subvalue: `${captiveTotal} registros · Zoos, acuarios y laboratorios`,
      status: 'hope',
      detail: `AxolotFinder registra ${captiveSpecimens} ejemplares en ${captiveTotal} registros institucionales de cautiverio y laboratorio. Incluye: Zoológico Los Coyotes (~32 ej.), Zoológico Chapultepec, Acuario Inbursa, UNAM Lab. Zambrano, IPN/CINVESTAV y otros. Estos ejemplares NO cuentan para el IRBA silvestre, pero sus morfos distintos (${irbaData.uniqueMorphs} morfos) sí mejoran el índice G de diversidad genética. La conservación ex situ es red de seguridad crítica ante la extinción silvestre.`,
    },
    {
      icon: FlaskConical,
      label: 'Censo 2024–2025: ADN ambiental (eDNA)',
      value: `${EDNA_CENSUS_2025.edna_success_rate}% positivos`,
      subvalue: `${EDNA_CENSUS_2025.edna_zones_positive} de ${EDNA_CENSUS_2025.edna_zones_total} zonas · Presencia confirmada`,
      status: 'hope',
      detail: `El análisis de ADN ambiental (eDNA) de agua en ${EDNA_CENSUS_2025.edna_zones_positive} puntos del humedal confirmó presencia de ajolote, a pesar de captura cero. Indica supervivencia en poblaciones extremadamente pequeñas, refugiados principalmente en ${EDNA_CENSUS_2025.refuges_with_edna}. HALLAZGO CLAVE: la restauración de hábitat muestra funcionar — zonas con mejor calidad de agua tenían eDNA más frecuente. El ajolote NO está ecológicamente desaparecido aún.`,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 rounded-xl bg-destructive/10 flex items-center justify-center flex-shrink-0 mt-0.5">
          <AlertTriangle className="w-5 h-5 text-destructive" />
        </div>
        <div>
          <h2 className="font-heading text-2xl font-bold text-destructive">Contador de Extinción Silvestre</h2>
          <p className="text-sm text-muted-foreground mt-0.5">
            CIMA A.C. 2019–2023 (2 avistamientos) + UNAM 2024–2025 (eDNA positivo) + datos en tiempo real de AxolotFinder · IIB = 6/25 · Modelo PVA + IRBA
          </p>
        </div>
      </div>

      {/* Clock */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-2xl bg-gray-950 border border-gray-800 p-6 sm:p-8 text-center shadow-2xl"
      >
        <p className="text-gray-400 text-xs uppercase tracking-widest mb-1">Tiempo estimado hasta extinción local en hábitat silvestre</p>
        <p className="text-gray-300 text-sm font-medium mb-5">Ambystoma mexicanum · Xochimilco · Fecha límite estimada: Noviembre 2026</p>

        {isExtinct ? (
          <p className="text-red-400 font-heading text-3xl font-bold">⚠ Tiempo agotado</p>
        ) : (
          <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
            <DigitBlock value={time.days} label="días" />
            <div className="text-red-400 font-mono text-3xl sm:text-4xl self-center pb-5 font-bold">:</div>
            <DigitBlock value={time.hours} label="horas" />
            <div className="text-red-400 font-mono text-3xl sm:text-4xl self-center pb-5 font-bold">:</div>
            <DigitBlock value={time.minutes} label="minutos" />
            <div className="text-red-400 font-mono text-3xl sm:text-4xl self-center pb-5 font-bold">:</div>
            <DigitBlock value={time.seconds} label="segundos" />
          </div>
        )}

        {/* DB live indicator */}
        <div className="flex items-center justify-center gap-2 mt-4">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-emerald-400 text-xs font-medium">
            Conectado a BD — {sightings.length} registros · {wildTotal} silvestres · {captiveSpecimens} en cautiverio institucional
          </span>
        </div>

        <p className="text-gray-500 text-xs mt-3 max-w-lg mx-auto leading-relaxed">
          Este contador integra tres censos: CIMA A.C. 2019–2023 (2 avistamientos confirmados), UNAM 2024–2025 (eDNA presente en 50% de puntos monitoreados), y avistamientos en AxolotFinder en tiempo real.
          No es predicción absoluta — la restauración ecológica y conservación activa pueden cambiar este resultado.
        </p>
      </motion.div>

      {/* IRBA + métricas */}
      <div className="grid sm:grid-cols-3 gap-4">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="rounded-2xl bg-red-950/40 border border-red-900/50 p-5 text-center">
          <p className="text-red-300 text-xs uppercase tracking-widest mb-1">IRBA Score</p>
          <p className="font-mono font-bold text-4xl text-red-400">{irba}</p>
          <p className="text-red-300/70 text-xs mt-1">/ 100 — Zona crítica de colapso</p>
          <p className="text-red-200/50 text-xs mt-2">Índice de Resiliencia Biológica</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
          className="rounded-2xl bg-orange-950/40 border border-orange-900/50 p-5 text-center">
          <p className="text-orange-300 text-xs uppercase tracking-widest mb-1">Probabilidad de Supervivencia</p>
          <p className="font-mono font-bold text-4xl text-orange-400">{survival}%</p>
          <p className="text-orange-300/70 text-xs mt-1">En hábitat silvestre actual</p>
          <p className="text-orange-200/50 text-xs mt-2">Modelo P(t) = A·e^(−0.6t)</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="rounded-2xl bg-yellow-950/40 border border-yellow-900/50 p-5 text-center">
          <p className="text-yellow-300 text-xs uppercase tracking-widest mb-1">Progreso del Colapso</p>
          <p className="font-mono font-bold text-4xl text-yellow-400">{collapse}%</p>
          <p className="text-yellow-300/70 text-xs mt-1">Desde inicio crisis (2019)</p>
          <div className="mt-3 bg-yellow-900/30 rounded-full h-2 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${collapse}%` }}
              transition={{ duration: 1.5, ease: 'easeOut' }}
              className="h-full bg-gradient-to-r from-yellow-500 to-red-500 rounded-full"
            />
          </div>
        </motion.div>
      </div>

      {/* Variables interactivas */}
      <div>
        <h3 className="font-heading text-lg font-semibold mb-3 flex items-center gap-2">
          <Info className="w-4 h-4 text-muted-foreground" />
          Variables del Índice IRBA — toca para más detalle
        </h3>
        <div className="space-y-2">
          {VARIABLES.map((v, i) => {
            const c = statusColors[v.status];
            const isOpen = openVar === i;
            return (
              <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}>
                <button
                  onClick={() => setOpenVar(isOpen ? null : i)}
                  className={`w-full text-left rounded-xl border ${c.bg} ${c.border} px-4 py-3 transition-all hover:shadow-sm`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className={`w-2 h-2 rounded-full ${c.dot} flex-shrink-0`} />
                      <v.icon className={`w-4 h-4 ${c.text} flex-shrink-0`} />
                      <div className="text-left">
                        <p className={`text-sm font-medium ${c.text}`}>{v.label}</p>
                        <p className="text-xs text-muted-foreground">{v.subvalue}</p>
                      </div>
                    </div>
                    <span className={`text-xs font-bold px-2.5 py-1 rounded-full flex-shrink-0 ${c.badge}`}>
                      {v.value}
                    </span>
                  </div>
                  {isOpen && (
                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className={`text-xs mt-3 leading-relaxed whitespace-pre-line ${c.text} border-t ${c.border} pt-3`}
                    >
                      {v.detail}
                    </motion.p>
                  )}
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Nota metodológica */}
      <div className="rounded-xl bg-muted/50 border border-border/50 p-4">
        <p className="text-xs text-muted-foreground leading-relaxed">
          <strong className="text-foreground">Metodología:</strong> El contador integra: (1) Modelo PVA — P(t) = A·e^(−λt) · (2) Censo CIMA A.C. 2019–2023 — IIB 6/25, 2 avistamientos confirmados · (3) Censo UNAM 2024–2025 — eDNA presente en 50% de puntos monitoreados, captura cero · (4) Regla genética 50/500 · (5) IRBA calculado como (P × H × G) / (C + I), donde P y G se actualizan dinámicamente con AxolotFinder. 
          La fecha de extinción local estimada (julio 2026) representa convergencia a cero bajo condiciones actuales sin intervención.
          <strong className="text-foreground"> El hallazgo del eDNA demuestra que la restauración ecológica es viable — la supervivencia es posible con acción inmediata.</strong>
        </p>
      </div>
    </div>
  );
}