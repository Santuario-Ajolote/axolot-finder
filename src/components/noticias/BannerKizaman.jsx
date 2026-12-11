import React from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { ArrowRight } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { KIZAMAN_FIRMA, KIZAMAN_LOGO, kizamanImage } from '@/lib/kizamanConfig';

// Banda de grecas (greca escalonada mexica) — ornamento gráfico del banner
function GrecaBand({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 144 12" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <pattern id="greca-kizaman" width="12" height="12" patternUnits="userSpaceOnUse">
          <path d="M0 10h3V4h3v6h3V1h3" fill="none" stroke="currentColor" strokeWidth="1.2" />
        </pattern>
      </defs>
      <rect width="144" height="12" fill="url(#greca-kizaman)" />
    </svg>
  );
}

// Banner de la columna de opinión semanal, arriba de la hemeroteca
export default function BannerKizaman() {
  const { data: ultima } = useQuery({
    queryKey: ['kizaman-ultima'],
    queryFn: async () => {
      const page = await base44.entities.ColumnaOpinion.filter(
        { status: 'published' },
        { sort: '-published_date', limit: 1 }
      );
      return page.items?.[0] || null;
    },
    staleTime: 10 * 60 * 1000,
  });

  if (!ultima) return null;

  return (
    <Link
      to="/kizaman"
      className="group relative block overflow-hidden border-2 border-foreground bg-foreground text-background"
    >
      {/* Ilustración de fondo, tratada como grabado */}
      <img
        src={kizamanImage(ultima)}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="absolute inset-0 h-full w-full scale-105 object-cover opacity-40 grayscale transition duration-700 ease-out group-hover:scale-110 group-hover:opacity-55"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-foreground via-foreground/90 to-foreground/20" />
      <div className="absolute inset-0 bg-gradient-to-t from-foreground/90 via-transparent to-transparent" />

      {/* Emblema del perro de agua como marca de agua */}
      <img
        src={KIZAMAN_LOGO}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="pointer-events-none absolute -right-8 top-1/2 hidden h-56 w-auto -translate-y-1/2 object-contain opacity-25 mix-blend-luminosity sm:block"
      />

      <div className="relative">
        {/* Franja superior */}
        <div className="flex items-center justify-between gap-2 bg-red-600 px-3 py-1.5">
          <span className="text-[9px] font-black uppercase tracking-[0.26em] text-white sm:text-[10px]">
            Columna de opinión semanal
          </span>
          <span className="hidden text-[9px] font-bold uppercase tracking-[0.2em] text-white/85 sm:inline">
            La Voz del Humedal
          </span>
        </div>

        <div className="relative px-4 pb-5 pt-5 sm:px-8 sm:pb-7 sm:pt-7">
          {/* Sello de entrega */}
          <div className="absolute right-3 top-3 flex h-16 w-16 -rotate-6 flex-col items-center justify-center rounded-full border-2 border-background/60 text-background sm:right-6 sm:top-6 sm:h-20 sm:w-20">
            <span className="text-[7px] font-bold uppercase tracking-[0.18em] text-background/70">
              Entrega
            </span>
            <span className="font-heading text-2xl font-black leading-none sm:text-3xl">
              {String(ultima.edition ?? 1).padStart(2, '0')}
            </span>
          </div>

          <div className="max-w-[15rem] sm:max-w-[22rem]">
            <p className="text-[9px] font-bold uppercase tracking-[0.24em] text-background/70 sm:text-[10px]">
              El Kizamán, el Perro del Agua
            </p>

            <h3 className="mt-2 font-heading text-[26px] font-black uppercase leading-[0.92] tracking-tight sm:text-[40px]">
              {ultima.title}
            </h3>

            <GrecaBand className="mt-3 h-2.5 w-32 text-background/50" />

            {ultima.dek && (
              <p className="mt-3 line-clamp-3 text-[12px] italic leading-snug text-background/80 sm:text-sm">
                {ultima.dek}
              </p>
            )}

            <p className="mt-3 text-[9px] font-bold uppercase tracking-[0.16em] text-background/60 sm:text-[10px]">
              {ultima.signature || KIZAMAN_FIRMA}
            </p>
          </div>
        </div>

        {/* Pie con llamada a la acción */}
        <div className="flex items-center justify-between gap-2 border-t border-background/25 bg-red-600 px-3 py-2.5 sm:px-8">
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white">
            Leer la columna completa
          </span>
          <ArrowRight className="h-4 w-4 text-white transition group-hover:translate-x-1.5" />
        </div>
      </div>
    </Link>
  );
}