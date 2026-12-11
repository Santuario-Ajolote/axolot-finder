import React from 'react';
import { motion } from 'framer-motion';
import { Newspaper, FileText } from 'lucide-react';
import { NARRATIVA_CIRCULACION } from '@/lib/cempasuchilContent';

export default function NarrativaCirculacion() {
  const { antetitulo, titulo, bajada, parrafos, caja } = NARRATIVA_CIRCULACION;

  const renderParrafo = (p, i) => {
    if (p.tipo === 'lead') {
      return (
        <p key={i} className="text-base font-medium text-foreground leading-relaxed mb-4 first-line:tracking-wide">
          <span className="float-left mr-2 mt-1 font-heading text-3xl font-bold text-purple-700 leading-none">
            {p.texto.charAt(0)}
          </span>
          {p.texto.slice(1)}
        </p>
      );
    }
    if (p.tipo === 'subhead') {
      return (
        <h4 key={i} className="font-heading text-lg font-bold text-foreground mt-5 mb-2 flex items-center gap-2">
          <span className="w-1 h-5 bg-purple-600 rounded-full" />
          {p.texto}
        </h4>
      );
    }
    return (
      <p key={i} className="text-sm text-muted-foreground leading-relaxed mb-3">
        {p.texto}
      </p>
    );
  };

  return (
    <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
      {/* Antetítulo */}
      <div className="flex items-center gap-2 mb-2">
        <Newspaper className="w-4 h-4 text-purple-600" />
        <span className="text-xs font-bold uppercase tracking-widest text-purple-700">{antetitulo}</span>
      </div>

      {/* Titular */}
      <h3 className="font-heading text-xl sm:text-2xl font-bold text-foreground mb-2 leading-tight">
        {titulo}
      </h3>

      {/* Bajada */}
      <p className="text-sm italic text-muted-foreground mb-4 leading-relaxed border-l-2 border-purple-300 pl-3">
        {bajada}
      </p>

      {/* Cuerpo narrativo */}
      <div className="space-y-1">
        {parrafos.map(renderParrafo)}
      </div>
    </div>
  );
}