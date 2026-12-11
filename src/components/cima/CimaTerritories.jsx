import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, ArrowUpRight } from 'lucide-react';
import { TERRITORIOS } from '@/lib/cimaContent';

export default function CimaTerritories() {
  return (
    <section id="territorios" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 scroll-mt-20">
      <p className="flex items-center gap-2 text-[11px] font-black uppercase tracking-widest text-[#16725B] mb-2">
        <span className="w-6 h-0.5 bg-[#C7784D]" /> Territorios y comunidades
      </p>
      <h2 className="font-heading text-2xl sm:text-4xl font-bold text-[#0B1C29] leading-tight">
        Dónde trabajamos y qué no mostramos
      </h2>
      <p className="mt-2 text-sm text-foreground/70 max-w-2xl leading-relaxed">
        Publicamos áreas generales de trabajo. No difundimos coordenadas de refugios, predios privados ni
        ubicaciones sensibles de especies vulnerables.
      </p>

      <div className="grid sm:grid-cols-2 gap-4 mt-5">
        {TERRITORIOS.map((t) => (
          <article key={t.name} className="rounded-2xl bg-white border border-emerald-100 shadow-sm overflow-hidden">
            <img src={t.img} alt={`Paisaje del humedal en ${t.name}`} className="w-full h-36 object-cover" loading="lazy" />
            <div className="p-4">
              <p className="flex items-center gap-1.5 text-sm font-bold text-[#0B1C29]">
                <MapPin className="w-4 h-4 text-[#16725B]" /> {t.name}
              </p>
              <p className="mt-1 inline-block text-[10px] font-bold uppercase tracking-wider text-[#16725B] bg-emerald-50 rounded-full px-2 py-0.5">
                {t.status}
              </p>
              <p className="text-xs text-foreground/65 mt-2 leading-relaxed">{t.note}</p>
            </div>
          </article>
        ))}
      </div>

      <Link
        to="/map"
        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#16725B] mt-4 hover:underline"
      >
        Ver el mapa de conservación del sitio <ArrowUpRight className="w-3.5 h-3.5" />
      </Link>
    </section>
  );
}