import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Search,
  Building2,
  Landmark,
  Banknote,
  Globe,
  MapPin,
  Briefcase,
  FileSearch,
  Network,
  AlertTriangle,
  TrendingUp,
  Users,
  ExternalLink,
  ChevronDown,
  ChevronUp,
  DollarSign,
  Skull,
  ShieldAlert,
  FileText,
  ArrowRight,
  Building,
} from 'lucide-react';
import {
  INVESTIGACION_HEADER,
  PRIMER_HALLAZGO,
  TABLA_EMPRESAS,
  EXPEDIENTES,
  DANZIGER,
  CIRCUITOS_INVERSION,
  BENEFICIO_ECONOMICO,
  QUEDA_INVESTIGAR,

  INGRESOS_EMPRESAS,
  RENTABILIDAD,
  NOTA_FINAL,
} from '@/lib/cempasuchilInvestigacionEconomica';

function Collapsible({ title, children, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="rounded-xl border border-slate-700 overflow-hidden bg-slate-900/50">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-4 py-3 bg-slate-800 hover:bg-slate-700 transition-colors text-left"
      >
        <span className="font-semibold text-sm text-slate-100">{title}</span>
        {open ? <ChevronUp className="w-4 h-4 text-amber-400 flex-shrink-0" /> : <ChevronDown className="w-4 h-4 text-amber-400 flex-shrink-0" />}
      </button>
      {open && <div className="p-4">{children}</div>}
    </div>
  );
}

function DocumentCard({ icon: Icon, label, value, description, source, accent = 'amber' }) {
  const accentColors = {
    amber: 'border-amber-500/40 bg-amber-950/20',
    red: 'border-red-500/40 bg-red-950/20',
    blue: 'border-blue-500/40 bg-blue-950/20',
    emerald: 'border-emerald-500/40 bg-emerald-950/20',
  };
  const iconColors = {
    amber: 'text-amber-400 bg-amber-950/40',
    red: 'text-red-400 bg-red-950/40',
    blue: 'text-blue-400 bg-blue-950/40',
    emerald: 'text-emerald-400 bg-emerald-950/40',
  };
  return (
    <div className={`rounded-xl border-2 ${accentColors[accent]} p-5`}>
      <div className="flex items-start gap-3">
        {Icon && (
          <div className={`w-10 h-10 rounded-lg ${iconColors[accent]} flex items-center justify-center flex-shrink-0`}>
            <Icon className="w-5 h-5" />
          </div>
        )}
        <div className="flex-1">
          <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">{label}</p>
          {value && <p className="text-2xl sm:text-3xl font-bold text-slate-100 mb-2">{value}</p>}
          {description && <p className="text-sm text-slate-300 leading-relaxed">{description}</p>}
          {source && (
            <p className="text-[10px] text-slate-500 mt-2 flex items-center gap-1">
              <FileText className="w-3 h-3" /> Fuente: {source}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

function Section({ id, title, icon: Icon, children, className = '' }) {
  return (
    <section id={id} className={`scroll-mt-24 ${className}`}>
      <div className="flex items-center gap-3 mb-5">
        {Icon && (
          <div className="w-10 h-10 rounded-xl bg-slate-800 text-amber-400 flex items-center justify-center flex-shrink-0 border border-slate-700">
            <Icon className="w-5 h-5" />
          </div>
        )}
        <h3 className="font-heading text-lg sm:text-xl lg:text-2xl font-bold text-slate-100">{title}</h3>
      </div>
      {children}
    </section>
  );
}

export default function InvestigacionEconomica() {
  return (
    <div className="bg-slate-950 text-slate-200 -mx-4 sm:-mx-6 px-4 sm:px-6 py-10 sm:py-14 border-t-4 border-slate-800">
      {/* BANNER / HERO */}
      <header className="relative overflow-hidden rounded-2xl border border-slate-800 mb-10">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-950 to-black" />
        <div className="absolute inset-0 opacity-5">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>
        <div className="absolute top-0 right-0 opacity-10">
          <Search className="w-48 h-48 text-amber-400" strokeWidth={0.5} />
        </div>
        <div className="relative z-10 p-6 sm:p-10">
          <div className="inline-flex items-center gap-1.5 bg-amber-500/10 text-amber-400 text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-full mb-4 border border-amber-500/30">
            <Search className="w-3 h-3" /> {INVESTIGACION_HEADER.subtitulo}
          </div>
          <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-100 mb-3 leading-tight">
            {INVESTIGACION_HEADER.titulo}
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-3xl mb-4 leading-relaxed">{INVESTIGACION_HEADER.intro}</p>
          <div className="flex flex-wrap gap-2 text-xs">
            <span className="bg-slate-800/80 rounded-lg px-3 py-1 border border-slate-700 text-slate-300">{INVESTIGACION_HEADER.categoria}</span>
            <span className="bg-slate-800/80 rounded-lg px-3 py-1 border border-slate-700 text-slate-300 flex items-center gap-1">
              <FileText className="w-3 h-3" /> {INVESTIGACION_HEADER.fecha}
            </span>
            <span className="bg-amber-500/10 rounded-lg px-3 py-1 border border-amber-500/30 text-amber-400 font-bold flex items-center gap-1">
              <Network className="w-3 h-3" /> 6 empresas · 2 circuitos de capital · 1 patente industrial
            </span>
          </div>
        </div>
      </header>

      <div className="space-y-12">
        {/* 1. PRIMER HALLAZGO */}
        <Section id="primer-hallazgo" title={PRIMER_HALLAZGO.titulo} icon={AlertTriangle}>
          <div className="space-y-4">
            {PRIMER_HALLAZGO.parrafos.map((p, i) => (
              <p key={i} className="text-sm text-slate-300 leading-relaxed">{p}</p>
            ))}

            <DocumentCard
              icon={FileSearch}
              label="Documento financiero japonés · Ejercicio 2026"
              value={PRIMER_HALLAZGO.documentoFinanciero.porcentaje}
              description={PRIMER_HALLAZGO.documentoFinanciero.descripcion}
              source={PRIMER_HALLAZGO.documentoFinanciero.fuente}
              accent="red"
            />

            <div className="rounded-xl border-2 border-amber-500/30 bg-amber-950/10 p-4">
              <p className="text-sm text-amber-300 leading-relaxed">
                <strong className="text-amber-400">Aclaración:</strong> {PRIMER_HALLAZGO.documentoFinanciero.aclaracion}
              </p>
            </div>

            <DocumentCard
              icon={MapPin}
              label="Oficina de investigación en Israel"
              value={PRIMER_HALLAZGO.oficinaIsrael.ubicacion}
              description={PRIMER_HALLAZGO.oficinaIsrael.descripcion}
              source={PRIMER_HALLAZGO.oficinaIsrael.fuente}
              accent="amber"
            />

            <div className="rounded-xl border border-slate-700 bg-slate-900/50 p-4">
              <p className="text-sm text-slate-300 leading-relaxed">{PRIMER_HALLAZGO.conclusion}</p>
            </div>
          </div>
        </Section>

        {/* 2. TABLA DE EMPRESAS */}
        <Section id="control-empresas" title={TABLA_EMPRESAS.titulo} icon={Building2}>
          <p className="text-sm text-slate-300 mb-4 leading-relaxed">{TABLA_EMPRESAS.intro}</p>
          <div className="overflow-x-auto rounded-xl border border-slate-700 shadow-sm">
            <table className="w-full text-xs sm:text-sm">
              <thead>
                <tr className="bg-slate-800">
                  <th className="text-left font-bold text-amber-400 px-3 py-2.5 border-b border-slate-700">Empresa</th>
                  <th className="text-left font-bold text-amber-400 px-3 py-2.5 border-b border-slate-700">Origen y control económico</th>
                  <th className="text-left font-bold text-amber-400 px-3 py-2.5 border-b border-slate-700">Vínculo con Israel</th>
                </tr>
              </thead>
              <tbody>
                {TABLA_EMPRESAS.empresas.map((e, i) => (
                  <tr key={i} className={i % 2 === 0 ? 'bg-slate-900/50' : 'bg-slate-900/30'}>
                    <td className="px-3 py-2.5 border-b border-slate-800 font-medium text-slate-100 align-top">{e.empresa}</td>
                    <td className="px-3 py-2.5 border-b border-slate-800 text-slate-400 align-top">{e.origen}</td>
                    <td className="px-3 py-2.5 border-b border-slate-800 align-top">
                      <span className={`inline-flex items-start gap-1 text-xs ${
                        e.vinculoColor === 'rojo' ? 'text-red-400 font-medium' : 'text-slate-500'
                      }`}>
                        {e.vinculoColor === 'rojo' && <span className="text-red-500">●</span>}
                        {e.vinculo}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-[10px] text-slate-500 mt-2 italic">{TABLA_EMPRESAS.nota}</p>
        </Section>

        {/* 3. EXPEDIENTES ECONÓMICOS */}
        <Section id="expedientes" title="Expedientes económicos: las empresas y sus propietarios" icon={Briefcase}>
          <div className="space-y-4">
            {EXPEDIENTES.map((exp) => (
              <Collapsible
                key={exp.id}
                title={`${exp.id}. ${exp.titulo}`}
                defaultOpen={exp.id === 'A'}
              >
                <div className="space-y-3">
                  <p className="text-sm font-bold text-amber-400">{exp.subtitulo}</p>
                  <p className="text-sm text-slate-300 leading-relaxed">{exp.descripcion}</p>

                  {exp.hechos && exp.hechos.map((hecho, j) => (
                    <div key={j} className="rounded-lg border border-slate-700 bg-slate-900/50 p-3">
                      <p className="text-sm font-semibold text-slate-100 mb-1">{hecho.titulo}</p>
                      <p className="text-xs text-slate-400 leading-relaxed mb-1">{hecho.detalle}</p>
                      <p className="text-[10px] text-slate-600 flex items-center gap-1">
                        <FileText className="w-3 h-3" /> {hecho.fuente}
                      </p>
                    </div>
                  ))}

                  {exp.adquisicion && (
                    <div className="rounded-lg border border-slate-700 bg-slate-900/50 p-3">
                      <p className="text-xs text-slate-400 leading-relaxed">{exp.adquisicion.detalle}</p>
                      <p className="text-[10px] text-slate-600 mt-1 flex items-center gap-1">
                        <FileText className="w-3 h-3" /> {exp.adquisicion.fuente}
                      </p>
                    </div>
                  )}

                  {exp.estructura && <p className="text-sm text-slate-300 leading-relaxed">{exp.estructura}</p>}

                  {exp.adama && (
                    <div className="rounded-lg border border-red-500/20 bg-red-950/10 p-3">
                      <p className="text-xs text-slate-300 leading-relaxed">{exp.adama.detalle}</p>
                      <p className="text-[10px] text-slate-600 mt-1 flex items-center gap-1">
                        <FileText className="w-3 h-3" /> {exp.adama.fuente}
                      </p>
                    </div>
                  )}

                  {exp.informeAdama && (
                    <div className="rounded-lg border border-slate-700 bg-slate-900/50 p-3">
                      <p className="text-xs text-slate-300 leading-relaxed">{exp.informeAdama}</p>
                    </div>
                  )}

                  {exp.ballInfo && <p className="text-sm text-slate-300 leading-relaxed">{exp.ballInfo}</p>}
                  {exp.relevancia && <p className="text-sm text-slate-300 leading-relaxed">{exp.relevancia}</p>}
                  {exp.historia && <p className="text-sm text-slate-300 leading-relaxed">{exp.historia}</p>}
                  {exp.matriz && <p className="text-sm text-slate-300 leading-relaxed">{exp.matriz}</p>}
                  {exp.accionariado && <p className="text-sm text-slate-300 leading-relaxed">{exp.accionariado}</p>}
                  {exp.interes && <p className="text-sm text-slate-300 leading-relaxed">{exp.interes}</p>}
                  {exp.cesion && <p className="text-sm text-slate-300 leading-relaxed">{exp.cesion}</p>}

                  {exp.patente && (
                    <div className="rounded-lg border-2 border-amber-500/30 bg-amber-950/10 p-4">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-amber-500 mb-1">Patente industrial de cempasúchil</p>
                      <p className="text-sm font-bold text-slate-100">{exp.patente.numero} — {exp.patente.titulo}</p>
                      <div className="mt-2 space-y-1 text-xs text-slate-400">
                        <p><strong className="text-slate-300">Concesión:</strong> {exp.patente.concesion}</p>
                        <p><strong className="text-slate-300">Titular original:</strong> {exp.patente.titular}</p>
                        <p><strong className="text-slate-300">Objeto:</strong> {exp.patente.objeto}</p>
                      </div>
                      <p className="text-xs text-slate-400 leading-relaxed mt-2">{exp.patente.detalle}</p>
                      <p className="text-[10px] text-slate-600 mt-1 flex items-center gap-1">
                        <FileText className="w-3 h-3" /> {exp.patente.fuente}
                      </p>
                    </div>
                  )}

                  {exp.cadenaCorporativa && (
                    <div className="rounded-lg border border-slate-700 bg-slate-900/50 p-3">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-2">Cadena corporativa documentada</p>
                      <div className="space-y-1.5">
                        {exp.cadenaCorporativa.map((c, j) => (
                          <div key={j} className="flex items-center gap-2 text-xs">
                            <span className="flex-shrink-0 w-5 h-5 rounded-full bg-amber-500/20 text-amber-400 text-[9px] font-bold flex items-center justify-center">{j + 1}</span>
                            <span className="text-slate-100 font-medium">{c.nombre}</span>
                            <span className="text-slate-500">·</span>
                            <span className="text-slate-500">{c.pais}</span>
                            {c.rol && <span className="text-slate-600 text-[10px]">({c.rol})</span>}
                            {j < exp.cadenaCorporativa.length - 1 && <ArrowRight className="w-3 h-3 text-slate-600 ml-auto" />}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="rounded-lg border border-slate-700 bg-slate-800/50 p-3">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-amber-500 mb-1">Conclusión</p>
                    <p className="text-sm text-slate-300 leading-relaxed">{exp.conclusion}</p>
                  </div>

                  {exp.advertencia && (
                    <div className="rounded-lg border border-amber-500/20 bg-amber-950/10 p-3">
                      <p className="text-xs text-amber-300 leading-relaxed">
                        <strong className="text-amber-400">Advertencia:</strong> {exp.advertencia}
                      </p>
                    </div>
                  )}
                </div>
              </Collapsible>
            ))}
          </div>
        </Section>

        {/* 4. DANZIGER */}
        <Section id="danziger" title={DANZIGER.titulo} icon={Globe}>
          <div className="space-y-3">
            <p className="text-sm text-slate-300 leading-relaxed">{DANZIGER.intro}</p>
            <p className="text-sm text-slate-300 leading-relaxed">{DANZIGER.descripcion}</p>
            <div className="rounded-lg border border-blue-500/20 bg-blue-950/10 p-4">
              <p className="text-[10px] font-bold uppercase tracking-wider text-blue-400 mb-1">Alcance productivo</p>
              <p className="text-sm text-slate-300 leading-relaxed">{DANZIGER.alcance}</p>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed">{DANZIGER.propiedades}</p>
            <div className="rounded-lg border border-slate-700 bg-slate-900/50 p-4">
              <p className="text-sm font-semibold text-slate-100 mb-1">{DANZIGER.relacionSyngenta.titulo}</p>
              <p className="text-sm text-slate-400 leading-relaxed">{DANZIGER.relacionSyngenta.detalle}</p>
            </div>
            <div className="rounded-lg border border-slate-700 bg-slate-800/50 p-3">
              <p className="text-[10px] font-bold uppercase tracking-wider text-amber-500 mb-1">Conclusión</p>
              <p className="text-sm text-slate-300 leading-relaxed">{DANZIGER.conclusion}</p>
            </div>
          </div>
        </Section>

        {/* 5. CIRCUITOS DE INVERSIÓN */}
        <Section id="circuitos-inversion" title={CIRCUITOS_INVERSION.titulo} icon={Network}>
          <div className="grid md:grid-cols-2 gap-5 mb-4">
            {CIRCUITOS_INVERSION.circuitos.map((circ) => (
              <motion.div
                key={circ.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="rounded-xl border-2 border-slate-700 bg-gradient-to-br from-slate-900 to-slate-950 p-5"
              >
                <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-400 text-[10px] font-bold uppercase tracking-wider mb-3 border border-amber-500/30">
                  Circuito {circ.id} · {circ.nombre}
                </div>
                <div className="space-y-3">
                  {circ.pasos.map((paso, j) => (
                    <div key={j}>
                      <div className="flex items-center gap-2">
                        <span className="flex-shrink-0 w-6 h-6 rounded-full bg-slate-800 text-amber-400 text-[10px] font-bold flex items-center justify-center border border-slate-700">{j + 1}</span>
                        <span className="text-sm font-semibold text-slate-100">{paso.entidad}</span>
                      </div>
                      <p className="text-xs text-slate-500 leading-relaxed ml-8">{paso.detalle}</p>
                      {j < circ.pasos.length - 1 && <div className="ml-3 mt-2 mb-2 h-6 w-px bg-slate-700" />}
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
          <div className="rounded-xl border border-slate-700 bg-slate-800/50 p-4">
            <p className="text-[10px] font-bold uppercase tracking-wider text-amber-500 mb-1">Conclusión</p>
            <p className="text-sm text-slate-300 leading-relaxed">{CIRCUITOS_INVERSION.conclusion}</p>
          </div>
        </Section>

        {/* 6. BENEFICIO ECONÓMICO */}
        <Section id="beneficio-economico" title={BENEFICIO_ECONOMICO.titulo} icon={DollarSign}>
          <div className="space-y-3">
            <p className="text-sm text-slate-300 leading-relaxed">{BENEFICIO_ECONOMICO.intro}</p>
            {BENEFICIO_ECONOMICO.parrafos.map((p, i) => (
              <p key={i} className="text-sm text-slate-300 leading-relaxed">{p}</p>
            ))}
            <div className="rounded-lg border-2 border-amber-500/20 bg-amber-950/10 p-4">
              <p className="text-[10px] font-bold uppercase tracking-wider text-amber-400 mb-1">Reconstrucción pendiente en Xochimilco</p>
              <p className="text-sm text-slate-300 leading-relaxed">{BENEFICIO_ECONOMICO.xochimilco}</p>
            </div>
            <div className="rounded-lg border border-slate-700 bg-slate-900/50 p-3">
              <p className="text-xs text-slate-500 leading-relaxed">
                <strong className="text-slate-400">Limitación del análisis:</strong> {BENEFICIO_ECONOMICO.limitacion}
              </p>
            </div>
          </div>
        </Section>

        {/* 7. QUEDA INVESTIGAR */}
        <Section id="queda-investigar" title={QUEDA_INVESTIGAR.titulo} icon={FileSearch}>
          <div className="space-y-3">
            {QUEDA_INVESTIGAR.parrafos.map((p, i) => (
              <p key={i} className="text-sm text-slate-300 leading-relaxed">{p}</p>
            ))}
            <div className="rounded-lg border border-slate-700 bg-slate-900/50 p-3">
              <p className="text-xs text-slate-400 leading-relaxed">{QUEDA_INVESTIGAR.financiero}</p>
            </div>
          </div>
        </Section>

        {/* INGRESOS EMPRESAS */}
        <Section id="ingresos-empresas" title={INGRESOS_EMPRESAS.titulo} icon={Banknote}>
          <p className="text-sm text-slate-400 mb-4 leading-relaxed">{INGRESOS_EMPRESAS.intro}</p>
          <div className="overflow-x-auto rounded-xl border border-slate-700 shadow-sm">
            <table className="w-full text-xs sm:text-sm">
              <thead>
                <tr className="bg-slate-800">
                  <th className="text-left font-bold text-amber-400 px-3 py-2.5 border-b border-slate-700">Empresa o grupo</th>
                  <th className="text-left font-bold text-amber-400 px-3 py-2.5 border-b border-slate-700">Ingresos anuales</th>
                  <th className="text-left font-bold text-amber-400 px-3 py-2.5 border-b border-slate-700">Periodo y alcance</th>
                </tr>
              </thead>
              <tbody>
                {INGRESOS_EMPRESAS.empresas.map((e, i) => (
                  <tr key={i} className={i % 2 === 0 ? 'bg-slate-900/50' : 'bg-slate-900/30'}>
                    <td className="px-3 py-2.5 border-b border-slate-800 font-medium text-slate-100 align-top">{e.nombre}</td>
                    <td className="px-3 py-2.5 border-b border-slate-800 text-amber-400 font-bold align-top">{e.ingresos}</td>
                    <td className="px-3 py-2.5 border-b border-slate-800 text-slate-500 align-top text-xs">{e.periodo}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>

        {/* RENTABILIDAD */}
        <Section id="rentabilidad" title={RENTABILIDAD.titulo} icon={TrendingUp}>
          <p className="text-sm text-slate-400 mb-4 leading-relaxed">{RENTABILIDAD.intro}</p>
          <div className="grid sm:grid-cols-2 gap-3 mb-3">
            {RENTABILIDAD.datos.map((d, i) => (
              <div key={i} className="rounded-lg border border-slate-700 bg-slate-900/50 p-4">
                <p className="text-xs font-semibold text-slate-100 mb-1">{d.empresa}</p>
                <p className="text-base font-bold text-amber-400">{d.resultado}</p>
                <p className="text-[10px] text-slate-500 mt-1">{d.nota}</p>
              </div>
            ))}
          </div>
          <p className="text-[10px] text-slate-600 italic leading-relaxed">{RENTABILIDAD.notaConversion}</p>
        </Section>

        {/* NOTA FINAL */}
        <div className="rounded-xl border border-slate-800 bg-slate-900/30 p-4">
          <p className="text-[10px] text-slate-600 leading-relaxed text-center">{NOTA_FINAL}</p>
        </div>
      </div>
    </div>
  );
}