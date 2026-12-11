import React from 'react';
import { Landmark, Compass, Target } from 'lucide-react';
import { CIMA, CIMA_LOGOS } from '@/lib/cimaContent';

export default function CimaAbout() {
  return (
    <section id="nosotros" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 scroll-mt-20">
      <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-8 items-start">
        <div>
          <p className="flex items-center gap-2 text-[11px] font-black uppercase tracking-widest text-[#16725B] mb-2">
            <span className="w-6 h-0.5 bg-[#C7784D]" /> Qué es CIMA A.C.
          </p>
          <h2 className="font-heading text-2xl sm:text-4xl font-bold text-[#0B1C29] leading-tight">
            Una asociación civil que trabaja con quienes habitan el territorio
          </h2>
          <p className="mt-3 text-sm sm:text-base text-foreground/75 leading-relaxed">{CIMA.aboutText}</p>
          <p className="mt-3 text-sm text-foreground/70 leading-relaxed">
            <span className="font-semibold text-[#0B1C29]">Nombre legal:</span> {CIMA.legalName}. Constituida el{' '}
            {CIMA.founded}; escritura de protocolización del {CIMA.deed}. El trabajo ambiental de los proyectos
            antecede a la constitución formal, pero no se presenta como personalidad jurídica previa.
          </p>
          <div className="mt-4 flex items-center gap-3 rounded-2xl border border-emerald-100 bg-[#F4F3E9] px-4 py-3">
            <img src={CIMA_LOGOS.cima} alt="Logotipo de CIMA Asociación Civil" className="h-10 w-auto object-contain" />
            <p className="text-[11px] text-foreground/65 leading-snug">
              CIMA A.C. es la organización principal. Santuario Ajolote y AxolotlFinder son iniciativas impulsadas
              por la asociación, no sociedades mercantiles ni organizaciones subsidiarias.
            </p>
          </div>
        </div>

        <div className="grid gap-3">
          {[
            { icon: Target, title: 'Misión', text: CIMA.mission, tone: 'bg-[#16725B] text-white' },
            { icon: Compass, title: 'Visión', text: CIMA.vision, tone: 'bg-white text-foreground border border-emerald-100' },
          ].map((card) => (
            <div key={card.title} className={`rounded-2xl p-4 shadow-sm ${card.tone}`}>
              <p className="flex items-center gap-1.5 text-[11px] font-black uppercase tracking-wider mb-1.5 opacity-90">
                <card.icon className="w-3.5 h-3.5" /> {card.title}
              </p>
              <p className="text-xs sm:text-sm leading-relaxed opacity-95">{card.text}</p>
            </div>
          ))}
          <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4">
            <p className="flex items-center gap-1.5 text-[11px] font-black uppercase tracking-wider text-amber-800 mb-1.5">
              <Landmark className="w-3.5 h-3.5" /> Principios
            </p>
            <p className="text-xs leading-relaxed text-amber-900/85">
              Justicia ambiental, conocimiento abierto responsable, participación comunitaria, respeto al saber
              local, transparencia, inclusión y evidencia antes que opinión.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}