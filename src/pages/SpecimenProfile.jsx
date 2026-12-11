import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { ArrowLeft, Dna, MapPin, Calendar, Users, DollarSign, Activity, Microscope, Building2 } from 'lucide-react';
import MediaGallery from '@/components/specimen/MediaGallery';
import SpecimenMap from '@/components/specimen/SpecimenMap';
import DownloadPDFButton from '@/components/shared/DownloadPDFButton';
import PageMeta from '@/components/SEO/PageMeta';
import { getPageSeo, buildCanonical } from '@/lib/seoConfig';

const originLabels = {
  wild_xochimilco: 'Xochimilco (silvestre)', wild_chalco: 'Chalco (silvestre)',
  captive_mexico: 'Cautiverio (México)', captive_international: 'Cautiverio (Internacional)',
  laboratory: 'Laboratorio', unknown: 'Desconocido'
};

const morphLabels = {
  wild_type: 'Silvestre', leucistic: 'Leucístico', albino: 'Albino',
  melanoid: 'Melanoide', golden: 'Dorado', copper: 'Cobre', chimera: 'Quimera', other: 'Otro'
};

const morphColors = {
  wild_type: 'bg-emerald-100 text-emerald-800 border-emerald-200',
  leucistic: 'bg-slate-100 text-slate-700 border-slate-200',
  albino: 'bg-pink-50 text-pink-700 border-pink-200',
  melanoid: 'bg-zinc-800 text-zinc-100 border-zinc-700',
  golden: 'bg-yellow-100 text-yellow-800 border-yellow-200',
  copper: 'bg-orange-100 text-orange-800 border-orange-200',
  chimera: 'bg-purple-100 text-purple-800 border-purple-200',
  other: 'bg-secondary text-secondary-foreground border-border',
};

const healthLabels = {
  healthy: 'Saludable', breeding: 'En reproducción',
  quarantine: 'Cuarentena', treatment: 'En tratamiento', deceased: 'Fallecido'
};

const healthColors = {
  healthy: 'bg-primary/10 text-primary border-primary/20',
  breeding: 'bg-accent/10 text-accent-foreground border-accent/20',
  quarantine: 'bg-yellow-100 text-yellow-800 border-yellow-200',
  treatment: 'bg-blue-100 text-blue-800 border-blue-200',
  deceased: 'bg-destructive/10 text-destructive border-destructive/20',
};

const sexLabels = { male: 'Macho ♂', female: 'Hembra ♀', unknown: 'Desconocido' };

const projectStatusColors = {
  planning: 'bg-blue-100 text-blue-800',
  active: 'bg-primary/10 text-primary',
  paused: 'bg-accent/10 text-accent-foreground',
  completed: 'bg-emerald-100 text-emerald-800',
};
const projectStatusLabels = {
  planning: 'Planificación', active: 'Activo', paused: 'Pausado', completed: 'Completado'
};

// Morph visual indicator component
function MorphVisual({ morph }) {
  const gradients = {
    wild_type: 'from-emerald-700 via-emerald-500 to-emerald-400',
    leucistic: 'from-slate-100 via-white to-slate-200',
    albino: 'from-pink-100 via-white to-pink-50',
    melanoid: 'from-zinc-900 via-zinc-700 to-zinc-500',
    golden: 'from-yellow-400 via-amber-300 to-yellow-200',
    copper: 'from-orange-600 via-orange-400 to-amber-300',
    chimera: 'from-purple-500 via-pink-400 to-yellow-300',
    other: 'from-teal-400 via-cyan-300 to-sky-200',
  };

  return (
    <div className={`w-full h-full rounded-full bg-gradient-to-br ${gradients[morph] || gradients.other} opacity-80`} />
  );
}

// Genetic history timeline (simulated from lineage + creation dates)
function GeneticTimeline({ record }) {
  const events = [
    { date: record.created_date?.split('T')[0] || '—', label: 'Registro inicial', description: `Espécimen registrado en ${record.location_facility || 'instalación desconocida'}` },
    record.lineage && { date: '—', label: 'Asignación de linaje', description: `Linaje: ${record.lineage}` },
    record.health_status === 'breeding' && { date: '—', label: 'Programa reproductivo', description: 'Espécimen incorporado al programa de reproducción' },
    record.health_status === 'quarantine' && { date: '—', label: 'Cuarentena preventiva', description: 'En proceso de evaluación sanitaria' },
  ].filter(Boolean);

  return (
    <div className="relative">
      <div className="absolute left-4 top-0 bottom-0 w-px bg-border" />
      <div className="space-y-6">
        {events.map((ev, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 + i * 0.1 }}
            className="flex gap-4 pl-0"
          >
            <div className="relative z-10 w-8 h-8 rounded-full bg-primary/10 border-2 border-primary/30 flex items-center justify-center flex-shrink-0">
              <div className="w-2 h-2 rounded-full bg-primary" />
            </div>
            <div className="pt-0.5 pb-2">
              <p className="font-medium text-sm">{ev.label}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{ev.description}</p>
              {ev.date !== '—' && <p className="text-xs text-muted-foreground/60 mt-0.5">{ev.date}</p>}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default function SpecimenProfile() {
  const { id } = useParams();
  const lng = 'es';
  const baseSeo = getPageSeo('specimenProfile', lng);
  const seo = { ...baseSeo, canonical: buildCanonical(`/genetics/${id}`) };

  const { data: record, isLoading: loadingRecord } = useQuery({
    queryKey: ['genetic-record', id],
    queryFn: async () => {
      const all = await base44.entities.GeneticRecord.list('-created_date', 200);
      return all.find(r => r.id === id) || null;
    },
  });

  const { data: allRecords = [] } = useQuery({
    queryKey: ['genetics'],
    queryFn: () => base44.entities.GeneticRecord.list('-created_date', 200),
  });

  const { data: projects = [] } = useQuery({
    queryKey: ['projects'],
    queryFn: () => base44.entities.ConservationProject.list('-created_date', 50),
  });

  // Associate projects: match by region or facility keyword overlap
  const associatedProjects = projects.filter(p => {
    if (!record) return false;
    const regionMatch = record.location_facility && p.region && (
      p.region.toLowerCase().includes('nacional') ||
      record.location_facility.toLowerCase().split(' ').some(w => w.length > 4 && p.region?.toLowerCase().includes(w))
    );
    const activeBreeding = p.status === 'active' && record.health_status === 'breeding';
    return regionMatch || activeBreeding;
  });

  // Parent records
  const parents = allRecords.filter(r =>
    record?.parent_specimen_ids?.includes(r.id) || record?.parent_specimen_ids?.includes(r.specimen_id)
  );

  if (loadingRecord) {
    return (
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="animate-pulse space-y-6">
          <div className="h-8 w-48 bg-secondary rounded-xl" />
          <div className="h-64 bg-secondary rounded-2xl" />
          <div className="grid grid-cols-2 gap-4">
            <div className="h-40 bg-secondary rounded-2xl" />
            <div className="h-40 bg-secondary rounded-2xl" />
          </div>
        </div>
      </div>
    );
  }

  if (!record) {
    return (
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <Dna className="w-12 h-12 mx-auto text-muted-foreground/30 mb-4" />
        <p className="text-muted-foreground">Espécimen no encontrado.</p>
        <Link to="/genetics"><button className="mt-4 text-primary text-sm underline">Volver a la base genética</button></Link>
      </div>
    );
  }

  const diversityScore = record.genetic_diversity_score ?? null;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <PageMeta {...seo} />
      {/* Back + PDF */}
      <div className="flex items-center justify-between mb-6">
        <Link to="/genetics">
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Volver a Base Genética
          </motion.div>
        </Link>
        <DownloadPDFButton record={record} projects={associatedProjects} />
      </div>

      {/* Hero Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-card rounded-3xl border border-border/50 overflow-hidden shadow-lg shadow-primary/5 mb-6"
      >
        <div className="bg-gradient-to-br from-primary/10 via-primary/5 to-accent/10 px-8 py-10">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
            {/* Morph Visual Avatar */}
            <div className="relative flex-shrink-0">
              <div className="w-24 h-24 rounded-2xl border-4 border-white/50 shadow-lg overflow-hidden bg-white/20">
                <MorphVisual morph={record.color_morph} />
              </div>
              {record.color_morph && (
                <div className="absolute -bottom-2 -right-2">
                  <Badge className={`text-xs border ${morphColors[record.color_morph] || morphColors.other}`}>
                    {morphLabels[record.color_morph] || record.color_morph}
                  </Badge>
                </div>
              )}
            </div>

            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-3 mb-1">
                <h1 className="font-heading text-4xl font-bold">{record.name}</h1>
                {record.health_status && (
                  <Badge className={`border ${healthColors[record.health_status] || ''}`}>
                    {healthLabels[record.health_status]}
                  </Badge>
                )}
              </div>
              <p className="font-mono text-sm text-muted-foreground mb-3">{record.specimen_id}</p>
              <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                {record.origin && (
                  <span className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5" />
                    {originLabels[record.origin]}
                  </span>
                )}
                {record.age_months && (
                  <span className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" />
                    {record.age_months} meses
                  </span>
                )}
                {record.sex && (
                  <span className="flex items-center gap-1.5">
                    <Activity className="w-3.5 h-3.5" />
                    {sexLabels[record.sex] || record.sex}
                  </span>
                )}
                {record.location_facility && (
                  <span className="flex items-center gap-1.5">
                    <Building2 className="w-3.5 h-3.5" />
                    {record.location_facility}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Diversity Score Bar */}
        {diversityScore !== null && (
          <div className="px-8 py-5 border-t border-border/50">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium flex items-center gap-2">
                <Dna className="w-4 h-4 text-primary" /> Índice de Diversidad Genética
              </span>
              <span className="text-2xl font-heading font-bold text-primary">{diversityScore}%</span>
            </div>
            <Progress value={diversityScore} className="h-3" />
            <p className="text-xs text-muted-foreground mt-2">
              {diversityScore >= 80 ? '✓ Alta diversidad genética — contribución prioritaria al programa reproductivo'
                : diversityScore >= 55 ? '~ Diversidad moderada — monitoreo continuo recomendado'
                : '⚠ Baja diversidad — requiere estrategia de enriquecimiento genético'}
            </p>
          </div>
        )}
      </motion.div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left column */}
        <div className="lg:col-span-2 space-y-6">

          {/* Morfo de Color */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <Card className="rounded-2xl border-border/50">
              <CardHeader className="pb-3">
                <CardTitle className="font-heading text-lg flex items-center gap-2">
                  <Microscope className="w-5 h-5 text-primary" /> Caracterización del Morfo
                </CardTitle>
              </CardHeader>
              <CardContent>
                {record.color_morph ? (
                  <div className="flex gap-5 items-start">
                    <div className="w-20 h-20 rounded-2xl border border-border/50 overflow-hidden shadow-md flex-shrink-0">
                      <MorphVisual morph={record.color_morph} />
                    </div>
                    <div className="space-y-2">
                      <div>
                        <p className="font-heading text-xl font-semibold">{morphLabels[record.color_morph]}</p>
                        <Badge className={`mt-1 border text-xs ${morphColors[record.color_morph] || ''}`}>
                          {record.color_morph}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {record.color_morph === 'wild_type' && 'Pigmentación natural oscura con manchas. Morfo ancestral de Xochimilco.'}
                        {record.color_morph === 'leucistic' && 'Pigmentación reducida con ojos oscuros. Alta demanda en programas de conservación.'}
                        {record.color_morph === 'albino' && 'Ausencia total de melanina. Ojos rojizos. Sensibilidad a la luz.'}
                        {record.color_morph === 'melanoid' && 'Hiperpigmentación total sin iridóforos. Aspecto completamente negro.'}
                        {record.color_morph === 'golden' && 'Variante con pigmentación dorada-amarillenta. Originada en líneas de laboratorio.'}
                        {record.color_morph === 'copper' && 'Pigmentación cobriza característica. Variante estable con buena viabilidad reproductiva.'}
                        {record.color_morph === 'chimera' && 'Combinación genética de dos morfos. Extremadamente raro, de alto valor para la investigación.'}
                        {record.color_morph === 'other' && 'Morfo no clasificado en categorías estándar.'}
                      </p>
                    </div>
                  </div>
                ) : (
                  <p className="text-muted-foreground text-sm">Sin morfo registrado.</p>
                )}

                {record.lineage && (
                  <>
                    <Separator className="my-4" />
                    <div>
                      <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Linaje registrado</p>
                      <p className="font-medium">{record.lineage}</p>
                    </div>
                  </>
                )}
              </CardContent>
            </Card>
          </motion.div>

          {/* Genetic History Timeline */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <Card className="rounded-2xl border-border/50">
              <CardHeader className="pb-3">
                <CardTitle className="font-heading text-lg flex items-center gap-2">
                  <Activity className="w-5 h-5 text-primary" /> Historial Genético
                </CardTitle>
              </CardHeader>
              <CardContent>
                <GeneticTimeline record={record} />

                {record.notes && (
                  <>
                    <Separator className="my-4" />
                    <div>
                      <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2">Notas del investigador</p>
                      <p className="text-sm leading-relaxed bg-secondary/50 rounded-xl p-3">{record.notes}</p>
                    </div>
                  </>
                )}
              </CardContent>
            </Card>
          </motion.div>

          {/* Specimen Map */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
            <SpecimenMap specimenId={record.id} locationFacility={record.location_facility} />
          </motion.div>

          {/* Media Gallery */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            <MediaGallery specimenId={record.id} />
          </motion.div>

          {/* Associated Projects */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            <Card className="rounded-2xl border-border/50">
              <CardHeader className="pb-3">
                <CardTitle className="font-heading text-lg flex items-center gap-2">
                  <Users className="w-5 h-5 text-primary" /> Proyectos de Conservación Asociados
                </CardTitle>
              </CardHeader>
              <CardContent>
                {associatedProjects.length > 0 ? (
                  <div className="space-y-4">
                    {associatedProjects.map(p => {
                      const fundingPct = p.funding_goal ? Math.min(100, Math.round(((p.funding_current || 0) / p.funding_goal) * 100)) : 0;
                      return (
                        <div key={p.id} className="rounded-xl border border-border/50 p-4 hover:border-primary/30 transition-colors">
                          <div className="flex items-start justify-between mb-2">
                            <p className="font-heading font-semibold">{p.name}</p>
                            <Badge variant="secondary" className={projectStatusColors[p.status] || ''}>
                              {projectStatusLabels[p.status] || p.status}
                            </Badge>
                          </div>
                          {p.description && <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{p.description}</p>}
                          <div className="space-y-2 text-xs text-muted-foreground">
                            {p.region && <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{p.region}</span>}
                            {p.funding_goal > 0 && (
                              <div>
                                <div className="flex justify-between mb-1">
                                  <span className="flex items-center gap-1"><DollarSign className="w-3 h-3" />Financiamiento</span>
                                  <span>${(p.funding_current || 0).toLocaleString()} / ${p.funding_goal.toLocaleString()}</span>
                                </div>
                                <Progress value={fundingPct} className="h-1.5" />
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="flex flex-col items-center py-8 text-muted-foreground">
                    <Users className="w-8 h-8 mb-2 text-muted-foreground/30" />
                    <p className="text-sm">Sin proyectos asociados actualmente</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Right column — sidebar */}
        <div className="space-y-6">
          {/* Quick Stats */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
            <Card className="rounded-2xl border-border/50">
              <CardHeader className="pb-3">
                <CardTitle className="font-heading text-base">Ficha del Espécimen</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                {[
                  { label: 'ID', value: record.specimen_id, mono: true },
                  { label: 'Especie', value: 'Ambystoma mexicanum' },
                  { label: 'Origen', value: originLabels[record.origin] || record.origin },
                  { label: 'Sexo', value: sexLabels[record.sex] || '—' },
                  { label: 'Edad', value: record.age_months ? `${record.age_months} meses` : '—' },
                  { label: 'Instalación', value: record.location_facility || '—' },
                ].map(item => (
                  <div key={item.label} className="flex justify-between gap-2">
                    <span className="text-muted-foreground flex-shrink-0">{item.label}</span>
                    <span className={`font-medium text-right ${item.mono ? 'font-mono text-xs' : ''}`}>{item.value}</span>
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.div>

          {/* Parents */}
          {parents.length > 0 && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
              <Card className="rounded-2xl border-border/50">
                <CardHeader className="pb-3">
                  <CardTitle className="font-heading text-base">Progenitores</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {parents.map(p => (
                    <Link key={p.id} to={`/genetics/${p.id}`}>
                      <div className="flex items-center gap-3 p-2 rounded-xl hover:bg-secondary transition-colors cursor-pointer">
                        <div className="w-8 h-8 rounded-full overflow-hidden border border-border/50">
                          <MorphVisual morph={p.color_morph} />
                        </div>
                        <div>
                          <p className="text-sm font-medium">{p.name}</p>
                          <p className="text-xs text-muted-foreground font-mono">{p.specimen_id}</p>
                        </div>
                      </div>
                    </Link>
                  ))}
                </CardContent>
              </Card>
            </motion.div>
          )}

          {/* Other specimens from same lineage */}
          {record.lineage && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}>
              <Card className="rounded-2xl border-border/50">
                <CardHeader className="pb-3">
                  <CardTitle className="font-heading text-base">Mismo Linaje</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  {allRecords.filter(r => r.id !== record.id && r.lineage === record.lineage).slice(0, 4).length > 0 ? (
                    allRecords.filter(r => r.id !== record.id && r.lineage === record.lineage).slice(0, 4).map(r => (
                      <Link key={r.id} to={`/genetics/${r.id}`}>
                        <div className="flex items-center gap-3 p-2 rounded-xl hover:bg-secondary transition-colors cursor-pointer">
                          <div className="w-8 h-8 rounded-full overflow-hidden border border-border/50">
                            <MorphVisual morph={r.color_morph} />
                          </div>
                          <div>
                            <p className="text-sm font-medium">{r.name}</p>
                            <p className="text-xs text-muted-foreground">{morphLabels[r.color_morph] || '—'}</p>
                          </div>
                          {r.genetic_diversity_score != null && (
                            <span className="ml-auto text-xs font-mono text-primary">{r.genetic_diversity_score}%</span>
                          )}
                        </div>
                      </Link>
                    ))
                  ) : (
                    <p className="text-sm text-muted-foreground">Sin otros especímenes del mismo linaje.</p>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}