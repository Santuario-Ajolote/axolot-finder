import React from 'react';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Radio } from 'lucide-react';

// Ticker de última hora del periódico
export default function NewsMonitor({ items = [], count24h = 0, lastUpdate }) {
  const [index, setIndex] = useState(0);
  const titulares = items.slice(0, 6);

  useEffect(() => {
    setIndex(0);
  }, [items.length]);

  useEffect(() => {
    if (titulares.length < 2) return;
    const timer = setInterval(() => setIndex((i) => (i + 1) % titulares.length), 6000);
    return () => clearInterval(timer);
  }, [titulares.length]);

  const actual = titulares[index];

  return (
    <div className="flex items-stretch overflow-hidden rounded-md border border-border bg-card">
      <div className="flex flex-shrink-0 items-center gap-1.5 bg-red-600 px-3 text-[10px] font-black uppercase tracking-[0.16em] text-white">
        <span className="relative flex h-1.5 w-1.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-75" />
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-white" />
        </span>
        Última hora
      </div>

      <div className="flex min-h-[2.75rem] flex-1 items-center px-3">
        {actual ? (
          <AnimatePresence mode="wait">
            <motion.a
              key={actual.id}
              href={urlDe(actual)}
              target={urlDe(actual) ? '_blank' : undefined}
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
              className="line-clamp-2 text-sm font-medium leading-snug text-foreground hover:text-primary hover:underline"
            >
              {actual.name}
            </motion.a>
          </AnimatePresence>
        ) : (
          <p className="text-sm text-muted-foreground">Redacción en espera de nuevas notas verificadas.</p>
        )}
      </div>

      <div className="hidden flex-shrink-0 flex-col items-end justify-center border-l border-border px-3 text-[10px] text-muted-foreground sm:flex">
        <span className="flex items-center gap-1 font-semibold uppercase tracking-wider">
          <Radio className="h-3 w-3" /> {count24h} en 24 h
        </span>
        {lastUpdate && <span>Actualizado {lastUpdate}</span>}
      </div>
    </div>
  );
}

function urlDe(doc) {
  try { return JSON.parse(doc.admin_notes || '{}').url || ''; } catch { return ''; }
}