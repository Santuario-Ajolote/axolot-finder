import React from 'react';
import { motion } from 'framer-motion';
import { MEDIA } from '@/lib/entrevistaBastida';

const Arrow = () => (
  <svg className="h-[9px] w-[13.5px] shrink-0" viewBox="0 0 13.464 8.712" fill="none" aria-hidden="true">
    <path
      d="M12.2935 4.20478C10.5482 3.74429 9.25313 2.03661 9.25313 0H10.4986C10.475 0.984954 10.8503 2.95486 12.4046 3.93982C12.6806 4.11524 12.997 4.20478 13.3167 4.20478H13.464V4.56569H13.3571C13.0054 4.56569 12.6604 4.67442 12.3658 4.88274C10.9269 5.89785 10.4758 7.76268 10.4986 8.712H9.25313C9.25313 6.75306 10.6492 5.09837 12.2935 4.56569H0V4.20478H12.2935Z"
      fill="currentColor"
    />
  </svg>
);

export default function EntrevistaHero({ data, minutes, onRead }) {
  const { ui } = data;

  return (
    <header className="bg-background">
      <div className="mx-auto max-w-6xl px-4 pb-8 pt-5 sm:px-6 lg:px-8">
        {/* Cabecera de la publicación */}
        <div className="flex items-end justify-between gap-4 border-b-2 border-foreground pb-2">
          <p className="font-heading text-base font-bold uppercase tracking-[0.16em] text-foreground sm:text-xl">
            {ui.masthead}
          </p>
          <p className="text-right text-[9px] font-semibold uppercase leading-tight tracking-[0.2em] text-muted-foreground sm:text-[10px]">
            {data.kicker}
          </p>
        </div>

        <div className="mt-7 grid min-[860px]:grid-cols-2 min-[860px]:items-stretch">
          {/* Panel verde con retrato flotante */}
          <div className="relative order-last mt-8 min-h-[440px] overflow-hidden sm:min-h-[560px] min-[860px]:order-none min-[860px]:mt-0 min-[860px]:min-h-[560px]">
            <div className="absolute inset-0 overflow-hidden bg-primary" aria-hidden="true">
              <div className="hm-reeds-track">
                {[0, 1, 2, 3].map((i) => (
                  <img
                    key={i}
                    src={MEDIA.backdrop}
                    alt=""
                    aria-hidden="true"
                    draggable={false}
                    className="h-full w-auto max-w-none select-none object-cover"
                  />
                ))}
              </div>
            </div>
            <div className="absolute inset-0 bg-primary/30" aria-hidden="true" />

            <motion.figure
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.42, ease: [0.2, 0.7, 0.2, 1] }}
              className="absolute inset-x-4 bottom-5 mx-auto w-[76%] max-w-[420px] min-[860px]:bottom-6"
            >
              <img
                src={MEDIA.portrait.url}
                alt={MEDIA.portrait.alt}
                width="281"
                height="331"
                className="mx-auto aspect-[281/331] w-full object-cover shadow-2xl ring-1 ring-black/10"
              />
              <figcaption className="mt-2 text-center text-[10px] leading-snug text-primary-foreground/85">
                {ui.photo}: {MEDIA.portrait.credit}
              </figcaption>
            </motion.figure>
          </div>

          {/* Columna de texto */}
          <div className="relative z-10 flex flex-col gap-5 min-[860px]:pr-10">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.05 }}
              className="inline-flex w-fit items-center gap-2 border border-primary/25 bg-primary/5 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-primary"
            >
              Entrevista
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.2, 0.7, 0.2, 1] }}
              className="font-heading text-[2.25rem] font-bold leading-[0.98] tracking-[-0.01em] text-foreground sm:text-[2.75rem] min-[860px]:text-[3.1rem]"
            >
              {data.title}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="max-w-[46ch] font-heading text-[1.02rem] italic leading-relaxed text-muted-foreground sm:text-[1.12rem]"
            >
              {data.dek}
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="border-y border-border py-3"
            >
              <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-foreground">{ui.byline}</p>
              <p className="mt-1 text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
                {ui.published}: {data.fecha} · {minutes} {ui.minutes}
              </p>
            </motion.div>

            <motion.button
              type="button"
              onClick={onRead}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.38 }}
              className="group inline-flex w-fit items-center gap-2.5 bg-primary px-5 py-3.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-primary-foreground transition-colors duration-200 hover:bg-emerald-300 hover:text-emerald-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary min-[860px]:mt-auto"
            >
              {ui.read}
              <Arrow />
            </motion.button>
          </div>
        </div>

      </div>
    </header>
  );
}