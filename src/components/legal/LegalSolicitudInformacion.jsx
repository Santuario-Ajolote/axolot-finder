import React from 'react';
import { FileSearch, Info } from 'lucide-react';
import { SOLICITUD, FUNDAMENTO_SOL, DOCUMENTOS } from '@/lib/legalSolicitudInfo';

export default function LegalSolicitudInformacion({ isEs }) {
  return (
    <section className="mt-14 border-t-4 border-double border-emerald-900 pt-6">
      <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-emerald-800">
        {isEs ? 'Anexo III · Transparencia' : 'Annex III · Transparency'}
      </p>
      <h2 className="mt-1 font-heading text-2xl font-black sm:text-3xl">
        {isEs ? 'Solicitud de acceso a la información pública' : 'Public information access request'}
      </h2>
      <p className="mt-1 max-w-3xl font-heading text-base font-bold leading-snug text-foreground">
        Permisos, inspecciones, embarcaciones y actuación de personas servidoras públicas — Cuemanco
      </p>

      <div className="mt-4 rounded-xl border border-border bg-card p-4">
        <dl className="grid gap-2 sm:grid-cols-2">
          <div>
            <dt className="text-[9px] font-bold uppercase tracking-wider text-muted-foreground">{isEs ? 'Fecha' : 'Date'}</dt>
            <dd className="text-[12px] font-semibold leading-snug text-foreground">{SOLICITUD.fecha}</dd>
          </div>
          <div>
            <dt className="text-[9px] font-bold uppercase tracking-wider text-muted-foreground">{isEs ? 'Dirigida a' : 'Addressed to'}</dt>
            <dd className="text-[12px] leading-snug text-foreground">{SOLICITUD.dirigida}</dd>
          </div>
          <div>
            <dt className="text-[9px] font-bold uppercase tracking-wider text-muted-foreground">{isEs ? 'Solicitante y medio de respuesta' : 'Requester and reply channel'}</dt>
            <dd className="text-[12px] font-bold leading-snug text-red-700">{SOLICITUD.solicitante}</dd>
          </div>
          <div>
            <dt className="text-[9px] font-bold uppercase tracking-wider text-muted-foreground">{isEs ? 'Periodo' : 'Period'}</dt>
            <dd className="text-[12px] leading-snug text-foreground">{SOLICITUD.periodo}</dd>
          </div>
        </dl>

        <div className="mt-3 border-t border-dashed border-border pt-2.5">
          <p className="text-[9px] font-bold uppercase tracking-wider text-muted-foreground">{isEs ? 'Fundamento' : 'Legal basis'}</p>
          <div className="mt-1 flex flex-wrap gap-1.5">
            {FUNDAMENTO_SOL.map((f, i) => (
              <span key={i} className="rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold leading-snug text-emerald-900">
                {f}
              </span>
            ))}
          </div>
        </div>

        <p className="mt-3 border-t border-dashed border-border pt-2.5 text-[12px] leading-relaxed text-foreground">{SOLICITUD.cuerpo}</p>
      </div>

      <div className="mt-5 flex items-center gap-2">
        <FileSearch className="h-4 w-4 text-emerald-800" />
        <p className="text-[11px] font-bold uppercase tracking-widest text-foreground">
          {isEs ? `Documentos solicitados (${DOCUMENTOS.length})` : `Documents requested (${DOCUMENTOS.length})`}
        </p>
      </div>
      <ol className="mt-2 grid gap-1.5 sm:grid-cols-2">
        {DOCUMENTOS.map((d, i) => (
          <li key={i} className="flex gap-2 rounded-lg border border-border bg-muted/30 p-2 text-[11px] leading-snug">
            <span className="shrink-0 font-black text-emerald-900">{String(i + 1).padStart(2, '0')}</span>
            <span className="text-foreground/85">{d}</span>
          </li>
        ))}
      </ol>

      <p className="mt-3 flex items-start gap-1.5 rounded-lg border border-amber-300 bg-amber-50 p-2.5 text-[10px] leading-snug text-amber-950">
        <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-700" />
        {isEs
          ? 'El escrito se presenta en español ante la Unidad de Transparencia que corresponda. Cada solicitud debe registrarse por separado en la plataforma de la autoridad, con acuse, y su respuesta puede impugnarse ante el órgano garante.'
          : 'The filing is submitted in Spanish to the relevant Transparency Unit. Each request must be registered separately on the authority’s platform, with a receipt, and its response may be challenged before the guarantor body.'}
      </p>
    </section>
  );
}