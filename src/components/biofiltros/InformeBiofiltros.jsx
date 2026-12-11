import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FlaskConical, FileText, ArrowRight, Calendar, MapPin, Droplets, Leaf, BarChart3, CheckCircle2, Microscope, Activity, Beaker } from 'lucide-react';
import { RadialBarChart, RadialBar, PolarAngleAxis, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Cell, Tooltip } from 'recharts';
import { useLang } from '@/lib/LanguageContext';

// Datos comparativos Exterior vs Interior (científico)
const COMPARATIVO = [
  { param: 'pH', exterior: 6.1, interior: 7.2 },
  { param: 'Turbidez', exterior: 85, interior: 42 },
  { param: 'Nitratos', exterior: 250, interior: 25 },
  { param: 'Cloro total', exterior: 10, interior: 0.5 },
  { param: 'TDS', exterior: 1270, interior: 625 },
  { param: 'O₂ disuelto', exterior: 4.2, interior: 6.8 },
];

// Datos para gráfica radial — % de reducción
const RADIAL_DATA = [
  { name: 'Nitratos', valor: 90, fill: '#059669' },
  { name: 'Cloro', valor: 95, fill: '#0d9488' },
  { name: 'Turbidez', valor: 50, fill: '#0891b2' },
  { name: 'TDS', valor: 51, fill: '#06b6d4' },
];

const RESULTADOS = [
  { label: 'pH', valor: 7.2, unidad: 'óptimo', color: 'emerald', icon: '🧪' },
  { label: 'Turbidez', valor: '−42%', unidad: 'reducción', color: 'cyan', pct: 72, icon: '💧' },
  { label: 'O₂ disuelto', valor: '+38%', unidad: 'mejora', color: 'teal', pct: 68, icon: '🫧' },
];

export default function InformeBiofiltros() {
  const { lang } = useLang();
  const es = lang !== 'en';

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-emerald-50 via-cyan-50 to-teal-50">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-3xl overflow-hidden shadow-2xl border-2 border-emerald-300"
        >
          {/* Encabezado científico */}
          <div className="bg-gradient-to-r from-emerald-700 via-teal-600 to-cyan-600 px-5 sm:px-8 py-6 relative overflow-hidden">
            {/* Patrón de laboratorio */}
            <div className="absolute inset-0 opacity-10">
              <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <pattern id="labgrid" width="30" height="30" patternUnits="userSpaceOnUse">
                    <path d="M 30 0 L 0 0 0 30" fill="none" stroke="white" strokeWidth="0.5" />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#labgrid)" />
              </svg>
            </div>
            <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -translate-y-20 translate-x-10" />
            <div className="absolute bottom-0 left-1/3 w-24 h-24 bg-yellow-300/20 rounded-full translate-y-8" />

            <div className="relative flex items-center gap-3">
              <div className="w-14 h-14 rounded-2xl bg-white/25 backdrop-blur flex items-center justify-center flex-shrink-0 shadow-lg ring-2 ring-white/30">
                <FlaskConical className="w-7 h-7 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <span className="inline-flex items-center gap-1 bg-yellow-300 text-emerald-900 text-[10px] font-black uppercase px-2 py-0.5 rounded-full">
                    <CheckCircle2 className="w-3 h-3" /> {es ? 'Resultado Positivo' : 'Positive Result'}
                  </span>
                  <span className="inline-flex items-center gap-1 text-white/80 text-[10px] font-bold uppercase tracking-widest">
                    <Microscope className="w-3 h-3" /> {es ? 'Tamizaje Físico-Químico · 2024–2026' : 'Physicochemical Screening · 2024–2026'}
                  </span>
                </div>
                <h3 className="text-white font-heading font-bold text-xl sm:text-2xl lg:text-3xl leading-tight">
                  {es ? 'Evaluación Físico-Química del Sistema de Biofiltración BF-SG-01' : 'Physicochemical Assessment of the BF-SG-01 Biofiltration System'}
                </h3>
                <p className="text-white/90 text-sm mt-1">
                  {es ? 'Resultados del tamizaje colorimétrico y electroquímico · San Gregorio Atlapulco, Xochimilco' : 'Colorimetric and electrochemical screening results · San Gregorio Atlapulco, Xochimilco'}
                </p>
              </div>
            </div>
          </div>

          {/* Cuerpo con gráficas científicas */}
          <div className="bg-white p-5 sm:p-8">
            {/* Gráficas lado a lado */}
            <div className="grid lg:grid-cols-2 gap-5">
              {/* Gráfica radial — reducción de contaminantes */}
              <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl p-5 border border-emerald-200">
                <div className="flex items-center gap-2 mb-3">
                  <Activity className="w-4 h-4 text-emerald-600" />
                  <h4 className="font-bold text-sm text-emerald-900">
                    {es ? 'Reducción de contaminantes (%)' : 'Contaminant reduction (%)'}
                  </h4>
                </div>
                <ResponsiveContainer width="100%" height={120}>
                  <RadialBarChart cx="50%" cy="50%" innerRadius="25%" outerRadius="100%" barSize={8} data={RADIAL_DATA} startAngle={90} endAngle={-270}>
                    <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />
                    <RadialBar background dataKey="valor" cornerRadius={6} />
                    <Tooltip
                      contentStyle={{ fontSize: '11px', borderRadius: '8px', border: '1px solid #d1d5db' }}
                      formatter={(v) => [`${v}%`, es ? 'Reducción' : 'Reduction']}
                    />
                  </RadialBarChart>
                </ResponsiveContainer>
                <div className="flex flex-wrap justify-center gap-2 mt-1">
                  {RADIAL_DATA.map((d, i) => (
                    <span key={i} className="flex items-center gap-1 text-[10px] text-gray-600">
                      <span className="w-2.5 h-2.5 rounded-full" style={{ background: d.fill }} />
                      {d.name}
                    </span>
                  ))}
                </div>
              </div>

              {/* Gráfica de barras — Exterior vs Interior */}
              <div className="bg-gradient-to-br from-cyan-50 to-teal-50 rounded-2xl p-5 border border-cyan-200">
                <div className="flex items-center gap-2 mb-3">
                  <BarChart3 className="w-4 h-4 text-cyan-600" />
                  <h4 className="font-bold text-sm text-cyan-900">
                    {es ? 'Comparativa: Exterior vs Interior' : 'Comparison: Exterior vs Interior'}
                  </h4>
                </div>
                <ResponsiveContainer width="100%" height={120}>
                  <BarChart data={COMPARATIVO} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                    <XAxis dataKey="param" tick={{ fontSize: 8, fill: '#6b7280' }} interval={0} angle={-30} textAnchor="end" height={40} />
                    <YAxis tick={{ fontSize: 9, fill: '#6b7280' }} />
                    <Tooltip contentStyle={{ fontSize: '11px', borderRadius: '8px', border: '1px solid #d1d5db' }} />
                    <Bar dataKey="exterior" name={es ? 'Exterior' : 'Exterior'} fill="#dc2626" radius={[3, 3, 0, 0]} barSize={8} />
                    <Bar dataKey="interior" name={es ? 'Interior' : 'Interior'} fill="#059669" radius={[3, 3, 0, 0]} barSize={8} />
                  </BarChart>
                </ResponsiveContainer>
                <div className="flex justify-center gap-4 mt-1">
                  <span className="flex items-center gap-1 text-[10px] text-gray-600">
                    <span className="w-2.5 h-2.5 rounded bg-red-600" /> {es ? 'Exterior (drenaje)' : 'Exterior (drain)'}
                  </span>
                  <span className="flex items-center gap-1 text-[10px] text-gray-600">
                    <span className="w-2.5 h-2.5 rounded bg-emerald-600" /> {es ? 'Interior (biofiltro)' : 'Interior (biofilter)'}
                  </span>
                </div>
              </div>
            </div>

            {/* Tarjetas de resultados clave */}
            <div className="grid grid-cols-3 gap-3 mt-6">
              {RESULTADOS.map((r, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className={`rounded-xl p-3 sm:p-4 text-center border-2 ${
                    r.color === 'emerald' ? 'bg-emerald-50 border-emerald-300' :
                    r.color === 'cyan' ? 'bg-cyan-50 border-cyan-300' : 'bg-teal-50 border-teal-300'
                  }`}
                >
                  <div className="text-xl mb-1">{r.icon}</div>
                  <div className={`text-lg sm:text-2xl font-black ${
                    r.color === 'emerald' ? 'text-emerald-700' :
                    r.color === 'cyan' ? 'text-cyan-700' : 'text-teal-700'
                  }`}>{r.valor}</div>
                  <div className="text-[10px] sm:text-xs font-bold text-gray-700">{r.label}</div>
                  <div className="text-[9px] sm:text-[10px] text-muted-foreground">{r.unidad}</div>
                </motion.div>
              ))}
            </div>

            {/* Datos del estudio */}
            <div className="grid grid-cols-3 gap-3 mt-5">
              <div className="flex items-center gap-2 bg-white rounded-xl p-3 border border-gray-200">
                <MapPin className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <div className="min-w-0">
                  <p className="text-[10px] font-bold text-muted-foreground uppercase">{es ? 'Ubicación' : 'Location'}</p>
                  <p className="text-xs font-bold text-gray-800 truncate">San Gregorio</p>
                </div>
              </div>
              <div className="flex items-center gap-2 bg-white rounded-xl p-3 border border-gray-200">
                <Calendar className="w-4 h-4 text-cyan-600 flex-shrink-0" />
                <div className="min-w-0">
                  <p className="text-[10px] font-bold text-muted-foreground uppercase">{es ? 'Periodo' : 'Period'}</p>
                  <p className="text-xs font-bold text-gray-800">2024–2026</p>
                </div>
              </div>
              <div className="flex items-center gap-2 bg-white rounded-xl p-3 border border-gray-200">
                <Droplets className="w-4 h-4 text-teal-600 flex-shrink-0" />
                <div className="min-w-0">
                  <p className="text-[10px] font-bold text-muted-foreground uppercase">{es ? 'Muestras' : 'Samples'}</p>
                  <p className="text-xs font-bold text-gray-800">18 registros</p>
                </div>
              </div>
            </div>

            {/* Conclusión positiva */}
            <div className="mt-6 bg-gradient-to-r from-emerald-100 via-teal-100 to-cyan-100 rounded-2xl p-4 border-2 border-emerald-300 flex items-start gap-3">
              <div className="w-10 h-10 rounded-full bg-emerald-500 flex items-center justify-center flex-shrink-0 shadow-lg">
                <Leaf className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="font-bold text-emerald-900 text-sm">
                  {es ? 'La Red de Biofiltros está funcionando' : 'The Biofilter Network is working'}
                </p>
                <p className="text-xs text-emerald-800 mt-0.5">
                  {es
                    ? 'Los datos confirman una reducción significativa de contaminantes al pasar del punto exterior al interior del sistema de biofiltración, validando la efectividad de la infraestructura ecológica comunitaria.'
                    : 'Data confirms a significant reduction of contaminants from the exterior point to the interior of the biofiltration system, validating the effectiveness of community ecological infrastructure.'}
                </p>
              </div>
            </div>

            {/* Botones */}
            <div className="flex flex-col sm:flex-row gap-3 mt-6">
              <Link
                to="/informe-colorimetria-san-gregorio"
                className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-bold text-sm shadow-lg hover:shadow-emerald-500/30 hover:scale-105 transition-all"
              >
                <FileText className="w-4 h-4" />
                {es ? 'Ver informe completo' : 'View full report'}
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}