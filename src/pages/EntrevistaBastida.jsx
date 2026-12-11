import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import SeoHead from '@/components/SEO/SeoHead';
import ReadingProgress from '@/components/entrevistas/ReadingProgress';
import EntrevistaHero from '@/components/entrevistas/EntrevistaHero';
import EntrevistaTools from '@/components/entrevistas/EntrevistaTools';
import EntrevistaIndex from '@/components/entrevistas/EntrevistaIndex';
import preguntas from '@/lib/preguntasBastida.json';
import AnswerBlock from '@/components/entrevistas/AnswerBlock';
import ContextoDocumental from '@/components/entrevistas/ContextoDocumental';
import GaleriaDocumental from '@/components/entrevistas/GaleriaDocumental';
import Relacionados from '@/components/entrevistas/Relacionados';
import FotoCierre from '@/components/entrevistas/FotoCierre';
import { CANONICAL, MEDIA, ART_FIGURES, getArticulo, readingMinutes, articuloUrl } from '@/lib/entrevistaBastida';

const IDIOMAS = ['es', 'en', 'fr', 'ru'];

export default function EntrevistaBastida() {
  const inicial = new URLSearchParams(window.location.search).get('lang');
  const [lang, setLang] = useState(IDIOMAS.includes(inicial) ? inicial : 'es');
  const [reading, setReading] = useState(false);
  const [size, setSize] = useState(19);

  const data = useMemo(() => getArticulo(lang), [lang]);
  const minutes = useMemo(() => readingMinutes(data.answers), [data.answers]);
  const ui = data.ui;
  const shareUrl = articuloUrl(lang);

  useEffect(() => {
    document.documentElement.lang = lang;
    const url = new URL(window.location.href);
    if (lang === 'es') url.searchParams.delete('lang');
    else url.searchParams.set('lang', lang);
    window.history.replaceState({}, '', url.toString());
  }, [lang]);

  const secciones = [
    { id: 'introduccion', label: ui.sections.intro },
    { id: 'conversacion', label: ui.sections.entrevista },
    { id: 'contexto', label: ui.sections.contexto },
    ...(reading ? [] : [
      { id: 'galeria', label: ui.sections.galeria },
      { id: 'relacionados', label: ui.sections.relacionados },
    ]),
  ];

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'NewsArticle',
        headline: data.title,
        description: data.dek,
        inLanguage: lang === 'es' ? 'es-MX' : lang,
        datePublished: '2026-11-15T08:00:00-06:00',
        dateModified: '2026-11-18',
        articleSection: 'Entrevista',
        url: shareUrl,
        mainEntityOfPage: { '@type': 'WebPage', '@id': shareUrl },
        image: [MEDIA.portrait.url, ...ART_FIGURES.flatMap(f => f.images.map(i => i.url))],
        author: { '@type': 'Organization', name: 'La Voz del Humedal · Santuario Ajolote' },
        publisher: {
          '@type': 'Organization',
          name: 'Santuario Ajolote · CIMA A.C.',
          url: 'https://axolotfinder.org',
        },
        about: [
          { '@type': 'Place', name: 'Xochimilco', geo: { '@type': 'GeoCoordinates', latitude: 19.2671, longitude: -99.175 } },
          { '@type': 'Thing', name: 'Chinampa' },
          { '@type': 'Thing', name: 'Patrimonio cultural' },
        ],
        mentions: {
          '@type': 'Person',
          name: 'Luis Abel Bastida',
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://axolotfinder.org' },
          { '@type': 'ListItem', position: 2, name: 'La Voz del Humedal', item: 'https://axolotfinder.org/noticias' },
          { '@type': 'ListItem', position: 3, name: 'Entrevistas', item: 'https://axolotfinder.org/entrevistas' },
          { '@type': 'ListItem', position: 4, name: data.title, item: CANONICAL },
        ],
      },
    ],
  };

  return (
    <div className="bg-background">
      <SeoHead
        title={`${data.title} | La Voz del Humedal`}
        description={data.dek.slice(0, 300)}
        keywords="Xochimilco, entrevista, Luis Abel Bastida, chinampa, colonialismo contemporáneo, memoria, patrimonio, Arca Tierra, ANP Xochimilco, La Voz del Humedal"
        canonical={CANONICAL}
        ogImage={MEDIA.portrait.url}
        ogType="article"
        schema={schema}
        lang={lang}
        geo={{ region: 'MX-CMX', placename: 'Xochimilco, Ciudad de México', position: '19.2671;-99.1750' }}
      />

      <ReadingProgress />

      <a
        href="#conversacion"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[70] focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-primary-foreground"
      >
        {ui.sections.entrevista}
      </a>

      <EntrevistaHero
        data={data}
        minutes={minutes}
        onRead={() =>
          document.getElementById('introduccion')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <EntrevistaTools
          ui={ui}
          lang={lang}
          onLang={setLang}
          shareUrl={shareUrl}
          shareTitle={data.title}
          reading={reading}
          onReading={() => setReading((v) => !v)}
          size={size}
          onSize={setSize}
        />

        <div className={`pb-16 pt-8 ${reading ? '' : 'lg:grid lg:grid-cols-[190px_minmax(0,1fr)] lg:gap-14'}`}>
          {!reading && <EntrevistaIndex ui={ui} ids={secciones} />}

          <article className={`min-w-0 ${reading ? 'mx-auto max-w-[42rem]' : 'max-w-[46rem]'}`}>
            <section id="introduccion" aria-labelledby="intro-title" className="scroll-mt-32">
              <h2 id="intro-title" className="font-heading text-[1.4rem] font-bold leading-tight text-foreground sm:text-[1.6rem]">
                {data.introTitle}
              </h2>
              <div className="mt-3 space-y-4" style={{ fontSize: `${size}px`, lineHeight: 1.7 }}>
                {data.intro.map((p, i) => (
                  <p key={i} className="text-foreground">
                    {p}
                  </p>
                ))}
              </div>
              <p className="mt-5 border-l-2 border-primary/40 pl-3 text-[11.5px] italic leading-relaxed text-muted-foreground">
                {data.notaEditorial || ui.notaEditorial}
              </p>
            </section>

            <section id="conversacion" aria-labelledby="conv-title" className="mt-12 scroll-mt-32">
              <div className="flex items-baseline justify-between gap-4 border-b-2 border-foreground pb-2">
                <h2 id="conv-title" className="font-heading text-[1.7rem] font-bold leading-tight sm:text-[2rem]">
                  {data.interviewTitle}
                </h2>
                <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
                  {ui.byline.split('·')[0]}
                </span>
              </div>

              {data.revisedAnswerNote && <p className="mt-3 text-sm italic text-muted-foreground">{data.revisedAnswerNote}</p>}
              <div className="mt-6 space-y-9" lang={data.answersLang || lang}>
                {data.answers.map((a) => (
                  <div key={a.n} lang="es">
                    <header className="mb-5 space-y-4">
                      <h3 className="font-heading text-2xl font-bold leading-tight sm:text-3xl">{Number(a.n)}. {preguntas[a.n].title}</h3>
                      {preguntas[a.n].intro.map(p => <p key={p} style={{ fontSize: size, lineHeight: 1.65 }}>{p}</p>)}
                      <p className="font-heading text-xl font-bold leading-snug sm:text-2xl">{preguntas[a.n].text}</p>
                    </header>
                    <AnswerBlock n={a.n} paras={a.paras} label={ui.answer} size={size} figures={a.n === "05" ? ART_FIGURES : []} />
                  </div>
                ))}
              </div>
            </section>

            <div className="mt-12 space-y-12">
              <ContextoDocumental
                contexto={data.contexto}
                links={data.contextLinks}
                linksTitle={data.contextLinksTitle}
                size={size}
              />
              {!reading && (
                <>
                  <GaleriaDocumental
                    title={data.galeriaTitle}
                    intro={data.galeriaIntro}
                    captions={data.galeria}
                    ui={ui}
                  />
                  <Relacionados title={data.relacionadosTitle} items={data.relacionados} />
                </>
              )}
            </div>

            <div className="mt-12 flex flex-col gap-4 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
              <Link
                to="/noticias"
                className="inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.1em] text-primary hover:underline"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" /> {ui.back}
              </Link>
              {!data.original && (
                <p className="max-w-[52ch] text-[10.5px] leading-snug text-muted-foreground">{ui.originalNote}</p>
              )}
            </div>
          </article>
        </div>

        <FotoCierre caption={ui.secondaryCaption} />
      </div>
    </div>
  );
}