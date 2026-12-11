import ManifiestoVocesBanner from '@/components/noticias/ManifiestoVocesBanner';
import MemoriaAguaBanner from '@/components/noticias/MemoriaAguaBanner';
import React, { useEffect, useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import { AnimatePresence } from 'framer-motion';
import { ImagePlus, Loader2 } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { useToast } from '@/components/ui/use-toast';
import SeoHead from '@/components/SEO/SeoHead';
import { getPageSeo } from '@/lib/seoConfig';
import Masthead from '@/components/noticias/Masthead';
import Portada from '@/components/noticias/Portada';
import ObservatorioAlMomento from '@/components/noticias/ObservatorioAlMomento';
import BannerKizaman from '@/components/noticias/BannerKizaman';
import NoticiaModal from '@/components/noticias/NoticiaModal';
import NoticiaForm from '@/components/noticias/NoticiaForm';
import NewsroomTeam from '@/components/noticias/NewsroomTeam';
import PeriodismoIndependiente from '@/components/noticias/PeriodismoIndependiente';
import HemerotecaIndice from '@/components/noticias/HemerotecaIndice';
import HemerotecaResultados from '@/components/noticias/HemerotecaResultados';
import { esReciente, formatDiaLargo } from '@/lib/noticiasConfig';

const PAGE_SIZE = 12;
const MESES_CORTOS = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];

const mesLabel = (key) => {
  const [anio, mes] = key.split('-');
  return `${MESES_CORTOS[Number(mes) - 1]} ${anio}`;
};

export default function Noticias() {
  const { i18n } = useTranslation();
  const lang = i18n?.language === 'en' ? 'en' : 'es';
  const seo = getPageSeo('noticias', lang);
  const { toast } = useToast();

  const [search, setSearch] = useState('');
  const [mes, setMes] = useState('all');
  const [visible, setVisible] = useState(PAGE_SIZE);
  const [selected, setSelected] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [generando, setGenerando] = useState(false);

  useEffect(() => {
    base44.auth.me().then((u) => setIsAdmin(u?.role === 'admin')).catch(() => setIsAdmin(false));
  }, []);

  // Archivo completo: se recorre la colección paginada para poder contarla y agruparla por fecha
  const { data: noticias = [], isLoading, isFetching, refetch } = useQuery({
    queryKey: ['hemeroteca-completa'],
    queryFn: async () => {
      const todas = [];
      let cursor = null;
      for (let i = 0; i < 12; i += 1) {
        const page = await base44.entities.HistoricalDocument.filter(
          { document_type: 'noticia_automatica', status: 'approved' },
          { sort: '-created_date', limit: 100, cursor }
        );
        todas.push(...(Array.isArray(page) ? page : page.items || []));
        if (!page.has_more) break;
        cursor = page.next_cursor;
      }
      return todas;
    },
    staleTime: 3 * 60 * 1000,
  });

  const meses = useMemo(() => {
    const conteo = new Map();
    noticias.forEach((doc) => {
      const key = (doc.created_date || '').slice(0, 7);
      if (key) conteo.set(key, (conteo.get(key) || 0) + 1);
    });
    return Array.from(conteo.entries())
      .sort((a, b) => b[0].localeCompare(a[0]))
      .map(([key, count]) => ({ key, label: mesLabel(key), count }));
  }, [noticias]);

  const recientes = useMemo(() => noticias.filter((d) => esReciente(d, 24)), [noticias]);
  const destacadas = noticias.slice(0, 9);
  const notaAtenco = noticias.find(doc => doc.id === "6b06ecdf2e89574ad69b2741");
  if (notaAtenco && !destacadas.some(doc => doc.id === notaAtenco.id)) destacadas.push(notaAtenco);
  const sinFoto = useMemo(() => noticias.filter((d) => !(d.file_urls || []).length).length, [noticias]);

  const filtradas = useMemo(() => {
    const q = search.trim().toLowerCase();
    return noticias.filter((doc) => {
      const coincideMes = mes === 'all' || (doc.created_date || '').slice(0, 7) === mes;
      const coincideTexto = !q || [doc.name, doc.description, doc.author]
        .some((valor) => valor?.toLowerCase().includes(q));
      return coincideMes && coincideTexto;
    });
  }, [noticias, mes, search]);

  const grupos = useMemo(() => {
    const salida = [];
    filtradas.slice(0, visible).forEach((doc) => {
      const key = (doc.created_date || '').slice(0, 10);
      const ultimo = salida[salida.length - 1];
      if (ultimo && ultimo.key === key) ultimo.notas.push(doc);
      else salida.push({ key, label: formatDiaLargo(key), notas: [doc] });
    });
    return salida;
  }, [filtradas, visible]);

  const restantes = Math.max(filtradas.length - visible, 0);

  const ultimaActualizacion = noticias[0]?.created_date
    ? new Date(noticias[0].created_date).toLocaleTimeString('es-MX', { hour: '2-digit', minute: '2-digit' })
    : null;

  const handleCreated = (publicada) => {
    refetch();
    toast({ title: publicada ? 'Nota publicada en la portada' : 'Nota enviada a revisión editorial' });
  };

  const cambiarBusqueda = (valor) => {
    setSearch(valor);
    setVisible(PAGE_SIZE);
  };

  const cambiarMes = (valor) => {
    setMes(valor);
    setVisible(PAGE_SIZE);
  };

  const generarFotos = async () => {
    setGenerando(true);
    try {
      const res = await base44.functions.invoke('generateNoticiaImages', { limit: 6 });
      await refetch();
      toast({
        title: `${res.data?.processed ?? 0} fotografía(s) generadas`,
        description: `Faltan ${res.data?.remaining ?? 0} notas por ilustrar`,
      });
    } catch {
      toast({ title: 'No se pudieron generar las fotos', variant: 'destructive' });
    } finally {
      setGenerando(false);
    }
  };

  return (
    <div className="min-h-screen">
      {seo && <SeoHead {...seo} />}

      <div className="mx-auto max-w-6xl space-y-8 px-4 py-5 sm:px-6 sm:py-7 lg:px-8">
        <Masthead
          total={noticias.length}
          count24h={recientes.length}
          items={noticias.slice(0, 6)}
          lastUpdate={ultimaActualizacion}
          isFetching={isFetching}
          onRefresh={() => refetch()}
          onAdd={() => setShowForm(true)}
        />

        <aside id="opinion-historia-del-arte" aria-label="Columna de opinión" className="scroll-mt-20">
          <a href="/noticias/xochimilco-en-el-visor.html" className="group grid overflow-hidden rounded-sm border border-stone-700 bg-stone-900 text-amber-50 shadow-md focus-visible:outline focus-visible:outline-4 focus-visible:outline-amber-600 sm:grid-cols-2">
            <div className="flex items-center justify-center bg-stone-800 px-6 py-5">
              <img src="/noticias/xochimilco-keystone-1931.jpg" alt="Dos vistas estereoscópicas del canal de Xochimilco, hacia 1931" className="w-full max-w-md -rotate-1 border-4 border-amber-100 shadow-lg" />
            </div>
            <div className="self-center px-6 py-5">
              <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-amber-300">Opinión · Historia del arte</p>
              <h2 className="font-serif text-3xl leading-tight text-amber-50">¿Quién le puso Venecia al canal?</h2>
              <p className="mt-2 text-sm text-amber-100">Michel B T</p>
              <span className="mt-4 inline-block border-b border-amber-400 pb-1 text-sm font-bold text-amber-300 group-hover:text-white">Leer la columna →</span>
            </div>
          </a>
        </aside>
        <Portada destacadas={destacadas} onOpen={setSelected} />

        <MemoriaAguaBanner />
      <ManifiestoVocesBanner />
      <nav className="w-full"><a href="/clasificados" className="font-bold underline">Clasificados de Xochimilco</a></nav>
      <aside className="w-full"><a className="block border-y-4 border-double border-emerald-900 bg-amber-50 p-4 font-heading text-xl font-bold text-emerald-950" href="/noticias/cine-xochimilco.html">Cine y espectáculos en Xochimilco · La Cine-Fonda, Arenal y agenda cultural →</a></aside>

        <BannerKizaman />

        <section id="hemeroteca" className="scroll-mt-24 space-y-5">
          <HemerotecaIndice
            total={noticias.length}
            meses={meses}
            mes={mes}
            onMes={cambiarMes}
            search={search}
            onSearch={cambiarBusqueda}
            resultados={filtradas.length}
          />

          {isAdmin && sinFoto > 0 && (
            <div className="flex flex-wrap items-center justify-between gap-2 border border-dashed border-border bg-muted/40 px-3 py-2">
              <p className="text-xs text-muted-foreground">
                {sinFoto} de {noticias.length} notas todavía usan una foto genérica de su tema.
              </p>
              <button
                onClick={generarFotos}
                disabled={generando}
                className="inline-flex items-center gap-1.5 rounded-sm bg-primary px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-primary-foreground transition hover:bg-primary/90 disabled:opacity-60"
              >
                {generando ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <ImagePlus className="h-3.5 w-3.5" />}
                Generar 6 fotos
              </button>
            </div>
          )}

          {isLoading ? (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="h-72 animate-pulse rounded-sm bg-secondary" />
              ))}
            </div>
          ) : (
            <HemerotecaResultados
              grupos={grupos}
              onOpen={setSelected}
              restantes={restantes}
              lote={PAGE_SIZE}
              onVerMas={() => setVisible((v) => v + PAGE_SIZE)}
            />
          )}
        </section>

        {/* Banner único: tiempo, contaminación y satélite al momento */}
        <ObservatorioAlMomento />

        <NewsroomTeam />

        <PeriodismoIndependiente />

        <footer className="border-t-2 border-foreground/20 pb-6 pt-4 text-center">
          <p className="font-heading text-sm font-bold uppercase tracking-[0.18em] text-foreground">La Voz del Humedal</p>
          <p className="mx-auto mt-1 max-w-2xl text-[11px] leading-relaxed text-muted-foreground">
            Periódico digital de Santuario Ajolote · CIMA A.C. Cada nota cita su fuente original. Para correcciones
            escribe a la redacción desde la página de contacto.
          </p>
        </footer>
      </div>

      <AnimatePresence>
        {selected && <NoticiaModal doc={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>

      <NoticiaForm open={showForm} onOpenChange={setShowForm} onCreated={handleCreated} />
    </div>
  );
}