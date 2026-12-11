import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ExternalLink, MapPin, Calendar, ShieldAlert, Building2, FileDown } from 'lucide-react';
import SeoHead from '@/components/SEO/SeoHead';
import { getPageSeo } from '@/lib/seoConfig';
import {
  PARAMETROS, FUENTES_POSIBLES, PARAJES_AFECTADOS,
  ANALISIS_SOLICITADO, REPORT_TEXT, SEMARNAT_URL,
} from '@/lib/contaminacionSanGregorioContent';

function Section({ title, children }) {
  return (
    <section className="py-6 border-b border-border/50">
      <h2 className="font-heading text-xl sm:text-2xl font-bold text-red-950 mb-3">{title}</h2>
      {children}
    </section>
  );
}

export default function DenunciaContaminacionSanGregorio() {
  const seo = getPageSeo('denunciaSanGregorio', 'es');
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <SeoHead {...seo} />

      <Link to="/" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground mb-6">
        <ArrowLeft className="w-4 h-4" /> Volver al inicio
      </Link>

      {/* Header de urgencia */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative rounded-2xl overflow-hidden shadow-xl border border-red-200 mb-8"
      >
        <div className="bg-gradient-to-r from-red-800 via-red-700 to-amber-700 px-5 sm:px-8 py-6">
          <div className="flex items-center gap-2 mb-3">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-300 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-amber-300" />
            </span>
            <span className="text-amber-200 text-xs font-black uppercase tracking-widest">Carácter de Urgencia · Comunicado Técnico</span>
          </div>
          <h1 className="font-heading text-2xl sm:text-3xl font-bold text-white leading-tight mb-2">
            Reporte de Contaminación Extraordinaria — San Gregorio Atlapulco
          </h1>
          <p className="text-red-50 text-sm leading-relaxed">
            {REPORT_TEXT.asunto}
          </p>
          <div className="flex flex-wrap items-center gap-3 mt-4 text-xs text-red-100">
            <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {REPORT_TEXT.fecha}</span>
            <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> San Gregorio Atlapulco, Xochimilco</span>
            <span className="flex items-center gap-1"><Building2 className="w-3.5 h-3.5" /> CIMA A.C.</span>
          </div>
        </div>
        <div className="bg-red-950 px-5 sm:px-8 py-2.5 flex items-center gap-2">
          <ShieldAlert className="w-3.5 h-3.5 text-amber-300" />
          <span className="text-amber-200 text-[11px] font-semibold">Dirigido a: {REPORT_TEXT.autoridades.join(' · ')}</span>
        </div>
      </motion.div>

      {/* Botones de acción */}
      <div className="mb-8 flex flex-wrap gap-3">
        <a
          href={SEMARNAT_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-green-700 hover:bg-green-800 text-white font-bold text-sm shadow-lg transition-colors"
        >
          <ExternalLink className="w-4 h-4" />
          🌿 Ayúdanos a llevar esta denuncia a SEMARNAT
        </a>
        <a
          href="https://media.base44.com/files/public/6a0001949163ade945a0c48b/904b03bc9_Analisisdeaguasangregorio2desep.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border-2 border-red-700 text-red-800 hover:bg-red-50 font-bold text-sm transition-colors"
        >
          <FileDown className="w-4 h-4" />
          Descargar comunicado en PDF
        </a>
      </div>

      {/* Aviso de peligro */}
      <div className="mb-6 flex items-center gap-3 rounded-xl border-2 border-amber-400 bg-amber-50 px-4 py-3">
        <ShieldAlert className="w-6 h-6 text-amber-600 flex-shrink-0" />
        <p className="text-sm font-semibold text-amber-900">
          Reporte de Contaminación Extraordinaria — Resultados preliminares que requieren intervención oficial inmediata.
        </p>
      </div>

      <Section title="I. Contexto del evento">
        <p className="text-sm text-foreground leading-relaxed whitespace-pre-line">{REPORT_TEXT.contexto}</p>
      </Section>

      <Section title="II. Área de observación">
        <p className="text-sm text-foreground leading-relaxed mb-3">{REPORT_TEXT.area}</p>
        <div className="flex flex-wrap gap-2">
          {PARAJES_AFECTADOS.map((p, i) => (
            <span key={i} className="inline-flex items-center gap-1 text-xs font-semibold text-red-800 bg-red-50 px-2.5 py-1 rounded-full border border-red-100">
              <MapPin className="w-3 h-3" /> {p}
            </span>
          ))}
        </div>
      </Section>

      <Section title="III. Metodología preliminar">
        <p className="text-sm text-foreground leading-relaxed whitespace-pre-line">{REPORT_TEXT.metodologia}</p>
      </Section>

      <Section title="IV. Resultados preliminares">
        <div className="space-y-3">
          {PARAMETROS.map((p, i) => (
            <div key={i}>
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm font-semibold text-foreground">{p.name}</span>
                <span className="text-xs font-bold text-red-700">{p.value} {p.unit}</span>
              </div>
              <div className="h-2.5 rounded-full bg-red-100 overflow-hidden">
                <div className="h-full rounded-full bg-gradient-to-r from-red-600 to-amber-500" style={{ width: `${Math.min(100, (p.value / p.max) * 100)}%` }} />
              </div>
              <p className="text-[11px] text-muted-foreground mt-1">{p.note}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="V. Hallazgo particularmente relevante: Ácido cianúrico">
        <p className="text-sm text-foreground leading-relaxed whitespace-pre-line">{REPORT_TEXT.hallazgo}</p>
      </Section>

      <Section title="VI. Posibles fuentes de los resultados observados">
        <div className="grid sm:grid-cols-2 gap-3">
          {FUENTES_POSIBLES.map((f, i) => (
            <div key={i} className="rounded-xl border border-red-100 bg-red-50/40 p-3">
              <div className="flex items-center gap-1.5 mb-1.5">
                <ShieldAlert className="w-3.5 h-3.5 text-red-700" />
                <span className="text-xs font-bold text-red-900">{f.title}</span>
              </div>
              <div className="flex flex-wrap gap-1">
                {f.items.map((it, j) => (
                  <span key={j} className="text-[10px] bg-white text-red-800 px-1.5 py-0.5 rounded-full border border-red-100">{it}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Solicitud de muestreo oficial">
        <p className="text-sm text-foreground leading-relaxed mb-3">
          CIMA A.C. solicita formalmente un muestreo oficial georreferenciado y la caracterización mínima de los siguientes parámetros:
        </p>
        <div className="grid sm:grid-cols-2 gap-3">
          {ANALISIS_SOLICITADO.map((a, i) => (
            <div key={i} className="rounded-xl border border-border/50 p-3">
              <p className="text-xs font-bold text-foreground mb-1.5">{a.title}</p>
              <p className="text-[11px] text-muted-foreground leading-relaxed">{a.items.join(' · ')}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Conclusión">
        <p className="text-sm text-foreground leading-relaxed whitespace-pre-line">{REPORT_TEXT.conclusion}</p>
      </Section>

      {/* Firma */}
      <div className="mt-8 pt-6 border-t border-border/50 text-center">
        <p className="text-sm font-bold text-foreground">{REPORT_TEXT.firma}</p>
        <p className="text-xs text-muted-foreground">{REPORT_TEXT.cargo}</p>
        <p className="text-xs text-muted-foreground mt-1">Ciudad de México · Documento firmado exclusivamente por CIMA A.C.</p>
      </div>

      <div className="mt-8">
        <a
          href={SEMARNAT_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 w-full py-3 rounded-xl border-2 border-green-700 text-green-800 font-bold text-sm hover:bg-green-50 transition-colors"
        >
          <ExternalLink className="w-4 h-4" />
          🌿 Ayúdanos a llevar esta denuncia a SEMARNAT
        </a>
      </div>
    </div>
  );
}