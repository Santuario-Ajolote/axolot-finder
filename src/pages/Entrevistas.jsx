import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import SeoHead from '@/components/SEO/SeoHead';
import { CANONICAL, MEDIA, getArticulo, readingMinutes, UI } from '@/lib/entrevistaBastida';

export default function Entrevistas() {
  const data = getArticulo('es');
  const minutes = readingMinutes(data.answers);

  return (
    <div className="mx-auto max-w-6xl px-4 pb-16 pt-6 sm:px-6 lg:px-8">
      <SeoHead
        title="Entrevistas | La Voz del Humedal"
        description="Conversaciones largas sobre arte, territorio y memoria en Xochimilco. Entrevistas de La Voz del Humedal, la redacción de Santuario Ajolote · CIMA A.C."
        keywords="entrevistas Xochimilco, La Voz del Humedal, arte y territorio, memoria, chinampa, Luis Abel Bastida"
        canonical="https://axolotfinder.org/entrevistas"
        ogImage={MEDIA.portrait.url}
        lang="es"
        schema={{
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: 'Entrevistas | La Voz del Humedal',
          description: 'Conversaciones largas sobre arte, territorio y memoria en Xochimilco.',
          url: 'https://axolotfinder.org/entrevistas',
          inLanguage: 'es-MX',
          isPartOf: { '@type': 'WebSite', name: 'Santuario Ajolote · Axolot Finder', url: 'https://axolotfinder.org' },
          publisher: { '@type': 'Organization', name: 'Santuario Ajolote · CIMA A.C.', url: 'https://axolotfinder.org/cima' },
          mainEntity: {
            '@type': 'ItemList',
            itemListElement: [
              {
                '@type': 'ListItem',
                position: 1,
                url: CANONICAL,
                name: data.title || 'Entrevista a Luis Abel Bastida sobre Xochimilco',
              },
            ],
          },
        }}
      />

      <div className="flex items-end justify-between gap-4 border-b-2 border-foreground pb-2">
        <p className="font-heading text-base font-bold uppercase tracking-[0.16em] text-foreground sm:text-xl">
          {UI.es.masthead}
        </p>
        <p className="text-right text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
          Entrevistas
        </p>
      </div>

      <h1 className="mt-8 font-heading text-[2.1rem] font-bold leading-[1.05] sm:text-[2.6rem]">Entrevistas</h1>
      <p className="mt-2 max-w-[60ch] font-heading text-[1.05rem] italic leading-relaxed text-muted-foreground">
        Conversaciones largas sobre arte, territorio y memoria en el humedal.
      </p>

      <article className="mt-8 grid gap-6 border-t border-border pt-8 sm:grid-cols-[minmax(0,1fr)_260px] sm:items-start">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-primary">{data.kicker}</p>
          <h2 className="mt-2 font-heading text-[1.6rem] font-bold leading-tight sm:text-[2rem]">
            <Link to={`/entrevistas/${CANONICAL.split('/').pop()}`} className="hover:text-primary">
              {data.title}
            </Link>
          </h2>
          <p className="mt-2 max-w-[62ch] text-[13.5px] leading-relaxed text-muted-foreground">{data.dek}</p>
          <p className="mt-3 text-[10.5px] font-bold uppercase tracking-[0.1em] text-muted-foreground">
            {UI.es.byline} · {minutes} {UI.es.minutes}
          </p>
          <Link
            to={`/entrevistas/${CANONICAL.split('/').pop()}`}
            className="mt-4 inline-flex items-center gap-1.5 bg-primary px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-primary-foreground transition-colors hover:bg-emerald-300 hover:text-emerald-950"
          >
            {UI.es.read} <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
        <Link to={`/entrevistas/${CANONICAL.split('/').pop()}`} className="block">
          <img
            src={MEDIA.portrait.url}
            alt={MEDIA.portrait.alt}
            className="aspect-[281/331] w-full object-cover"
            loading="lazy"
          />
          <span className="mt-1.5 block text-[10px] text-muted-foreground">{MEDIA.portrait.credit}</span>
        </Link>
      </article>

      <Link to="/noticias" className="mt-12 inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.1em] text-primary hover:underline">
        <ArrowLeft className="h-4 w-4" aria-hidden="true" /> {UI.es.back}
      </Link>
    </div>
  );
}