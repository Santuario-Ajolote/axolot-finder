import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ChevronDown, Gavel, Radio } from 'lucide-react';
import { TEMA_CONFIG, formatFecha, getNoticiaImage, getTema } from '@/lib/noticiasConfig';
import { FOLIO, IMG } from '@/lib/legalContent';
import SosBanner from '@/components/sos/SosBanner';
import SatelitePrimeraPlana from '@/components/noticias/SatelitePrimeraPlana';
import ZonaPrimeraPlana from '@/components/noticias/ZonaPrimeraPlana';
import AccionesLegales2026Banner from '@/components/noticias/AccionesLegales2026Banner';
import SegundaPrimeraPlana from '@/components/noticias/SegundaPrimeraPlana';

const lecturasRelacionadas = [
  { href: '/noticias/cuando-nos-llevaron-el-agua.html', tema: 'Memoria del agua', titulo: 'Cuando la ciudad se llevó el agua' },
  { href: '/anp', tema: 'Territorio protegido', titulo: 'Consulta el Programa de Manejo del área natural protegida' },
  { href: '/satelite#visor-paot', tema: 'Cartografía', titulo: 'Explora el visor de la PAOT y las capas de la zona lacustre' },
];

// Primera plana: cintillo de última hora + reportaje principal (con su expediente legal) + más notas
export default function Portada({ destacadas = [], onOpen }) {
  const [abrirExpediente, setAbrirExpediente] = useState(false);

  const notaAtenco = destacadas.find(doc => doc.id === '6b06ecdf2e89574ad69b2741');
  const cintillo = destacadas.slice(0, 6);
  const secundarias = destacadas.slice(0, 5);
  const bloqueBajo = destacadas.slice(5, 9);
  const hoy = new Date().toLocaleDateString('es-MX', { day: '2-digit', month: 'long', year: 'numeric' });

  return (
    <section className="border-b-2 border-foreground/20 pb-8">
      {/* Cintillo de última hora — notas que abren al instante */}
      {cintillo.length > 0 && (
        <div className="mb-6 flex items-center gap-3 border-y-2 border-foreground/80 bg-red-600 py-1.5">
          <span className="flex flex-shrink-0 items-center gap-1.5 pl-2 text-[10px] font-black uppercase tracking-[0.2em] text-white">
            <Radio className="h-3.5 w-3.5 animate-pulse" /> Última hora
          </span>
          <div className="flex flex-1 gap-4 overflow-x-auto whitespace-nowrap px-2">
            {cintillo.map((doc) => (
              <button
                key={doc.id}
                onClick={() => onOpen(doc)}
                className="group flex flex-shrink-0 items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-white/90 transition hover:text-white"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-white/70" />
                <span className="max-w-[22rem] truncate underline-offset-2 group-hover:underline">{doc.name}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="mb-4 flex items-center gap-3">
        <span className="text-[10px] font-black uppercase tracking-[0.28em] text-red-600">Primera plana</span>
        <span className="h-px flex-1 bg-border" />
        <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted-foreground capitalize">{hoy}</span>
      </div>

      <div className="grid gap-7 md:grid-cols-[1.55fr_1fr]">
        {/* Reportaje principal */}
        <div>
          <SatelitePrimeraPlana
            title="Xochimilco perdió la mitad del humedal estudiado en 17 años"
            summary="Entre 1989 y 2006, la zona estudiada perdió 661.09 hectáreas de humedal y sumó 1,122.86 hectáreas urbanas. El reportaje cruza imágenes satelitales, decretos y denuncias para seguir la presión urbana sobre las chinampas, los canales y el hábitat del ajolote."
          />

          <div className="mt-5 border-t-2 border-foreground/80 pt-4">
            <ZonaPrimeraPlana compact smallImages />
          </div>

          {/* Expediente legal de Cuemanco */}
          <div className="mt-5 border-t-2 border-foreground/80 pt-3">
            <button
              onClick={() => setAbrirExpediente((v) => !v)}
              className="flex w-full items-center justify-between gap-3 bg-red-950 px-3 py-2.5 text-left text-white transition hover:bg-red-900"
            >
              <span className="flex items-center gap-2 text-[11px] font-black uppercase tracking-[0.16em]">
                <Gavel className="h-4 w-4" /> Expediente legal de Cuemanco y evidencia
              </span>
              <ChevronDown className={`h-4 w-4 flex-shrink-0 transition-transform ${abrirExpediente ? 'rotate-180' : ''}`} />
            </button>

            <AnimatePresence initial={false}>
              {abrirExpediente && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="overflow-hidden"
                >
                  <div className="pt-4">
                    <AccionesLegales2026Banner />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Notas secundarias */}
        <div className="flex flex-col divide-y divide-border border-t border-border md:border-t-0">
          <Link to="/legal" className="group block border-l-4 border-l-red-700 bg-red-50 px-4 py-3 text-red-950 transition-colors hover:bg-red-100">
            <span className="flex items-center gap-2 text-[10px] font-black uppercase tracking-wider text-red-800">
              <Gavel aria-hidden="true" className="h-4 w-4" /> Denuncia ambiental
            </span>
            <h3 className="mt-1 font-heading text-lg font-black leading-snug group-hover:underline">
              Denuncias por transformación de chinampas y embarcaderos turísticos
            </h3>
            <span className="mt-1 inline-flex items-center gap-2 text-xs font-bold">
              Folio PROFEPA {FOLIO} <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
            </span>
          </Link>
          {secundarias.map((doc) => {
            const tema = TEMA_CONFIG[getTema(doc)];
            return (
              <button
                key={doc.id}
                onClick={() => onOpen(doc)}
                className="group flex gap-3 py-4 text-left first:pt-0 last:pb-0"
              >
                <div className="relative h-20 w-24 flex-shrink-0 overflow-hidden rounded-sm">
                  <img
                    src={getNoticiaImage(doc)}
                    alt={doc.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <span className={`absolute inset-x-0 bottom-0 h-1 ${tema.bar}`} />
                </div>
                <div className="min-w-0">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-red-600">{tema.label}</span>
                  <h3 className="mt-0.5 line-clamp-3 font-heading text-base font-bold leading-snug text-foreground transition-colors group-hover:text-primary">
                    {doc.name}
                  </h3>
                  <p className="mt-1 text-[10px] uppercase tracking-wider text-muted-foreground">
                    {doc.author || 'Redacción'} · {formatFecha(doc.year)}
                  </p>
                </div>
              </button>
            );
          })}
          {lecturasRelacionadas.map(({ href, tema, titulo }) => (
            <a key={href} href={href} className="group flex items-start gap-3 py-3">
              <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-red-700" />
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-red-600">{tema}</span>
                <h3 className="mt-0.5 font-heading text-base font-bold leading-snug group-hover:underline">{titulo}</h3>
              </div>
            </a>
          ))}
        </div>
      </div>

      <div className="mt-6"><SosBanner showCount fullWidth /></div>
      {(
        <article aria-labelledby="titular-atenco" className="mb-6 grid w-full overflow-hidden border-y-4 border-double border-stone-800 bg-[#f6f1e5] text-stone-950 sm:grid-cols-[minmax(0,1fr)_minmax(0,240px)] lg:grid-cols-[minmax(0,1fr)_minmax(0,300px)]">
          <div className="flex min-w-0 flex-col items-start justify-center px-4 py-4 sm:px-5">
            <p className="mb-3 border-l-4 border-red-800 pl-3 text-xs font-bold uppercase tracking-wider text-red-800">SOS ATENCO · Seguimiento · San Gregorio Atlapulco</p>
            <h3 id="titular-atenco" className="font-heading text-3xl font-bold leading-tight lg:text-4xl">
              <button type="button" onClick={() => notaAtenco ? onOpen(notaAtenco) : window.location.assign("/sos-atenco")} className="text-left hover:underline">Atenco: dos obras en una votación de 27 segundos</button>
            </h3>
            <p className="my-2 max-w-prose text-sm leading-relaxed">Según la investigación difundida por Aristegui Noticias, en San Gregorio Atlapulco se pidió votar a mano alzada el cambio de drenaje y la planta de bombeo del embarcadero en una sola pregunta.</p>
            <div className="flex flex-wrap gap-4 text-sm"><Link to="/sos-atenco" className="font-bold text-red-800 underline underline-offset-4">SOS Atenco · Expediente completo →</Link>{notaAtenco && <button type="button" onClick={() => onOpen(notaAtenco)} className="font-bold text-red-800 underline underline-offset-4">Leer la nota →</button>}</div>
          </div>
          <figure className="m-0 flex min-w-0 flex-col justify-center bg-stone-900 text-stone-100">
            <img src="https://media.base44.com/images/public/6a0001949163ade945a0c48b/bcae733c42ac5937331e0e6d9e013079_atlapulco-aristegui-archivo-cuartoscuro.jpg" alt="Fotografía de archivo publicada en el reportaje sobre San Gregorio Atlapulco" className="block h-32 sm:h-40 w-full object-cover" loading="lazy" />
            <figcaption className="px-3 py-1.5 text-[10px]">Archivo Cuartoscuro · <a className="underline" href="https://aristeguinoticias.com/2411/naturaleza/ecocidio-en-atlapulco-denuncian-obras-de-brugada-avaladas-en-una-votacion-de-27-segundos/">Aristegui Noticias</a></figcaption>
          </figure>
        </article>
      )}

      {/* Segunda Primera Plana: Gran Entrevista de Fondo */}
      <SegundaPrimeraPlana />

      {/* Más en portada */}
      {bloqueBajo.length > 0 && (
        <div className="mt-7 border-t-2 border-foreground/80 pt-4">
          <div className="mb-3 flex items-center gap-3">
            <span className="text-[10px] font-black uppercase tracking-[0.24em] text-foreground">Más en portada</span>
            <span className="h-px flex-1 bg-border" />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {bloqueBajo.map((doc) => {
              const tema = TEMA_CONFIG[getTema(doc)];
              return (
                <button
                  key={doc.id}
                  onClick={() => onOpen(doc)}
                  className="group flex gap-3 border border-border bg-card p-2.5 text-left transition hover:border-foreground/40 hover:shadow-sm"
                >
                  <img
                    src={getNoticiaImage(doc)}
                    alt={doc.name}
                    loading="lazy"
                    className="h-16 w-20 flex-shrink-0 rounded-sm object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="min-w-0">
                    <span className={`inline-block px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider ${tema.chip}`}>
                      {tema.label}
                    </span>
                    <h4 className="mt-1 line-clamp-2 font-heading text-[15px] font-bold leading-snug text-foreground transition-colors group-hover:text-primary">
                      {doc.name}
                    </h4>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}