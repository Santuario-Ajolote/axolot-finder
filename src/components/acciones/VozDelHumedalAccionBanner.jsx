import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { ArrowRight, Megaphone, PenLine, Bell } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';
import { TEMA_CONFIG, formatFecha, getNoticiaImage, getTema } from '@/lib/noticiasConfig';

const FOTO_PORTADA = 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/165dbce81_canaldelossabinos.jpeg';

const PILARES = [
  { icon: PenLine, titulo: 'Periodismo comunitario', texto: 'Reportajes escritos desde el humedal.' },
  { icon: Bell, titulo: 'Alertas del humedal', texto: 'Contaminación, drenajes y riesgos, al momento.' },
  { icon: Megaphone, titulo: 'Corresponsales ciudadanos', texto: 'Vecinos y chinamperos que cuentan lo que pasa.' },
];

// Banner-proyecto del periódico comunitario La Voz del Humedal
export default function VozDelHumedalAccionBanner() {
  const [open, setOpen] = useState(false);

  const { data: noticias = [] } = useQuery({
    queryKey: ['acciones-voz-humedal'],
    queryFn: async () => {
      const page = await base44.entities.HistoricalDocument.filter(
        { document_type: 'noticia_automatica', status: 'approved' },
        { sort: '-created_date', limit: 3 }
      );
      return page.items || [];
    },
    staleTime: 10 * 60 * 1000,
  });

  // El "extra" se asoma una vez por visita
  useEffect(() => {
    if (sessionStorage.getItem('voz-extra-visto')) return;
    const id = setTimeout(() => {
      setOpen(true);
      sessionStorage.setItem('voz-extra-visto', '1');
    }, 1600);
    return () => clearTimeout(id);
  }, []);

  const [principal, ...resto] = noticias;
  const hoy = new Date().toLocaleDateString('es-MX', {
    weekday: 'long', day: '2-digit', month: 'long', year: 'numeric',
  });
  const temaPrincipal = principal ? TEMA_CONFIG[getTema(principal)] || TEMA_CONFIG.otro : null;

  return (
    <section className="px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <div className="mb-4 flex items-center gap-2">
          <span className="h-6 w-2 animate-pulse rounded-full bg-red-600" />
          <span className="text-xs font-bold uppercase tracking-widest text-red-700">
            Acción Comunitaria · Comunicación Local
          </span>
        </div>

        <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-2xl">
          {/* Cintillo */}
          <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-b border-border px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.16em] text-muted-foreground sm:px-5 sm:text-[10px]">
            <span className="capitalize">{hoy}</span>
            <span className="inline-flex items-center gap-1.5 font-bold text-red-600">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-red-600" />
              Edición digital continua
            </span>
          </div>

          {/* Cabecera del periódico */}
          <div className="relative px-4 pb-4 pt-8 text-center sm:pt-6">
            <button
              onClick={() => setOpen(true)}
              className="absolute right-2 top-2 -rotate-6 rounded-md bg-red-600 px-2 py-0.5 text-[9px] font-black uppercase tracking-[0.1em] text-white shadow-lg ring-2 ring-white/70 transition-transform hover:rotate-0 hover:scale-105 sm:right-4 sm:top-3 sm:px-2.5 sm:py-1 sm:text-[10px]"
            >
              ¡Extra, Extra!
            </button>
            <p className="text-[9px] font-black uppercase tracking-[0.32em] text-red-600">
              Santuario Ajolote · CIMA A.C.
            </p>
            <h2 className="mt-1.5 font-heading text-[30px] font-black leading-[0.9] tracking-tight text-foreground sm:text-[52px]">
              La Voz del Humedal
            </h2>
            <div className="mx-auto mt-2 flex max-w-sm items-center gap-2">
              <span className="h-px flex-1 bg-foreground/20" />
              <p className="text-[8px] font-bold uppercase tracking-[0.18em] text-muted-foreground sm:text-[9px]">
                Periódico del ajolote y Xochimilco
              </p>
              <span className="h-px flex-1 bg-foreground/20" />
            </div>
          </div>

          {/* Portada */}
          <div className="grid gap-4 border-t-2 border-foreground/80 px-3 pb-4 pt-3 sm:grid-cols-[1.6fr_1fr] sm:gap-6 sm:px-5">
            <article>
              <div className="flex items-center gap-2">
                <span className="bg-red-600 px-1.5 py-0.5 text-[9px] font-black uppercase tracking-[0.16em] text-white">
                  {temaPrincipal ? temaPrincipal.label : 'Portada'}
                </span>
                <span className="text-[9px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
                  {principal ? formatFecha(principal.year) : 'Edición abierta'}
                </span>
              </div>
              <h3 className="mt-2 font-heading text-[22px] font-bold leading-[1.05] text-foreground sm:text-[26px]">
                {principal ? principal.name : 'El humedal necesita quien lo cuente'}
              </h3>
              <div className="mt-2.5 overflow-hidden border border-border">
                <img
                  src={principal ? getNoticiaImage(principal) : FOTO_PORTADA}
                  alt={principal ? principal.name : 'Canal de los Sabinos en Xochimilco'}
                  loading="lazy"
                  className="aspect-[16/9] w-full object-cover"
                />
              </div>
              <p className="mt-2.5 line-clamp-4 text-[13px] leading-relaxed text-foreground/80 first-letter:float-left first-letter:mr-1.5 first-letter:font-heading first-letter:text-4xl first-letter:font-bold first-letter:leading-[0.75]">
                {principal?.description ||
                  'La Voz del Humedal es un periódico hecho por la comunidad: reportajes, alertas y denuncias sobre lo que pasa en los canales, las chinampas y el agua. Cada voz que informa protege un ecosistema que no puede hablar por sí mismo.'}
              </p>
              <p className="mt-2 text-[9px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
                {principal?.author || 'Redacción La Voz del Humedal'}
              </p>
            </article>

            <div className="border-t border-border pt-2 sm:border-l sm:border-t-0 sm:pl-5 sm:pt-0">
              <p className="pb-2 text-[9px] font-black uppercase tracking-[0.22em] text-foreground/70">
                También en esta edición
              </p>
              {resto.length > 0 ? (
                <div className="divide-y divide-border">
                  {resto.slice(0, 2).map((n) => (
                    <div key={n.id} className="flex gap-2.5 py-2.5 first:pt-0">
                      <img
                        src={getNoticiaImage(n)}
                        alt={n.name}
                        loading="lazy"
                        className="h-14 w-16 flex-shrink-0 object-cover"
                      />
                      <div>
                        <p className="text-[8px] font-bold uppercase tracking-[0.14em] text-red-600">
                          {(TEMA_CONFIG[getTema(n)] || TEMA_CONFIG.otro).label}
                        </p>
                        <p className="mt-0.5 line-clamp-3 font-heading text-[13px] font-bold leading-tight text-foreground">
                          {n.name}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-[12px] leading-relaxed text-muted-foreground">
                  Abrimos la redacción a la comunidad. Vecinos, chinamperos, estudiantes y visitantes:
                  aquí cabe lo que pasa en el humedal.
                </p>
              )}
            </div>
          </div>

          {/* Bloque del proyecto comunitario */}
          <div className="border-t-2 border-foreground/80 bg-primary px-4 py-5 sm:px-5">
            <p className="text-[9px] font-black uppercase tracking-[0.28em] text-accent">
              Proyecto comunitario
            </p>
            <h3 className="mt-1 font-heading text-lg font-bold text-primary-foreground sm:text-2xl">
              Súmate a contar lo que pasa en el humedal
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-primary-foreground/85">
              La Voz del Humedal comunica a la comunidad lo que ocurre en los canales, las chinampas y el
              agua, y convoca a la sociedad a unirse: quien informa se vuelve la voz de un ecosistema que no
              puede hablar por sí mismo.
            </p>

            <div className="mt-3 grid gap-2 sm:grid-cols-3">
              {PILARES.map((p, i) => (
                <div key={i} className="rounded-xl border border-white/15 bg-white/10 p-2.5">
                  <p.icon className="h-4 w-4 text-accent" />
                  <p className="mt-1 text-[11px] font-bold text-primary-foreground">{p.titulo}</p>
                  <p className="mt-0.5 text-[10px] leading-snug text-primary-foreground/70">{p.texto}</p>
                </div>
              ))}
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-2.5">
              <Link
                to="/reporte-incidencia"
                className="inline-flex h-10 items-center gap-2 rounded-xl bg-amber-500 px-4 text-xs font-black uppercase tracking-wider text-amber-950 shadow-lg transition-colors hover:bg-amber-400"
              >
                Ser corresponsal ciudadano <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <button
                onClick={() => setOpen(true)}
                className="inline-flex h-10 items-center gap-2 rounded-xl border border-white/35 px-4 text-[11px] font-black uppercase tracking-wider text-primary-foreground transition-colors hover:bg-white/10"
              >
                ¡Extra, Extra!
              </button>
            </div>
          </div>

          {/* Pie */}
          <Link
            to="/noticias"
            className="group flex items-center justify-between gap-2 bg-foreground px-3 py-2.5 sm:px-5"
          >
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-background">
              Leer el periódico completo
            </span>
            <ArrowRight className="h-4 w-4 text-background transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>

      {/* Pop up ¡EXTRA! */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-md overflow-hidden border-0 p-0">
          <DialogTitle className="sr-only">¡Extra, extra! La Voz del Humedal</DialogTitle>
          <div className="bg-red-700 px-4 py-2 text-center">
            <p className="text-[10px] font-black uppercase tracking-[0.3em] text-white/80">
              Edición especial
            </p>
            <p className="font-heading text-2xl font-black uppercase leading-none tracking-tight text-white">
              ¡Extra, Extra!
            </p>
          </div>
          <div className="border-x-4 border-red-700 px-5 py-5">
            <p className="text-center text-[9px] font-black uppercase tracking-[0.28em] text-red-700">
              La Voz del Humedal
            </p>
            <h3 className="mt-1.5 text-center font-heading text-2xl font-bold leading-tight">
              El humedal necesita tu voz
            </h3>
            <div className="mx-auto my-3 h-px w-16 bg-foreground/20" />
            <p className="text-center text-sm leading-relaxed text-muted-foreground">
              Si ves contaminación, un drenaje abierto, un ajolote o una injusticia en los canales, cuéntalo.
              La Voz del Humedal se escribe entre todos: tu reporte puede ser la nota que cambie algo.
            </p>
            <div className="mt-4 flex flex-col gap-2">
              <Link
                to="/reporte-incidencia"
                onClick={() => setOpen(false)}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-red-700 px-5 text-sm font-bold text-white transition-colors hover:bg-red-600"
              >
                Quiero reportar algo <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/noticias"
                onClick={() => setOpen(false)}
                className="inline-flex h-11 items-center justify-center rounded-xl border-2 border-foreground/15 px-5 text-sm font-bold transition-colors hover:border-red-700/40 hover:text-red-700"
              >
                Leer la edición de hoy
              </Link>
            </div>
          </div>
          <div className="h-2 bg-red-700" />
        </DialogContent>
      </Dialog>
    </section>
  );
}