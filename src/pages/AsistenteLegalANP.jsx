import React, { useEffect, useState } from 'react';
import { Loader2, AlertTriangle, MessageSquareText, BookOpen, FileText } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import SeoHead from '@/components/SEO/SeoHead';
import { getPageSeo } from '@/lib/seoConfig';
import ANPHero from '@/components/legal-anp/ANPHero';
import LegalChat from '@/components/legal-anp/LegalChat';
import CanalesOficiales from '@/components/legal-anp/CanalesOficiales';
import AutoridadesList from '@/components/legal-anp/AutoridadesList';
import DatosANP from '@/components/legal-anp/DatosANP';
import BorradorDenuncia from '@/components/legal-anp/BorradorDenuncia';

const SEO_FALLBACK = {
  title: 'Abogado del ANP Xochimilco | Consulta legal y denuncias ambientales — Santuario Ajolote',
  description:
    'Asistente legal del Área Natural Protegida Ejidos de Xochimilco y San Gregorio Atlapulco: qué es legal dentro del ANP, fundamento jurídico, autoridades responsables, canales oficiales de denuncia y borradores de denuncia popular.',
  keywords:
    'ANP Xochimilco, asesoría legal ambiental, denuncia ambiental CDMX, PROFEPA, PAOT, CONAGUA, LGEEPA, Plan de Manejo, ejidos de Xochimilco',
  canonical: 'https://axolotfinder.org/asistente-legal-anp',
  ogType: 'website',
};

const SECCIONES = [
  {
    value: 'consulta',
    icon: MessageSquareText,
    title: 'Consultar',
    text: 'Pregunta qué está permitido en el ANP',
  },
  {
    value: 'directorio',
    icon: BookOpen,
    title: 'Directorio',
    text: 'Leyes, autoridades y canales',
  },
  {
    value: 'denuncia',
    icon: FileText,
    title: 'Denunciar',
    text: 'Genera tu borrador de denuncia',
  },
];

export default function AsistenteLegalANP() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const seo = getPageSeo('asistenteLegalANP', 'es') || SEO_FALLBACK;

  useEffect(() => {
    base44.functions
      .invoke('anpLegalConsult', { mode: 'directorio' })
      .then((res) => {
        if (res.data?.error) setError('No se pudo cargar el directorio oficial.');
        else setData(res.data);
      })
      .catch(() => setError('No se pudo cargar el directorio oficial.'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <SeoHead {...seo} />

      <ANPHero />

      <Tabs defaultValue="consulta" className="w-full">
        <TabsList className="grid grid-cols-3 gap-2 w-full h-auto p-0 bg-transparent">
          {SECCIONES.map((s) => (
            <TabsTrigger
              key={s.value}
              value={s.value}
              className="group flex flex-col items-start gap-1 h-auto rounded-2xl border border-emerald-200 bg-white px-3 py-2.5 text-left shadow-sm transition-all hover:border-emerald-400 hover:shadow data-[state=active]:bg-emerald-900 data-[state=active]:border-emerald-900 data-[state=active]:text-white"
            >
              <span className="flex items-center gap-1.5 text-xs sm:text-sm font-bold">
                <s.icon className="w-3.5 h-3.5 text-emerald-700 group-data-[state=active]:text-amber-300" />
                {s.title}
              </span>
              <span className="hidden sm:block text-[10px] leading-tight text-muted-foreground group-data-[state=active]:text-emerald-100/80">
                {s.text}
              </span>
            </TabsTrigger>
          ))}
        </TabsList>

        <TabsContent value="consulta" className="mt-4">
          <LegalChat />
        </TabsContent>

        <TabsContent value="directorio" className="mt-4 space-y-5">
          {loading && (
            <div className="flex items-center gap-2 text-sm text-muted-foreground py-8 justify-center">
              <Loader2 className="w-4 h-4 animate-spin" /> Cargando directorio oficial…
            </div>
          )}
          {error && <p className="text-sm text-red-600">{error}</p>}
          {data && (
            <>
              <DatosANP anp={data.anp} mapas={data.mapas} marcoLegal={data.marcoLegal} />
              <div>
                <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-800 mb-2">
                  <span className="w-1.5 h-4 rounded-full bg-amber-400" />
                  Canales oficiales de denuncia
                </p>
                <CanalesOficiales canales={data.canales} />
              </div>
              <div>
                <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-800 mb-2">
                  <span className="w-1.5 h-4 rounded-full bg-amber-400" />
                  Responsables del manejo del ANP
                </p>
                <AutoridadesList autoridades={data.autoridades} />
              </div>
            </>
          )}
        </TabsContent>

        <TabsContent value="denuncia" className="mt-4">
          <BorradorDenuncia tipos={data?.tiposDenuncia || []} />
        </TabsContent>
      </Tabs>

      <p className="flex items-start gap-1.5 text-[11px] text-muted-foreground bg-muted/60 rounded-xl px-3 py-2.5 mt-5 leading-relaxed">
        <AlertTriangle className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" />
        Orientación informativa basada en fuentes oficiales; no sustituye la asesoría de una persona abogada
        ni la representación legal. Ante riesgo inmediato o flagrancia, llama al 911.
      </p>
    </div>
  );
}