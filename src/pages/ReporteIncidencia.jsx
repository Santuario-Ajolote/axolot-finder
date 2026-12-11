import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import PageMeta from '@/components/SEO/PageMeta';
import { getPageSeo } from '@/lib/seoConfig';
import DenunciaHero from '@/components/reporte/DenunciaHero';
import IncidenteForm from '@/components/reporte/IncidenteForm';
import IncidenciasPanel from '@/components/reporte/IncidenciasPanel';

export default function ReporteIncidencia() {
  const { data: incidencias = [] } = useQuery({
    queryKey: ['incidencias'],
    queryFn: () => base44.entities.EnvironmentalReport.list('-created_date', 200),
    refetchInterval: 10000,
  });

  const validCoords = incidencias.filter((r) => r.latitude && r.longitude);

  return (
    <div className="overflow-hidden">
      <PageMeta {...getPageSeo('reporteIncidencia', 'es')} />

      {/* Cabecera gráfica de denuncia */}
      <DenunciaHero total={incidencias.length} conUbicacion={validCoords.length} />

      {/* Formulario + mapa de incidencias */}
      <section id="denuncia-form" className="scroll-mt-24 px-4 pb-2 pt-8 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mb-4 flex items-center gap-2">
            <span className="h-6 w-2 rounded-full bg-destructive" />
            <span className="text-xs font-bold uppercase tracking-widest text-destructive">
              Documenta y ubica · Mapa público de incidencias
            </span>
          </div>
          <div className="grid items-start gap-6 lg:grid-cols-2">
            <IncidenteForm />
            <IncidenciasPanel incidencias={incidencias} />
          </div>
        </div>
      </section>
    </div>
  );
}