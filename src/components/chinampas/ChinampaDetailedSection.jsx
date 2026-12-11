import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Leaf, Users, TrendingUp, MapPin, AlertCircle } from 'lucide-react';
import ChinampaCompactMap from './ChinampaCompactMap';

const PROJECT_PHOTOS = [
  {
    url: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/b46138a2c_chinampaantesdelarestauracion.jpg',
    caption: 'Antes de la restauración — terreno abandonado'
  },
  {
    url: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/739b5d0df_chinamparestaurada3.jpg',
    caption: 'Chinampa restaurada — recuperando el agua'
  },
  {
    url: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/0ed838bde_chinamparestaurada2.jpg',
    caption: 'Trabajo comunitario en campo'
  },
  {
    url: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/926072d7f_WhatsAppImage2026-05-14at1306332.jpg',
    caption: 'Preparación del suelo con técnica ancestral'
  },
  {
    url: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/f488d6416_chinampaychinamperoconsuobramaestrafotoprincipal.jpg',
    caption: 'Chinampero con su obra maestra'
  },
  {
    url: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/14074f73c_chinamparestaurada.jpg',
    caption: 'Chinampa restaurada lista para producción'
  }
];

export default function ChinampaDetailedSection() {
  const { data: chinampaProject } = useQuery({
    queryKey: ['chinampaProject'],
    queryFn: async () => {
      const projects = await base44.entities.ChinampaProject.filter({ name: 'Xochimilco 3000m²' });
      return projects[0] || null;
    },
    refetchInterval: 10000
  });

  const { data: parcels = [] } = useQuery({
    queryKey: ['chinampaParcels'],
    queryFn: async () => base44.entities.ChinampaParcel.list('-created_date', 500),
    refetchInterval: 10000
  });

  if (!chinampaProject) return null;

  const parcelsOwned = parcels.filter(p => p.status === 'owned').length;
  const parcelsAvailable = parcels.filter(p => p.status === 'available').length;
  const completionPercentage = chinampaProject.total_parcels > 0
    ? (parcelsOwned / chinampaProject.total_parcels) * 100
    : 0;
  const totalRevenue = chinampaProject.total_revenue || 0;

  return (
    <div className="space-y-8">

      {/* Discurso principal */}
      <Card className="border-2 border-emerald-200 bg-gradient-to-br from-emerald-50 to-green-50 overflow-hidden">
        <CardContent className="pt-8 pb-8">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <Badge className="bg-emerald-600 text-white text-sm px-4 py-1">Proyecto de Conservación Ancestral</Badge>
            <h2 className="font-heading text-3xl font-bold text-emerald-900 leading-tight">
              Tus Ajolopesos Rescatan una Técnica de 3,000 Años
            </h2>
            <p className="text-emerald-800 leading-relaxed text-base">
              Las chinampas son uno de los sistemas agrícolas más ingeniosos que la humanidad ha creado. 
              Nacidas en el corazón del Valle de México hace más de tres milenios, estas "islas flotantes" 
              fueron el sustento del Imperio Mexica y el hogar original del ajolote. Hoy, están desapareciendo.
            </p>
            <p className="text-emerald-700 leading-relaxed text-sm">
              Cada Ajolopeso que inviertes en una parcela virtual financia directamente la restauración física 
              de chinampas abandonadas en Xochimilco. Trabajamos con <strong>chinamperos locales</strong> — guardianes 
              de un conocimiento ancestral transmitido de generación en generación — para recuperar la técnica 
              tradicional de construcción: capas de vegetación acuática, lodo lacustre y raíces entretejidas 
              que crean tierra fértil sobre el agua. Sin maquinaria. Con las manos y la memoria de los pueblos.
            </p>
            <p className="text-emerald-900 font-semibold text-base">
              Restaurar una chinampa es restaurar el hábitat del ajolote. Es devolver el agua. Es salvar una cultura.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Estadísticas en tiempo real */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl border-2 border-emerald-200 p-5 text-center shadow-sm">
          <p className="text-xs text-emerald-700 font-semibold uppercase tracking-wide">Parcelas Vendidas</p>
          <p className="text-4xl font-bold text-emerald-600 mt-1">{parcelsOwned}</p>
          <p className="text-xs text-muted-foreground mt-1">de {chinampaProject.total_parcels} totales</p>
        </div>
        <div className="bg-white rounded-xl border-2 border-blue-200 p-5 text-center shadow-sm">
          <p className="text-xs text-blue-700 font-semibold uppercase tracking-wide">Disponibles</p>
          <p className="text-4xl font-bold text-blue-600 mt-1">{parcelsAvailable}</p>
          <p className="text-xs text-muted-foreground mt-1">parcelas libres</p>
        </div>
        <div className="bg-white rounded-xl border-2 border-amber-200 p-5 text-center shadow-sm">
          <p className="text-xs text-amber-700 font-semibold uppercase tracking-wide">Restauración</p>
          <p className="text-4xl font-bold text-amber-600 mt-1">{Math.round(completionPercentage)}%</p>
          <p className="text-xs text-muted-foreground mt-1">completado</p>
        </div>
        <div className="bg-white rounded-xl border-2 border-purple-200 p-5 text-center shadow-sm">
          <p className="text-xs text-purple-700 font-semibold uppercase tracking-wide">Ajolopesos</p>
          <p className="text-4xl font-bold text-purple-600 mt-1">{totalRevenue.toLocaleString()}</p>
          <p className="text-xs text-muted-foreground mt-1">recaudados</p>
        </div>
      </div>

      {/* Barra de progreso */}
      <div className="space-y-2">
        <div className="flex justify-between text-sm text-muted-foreground">
          <span>Progreso de restauración</span>
          <span>{Math.round(completionPercentage)}% — {parcelsOwned} de {chinampaProject.total_parcels} parcelas</span>
        </div>
        <div className="w-full bg-muted rounded-full h-4 overflow-hidden">
          <div
            className="bg-gradient-to-r from-emerald-500 to-green-400 h-4 rounded-full transition-all duration-700"
            style={{ width: `${Math.min(completionPercentage, 100)}%` }}
          />
        </div>
      </div>

      {/* Galería de fotos del proyecto */}
      <div className="space-y-3">
        <h3 className="font-heading text-xl font-bold text-foreground">El Proyecto en Fotos</h3>
        <p className="text-sm text-muted-foreground">Imágenes reales del trabajo de restauración en Xochimilco</p>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {PROJECT_PHOTOS.map((photo, idx) => (
            <div key={idx} className="relative overflow-hidden rounded-xl group">
              <img
                src={photo.url}
                alt={photo.caption}
                className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-end">
                <p className="text-white text-xs p-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 font-medium">
                  {photo.caption}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Tres columnas */}
      <div className="grid md:grid-cols-3 gap-4">
        <Card className="border-l-4 border-l-emerald-500">
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <Leaf className="w-4 h-4 text-emerald-600" />
              Técnica Ancestral
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm text-muted-foreground">
            <p>La chinampa se construye capas sobre capas: tule, lodo del lago, raíces y semillas. Un sistema vivo que se autoregula.</p>
            <ul className="space-y-1 text-xs">
              <li>✓ Conocimiento mexica milenario</li>
              <li>✓ Sin agroquímicos ni maquinaria</li>
              <li>✓ Suelo de alta fertilidad natural</li>
            </ul>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-blue-500">
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-blue-600" />
              Cómo Participas
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm text-muted-foreground">
            <p>Tu parcela virtual representa trabajo real en campo. Cada compra financia directamente a los chinamperos.</p>
            <ul className="space-y-1 text-xs">
              <li>1. Adquiere una parcela (9 m²)</li>
              <li>2. Recibe tu certificado digital</li>
              <li>3. Monitorea el impacto en tiempo real</li>
            </ul>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-purple-500">
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-purple-600" />
              Términos del Contrato
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm text-muted-foreground">
            <p>Propiedad digital renovable y transferible con impacto ambiental verificable.</p>
            <ul className="space-y-1 text-xs">
              <li>• Duración: 1 año renovable</li>
              <li>• Opciones: Renovar o vender</li>
              <li>• Beneficio: Certificado + monitoreo</li>
            </ul>
          </CardContent>
        </Card>
      </div>

      {/* Desglose de financiamiento */}
      <Card>
        <CardHeader className="bg-gradient-to-r from-accent/10 to-primary/10">
          <CardTitle className="text-lg">¿A dónde van tus Ajolopesos?</CardTitle>
          <CardDescription>Distribución transparente de cada parcela adquirida</CardDescription>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: 'Restauración de Chinampas', value: '40%', color: 'bg-emerald-100', textColor: 'text-emerald-700' },
              { label: 'Infraestructura Hídrica', value: '25%', color: 'bg-blue-100', textColor: 'text-blue-700' },
              { label: 'Monitoreo Ecológico', value: '20%', color: 'bg-purple-100', textColor: 'text-purple-700' },
              { label: 'Comunidad Chinampera', value: '15%', color: 'bg-amber-100', textColor: 'text-amber-700' }
            ].map((item, idx) => (
              <div key={idx} className={`${item.color} rounded-lg p-4 text-center`}>
                <p className={`text-xs font-semibold ${item.textColor} leading-tight`}>{item.label}</p>
                <p className={`text-2xl font-bold ${item.textColor} mt-1`}>{item.value}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Seleccionar Parcela */}
      <Card>
        <CardHeader className="bg-gradient-to-r from-emerald-50 to-green-50">
          <CardTitle className="flex items-center gap-2 text-lg">
            <MapPin className="w-5 h-5 text-emerald-600" />
            Selecciona tu Parcela en el Mapa
          </CardTitle>
          <CardDescription>
            Haz clic en una parcela disponible (verde) para iniciar la compra
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-6">
          <ChinampaCompactMap />
        </CardContent>
      </Card>
    </div>
  );
}