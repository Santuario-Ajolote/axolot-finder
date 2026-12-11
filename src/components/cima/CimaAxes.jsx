import React from 'react';
import { Link } from 'react-router-dom';
import { Droplets, Leaf, FlaskConical, GraduationCap, Sprout, Scale, ChevronDown, ArrowUpRight } from 'lucide-react';
import { EJES, CIMA_IMG } from '@/lib/cimaContent';

const ICONS = {
  droplets: Droplets,
  leaf: Leaf,
  flask: FlaskConical,
  graduation: GraduationCap,
  sprout: Sprout,
  scale: Scale,
};

export default function CimaAxes() {
  return (
    <section id="ejes" className="bg-[#F4F3E9] py-12 scroll-mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="flex items-center gap-2 text-[11px] font-black uppercase tracking-widest text-[#16725B] mb-2">
          <span className="w-6 h-0.5 bg-[#C7784D]" /> Del objeto social a la acción
        </p>
        <h2 className="font-heading text-2xl sm:text-4xl font-bold text-[#0B1C29] leading-tight max-w-3xl">
          Seis ejes estatutarios y cómo los llevamos a la práctica
        </h2>
        <p className="mt-2 text-sm text-foreground/70 max-w-2xl leading-relaxed">
          Cada eje distingue lo que dice el Artículo 2 de nuestros estatutos, lo que hacemos hoy y cómo puedes
          participar. No presentamos como programa consolidado lo que existe solo en el objeto social.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 mt-6">
          {EJES.map((eje) => {
            const Icon = ICONS[eje.icon];
            return (
              <details
                key={eje.id}
                className="group rounded-2xl bg-white border border-emerald-100 shadow-sm overflow-hidden open:shadow-md transition-shadow"
              >
                <summary className="cursor-pointer list-none p-4 hover:bg-emerald-50/40 transition-colors">
                  <div className="flex items-start gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-[#16725B]/10 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-4 h-4 text-[#16725B]" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-bold text-[#0B1C29] leading-snug flex items-center justify-between gap-2">
                        {eje.title}
                        <ChevronDown className="w-4 h-4 text-[#16725B] flex-shrink-0 group-open:rotate-180 transition-transform" />
                      </p>
                      <p className="text-[11px] text-muted-foreground mt-0.5 leading-snug">{eje.practice}</p>
                    </div>
                  </div>
                </summary>

                <div className="px-4 pb-4 pt-0 space-y-2.5">
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-wider text-[#16725B]">Qué dice el objeto social</p>
                    <p className="text-xs leading-relaxed text-foreground/75">{eje.statute}</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-wider text-[#16725B]">Cómo participar</p>
                    <p className="text-xs leading-relaxed text-foreground/75">{eje.join}</p>
                  </div>
                  <Link
                    to={eje.proyecto.href}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#16725B] hover:underline"
                  >
                    {eje.proyecto.label} <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </details>
            );
          })}
        </div>

        <div className="relative mt-6 rounded-3xl overflow-hidden">
          <img
            src={CIMA_IMG.chinampa}
            alt="Chinampa restaurada con cultivo en la zona lacustre de Xochimilco"
            className="w-full h-44 sm:h-60 object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B1C29]/90 via-[#0B1C29]/55 to-transparent" />
          <p className="absolute inset-0 flex items-center p-5 sm:p-7 max-w-md font-heading text-lg sm:text-2xl font-bold text-white leading-snug">
            La conservación empieza escuchando a quienes viven el territorio.
          </p>
        </div>
      </div>
    </section>
  );
}