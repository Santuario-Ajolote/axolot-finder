import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { motion, AnimatePresence } from 'framer-motion';
import { base44 } from '@/api/base44Client';
import { Badge } from '@/components/ui/badge';
import { ExternalLink, FileText, User, Calendar, Building2, X, ChevronDown, ChevronUp, Globe2 } from 'lucide-react';

const TYPE_CONFIG = {
  articulo:       { label: 'Artículo',          label_en: 'Article',        emoji: '📄', color: 'bg-blue-100 text-blue-800 border-blue-200' },
  tesis:          { label: 'Tesis',             label_en: 'Thesis',         emoji: '🎓', color: 'bg-purple-100 text-purple-800 border-purple-200' },
  tesis_doctoral: { label: 'Tesis Doctoral',    label_en: 'PhD Thesis',     emoji: '🏛️', color: 'bg-indigo-100 text-indigo-800 border-indigo-200' },
  reporte:        { label: 'Reporte Técnico',   label_en: 'Report',         emoji: '📊', color: 'bg-amber-100 text-amber-800 border-amber-200' },
  libro:          { label: 'Libro',             label_en: 'Book',           emoji: '📚', color: 'bg-emerald-100 text-emerald-800 border-emerald-200' },
  capitulo:       { label: 'Capítulo',          label_en: 'Chapter',        emoji: '📖', color: 'bg-teal-100 text-teal-800 border-teal-200' },
  ponencia:       { label: 'Ponencia',          label_en: 'Conference',     emoji: '🎤', color: 'bg-rose-100 text-rose-800 border-rose-200' },
  otro:           { label: 'Otro',              label_en: 'Other',          emoji: '📋', color: 'bg-gray-100 text-gray-800 border-gray-200' },
};

const LANG_FLAGS = { es: '🇲🇽', en: '🇺🇸', fr: '🇫🇷', de: '🇩🇪', pt: '🇧🇷', other: '🌍' };

const TAG_COLORS = {
  'Conservación': 'bg-amber-100 text-amber-800', 'Regeneración': 'bg-primary/10 text-primary',
  'Genómica': 'bg-blue-100 text-blue-800', 'Neurobiología': 'bg-purple-100 text-purple-800',
  'Xochimilco': 'bg-emerald-100 text-emerald-800', 'eDNA': 'bg-teal-100 text-teal-800',
  'CRISPR': 'bg-violet-100 text-violet-800', 'Chinampas': 'bg-green-100 text-green-800',
  'Ecología': 'bg-lime-100 text-lime-800', 'Extinción': 'bg-red-100 text-red-800',
};

function PubModal({ pub, onClose, lang }) {
  const [showFull, setShowFull] = useState(false);
  const typeCfg = TYPE_CONFIG[pub.publication_type] || TYPE_CONFIG.otro;
  const hasMore = pub.full_text && pub.full_text.length > 50;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 10 }}
        className="relative z-10 bg-card rounded-2xl shadow-2xl max-w-xl w-full max-h-[88vh] overflow-y-auto"
        onClick={e => e.stopPropagation()}
      >
        <div className="h-1.5 w-full rounded-t-2xl bg-gradient-to-r from-emerald-500 via-teal-400 to-blue-500" />
        <div className="p-6 space-y-4">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-2 flex-wrap flex-1">
              <span className="text-xl">{typeCfg.emoji}</span>
              <Badge className={`text-xs border ${typeCfg.color}`}>{lang === 'en' ? typeCfg.label_en : typeCfg.label}</Badge>
              <span className="text-base">{LANG_FLAGS[pub.language] || '🌍'}</span>
              {pub.year && <span className="text-xs bg-muted px-2 py-0.5 rounded-full text-muted-foreground">{pub.year}</span>}
            </div>
            <button onClick={onClose} className="w-7 h-7 rounded-full bg-muted hover:bg-muted/80 flex items-center justify-center shrink-0">
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          <h2 className="font-heading font-bold text-lg leading-snug">{pub.title}</h2>
          {pub.title_en && pub.title_en !== pub.title && (
            <p className="text-sm text-muted-foreground italic">{pub.title_en}</p>
          )}

          <div className="flex flex-col gap-1.5 text-xs text-muted-foreground bg-muted/30 rounded-xl p-3">
            <div className="flex items-center gap-1.5"><User className="w-3.5 h-3.5 text-blue-400" /><span>{pub.authors}</span></div>
            <div className="flex items-center gap-1.5"><Building2 className="w-3.5 h-3.5 text-purple-400" /><span>{pub.institution}{pub.country ? ` · ${pub.country}` : ''}</span></div>
            {pub.journal && <div className="flex items-center gap-1.5"><FileText className="w-3.5 h-3.5 text-emerald-400" /><span>{pub.journal}</span></div>}
          </div>

          <div className="bg-muted/20 rounded-xl p-4 border-l-4 border-emerald-400 space-y-2">
            <p className="text-xs font-bold text-muted-foreground uppercase tracking-wide">{lang === 'en' ? 'Abstract' : 'Resumen'}</p>
            <p className="text-sm leading-relaxed text-foreground/90">{pub.abstract}</p>
          </div>

          {hasMore && (
            <div>
              <button onClick={() => setShowFull(!showFull)}
                className="flex items-center gap-1 text-xs text-primary hover:underline font-medium">
                {showFull
                  ? <><ChevronUp className="w-3 h-3" />{lang === 'en' ? 'Show less' : 'Leer menos'}</>
                  : <><ChevronDown className="w-3 h-3" />{lang === 'en' ? 'Read full content' : 'Leer contenido completo'}</>}
              </button>
              {showFull && (
                <div className="mt-3 bg-muted/20 rounded-xl p-4">
                  <p className="text-sm leading-relaxed text-foreground/85 whitespace-pre-line">{pub.full_text}</p>
                </div>
              )}
            </div>
          )}

          {pub.tags?.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {pub.tags.map(tag => (
                <span key={tag} className={`text-xs px-2 py-0.5 rounded-full font-medium ${TAG_COLORS[tag] || 'bg-secondary text-secondary-foreground'}`}>{tag}</span>
              ))}
            </div>
          )}

          <div className="flex flex-wrap gap-3 pt-2 border-t border-border">
            {pub.doi && (
              <a href={pub.doi.startsWith('http') ? pub.doi : `https://doi.org/${pub.doi}`}
                target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-xs text-primary border border-primary/30 rounded-xl px-3 py-1.5 hover:bg-primary/5 transition-colors font-medium">
                <ExternalLink className="w-3 h-3" /> {lang === 'en' ? 'View publication' : 'Ver publicación'}
              </a>
            )}
            {pub.file_urls?.map((url, i) => (
              <a key={i} href={url} target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-xs bg-muted border border-border rounded-xl px-3 py-1.5 hover:bg-muted/80 transition-colors font-medium">
                📎 {lang === 'en' ? 'File' : 'Archivo'} {pub.file_urls.length > 1 ? i + 1 : ''}
              </a>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default function CommunityPublications({ lang = 'es' }) {
  const [selected, setSelected] = useState(null);
  const [typeFilter, setTypeFilter] = useState('all');

  const { data: pubs = [], isLoading } = useQuery({
    queryKey: ['community-publications'],
    queryFn: () => base44.entities.ScientificPublication.filter({ status: 'approved' }, '-created_date', 200),
    staleTime: 5 * 60 * 1000,
  });

  const filtered = typeFilter === 'all' ? pubs : pubs.filter(p => p.publication_type === typeFilter);
  const types = [...new Set(pubs.map(p => p.publication_type))];

  if (isLoading) return <div className="py-8 text-center text-sm text-muted-foreground">Cargando publicaciones...</div>;
  if (pubs.length === 0) return null;

  return (
    <div className="mt-8 space-y-5">
      {/* Section header */}
      <div className="rounded-2xl bg-gradient-to-r from-teal-700 via-emerald-700 to-teal-700 px-5 py-4 flex items-center gap-3">
        <Globe2 className="w-6 h-6 text-teal-200 shrink-0" />
        <div>
          <h3 className="font-heading font-bold text-white text-base">
            {lang === 'en' ? 'Community Contributions' : 'Contribuciones de la Comunidad'}
          </h3>
          <p className="text-teal-100 text-xs">
            {pubs.length} {lang === 'en' ? 'publications submitted by researchers & public' : 'publicaciones enviadas por investigadores y público'}
          </p>
        </div>
      </div>

      {/* Type filter */}
      {types.length > 1 && (
        <div className="flex flex-wrap gap-1.5">
          <button onClick={() => setTypeFilter('all')}
            className={`px-3 py-1 rounded-xl text-xs font-medium transition-all ${typeFilter === 'all' ? 'bg-teal-600 text-white' : 'bg-muted text-muted-foreground hover:bg-teal-50 hover:text-teal-700'}`}>
            {lang === 'en' ? 'All' : 'Todos'}
          </button>
          {types.map(type => {
            const cfg = TYPE_CONFIG[type] || TYPE_CONFIG.otro;
            return (
              <button key={type} onClick={() => setTypeFilter(type)}
                className={`px-3 py-1 rounded-xl text-xs font-medium transition-all ${typeFilter === type ? 'bg-teal-600 text-white' : 'bg-muted text-muted-foreground hover:bg-teal-50 hover:text-teal-700'}`}>
                {cfg.emoji} {lang === 'en' ? cfg.label_en : cfg.label}
              </button>
            );
          })}
        </div>
      )}

      {/* Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((pub, i) => {
          const typeCfg = TYPE_CONFIG[pub.publication_type] || TYPE_CONFIG.otro;
          return (
            <motion.button
              key={pub.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.03 }}
              onClick={() => setSelected(pub)}
              className="rounded-2xl border border-border bg-card shadow-sm hover:shadow-md hover:border-teal-300 transition-all text-left group flex flex-col overflow-hidden cursor-pointer"
            >
              <div className="h-1 bg-gradient-to-r from-teal-500 via-emerald-400 to-blue-400" />
              <div className="p-4 flex flex-col gap-2 flex-1">
                <div className="flex items-start gap-2">
                  <span className="text-lg">{typeCfg.emoji}</span>
                  <div className="flex flex-wrap gap-1 flex-1">
                    <Badge className={`text-xs border ${typeCfg.color}`}>{lang === 'en' ? typeCfg.label_en : typeCfg.label}</Badge>
                    <span className="text-sm">{LANG_FLAGS[pub.language] || '🌍'}</span>
                    {pub.year && <span className="text-xs text-muted-foreground">{pub.year}</span>}
                  </div>
                </div>
                <h4 className="font-heading font-bold text-sm leading-snug line-clamp-2 group-hover:text-teal-700 transition-colors">{pub.title}</h4>
                <p className="text-xs text-muted-foreground font-medium">{pub.authors}</p>
                <p className="text-xs text-muted-foreground">{pub.institution}{pub.country ? ` · ${pub.country}` : ''}</p>
                <p className="text-xs text-foreground/70 leading-relaxed line-clamp-3 flex-1">{pub.abstract}</p>
                <div className="flex flex-wrap gap-1 mt-1">
                  {pub.tags?.slice(0, 3).map(tag => (
                    <span key={tag} className={`text-xs px-1.5 py-0.5 rounded-full font-medium ${TAG_COLORS[tag] || 'bg-secondary text-secondary-foreground'}`}>{tag}</span>
                  ))}
                </div>
                <span className="text-xs text-teal-600 font-medium group-hover:underline mt-1">
                  {lang === 'en' ? 'Read more →' : 'Leer más →'}
                </span>
              </div>
            </motion.button>
          );
        })}
      </div>

      <AnimatePresence>
        {selected && <PubModal pub={selected} onClose={() => setSelected(null)} lang={lang} />}
      </AnimatePresence>
    </div>
  );
}