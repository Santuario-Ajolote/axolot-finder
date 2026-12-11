import SosDayCount from './SosDayCount';
import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { AlertTriangle, Skull } from 'lucide-react';
import { getSos, SOS_PATH } from '@/lib/sosAtencoContent';

export default function SosBanner({ showCount = false, article = false, fullWidth = false, children }) {
  const { i18n } = useTranslation();
  const lang = i18n?.language?.startsWith('es') ? 'es' : 'en';
  const c = getSos(lang);
  const Container = article ? "div" : Link;
  const Title = article ? "h1" : "h2";
  return (
    <section className={article || fullWidth ? "w-full" : "mx-auto w-full max-w-5xl px-3 py-3"}>
      <Container {...(article ? {} : { to: SOS_PATH })} className="relative isolate block overflow-hidden border-4 border-red-700 bg-black text-white shadow-lg hover:border-yellow-400">
        {showCount && (
          <svg aria-hidden="true" focusable="false" className="pointer-events-none absolute inset-0 -z-10 h-full w-full text-yellow-400 opacity-25">
            <defs>
              <pattern id="sos-home-warning" width="70" height="56" patternUnits="userSpaceOnUse" patternTransform="rotate(-9)">
                <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
                  <path d="M18 4 32 29H4Z M18 12v8 M18 24h.1"/>
                  <path transform="translate(36 27) scale(.66)" d="M18 4 32 29H4Z M18 12v8 M18 24h.1"/>
                </g>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#sos-home-warning)" />
          </svg>
        )}
        <div className="h-3 bg-[repeating-linear-gradient(-45deg,#facc15_0_14px,#111_14px_28px)]" aria-hidden="true" />
        <div className={article ? "grid w-full grid-cols-[minmax(0,1fr)_clamp(6rem,30%,19rem)] text-left items-center gap-3 px-4 pt-6 pb-3 sm:gap-5 sm:px-7 lg:px-11 sm:pt-8" : showCount ? "grid grid-cols-[minmax(0,1fr)_minmax(6rem,30%)] items-center gap-3 px-3 py-3 sm:gap-5 sm:px-6" : "p-4 text-center sm:p-6"}>
          <div className="min-w-0">
          <p className="inline-flex animate-pulse items-center gap-2 bg-yellow-400 px-2 py-1 text-[11px] font-black uppercase tracking-wider text-black sm:text-xs">
            <AlertTriangle className="h-4 w-4" aria-hidden="true" /> {c.alert}
          </p>
          <div className={showCount ? "mt-1 flex items-center gap-2" : "mt-2 flex items-center justify-center gap-3"}>
            <Skull className={showCount ? "hidden h-8 w-8 text-yellow-400 sm:block" : "h-8 w-8 text-yellow-400 sm:h-14 sm:w-14"} aria-hidden="true" />
            <Title className={article ? "font-heading text-[clamp(2.5rem,8vw,7.5rem)] font-black leading-none tracking-tight text-red-500" : showCount ? "font-heading text-3xl font-black leading-none text-red-500 sm:text-5xl" : "font-heading text-5xl font-black text-red-600 sm:text-7xl"}>{c.headline}</Title>
          </div>
          <p className={article ? "mt-2 font-heading text-lg font-bold leading-snug sm:text-3xl" : showCount ? "mt-1 font-heading text-sm font-bold leading-snug sm:text-lg" : "mx-auto mt-2 max-w-2xl font-heading text-lg font-bold leading-snug sm:text-2xl"}>{c.sub}</p>
          {!article && <span className={showCount ? "mt-2 inline-flex bg-red-700 px-3 py-1 text-xs font-black uppercase" : "mt-4 inline-flex min-h-11 items-center bg-red-700 px-5 py-2 text-sm font-black uppercase tracking-wide"}>{c.cta} →</span>}
          </div>
          {showCount && <SosDayCount lang={lang} prominent={article} />}
        </div>
        {children}
        <div className="h-3 bg-[repeating-linear-gradient(-45deg,#facc15_0_14px,#111_14px_28px)]" aria-hidden="true" />
      </Container>
    </section>
  );
}