import React from 'react';
import { KIZAMAN_LOGO } from '@/lib/kizamanConfig';
import { GrecaBand, GlyphDivider } from '@/components/kizaman/MexicaGlyphs';

const META = ['Xochimilco · humedal de Xólotl', 'Cada semana', 'La Voz del Humedal'];

// Cabecera editorial de la columna de opinión semanal
export default function KizamanMasthead() {
  return (
    <header className="overflow-hidden border-y-[3px] border-double border-foreground/80 bg-gradient-to-b from-card via-card to-secondary/50">
      <GrecaBand className="h-2.5 w-full text-foreground/25" />

      <div className="relative px-4 py-6 text-center sm:px-10 sm:py-8">
        <span className="pointer-events-none absolute inset-y-4 left-2 hidden w-px bg-foreground/15 sm:block" />
        <span className="pointer-events-none absolute inset-y-4 right-2 hidden w-px bg-foreground/15 sm:block" />

        <div className="flex items-center justify-center gap-2">
          <span className="h-px w-6 bg-foreground/40 sm:w-12" />
          <p className="text-[9px] font-bold uppercase tracking-[0.26em] text-red-700 sm:text-[10px]">
            Columna de opinión
          </p>
          <span className="h-1 w-1 rotate-45 bg-red-700" />
          <p className="text-[9px] font-bold uppercase tracking-[0.26em] text-muted-foreground sm:text-[10px]">
            Semanal
          </p>
          <span className="h-px w-6 bg-foreground/40 sm:w-12" />
        </div>

        <h1 className="sr-only">El Kizamán, el Perro del Agua</h1>

        <img
          src={KIZAMAN_LOGO}
          alt="El Kizamán, el Perro del Agua"
          className="mx-auto mt-3 h-28 w-auto object-contain sm:h-36"
        />

        <GlyphDivider className="mt-3 justify-center" />

        <p className="mx-auto mt-3 max-w-md font-heading text-[13px] italic leading-relaxed text-foreground/80 sm:text-sm">
          Voz ficticia del humedal. Cada semana, el guardián que Xólotl dejó en la orilla del canal
          cuenta lo que ve en Xochimilco.
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 border-t-2 border-foreground/80 bg-primary px-3 py-2 text-primary-foreground">
        {META.map((item, i) => (
          <React.Fragment key={item}>
            {i > 0 && <span className="h-1 w-1 rotate-45 bg-accent" aria-hidden="true" />}
            <span className="text-[9px] font-bold uppercase tracking-[0.16em]">{item}</span>
          </React.Fragment>
        ))}
      </div>

      <GrecaBand className="h-2.5 w-full rotate-180 text-foreground/25" />
    </header>
  );
}