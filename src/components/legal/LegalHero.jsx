import React from 'react';
import { motion } from 'framer-motion';
import { Gavel, MapPin, FileText } from 'lucide-react';
import { FOLIO, FECHA, FECHA_EN, IMG, CIFRAS, TITULAR } from '@/lib/legalContent';

export default function LegalHero({ isEs }) {
  return (
    <motion.header
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className="overflow-hidden rounded-2xl border border-red-900/25 bg-card shadow-sm"
    >
      {/* Cintillo del expediente */}
      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 bg-red-950 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.16em] text-red-50">
        <span className="flex items-center gap-1.5"><Gavel className="h-3 w-3" /> {isEs ? 'Denuncia popular ambiental' : 'Popular environmental complaint'}</span>
        <span className="text-red-400">·</span>
        <span>{isEs ? 'Folio PROFEPA' : 'PROFEPA folio'} {FOLIO}</span>
        <span className="text-red-400">·</span>
        <span>{isEs ? FECHA : FECHA_EN}</span>
        <span className="ml-auto rounded-full bg-amber-400 px-2 py-0.5 text-[9px] font-black text-amber-950">
          {isEs ? 'En calificación' : 'Under review'}
        </span>
      </div>

      <div className="grid gap-6 p-5 sm:p-7 md:grid-cols-[1.15fr_0.85fr] md:items-start">
        <div className="md:order-1">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-red-700">
            {isEs ? 'Expediente · Cuemanco, Xochimilco' : 'Case file · Cuemanco, Xochimilco'}
          </p>
          <h1 className="mt-2 font-heading text-[26px] font-black leading-[1.1] text-foreground sm:text-[34px]">
            {isEs ? TITULAR.es : TITULAR.en}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
            {isEs
              ? 'Una chinampa ribereña del Antiguo Canal de Cuemanco dejó de ser superficie de cultivo, perdió su suelo, su arbolado y su borde de agua para operar como estacionamiento de vehículos y embarcadero turístico. Todo dentro del Área Natural Protegida de Xochimilco. El beneficio es para algunas empresas turísticas señaladas por otros delitos como el uso de motores de gasolina y otras prácticas nocivas para el humedal.'
              : 'A riverside chinampa on the Antiguo Canal de Cuemanco stopped being farmland; it lost its soil, its trees and its water edge to operate as a car park and a tourist pier. All of it inside the Xochimilco Protected Natural Area. The benefit goes to a few tour companies flagged for other offenses, such as the use of gasoline engines and other practices harmful to the wetland.'}
          </p>

          <dl className="mt-5 grid gap-3 sm:grid-cols-3">
            <div className="rounded-lg border border-border bg-muted/40 p-3">
              <dt className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-muted-foreground"><FileText className="h-3 w-3" /> {isEs ? 'Autoridad' : 'Authority'}</dt>
              <dd className="mt-1 text-xs font-semibold text-foreground">PROFEPA</dd>
            </div>
            <div className="rounded-lg border border-border bg-muted/40 p-3">
              <dt className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-muted-foreground"><MapPin className="h-3 w-3" /> {isEs ? 'Materia' : 'Subject'}</dt>
              <dd className="mt-1 text-xs font-semibold text-foreground">{isEs ? 'Chinampa, suelo y borde de canal' : 'Chinampa, soil and canal edge'}</dd>
            </div>
            <div className="rounded-lg border border-border bg-muted/40 p-3">
              <dt className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-muted-foreground"><Gavel className="h-3 w-3" /> {isEs ? 'Vía' : 'Channel'}</dt>
              <dd className="mt-1 text-xs font-semibold text-foreground">{isEs ? 'Denuncia popular' : 'Popular complaint'}</dd>
            </div>
          </dl>
        </div>

        <figure className="self-start md:order-2">
          <img
            src={IMG.porton}
            alt={isEs ? 'Portón de acceso del predio denunciado, con letreros comerciales de los servicios que ahí operan' : 'Access gate of the reported plot, with commercial signs for the services operating there'}
            className="mx-auto max-h-[22rem] w-full rounded-xl border border-border object-contain sm:max-h-[26rem]"
          />
          <figcaption className="mt-2 text-[11px] leading-snug text-muted-foreground">
            {isEs
              ? 'Foto 1. El portón de acceso: en un mismo frente se anuncian los recorridos, la oferta gastronómica y los eventos que operan en el predio.'
              : 'Photo 1. The access gate: tours, food offerings and events operating on the plot are all advertised on one frontage.'}
          </figcaption>
        </figure>
      </div>

      {/* Cifras del expediente */}
      <div className="grid grid-cols-2 gap-px border-t border-border bg-border sm:grid-cols-4">
        {CIFRAS.map((c) => (
          <div key={c.valor} className="bg-muted/30 px-3 py-2.5 text-center">
            <p className="font-heading text-lg font-black leading-none text-red-900">{c.valor}</p>
            <p className="mt-1 text-[10px] font-semibold leading-tight text-muted-foreground">{isEs ? c.es : c.en}</p>
          </div>
        ))}
      </div>
    </motion.header>
  );
}