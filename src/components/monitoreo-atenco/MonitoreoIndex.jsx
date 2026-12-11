import React from 'react';
import { SECCIONES } from '@/lib/monitoreoAtencoContent';

export default function MonitoreoIndex({ lang }) {
  return (
    <nav className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-emerald-100 no-print">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-2">
        <div className="flex gap-1 overflow-x-auto scrollbar-thin">
          {SECCIONES.map((s) => (
            <a key={s.id} href={`#${s.id}`}
              className="flex-shrink-0 text-[11px] sm:text-xs font-medium text-emerald-700 hover:text-emerald-900 hover:bg-emerald-50 rounded-lg px-2.5 py-1.5 transition-colors whitespace-nowrap">
              <span className="text-emerald-400 mr-1">{s.num}.</span>
              {lang === 'es' ? s.titulo : s.titulo_en}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}