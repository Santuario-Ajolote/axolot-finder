import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Download, ZoomIn } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  TABLOIDES_CAUSAS, CAUSAS_EXTINCION, CICLO_REPRODUCTIVO, DIORAMAS_CANAL,
  ESPECIES_MEXICO, ILUSTRACIONES_DARK, FENOTIPOS, PROGRAMA_MELANISTICO,
  INFOGRAFIAS, ALL_ITEMS, CATEGORY_COLORS, TABS
} from './infografia-data';
import PageMeta from '@/components/SEO/PageMeta';
import { getPageSeo } from '@/lib/seoConfig';

function GalleryCard({ img, borderClass = 'border-border/60', bgClass = 'bg-card', titleClass = '', subtitleClass = 'text-muted-foreground', badgeClass, aspect = 'aspect-[4/3]', onClick }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`group rounded-2xl overflow-hidden border ${borderClass} ${bgClass} shadow hover:shadow-xl transition-all cursor-pointer`}
      onClick={() => onClick(img)}
    >
      <div className={`relative overflow-hidden ${aspect}`}>
        <img src={img.url} alt={img.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
          <ZoomIn className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity drop-shadow-lg" />
        </div>
        <div className="absolute top-2 left-2">
          <Badge className={`text-xs border ${badgeClass || CATEGORY_COLORS[img.category]}`}>{img.categoryLabel}</Badge>
        </div>
      </div>
      <div className={`p-3 space-y-1 ${bgClass}`}>
        <h3 className={`font-semibold text-sm leading-tight ${titleClass}`}>{img.title}</h3>
        <p className={`text-xs leading-relaxed line-clamp-2 ${subtitleClass}`}>{img.subtitle}</p>
        {img.genetics && (
          <div className="grid grid-cols-2 gap-1 text-xs pt-1 border-t border-border/50">
            <span className="text-muted-foreground">Genética:</span><span className="font-medium text-right">{img.genetics}</span>
            <span className="text-muted-foreground">Color:</span><span className="font-medium text-right">{img.color}</span>
            <span className="text-muted-foreground">Ojos:</span><span className="font-medium text-right">{img.eyes}</span>
            <span className="text-muted-foreground">Branquias:</span><span className="font-medium text-right">{img.gills}</span>
          </div>
        )}
      </div>
    </motion.div>
  );
}

function SectionHeader({ emoji, title, colorClass }) {
  return (
    <div className="flex items-center gap-3">
      <div className="h-px flex-1 bg-border" />
      <h2 className={`font-heading text-xl font-bold whitespace-nowrap ${colorClass}`}>{emoji} {title}</h2>
      <div className="h-px flex-1 bg-border" />
    </div>
  );
}

export default function InfografiaAI() {
  const [selected, setSelected] = useState(null);
  const [filter, setFilter] = useState('all');
  const seo = getPageSeo('infografiaAI', 'es');

  const getList = (f) => {
    const map = { tabloide: TABLOIDES_CAUSAS, extincion: CAUSAS_EXTINCION, reproductivo: CICLO_REPRODUCTIVO, diorama: DIORAMAS_CANAL, especie: ESPECIES_MEXICO, ilustracion: ILUSTRACIONES_DARK, fenotipo: FENOTIPOS, melanistico: PROGRAMA_MELANISTICO };
    if (f === 'all') return ALL_ITEMS;
    if (map[f]) return map[f];
    return INFOGRAFIAS.filter(i => i.category === f);
  };

  const lightboxList = selected ? getList(selected.category) : [];

  const handleDownload = (img) => {
    const a = document.createElement('a');
    a.href = img.url;
    a.download = `santuario-ajolote-${img.id}.png`;
    a.target = '_blank';
    a.click();
  };

  const show = (cat) => filter === 'all' || filter === cat;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      <PageMeta {...seo} />

      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-2">
        <h1 className="font-heading text-3xl font-bold">Santuario Ajolote · Infografías AI</h1>
        <p className="text-muted-foreground">
          Visualizaciones científicas generadas con IA — crisis ecológica, mapas del ANP Xochimilco, fenotipos y programa melanístico del <em>Ambystoma mexicanum</em>.
        </p>
      </motion.div>

      {/* Filter Tabs */}
      <div className="flex gap-2 flex-wrap">
        {TABS.map(tab => (
          <button key={tab.key} onClick={() => setFilter(tab.key)}
            className={`px-4 py-2 rounded-full text-sm font-medium border transition-all ${filter === tab.key ? 'bg-primary text-primary-foreground border-primary shadow' : 'bg-card border-border text-muted-foreground hover:bg-muted'}`}>
            {tab.label}
          </button>
        ))}
      </div>

      {/* Programa Melanístico */}
      {show('melanistico') && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
          <SectionHeader emoji="🖤" title="Programa Melanístico — Gen Recesivo para Reinserción" colorClass="text-white bg-gray-950 px-4 py-1 rounded-full" />
          <p className="text-sm text-muted-foreground text-center"><em>Ambystoma mexicanum</em> morfo melanístico · gen TYRP1 recesivo m/m · PCR, cría selectiva y reinserción en canales de Xochimilco</p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {PROGRAMA_MELANISTICO.map(img => <GalleryCard key={img.id} img={img} borderClass="border-gray-700/60" bgClass="bg-gray-950" titleClass="text-white" subtitleClass="text-gray-400" aspect="aspect-[2/3]" onClick={setSelected} />)}
          </div>
        </motion.div>
      )}

      {/* Tabloides */}
      {show('tabloide') && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
          <SectionHeader emoji="📰" title="Tabloides — 8 Causas de Extinción del Ajolote" colorClass="text-yellow-800" />
          <p className="text-sm text-muted-foreground text-center">Motores · Canchas · Drenaje · Urbanización · Corrupción · Chinamperos · Megaturismo · Crisis Genética — formato tabloide vertical</p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {TABLOIDES_CAUSAS.map(img => <GalleryCard key={img.id} img={img} borderClass="border-yellow-900/60" badgeClass="bg-yellow-950 text-yellow-200 border-yellow-700" aspect="aspect-[2/3]" onClick={setSelected} />)}
          </div>
        </motion.div>
      )}

      {/* Causas Extinción */}
      {show('extincion') && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
          <SectionHeader emoji="☠️" title="Las 5 Causas de la Extinción del Ajolote" colorClass="text-red-800" />
          <p className="text-sm text-muted-foreground text-center">Motores de gasolina · Canchas de fútbol · Eventos masivos · Coladeras · Urbanización ilegal — evidencia científica</p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CAUSAS_EXTINCION.map(img => <GalleryCard key={img.id} img={img} borderClass="border-red-900/60" badgeClass="bg-red-950 text-red-200 border-red-800" onClick={setSelected} />)}
          </div>
        </motion.div>
      )}

      {/* Ciclo Reproductivo */}
      {show('reproductivo') && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
          <SectionHeader emoji="🧬" title="Ciclo Reproductivo de la Salamandra Ajolote" colorClass="text-rose-800" />
          <p className="text-sm text-muted-foreground text-center"><em>Ambystoma mexicanum</em> · 5 fases: cortejo → fertilización → desarrollo embrionario → neotenia → ciclo anual</p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CICLO_REPRODUCTIVO.map(img => <GalleryCard key={img.id} img={img} borderClass="border-pink-900/60" badgeClass="bg-rose-950 text-pink-200 border-pink-800" onClick={setSelected} />)}
          </div>
        </motion.div>
      )}

      {/* Dioramas */}
      {show('diorama') && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
          <SectionHeader emoji="🌊" title="Diorama del Fondo del Canal — Sin Ajolotes" colorClass="text-cyan-800" />
          <p className="text-sm text-muted-foreground text-center">Ecosistema acuático del canal de Xochimilco · Macrófitas, peces goodéidos, invertebrados bénticos — fondo negro bioluminiscente</p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {DIORAMAS_CANAL.map(img => <GalleryCard key={img.id} img={img} borderClass="border-cyan-900/60" bgClass="bg-gray-950" titleClass="text-white" subtitleClass="text-gray-400" badgeClass="bg-blue-950 text-cyan-200 border-cyan-800" onClick={setSelected} />)}
          </div>
        </motion.div>
      )}

      {/* Especies */}
      {show('especie') && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
          <SectionHeader emoji="🦎" title="Las 17 Especies de Ajolotes de México" colorClass="text-emerald-800" />
          <p className="text-sm text-muted-foreground text-center">Género <em>Ambystoma</em> · Láminas científicas bioluminiscentes — solo los especímenes, sin texto</p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ESPECIES_MEXICO.map(img => <GalleryCard key={img.id} img={img} borderClass="border-emerald-900/60" bgClass="bg-gray-950" titleClass="text-white italic" subtitleClass="text-gray-400" badgeClass="bg-emerald-900 text-emerald-200 border-emerald-700" onClick={setSelected} />)}
          </div>
        </motion.div>
      )}

      {/* Ilustraciones Dark */}
      {show('ilustracion') && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
          <SectionHeader emoji="🌑" title="Ilustraciones Bioluminiscentes" colorClass="text-gray-800" />
          <p className="text-sm text-muted-foreground text-center">Todos los morfos de color del <em>Ambystoma mexicanum</em> — arte científico sin texto, solo los ejemplares</p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ILUSTRACIONES_DARK.map(img => <GalleryCard key={img.id} img={img} borderClass="border-gray-800/60" bgClass="bg-gray-950" titleClass="text-white" subtitleClass="text-gray-400" badgeClass="bg-gray-900 text-white border-gray-700" onClick={setSelected} />)}
          </div>
        </motion.div>
      )}

      {/* Fenotipos */}
      {show('fenotipo') && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
          <SectionHeader emoji="🎨" title="Guía de Fenotipos de Color" colorClass="text-violet-800" />
          <p className="text-sm text-muted-foreground text-center"><em>Ambystoma mexicanum</em> · Santuario Ajolote · Diseño gráfico científico con datos genéticos</p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FENOTIPOS.map(img => <GalleryCard key={img.id} img={img} borderClass="border-violet-200/60" badgeClass="bg-violet-100 text-violet-800 border-violet-200" onClick={setSelected} />)}
          </div>
        </motion.div>
      )}

      {/* Infografías / Mapas */}
      {(show('infografia') || show('mapa')) && (filter === 'all' || filter === 'infografia' || filter === 'mapa') && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
          {filter === 'all' && <SectionHeader emoji="📊" title="Infografías y Mapas del ANP" colorClass="" />}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {(filter === 'all' ? INFOGRAFIAS : INFOGRAFIAS.filter(i => i.category === filter)).map(img => <GalleryCard key={img.id} img={img} onClick={setSelected} />)}
          </div>
        </motion.div>
      )}

      {/* Lightbox */}
      <AnimatePresence>
        {selected && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 flex flex-col items-center justify-center p-4"
            onClick={() => setSelected(null)}>
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-w-5xl w-full" onClick={e => e.stopPropagation()}>
              <div className="flex items-start justify-between mb-3 gap-4">
                <div>
                  <Badge className={`text-xs border mb-1 ${CATEGORY_COLORS[selected.category]}`}>{selected.categoryLabel}</Badge>
                  <h2 className="text-white font-heading text-lg font-bold">{selected.title}</h2>
                  <p className="text-white/60 text-sm">{selected.subtitle}</p>
                </div>
                <div className="flex gap-2 shrink-0">
                  <Button size="sm" variant="secondary" onClick={() => handleDownload(selected)} className="gap-1">
                    <Download className="w-4 h-4" /> Descargar
                  </Button>
                  <Button size="icon" variant="ghost" className="text-white hover:bg-white/10" onClick={() => setSelected(null)}>
                    <X className="w-5 h-5" />
                  </Button>
                </div>
              </div>
              <img src={selected.url} alt={selected.title} className="w-full rounded-xl shadow-2xl max-h-[75vh] object-contain" />
              <div className="flex justify-center gap-2 mt-4">
                {lightboxList.map(img => (
                  <button key={img.id} onClick={() => setSelected(img)}
                    className={`w-2 h-2 rounded-full transition-all ${selected.id === img.id ? 'bg-white scale-125' : 'bg-white/30'}`} />
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}