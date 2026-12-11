import React from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import { ArrowLeft } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import SeoHead from '@/components/SEO/SeoHead';
import { getPageSeo } from '@/lib/seoConfig';
import KizamanArticulo from '@/components/kizaman/KizamanArticulo';
import KizamanMasthead from '@/components/kizaman/KizamanMasthead';
import KizamanIndice from '@/components/kizaman/KizamanIndice';

export default function Kizaman() {
  const { i18n } = useTranslation();
  const lang = i18n?.language === 'en' ? 'en' : 'es';
  const seo = getPageSeo('kizaman', lang);

  const { data: columnas = [], isLoading } = useQuery({
    queryKey: ['kizaman-columnas'],
    queryFn: async () => {
      const page = await base44.entities.ColumnaOpinion.filter(
        { status: 'published' },
        { sort: '-published_date', limit: 60 }
      );
      return page.items || [];
    },
    staleTime: 10 * 60 * 1000,
  });

  return (
    <div className="min-h-screen">
      {seo && <SeoHead {...seo} />}

      <div className="mx-auto max-w-3xl space-y-6 px-4 py-5 sm:px-6 sm:py-8">
        <Link
          to="/noticias"
          className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-muted-foreground transition hover:text-foreground"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> La Voz del Humedal
        </Link>

        <KizamanMasthead />

        {isLoading ? (
          <div className="space-y-3">
            <div className="h-8 w-3/4 animate-pulse bg-secondary" />
            <div className="h-64 animate-pulse bg-secondary" />
            <div className="h-4 w-full animate-pulse bg-secondary" />
            <div className="h-4 w-5/6 animate-pulse bg-secondary" />
          </div>
        ) : columnas.length === 0 ? (
          <p className="py-10 text-center text-sm text-muted-foreground">
            La primera entrega de esta columna está en preparación.
          </p>
        ) : (
          <>
            <KizamanIndice columnas={columnas} />

            <div className="space-y-10">
              {columnas.map((columna, idx) => (
                <div
                  key={columna.id}
                  id={`entrega-${columna.edition ?? columna.id}`}
                  className="scroll-mt-24"
                >
                  <KizamanArticulo columna={columna} />
                  {idx === 0 && columnas.length > 1 && (
                    <p className="mt-3 text-[10px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
                      Siguen las entregas anteriores
                    </p>
                  )}
                </div>
              ))}
            </div>
          </>
        )}

        <footer className="border-t-2 border-foreground/20 pt-4 text-center">
          <p className="font-heading text-sm font-bold uppercase tracking-[0.18em] text-foreground">
            La Voz del Humedal
          </p>
          <p className="mx-auto mt-1 max-w-xl text-[11px] leading-relaxed text-muted-foreground">
            La voz de El Kizamán es ficción editorial: el perro de agua habla por el humedal, y lo que
            denuncia se sostiene en el trabajo periodístico de esta redacción.
          </p>
        </footer>
      </div>
    </div>
  );
}