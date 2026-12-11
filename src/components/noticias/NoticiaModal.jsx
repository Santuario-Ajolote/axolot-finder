import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { X, ExternalLink, Calendar, Newspaper, MapPin } from 'lucide-react';
import { TEMA_CONFIG, formatFecha, getNoticiaImage, getTema, parseMeta } from '@/lib/noticiasConfig';

export default function NoticiaModal({ doc, onClose }) {
  const meta = parseMeta(doc);
  const cfg = TEMA_CONFIG[getTema(doc)];

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-4" onClick={onClose}>
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
      <motion.article
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.22 }}
        onClick={(e) => e.stopPropagation()}
        className="relative z-10 max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-t-3xl bg-card shadow-2xl sm:rounded-3xl"
      >
        <div className="relative aspect-[16/9] w-full overflow-hidden">
          <img src={getNoticiaImage(doc)} alt={doc.name} className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
          <button
            onClick={onClose}
            className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-sm hover:bg-black/70"
            aria-label="Cerrar"
          >
            <X className="h-4 w-4" />
          </button>
          <span className={`absolute left-3 top-3 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ${cfg.chip}`}>
            {cfg.label}
          </span>
        </div>

        <div className="space-y-4 p-5 sm:p-7">
          <h2 className="font-heading text-xl font-bold leading-snug text-foreground sm:text-2xl">{doc.name}</h2>

          <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-muted-foreground">
            {doc.author && (
              <span className="inline-flex items-center gap-1.5">
                <Newspaper className="h-3.5 w-3.5" /> {doc.author}
              </span>
            )}
            {doc.year && (
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5" /> {formatFecha(doc.year)}
              </span>
            )}
            {meta.lugar && (
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5" /> {meta.lugar}
              </span>
            )}
          </div>

          <div className="whitespace-pre-line border-l-4 border-primary/40 bg-muted/40 px-4 py-3 text-sm leading-relaxed text-foreground/90">
            {doc.description}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
            {meta.url ? (
              <a
                href={meta.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
              >
                Ver artículo original <ExternalLink className="h-3.5 w-3.5" />
              </a>
            ) : (
              <span className="text-xs text-muted-foreground">Publicado por la redacción de Santuario Ajolote</span>
            )}
            <span className="text-[11px] text-muted-foreground">
              {meta.verificado ? 'Fuente verificada' : 'Nota editorial'}
            </span>
          </div>
        </div>
      </motion.article>
    </div>
  );
}