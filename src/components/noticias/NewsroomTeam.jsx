import React from 'react';
import { Link } from 'react-router-dom';
import { Camera, ArrowRight, AlertTriangle, MapPin, Clock, FileText } from 'lucide-react';
import { NOTICIAS_IMAGES } from '@/lib/noticiasConfig';

const CLAVES = [
  { icon: MapPin, titulo: 'Lugar exacto', texto: 'Canal, compuerta, chinampa o predio, con el nombre que usa la gente del lugar.' },
  { icon: Clock, titulo: 'Hora y fecha', texto: 'Un drenaje que descarga de madrugada necesita esa hora para poder probarse.' },
  { icon: Camera, titulo: 'Foto o video propios', texto: 'Lo que usted mismo registró. Evite reenviar capturas de otras redes.' },
  { icon: FileText, titulo: 'Quién o qué lo provocó', texto: 'Si lo sabe, dígalo. Si no, describa el tubo, el vehículo, la obra o el permiso.' },
];

export default function NewsroomTeam() {
  return (
    <section id="redaccion" className="scroll-mt-24 space-y-6">
      {/* Bloque principal: la denuncia como corazón del periódico */}
      <div className="relative overflow-hidden border-y-4 border-foreground bg-foreground text-background">
        <img
          src={NOTICIAS_IMAGES.redaccion}
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover opacity-25 grayscale"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground via-foreground/92 to-foreground/60" />

        <div className="relative px-4 py-10 sm:px-10 sm:py-14">
          <span className="inline-flex items-center gap-1.5 bg-red-600 px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.2em] text-white">
            <AlertTriangle className="h-3 w-3" /> Redacción abierta
          </span>

          <h2 className="mt-4 max-w-4xl font-heading text-[32px] font-black uppercase leading-[0.94] tracking-tight sm:text-[54px]">
            Usted es nuestro corresponsal
            <span className="block text-red-500">en el frente del humedal</span>
          </h2>

          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-background/85 sm:text-base">
            No tenemos enviados especiales ni viáticos para cubrir cada orilla de Xochimilco. Tenemos vecinos,
            chinamperos, remeros, biólogos y visitantes que ven lo que pasa y lo reportan. Su denuncia es la nota
            más importante que publicamos: sin ella, el canal se seca en silencio.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-2.5">
            <Link
              to="/reporte-incidencia"
              className="inline-flex items-center gap-2 bg-red-600 px-4 py-3 text-[11px] font-black uppercase tracking-[0.16em] text-white transition hover:bg-red-700 sm:text-xs"
            >
              Enviar mi denuncia <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/contacto"
              className="inline-flex items-center gap-2 border border-background/40 px-4 py-3 text-[11px] font-black uppercase tracking-[0.16em] text-background transition hover:bg-background/10 sm:text-xs"
            >
              Escribir a la redacción
            </Link>
          </div>

          <p className="mt-4 max-w-xl text-[11px] leading-relaxed text-background/60">
            Puede reportar de forma anónima. Si su vida o su trabajo corren riesgo, dígalo en el primer renglón y
            cuidamos su identidad antes que la primicia.
          </p>
        </div>
      </div>

      {/* Cómo se hace una denuncia que aguanta */}
      <div>
        <div className="mb-3 flex items-end justify-between gap-3 border-b-2 border-foreground/25 pb-1.5">
          <h3 className="font-heading text-lg font-black uppercase tracking-tight text-foreground sm:text-xl">
            Cómo se hace una denuncia que aguanta
          </h3>
          <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
            Cuatro datos
          </span>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {CLAVES.map(({ icon: Icon, titulo, texto }, i) => (
            <div key={titulo} className="border border-border bg-card p-4">
              <div className="flex items-center gap-2">
                <span className="font-heading text-xl font-black text-red-600">{String(i + 1).padStart(2, '0')}</span>
                <Icon className="h-4 w-4 text-muted-foreground" />
              </div>
              <p className="mt-2 text-sm font-bold text-foreground">{titulo}</p>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{texto}</p>
            </div>
          ))}
        </div>
      </div>

    </section>
  );
}