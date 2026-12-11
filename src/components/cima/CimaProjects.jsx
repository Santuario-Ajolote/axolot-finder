import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { PROYECTOS } from '@/lib/cimaContent';

const TAG_TONE = {
  'Proyecto de CIMA': 'bg-[#16725B] text-white',
  'Iniciativa impulsada': 'bg-[#43BAA8] text-[#0B1C29]',
  'Iniciativa acompañada': 'bg-amber-100 text-amber-900',
};

export default function CimaProjects() {
  return (
    <section id="proyectos" className="bg-[#0B1C29] py-12 scroll-mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="flex items-center gap-2 text-[11px] font-black uppercase tracking-widest text-[#43BAA8] mb-2">
          <span className="w-6 h-0.5 bg-[#C7784D]" /> Proyectos que impulsamos
        </p>
        <h2 className="font-heading text-2xl sm:text-4xl font-bold text-white leading-tight max-w-3xl">
          Iniciativas con identidad propia, acompañadas por la asociación
        </h2>
        <p className="mt-2 text-sm text-white/65 max-w-2xl leading-relaxed">
          Cada etiqueta indica el rol verificado. Trabajar con comunidades y aliados no significa adjudicarnos la
          propiedad de sus proyectos.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
          {PROYECTOS.map((p) => (
            <Link
              key={p.name}
              to={p.href}
              className="group rounded-2xl overflow-hidden bg-white/5 border border-white/10 hover:border-[#43BAA8]/60 transition-colors"
            >
              <div className="relative h-32 overflow-hidden">
                <img
                  src={p.img}
                  alt={p.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1C29] to-transparent" />
              </div>
              <div className="p-4">
                <span className={`inline-block text-[9px] font-black uppercase tracking-wider rounded-full px-2 py-0.5 ${TAG_TONE[p.tag]}`}>
                  {p.tag}
                </span>
                <p className="mt-1.5 text-sm font-bold text-white flex items-center justify-between gap-2">
                  {p.name}
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#43BAA8] flex-shrink-0" />
                </p>
                <p className="text-[11px] text-white/65 mt-1 leading-relaxed">{p.text}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}