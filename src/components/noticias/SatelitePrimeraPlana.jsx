import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function SatelitePrimeraPlana({
  compact = false,
  title = 'Estamos perdiendo el humedal',
  summary = 'Imágenes satelitales, decretos y denuncias reconstruyen el avance urbano sobre el borde chinampero de Xochimilco y el recorte de su área protegida.',
}) {
  const Heading = compact ? 'h3' : 'h2';

  return (
    <article className="overflow-hidden border border-[#8b8171] bg-[#faf4e7] text-[#292018]">
      <Link to="/satelite" className="group block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a32d24]">
        <figure className="relative">
          <img src="/satelite-paot/borde-2026-dic.jpg" alt="Vista satelital de la zona chinampera y el borde urbano de Xochimilco" className={compact ? 'h-44 w-full object-cover sm:h-52' : 'h-52 w-full object-cover sm:h-72'} />
          <figcaption className="absolute bottom-0 left-0 bg-black/80 px-3 py-1 text-xs text-white">Sentinel-2 · 6 de diciembre de 2026</figcaption>
        </figure>
        <div className="space-y-3 p-4 sm:p-6">
          <p className="text-xs font-black uppercase tracking-widest text-[#963126]">Primera plana · Investigación documental</p>
          <Heading className="font-heading text-3xl font-black leading-tight sm:text-4xl group-hover:underline">{title}</Heading>
          <p className="max-w-2xl text-sm leading-relaxed sm:text-base">{summary}</p>
          <span className="inline-flex items-center gap-2 font-bold text-[#963126] underline underline-offset-4">Leer investigación <ArrowRight aria-hidden="true" className="size-4" /></span>
        </div>
      </Link>
    </article>
  );
}
