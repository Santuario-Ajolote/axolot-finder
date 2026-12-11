import React, { useState } from 'react';
import { Download, Play, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import PageMeta from '@/components/SEO/PageMeta';
import { getPageSeo } from '@/lib/seoConfig';

const series = [
  {
    id: 'amaneceres',
    label: '🌅 Amaneceres Xochimilco',
    badge: { text: '🌅 Video Musical', color: 'bg-orange-100 text-orange-800' },
    videos: [
      {
        id: 1,
        url: 'https://media.base44.com/videos/public/6a0001949163ade945a0c48b/35a7c3c29_generated_video.mp4',
        title: 'Amanecer en el Canal',
        description: 'Ajolotes negros en el canal de Xochimilco con luz dorada del amanecer, trajineras y niebla matutina'
      },
      {
        id: 2,
        url: 'https://media.base44.com/videos/public/6a0001949163ade945a0c48b/09b9a8aad_generated_video.mp4',
        title: 'Hora Azul - Bajo el Agua',
        description: 'Amanecer azul, ajolote negro en silueta con luz ámbar filtrándose entre raíces de ahuejote'
      },
      {
        id: 3,
        url: 'https://media.base44.com/videos/public/6a0001949163ade945a0c48b/d573e1a33_generated_video.mp4',
        title: 'Rayos Dorados del Alba',
        description: 'Ajolotes melanoides en el fondo del canal con rayos solares de amanecer entre chinampas y cielo naranja'
      },
      {
        id: 4,
        url: 'https://media.base44.com/videos/public/6a0001949163ade945a0c48b/ca3fb1850_generated_video.mp4',
        title: 'Espejo del Amanecer',
        description: 'Ajolote negro en la superficie del canal con branquias abiertas, cielo naranja reflejado en el agua'
      },
      {
        id: 5,
        url: 'https://media.base44.com/videos/public/6a0001949163ade945a0c48b/d734fefca_generated_video.mp4',
        title: 'Rayos de Luz Bajo el Canal',
        description: 'Ajolote negro nadando entre vegetación sumergida con rayos de amanecer, pájaros en cielo rosa'
      },
      {
        id: 6,
        url: 'https://media.base44.com/videos/public/6a0001949163ade945a0c48b/1ce6aa09a_generated_video.mp4',
        title: 'Silueta Mística',
        description: 'Silueta de ajolote negro contra cielo naranja intenso reflejado en el canal, flores mexicanas flotando'
      },
      {
        id: 7,
        url: 'https://media.base44.com/videos/public/6a0001949163ade945a0c48b/5485abaf3_generated_video.mp4',
        title: 'Vista Aérea del Alba',
        description: 'Red de canales de Xochimilco al amanecer con ajolotes negros visibles en agua cristalina, trajineras de colores'
      },
    ]
  },
  {
    id: 'rapera',
    label: '🎤 Rapera Ajolote',
    badge: { text: '📱 TikTok / Reels', color: 'bg-pink-100 text-pink-800' },
    videos: [
      {
        id: 1,
        url: 'https://media.base44.com/videos/public/6a0001949163ade945a0c48b/14ee9dfde_generated_video.mp4',
        title: 'Rapera del Humedal',
        description: 'Mujer mexicana morena rapera con decoraciones de ajolote cantando en el humedal destruido de Xochimilco'
      },
      {
        id: 2,
        url: 'https://media.base44.com/videos/public/6a0001949163ade945a0c48b/65a241a6a_generated_video.mp4',
        title: 'Atardecer en el Canal',
        description: 'Rapera ajolote con micrófono al atardecer en los canales contaminados, outfit teal y rosa'
      },
      {
        id: 3,
        url: 'https://media.base44.com/videos/public/6a0001949163ade945a0c48b/297291404_generated_video.mp4',
        title: 'Close Up - Pasión Rapera',
        description: 'Close up intenso, maquillaje dramático con glitter, aretes de ajolote, cantando con emoción'
      },
      {
        id: 4,
        url: 'https://media.base44.com/videos/public/6a0001949163ade945a0c48b/6b742be90_generated_video.mp4',
        title: 'Trajinera Abandonada',
        description: 'Caminando entre trajineras abandonadas del humedal, outfit rapper ajolote, atmósfera de niebla'
      },
      {
        id: 5,
        url: 'https://media.base44.com/videos/public/6a0001949163ade945a0c48b/d56aad56d_generated_video.mp4',
        title: 'Freestyle entre el Humo',
        description: 'Freestyle con humo dramático, chaqueta teal con parches de ajolote, cadenas doradas'
      },
      {
        id: 6,
        url: 'https://media.base44.com/videos/public/6a0001949163ade945a0c48b/1e68a0020_generated_video.mp4',
        title: 'Canal Degradado',
        description: 'Rapera frente a canal ecológicamente destruido, agua estancada, cielo gris, energía urbana'
      },
      {
        id: 7,
        url: 'https://media.base44.com/videos/public/6a0001949163ade945a0c48b/4aa56e60b_generated_video.mp4',
        title: 'Zona de Desastre',
        description: 'Canta con pasión junto al agua contaminada, juncos muertos, iluminación dramática cinematográfica'
      },
    ]
  }
];

export default function VideoGaleria() {
  const [selected, setSelected] = useState(null);
  const [activeSerie, setActiveSerie] = useState('amaneceres');
  const seo = getPageSeo('videoGaleria', 'es');

  const currentSerie = series.find(s => s.id === activeSerie);

  const handleDownload = async (video) => {
    const response = await fetch(video.url);
    const blob = await response.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${video.title.replace(/\s+/g, '_')}.mp4`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-background p-6">
      <PageMeta {...seo} />
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="font-heading text-3xl font-bold text-foreground mb-2">
            🎬 Galería de Videos IA
          </h1>
          <p className="text-muted-foreground">
            Videos generados con inteligencia artificial — Formato TikTok/Reels 9:16
          </p>
        </div>

        {/* Series tabs */}
        <div className="flex gap-2 mb-6 flex-wrap">
          {series.map(s => (
            <button
              key={s.id}
              onClick={() => setActiveSerie(s.id)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all border ${
                activeSerie === s.id
                  ? 'bg-primary text-primary-foreground border-primary shadow'
                  : 'bg-card text-foreground border-border hover:bg-muted'
              }`}
            >
              {s.label}
              <span className="ml-2 text-xs opacity-70">({s.videos.length})</span>
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {currentSerie.videos.map(video => (
            <div key={video.id} className="rounded-xl border border-border bg-card overflow-hidden shadow-sm hover:shadow-md transition-shadow">
              {/* Video preview */}
              <div
                className="relative bg-black cursor-pointer group"
                style={{ aspectRatio: '9/16' }}
                onClick={() => setSelected(video)}
              >
                <video
                  src={video.url}
                  className="w-full h-full object-cover"
                  muted
                  loop
                  playsInline
                  onMouseEnter={e => e.target.play()}
                  onMouseLeave={e => { e.target.pause(); e.target.currentTime = 0; }}
                />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/30">
                  <Play className="w-12 h-12 text-white" />
                </div>
              </div>

              {/* Info */}
              <div className="p-3">
                <Badge className={`text-xs ${currentSerie.badge.color} mb-2`}>{currentSerie.badge.text}</Badge>
                <h3 className="font-semibold text-sm text-foreground mb-1 line-clamp-2">
                  {video.title}
                </h3>
                <p className="text-xs text-muted-foreground mb-3 line-clamp-2">
                  {video.description}
                </p>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" className="flex-1 text-xs" onClick={() => setSelected(video)}>
                    <Play className="w-3 h-3 mr-1" /> Ver
                  </Button>
                  <Button size="sm" className="flex-1 text-xs" onClick={() => handleDownload(video)}>
                    <Download className="w-3 h-3 mr-1" /> Descargar
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal reproductor */}
      {selected && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4" onClick={() => setSelected(null)}>
          <div className="relative max-w-sm w-full" onClick={e => e.stopPropagation()}>
            <button
              className="absolute -top-10 right-0 text-white hover:text-gray-300"
              onClick={() => setSelected(null)}
            >
              <X className="w-8 h-8" />
            </button>
            <video
              src={selected.url}
              controls
              autoPlay
              className="w-full rounded-xl"
              style={{ maxHeight: '85vh' }}
            />
            <div className="mt-3 flex gap-2 justify-between items-center">
              <div>
                <h3 className="text-white font-semibold">{selected.title}</h3>
                <p className="text-gray-400 text-sm">{selected.description}</p>
              </div>
              <Button onClick={() => handleDownload(selected)}>
                <Download className="w-4 h-4 mr-2" /> Descargar
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}