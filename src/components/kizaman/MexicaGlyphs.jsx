import React, { useId } from 'react';
import { cn } from '@/lib/utils';

// Banda de grecas (xicalcoliuhqui) — motivo repetido de la plástica mexica
export function GrecaBand({ className = '' }) {
  const patternId = `greca-${useId().replace(/:/g, '')}`;
  return (
    <svg aria-hidden="true" className={className}>
      <defs>
        <pattern id={patternId} width="12" height="10" patternUnits="userSpaceOnUse">
          <path d="M0 9H12M3 9V3H9V6" fill="none" stroke="currentColor" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${patternId})`} />
    </svg>
  );
}

// Ornamento de cuentas de jade y diamantes rojos
export function GlyphDivider({ className = '' }) {
  return (
    <span aria-hidden="true" className={cn('inline-flex items-center gap-1.5', className)}>
      <span className="h-1 w-1 rotate-45 bg-red-700" />
      <span className="h-1.5 w-1.5 rotate-45 border border-foreground/45" />
      <span className="h-2 w-2 rotate-45 border border-emerald-700/70 bg-emerald-700/10" />
      <span className="h-1.5 w-1.5 rotate-45 border border-foreground/45" />
      <span className="h-1 w-1 rotate-45 bg-red-700" />
    </span>
  );
}