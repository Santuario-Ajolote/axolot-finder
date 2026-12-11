import React from 'react';
import { Instagram, Mail, ArrowUpRight } from 'lucide-react';
import { CIMA, CIMA_LOGOS, REDES_CIMA, REDES_PROYECTOS } from '@/lib/cimaContent';

export default function CimaSocial() {
  return (
    <section id="redes" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 scroll-mt-20">
      <p className="flex items-center gap-2 text-[11px] font-black uppercase tracking-widest text-[#16725B] mb-2">
        <span className="w-6 h-0.5 bg-[#C7784D]" /> Redes de CIMA A.C.
      </p>
      <h2 className="font-heading text-2xl sm:text-4xl font-bold text-[#0B1C29] leading-tight">
        Sigue el trabajo de la asociación
      </h2>

      <div className="grid sm:grid-cols-[1.1fr_0.9fr] gap-4 mt-5">
        {REDES_CIMA.map((red) => (
          <a
            key={red.name}
            href={red.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative rounded-3xl overflow-hidden bg-gradient-to-br from-fuchsia-600 via-pink-600 to-amber-500 p-5 shadow-lg"
          >
            <div className="absolute -top-8 -right-6 w-32 h-32 bg-white/20 rounded-full blur-2xl" />
            <div className="relative flex items-start justify-between gap-3">
              <div>
                <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-[#0B1C29]/85 text-white text-[10px] font-black uppercase tracking-wider">
                  <Instagram className="w-3 h-3" /> {red.name}
                </span>
                <p className="mt-2 font-heading text-xl sm:text-2xl font-bold text-white leading-tight">
                  CIMA Comunidad Ambiental
                </p>
                <p className="text-xs font-semibold text-white/90">{red.handle}</p>
                <p className="text-[11px] text-white/80 mt-1.5 max-w-xs leading-snug">{red.desc}</p>
                <span className="inline-flex items-center gap-1 mt-3 text-xs font-black text-[#0B1C29] bg-white rounded-lg px-2.5 py-1.5 group-hover:gap-2 transition-all">
                  Seguir en Instagram <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>
              <img
                src={CIMA_LOGOS.escudo}
                alt="Emblema de CIMA A.C."
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover ring-2 ring-white/40 shadow-lg flex-shrink-0"
                loading="lazy"
              />
            </div>
          </a>
        ))}

        <div className="rounded-3xl border border-emerald-100 bg-white p-5 shadow-sm flex flex-col justify-between">
          <div>
            <p className="text-[11px] font-black uppercase tracking-wider text-[#16725B] mb-1.5">Contacto directo</p>
            <p className="text-sm text-foreground/70 leading-relaxed">
              Para colaboración institucional, prensa, permisos de uso de material o solicitud de documentos
              públicos.
            </p>
            <a
              href={`mailto:${CIMA.email}?subject=Contacto%20institucional%20CIMA%20A.C.`}
              className="inline-flex items-center gap-2 mt-3 text-xs font-bold text-[#16725B] hover:underline break-all"
            >
              <Mail className="w-3.5 h-3.5 flex-shrink-0" /> {CIMA.email}
            </a>
          </div>

          <div className="mt-4 pt-3 border-t border-emerald-50">
            <p className="text-[10px] font-black uppercase tracking-wider text-muted-foreground mb-1.5">
              Redes de nuestros proyectos · Santuario Ajolote
            </p>
            <div className="flex flex-wrap gap-1.5">
              {REDES_PROYECTOS.map((r) => (
                <a
                  key={r.name}
                  href={r.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[11px] font-semibold rounded-full border border-emerald-200 bg-emerald-50/60 px-2.5 py-1 text-emerald-900 hover:bg-emerald-100 transition-colors"
                >
                  {r.name} <span className="font-normal opacity-70">{r.handle}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}