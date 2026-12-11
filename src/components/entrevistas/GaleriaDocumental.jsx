import React, { useState } from 'react';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';
import { Maximize2 } from 'lucide-react';
import { MEDIA } from '@/lib/entrevistaBastida';

export default function GaleriaDocumental({ title, intro, captions, ui }) {
  const [open, setOpen] = useState(null);

  return (
    <section aria-labelledby="galeria" className="border-t-2 border-foreground pt-6">
      <h2 id="galeria" className="font-heading text-[1.7rem] font-bold leading-tight sm:text-[2rem]">
        {title}
      </h2>
      {intro && <p className="mt-2 max-w-[60ch] text-[13px] leading-relaxed text-muted-foreground">{intro}</p>}

      <div className="mt-5 grid grid-cols-2 gap-px bg-border lg:grid-cols-3">
        {MEDIA.galeria.map((img, i) => (
          <figure key={img.url} className="group relative bg-background">
            <button
              type="button"
              onClick={() => setOpen(i)}
              className="block w-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              aria-label={`${ui.enlarge}: ${captions[i] || img.alt}`}
            >
              <img
                src={img.url}
                alt={img.alt}
                loading="lazy"
                decoding="async"
                className="aspect-[4/3] w-full object-cover transition-opacity duration-200 group-hover:opacity-90"
              />
              <span className="absolute right-2 top-2 bg-background/85 p-1 opacity-0 transition-opacity group-hover:opacity-100">
                <Maximize2 className="h-3.5 w-3.5 text-foreground" aria-hidden="true" />
              </span>
            </button>
            <figcaption className="px-1 pb-3 pt-2 text-[10.5px] leading-snug text-muted-foreground">
              {captions[i]} <span className="mt-0.5 block font-semibold uppercase tracking-[0.06em]">{img.credit}</span>
            </figcaption>
          </figure>
        ))}
      </div>

      <Dialog open={open !== null} onOpenChange={(v) => !v && setOpen(null)}>
        <DialogContent className="max-w-4xl border-border bg-background p-3 sm:p-4">
          {open !== null && (
            <>
              <DialogTitle className="sr-only">{captions[open] || MEDIA.galeria[open].alt}</DialogTitle>
              <img
                src={MEDIA.galeria[open].url}
                alt={MEDIA.galeria[open].alt}
                className="max-h-[75vh] w-full object-contain"
              />
              <p className="text-[11px] leading-snug text-muted-foreground">
                {captions[open]} <span className="font-semibold uppercase tracking-[0.06em]">· {MEDIA.galeria[open].credit}</span>
              </p>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}