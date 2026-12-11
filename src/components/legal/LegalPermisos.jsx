import React from 'react';
import { Ban, Scale, Building2 } from 'lucide-react';
import { NO_OTORGA, REGLAS } from '@/lib/legalMarco';

// Tabla de autoridades: quién debe verificar qué
const AUTORIDADES = [
  { a: 'SEDEMA / ANP', v: { es: 'Compatibilidad de subzona, autorización de actividad, obras e impacto ambiental', en: 'Subzone compatibility, activity authorization, works, environmental impact' } },
  { a: 'SEMARNAT', v: { es: 'Impacto ambiental federal y vida silvestre', en: 'Federal environmental impact and wildlife' } },
  { a: 'PROFEPA', v: { es: 'Inspección y medidas de seguridad', en: 'Inspection and safety measures' } },
  { a: 'CONAGUA', v: { es: 'Naturaleza del cauce, zona federal, ocupación y descargas', en: 'Channel status, federal zone, occupation and discharges' } },
  { a: 'SEDUVI / Alcaldía', v: { es: 'Uso de suelo, giro mercantil y estacionamiento', en: 'Land use, commercial permit and parking' } },
  { a: 'PAOT', v: { es: 'Ordenamiento territorial y denuncias ambientales locales', en: 'Land-use planning and local environmental complaints' } },
  { a: 'INAH / Zona Patrimonio Mundial', v: { es: 'Monumentos históricos y valores del patrimonio', en: 'Historic monuments and heritage values' } },
  { a: 'Protección Civil y sanidad', v: { es: 'Aforo, gas, incendio, alimentos y bebidas', en: 'Capacity, gas, fire, food and drink' } },
];

export default function LegalPermisos({ isEs }) {
  return (
    <section className="mt-12 border-t border-border pt-8">
      <div className="grid gap-6 lg:grid-cols-2 lg:items-start">
        <div>
          <h3 className="flex items-center gap-2 font-heading text-lg font-bold">
            <Ban className="h-4 w-4 text-red-700" />
            {isEs ? 'Una escritura no es un permiso' : 'A deed is not a permit'}
          </h3>
          <p className="mt-1.5 text-[13px] leading-relaxed text-muted-foreground">
            {isEs
              ? 'La propiedad del terreno, si está acreditada, da derechos sobre el inmueble. No transmite por sí sola ninguno de estos derechos:'
              : 'Ownership of the land, if proven, gives rights over the property. It does not by itself grant any of these:'}
          </p>
          <div className="mt-3 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
            {NO_OTORGA.map((n, i) => (
              <span key={i} className="flex items-start gap-1.5 rounded-lg border border-red-200 bg-red-50 px-2 py-1.5 text-[11px] font-semibold leading-snug text-red-900">
                <Ban className="mt-0.5 h-3 w-3 flex-shrink-0" />
                {isEs ? n.es : n.en}
              </span>
            ))}
          </div>
        </div>

        <div>
          <h3 className="flex items-center gap-2 font-heading text-lg font-bold">
            <Building2 className="h-4 w-4 text-emerald-700" />
            {isEs ? 'Quién debe verificar qué' : 'Who must verify what'}
          </h3>
          <ul className="mt-2 divide-y divide-border rounded-xl border border-border bg-card">
            {AUTORIDADES.map((x) => (
              <li key={x.a} className="grid grid-cols-[minmax(0,38%)_minmax(0,1fr)] gap-2 px-3 py-2">
                <span className="text-[11px] font-black uppercase leading-tight tracking-wide text-foreground">{x.a}</span>
                <span className="text-[11px] leading-snug text-muted-foreground">{isEs ? x.v.es : x.v.en}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-8">
        <h3 className="flex items-center gap-2 font-heading text-lg font-bold">
          <Scale className="h-4 w-4 text-emerald-700" />
          {isEs ? 'Las reglas que se activan' : 'The rules that apply'}
        </h3>
        <ul className="mt-2 grid gap-2 sm:grid-cols-2">
          {REGLAS.map((r) => (
            <li key={r.ref} className="rounded-lg border border-border bg-card p-2.5">
              <p className="text-[10px] font-black uppercase tracking-wider text-emerald-800">{r.ref}</p>
              <p className="mt-0.5 text-[12px] leading-snug text-foreground">{isEs ? r.texto.es : r.texto.en}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}