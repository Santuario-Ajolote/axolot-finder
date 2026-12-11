import React from 'react';
import { Server, Search, Globe, ExternalLink, AlertTriangle, ArrowRight } from 'lucide-react';
import MigrationTable from '@/components/migracion/MigrationTable';
import { MIGRATION_MATRIX, CLOUDFLARE_REDIRECTS, GSC_STEPS } from '@/lib/migrationRoadmap';
import { PRIMARY_DOMAIN, ALTERNATE_DOMAIN } from '@/lib/seoConfig';
import PageMeta from '@/components/SEO/PageMeta';

export default function MigracionSEO() {
  const [seccionFilter, setSeccionFilter] = React.useState('all');
  const [prioridadFilter, setPrioridadFilter] = React.useState('all');

  const stats = {
    total: MIGRATION_MATRIX.length,
    p1: MIGRATION_MATRIX.filter(r => r.prioridad === 1).length,
    p2: MIGRATION_MATRIX.filter(r => r.prioridad === 2).length,
    p3: MIGRATION_MATRIX.filter(r => r.prioridad === 3).length,
    conservar: MIGRATION_MATRIX.filter(r => r.decision === 'conservar').length,
    fusionar: MIGRATION_MATRIX.filter(r => r.decision === 'fusionar').length,
  };

  return (
    <div className="min-h-screen bg-background">
      <PageMeta
        title="Hoja de Ruta de Migración SEO | Santuario Ajolote — santuarioajolote.com"
        description="Matriz completa de migración SEO: URL por URL del sitio actual hacia santuarioajolote.com, con 301, titles, metas, keywords, Schema y prioridades."
        keywords="migración SEO, santuarioajolote.com, axolotfinder.org, redirect 301, hoja de ruta, SEO"
        canonical={`${PRIMARY_DOMAIN}/migracion-seo`}
        ogImage="https://media.base44.com/images/public/6a0001949163ade945a0c48b/ffa7e1adc_axolotfinder.png"
        geo={{ region: 'MX-CMX', placename: 'Xochimilco, Ciudad de México, México', position: '19.2671;-99.1750' }}
      />

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/8 via-transparent to-accent/5" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-2 h-6 bg-emerald-500 rounded-full" />
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-700">Documento interno · Equipo del proyecto</span>
          </div>
          <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
            Hoja de Ruta de Migración SEO
          </h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-3xl">
            Migración de dominio hacia <span className="font-semibold text-foreground">santuarioajolote.com</span> con redirección 301 completa de axolotfinder.org.
            Matriz URL por URL con decisión, nueva URL, titles, metas, keywords, Schema y prioridad.
          </p>

          {/* Resumen dominios */}
          <div className="mt-8 grid sm:grid-cols-2 gap-4 max-w-2xl">
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
              <div className="flex items-center gap-2 text-emerald-800">
                <Globe className="w-4 h-4" />
                <span className="text-xs font-bold uppercase tracking-wide">Dominio principal</span>
              </div>
              <p className="mt-2 font-mono text-sm text-emerald-900 break-all">{PRIMARY_DOMAIN}</p>
            </div>
            <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
              <div className="flex items-center gap-2 text-amber-800">
                <ArrowRight className="w-4 h-4" />
                <span className="text-xs font-bold uppercase tracking-wide">Redirigir 301</span>
              </div>
              <p className="mt-2 font-mono text-sm text-amber-900 break-all">{ALTERNATE_DOMAIN} → {PRIMARY_DOMAIN}</p>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
        {/* Stats */}
        <section>
          <h2 className="font-heading text-xl font-bold mb-4">Resumen de la migración</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {[
              { label: 'URLs totales', value: stats.total, color: 'text-foreground' },
              { label: 'Prioridad 1', value: stats.p1, color: 'text-rose-600' },
              { label: 'Prioridad 2', value: stats.p2, color: 'text-amber-600' },
              { label: 'Prioridad 3', value: stats.p3, color: 'text-sky-600' },
              { label: 'Conservar', value: stats.conservar, color: 'text-emerald-600' },
              { label: 'Fusionar', value: stats.fusionar, color: 'text-amber-600' },
            ].map(s => (
              <div key={s.label} className="rounded-xl border border-border bg-card p-4 text-center">
                <p className={`font-heading text-2xl font-bold ${s.color}`}>{s.value}</p>
                <p className="text-xs text-muted-foreground mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Matriz de migración */}
        <section>
          <h2 className="font-heading text-xl font-bold mb-1">Matriz de migración URL por URL</h2>
          <p className="text-sm text-muted-foreground mb-6">Cada URL del sitio actual con su decisión, nueva URL, 301, title, meta description, keywords y Schema.</p>
          <MigrationTable
            rows={MIGRATION_MATRIX}
            seccionFilter={seccionFilter}
            setSeccionFilter={setSeccionFilter}
            prioridadFilter={prioridadFilter}
            setPrioridadFilter={setPrioridadFilter}
          />
        </section>

        {/* Reglas Cloudflare */}
        <section>
          <div className="flex items-center gap-2 mb-1">
            <Server className="w-5 h-5 text-primary" />
            <h2 className="font-heading text-xl font-bold">Reglas de redirect 301 en Cloudflare</h2>
          </div>
          <p className="text-sm text-muted-foreground mb-6">Los redirects dominio-a-dominio se configuran en Cloudflare (DNS), no dentro de la app. Estas son las reglas exactas a crear.</p>
          <div className="space-y-3">
            {CLOUDFLARE_REDIRECTS.map((r, i) => (
              <div key={i} className="rounded-xl border border-border p-4">
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-2 py-0.5 rounded-md bg-primary text-primary-foreground text-xs font-bold">{r.codigo}</span>
                  <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">{r.tipo}</span>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-center gap-2 font-mono text-xs">
                  <span className="text-muted-foreground break-all">{r.origen}</span>
                  <ArrowRight className="w-3 h-3 shrink-0 text-emerald-600 mx-auto sm:mx-1" />
                  <span className="text-foreground break-all">{r.destino}</span>
                </div>
                <p className="mt-2 text-xs text-muted-foreground">{r.descripcion}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Pasos Google Search Console */}
        <section>
          <div className="flex items-center gap-2 mb-1">
            <Search className="w-5 h-5 text-primary" />
            <h2 className="font-heading text-xl font-bold">Pasos en Google Search Console</h2>
          </div>
          <p className="text-sm text-muted-foreground mb-6">Para transferir la autoridad de dominio de axolotfinder.org a santuarioajolote.com.</p>
          <div className="space-y-3">
            {GSC_STEPS.map(step => (
              <div key={step.paso} className="rounded-xl border border-border p-4 flex gap-4">
                <span className="shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">{step.paso}</span>
                <div>
                  <p className="font-semibold text-sm text-foreground">{step.titulo}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{step.detalle}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Advertencia */}
        <section className="rounded-xl border border-amber-200 bg-amber-50 p-5">
          <div className="flex gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-sm text-amber-900">Notas importantes</h3>
              <ul className="mt-2 space-y-1 text-xs text-amber-800 list-disc list-inside">
                <li>Los redirects 301 dominio-a-dominio se configuran en Cloudflare, no en la app.</li>
                <li>La app ya genera canonicals, hreflang, Schema y geo-tags hacia santuarioajolote.com vía <code className="font-mono">src/lib/seoConfig.js</code>.</li>
                <li>Tras publicar, verificar en Search Console que las URLs se indexen bajo el nuevo dominio.</li>
                <li>Conservar el sitemap actualizado en <code className="font-mono">/sitemap.xml</code>.</li>
              </ul>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}