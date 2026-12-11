import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { Newspaper, ArrowRight } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { NOTICIAS_IMAGES, esReciente, parseMeta } from '@/lib/noticiasConfig';

// Banner destacado del portal de noticias dentro del Observatorio
export default function ObservatorioNoticiasBanner() {
  const { data: docs = [] } = useQuery({
    queryKey: ['noticias-portal'],
    queryFn: () => base44.entities.HistoricalDocument.list('-created_date', 120),
    staleTime: 3 * 60 * 1000,
  });

  const noticias = docs.filter((d) => d.document_type === 'noticia_automatica' && d.status === 'approved');
  const recientes = noticias.filter((d) => esReciente(d, 24));
  const ultima = noticias[0];

  return (
    <section className="relative mb-6 overflow-hidden rounded-2xl border border-border shadow-lg">
      <img
        src={NOTICIAS_IMAGES.hero}
        alt="Canal de Xochimilco, fotografía de la redacción de Santuario Ajolote"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#062a26]/95 via-[#062a26]/85 to-[#062a26]/40" />

      <div className="relative flex flex-col gap-5 p-5 sm:p-7 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-xl">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-red-600 px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-white">
              <Newspaper className="h-3 w-3" /> Noticias 24 h
            </span>
            <span className="rounded-full border border-white/25 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-widest text-white/80">
              {recientes.length} nota{recientes.length === 1 ? '' : 's'} hoy
            </span>
          </div>
          <h2 className="mt-3 font-heading text-2xl font-bold leading-tight text-white sm:text-3xl">
            La Voz del Humedal
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-white/85">
            El portal de noticias del humedal: reporteros, fotógrafos y mesa de datos publicando sobre el ajolote,
            Xochimilco y la defensa del territorio.
          </p>
          {ultima && (
            <p className="mt-3 line-clamp-2 border-l-2 border-white/40 pl-3 text-xs font-medium text-white/75">
              Última: {ultima.name}
              {parseMeta(ultima).fuente ? ` · ${parseMeta(ultima).fuente}` : ''}
            </p>
          )}
        </div>

        <Link
          to="/noticias"
          className="inline-flex w-fit items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#062a26] shadow-lg transition hover:bg-white/90"
        >
          Entrar al portal de noticias <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}