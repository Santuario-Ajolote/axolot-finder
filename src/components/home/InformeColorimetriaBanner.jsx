import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FlaskConical, ArrowRight, Calendar, MapPin, FileText, Microscope, TrendingDown, Droplets, Beaker, Leaf } from 'lucide-react';

export default function InformeColorimetriaBanner() {
  return (
    <section className="py-3 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-900 via-teal-800 to-cyan-900 shadow-xl ring-1 ring-yellow-400/30"
        >
          {/* Patrón científico de fondo */}
          <div className="absolute inset-0 opacity-[0.07]">
            <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="grid-informe" width="24" height="24" patternUnits="userSpaceOnUse">
                  <path d="M 24 0 L 0 0 0 24" fill="none" stroke="white" strokeWidth="0.5" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid-informe)" />
            </svg>
          </div>
          <div className="absolute top-0 right-0 w-48 h-48 bg-yellow-400/20 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-56 h-56 bg-cyan-400/10 rounded-full blur-3xl" />
          <div className="absolute top-1/2 right-1/4 w-32 h-32 bg-yellow-400/15 rounded-full blur-3xl" />
          <div className="absolute bottom-1/3 right-0 w-40 h-40 bg-red-500/12 rounded-full blur-3xl" />

          <div className="relative p-4 sm:p-5 lg:p-6">
            <div className="flex flex-col lg:flex-row items-start gap-5">
              {/* Columna izquierda: texto */}
              <div className="flex-1 min-w-0">
                {/* Badge superior */}
                <div className="inline-flex items-center gap-1.5 bg-yellow-400/20 backdrop-blur-sm rounded-full px-3 py-1 mb-3 border border-yellow-400/50">
                  <Microscope className="w-3 h-3 text-yellow-300" />
                  <span className="text-[9px] sm:text-[10px] font-bold uppercase tracking-widest text-yellow-200">
                    Nuevo · Ciencia Ciudadana · Informe Técnico
                  </span>
                </div>

                {/* Título llamativo */}
                <h2 className="font-heading text-lg sm:text-2xl lg:text-3xl font-bold text-white leading-tight mb-2">
                  ¿El agua de Xochimilco{' '}
                  <span className="relative inline-block">
                    <span className="relative z-10 bg-gradient-to-r from-yellow-300 via-emerald-300 to-cyan-300 bg-clip-text text-transparent">
                      se está curando?
                    </span>
                    <span className="absolute bottom-0 left-0 right-0 h-2 bg-yellow-400/30 -z-0 rounded" />
                  </span>
                </h2>

                <p className="text-xs sm:text-sm text-emerald-100/90 leading-relaxed mb-3 max-w-xl">
                  Tamizaje físico-químico del sistema de biofiltros <span className="font-bold text-emerald-300">BF-SG-01</span> en San Gregorio Atlapulco.
                  18 registros · 9 eventos pareados exterior/interior con resultados positivos medibles.
                </p>

                {/* Callout Red de Biofiltros */}
                <div className="mb-4 inline-flex items-center gap-2 bg-gradient-to-r from-yellow-400/20 to-red-500/10 border border-yellow-400/50 rounded-lg px-3 py-2">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-br from-yellow-400 to-red-500 text-white flex-shrink-0">
                    <Leaf className="w-3 h-3" />
                  </span>
                  <p className="text-[11px] sm:text-xs font-semibold text-yellow-100 leading-tight">
                    Nuestra <span className="font-black text-yellow-300">Red de Biofiltros</span> lo está logrando: reducción de contaminantes confirmada en cada evento medido.
                  </p>
                </div>

                {/* Mini gráficas inline */}
                <div className="grid grid-cols-3 gap-2 mb-4">
                  <MiniSpark
                    icon={TrendingDown}
                    label="Turbidez"
                    data={[85, 78, 72, 65, 58, 50, 42]}
                    color="#34d399"
                    trend="−42%"
                  />
                  <MiniSpark
                    icon={Droplets}
                    label="Nitratos"
                    data={[250, 180, 120, 90, 60, 40, 25]}
                    color="#22d3ee"
                    trend="−90%"
                  />
                  <MiniSpark
                    icon={Beaker}
                    label="O₂ disuelto"
                    data={[4.2, 4.8, 5.3, 5.8, 6.2, 6.5, 6.8]}
                    color="#5eead4"
                    trend="+38%"
                  />
                </div>

                {/* Pills de datos */}
                <div className="flex flex-wrap gap-2 mb-4">
                  <Stat icon={Calendar} label="Periodo" value="2024–2026" />
                  <Stat icon={MapPin} label="Puntos" value="2 pareados" />
                  <Stat icon={FileText} label="Registros" value="18" />
                </div>

                {/* CTA */}
                <Link
                  to="/informe-colorimetria-san-gregorio"
                  className="inline-flex items-center gap-2 bg-gradient-to-r from-yellow-400 to-amber-400 hover:from-yellow-300 hover:to-amber-300 text-emerald-950 font-bold px-5 py-2.5 rounded-xl shadow-lg shadow-yellow-500/30 transition-all hover:scale-105 text-xs sm:text-sm"
                >
                  <FileText className="w-4 h-4" />
                  Leer informe completo
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              {/* Columna derecha: mini panel de cumplimiento */}
              <div className="hidden lg:flex flex-col gap-2 flex-shrink-0 w-44">
                <div className="bg-white/5 backdrop-blur-sm rounded-xl p-3 border border-white/10">
                  <p className="text-[9px] font-bold uppercase tracking-wider text-emerald-300 mb-2">
                    Eventos con reducción
                  </p>
                  {[
                    { label: 'Cloro total', ratio: '9/9', pct: 100 },
                    { label: 'Nitratos', ratio: '8/9', pct: 89 },
                    { label: 'Conductividad', ratio: '9/9', pct: 100 },
                    { label: 'TDS', ratio: '9/9', pct: 100 },
                  ].map((s) => (
                    <div key={s.label} className="mb-1.5 last:mb-0">
                      <div className="flex justify-between items-center mb-0.5">
                        <span className="text-[10px] font-semibold text-white">{s.label}</span>
                        <span className="text-[10px] font-bold text-emerald-300">{s.ratio}</span>
                      </div>
                      <div className="h-1 bg-white/15 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${s.pct}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.8 }}
                          className="h-full bg-gradient-to-r from-emerald-400 to-cyan-400 rounded-full"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function MiniSpark({ icon: Icon, label, data, color, trend }) {
  return (
    <div className="bg-white/10 backdrop-blur-sm rounded-lg p-2 border border-white/15">
      <div className="flex items-center justify-between mb-1">
        <span className="flex items-center gap-1 text-[9px] font-semibold text-emerald-200/80">
          <Icon className="w-2.5 h-2.5" />
          {label}
        </span>
        <span className="text-[9px] font-black" style={{ color }}>{trend}</span>
      </div>
      <MiniLineChart data={data} color={color} />
    </div>
  );
}

function MiniLineChart({ data, color }) {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  const w = 80;
  const h = 24;
  const step = w / (data.length - 1);
  const points = data.map((v, i) => `${i * step},${h - ((v - min) / range) * h}`);
  const path = `M ${points.join(' L ')}`;
  const areaPath = `${path} L ${w},${h} L 0,${h} Z`;
  return (
    <svg width={w} height={h} className="overflow-visible">
      <path d={areaPath} fill={color} opacity={0.15} />
      <path d={path} fill="none" stroke={color} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Stat({ icon: Icon, label, value }) {
  return (
    <div className="flex items-center gap-1.5 bg-white/10 backdrop-blur-sm rounded-lg px-2.5 py-1.5 border border-white/15">
      <Icon className="w-3 h-3 text-emerald-300" />
      <span className="text-[10px] text-emerald-200/70">{label}:</span>
      <span className="text-xs font-bold text-white">{value}</span>
    </div>
  );
}