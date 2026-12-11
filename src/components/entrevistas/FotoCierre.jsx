import React from 'react';
import { MEDIA } from '@/lib/entrevistaBastida';

export default function FotoCierre({ caption }) {
  return (
    <figure className="mt-12 border-t-2 border-foreground pb-14 pt-6">
      <img
        src={MEDIA.secundaria.url}
        alt={MEDIA.secundaria.alt}
        loading="lazy"
        decoding="async"
        className="mx-auto aspect-[16/10] w-full object-cover sm:aspect-[21/9]"
      />
      <figcaption className="mt-3 flex flex-col items-center gap-1 text-center text-[11.5px] leading-snug text-muted-foreground sm:flex-row sm:items-baseline sm:justify-between sm:text-left">
        <span className="max-w-[70ch]">{caption}</span>
        <span className="whitespace-nowrap font-semibold uppercase tracking-[0.08em]">
          {MEDIA.secundaria.credit}
        </span>
      </figcaption>
    </figure>
  );
}