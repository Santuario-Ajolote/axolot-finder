import React from 'react';
import { Users, FlaskConical, HeartHandshake, Mail } from 'lucide-react';
import { CIMA } from '@/lib/cimaContent';

const RUTAS = [
  {
    icon: Users,
    title: 'Soy parte de una comunidad',
    text: 'Talleres, monitoreo participativo y acompañamiento en defensa del territorio.',
    subject: 'Colaboración comunitaria CIMA',
  },
  {
    icon: FlaskConical,
    title: 'Soy estudiante o investigador',
    text: 'Protocolos conjuntos, revisión de datos y publicación abierta con créditos.',
    subject: 'Colaboración académica CIMA',
  },
  {
    icon: HeartHandshake,
    title: 'Quiero apoyar como voluntario o aliado',
    text: 'Brigadas, voluntariado remoto y alianzas con organizaciones y empresas.',
    subject: 'Voluntariado o alianza CIMA',
  },
];

export default function CimaParticipate() {
  return (
    <section id="participa" className="bg-[#16725B] py-12 scroll-mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="flex items-center gap-2 text-[11px] font-black uppercase tracking-widest text-[#9fe6da] mb-2">
          <span className="w-6 h-0.5 bg-[#C7784D]" /> Participa
        </p>
        <h2 className="font-heading text-2xl sm:text-4xl font-bold text-white leading-tight max-w-2xl">
          Tres rutas para sumarte, ninguna transacción simulada
        </h2>

        <div className="grid sm:grid-cols-3 gap-3 mt-6">
          {RUTAS.map((ruta) => (
            <a
              key={ruta.title}
              href={`mailto:${CIMA.email}?subject=${encodeURIComponent(ruta.subject)}`}
              className="group rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 p-4 hover:bg-white/15 transition-colors"
            >
              <div className="w-9 h-9 rounded-xl bg-[#43BAA8] flex items-center justify-center mb-2.5">
                <ruta.icon className="w-4 h-4 text-[#0B1C29]" />
              </div>
              <p className="text-sm font-bold text-white leading-snug">{ruta.title}</p>
              <p className="text-[11px] text-white/70 mt-1.5 leading-relaxed">{ruta.text}</p>
              <span className="inline-flex items-center gap-1 text-[11px] font-black text-[#43BAA8] mt-2.5 group-hover:underline">
                Escribir correo
              </span>
            </a>
          ))}
        </div>

        <a
          href={`mailto:${CIMA.email}?subject=Contacto%20institucional%20CIMA%20A.C.`}
          className="inline-flex items-center gap-2 mt-5 px-5 py-2.5 rounded-xl bg-[#43BAA8] text-[#0B1C29] font-black text-sm shadow-lg hover:bg-[#5cd0bd] transition-colors"
        >
          <Mail className="w-4 h-4" /> Contacto institucional
        </a>

        <p className="text-[11px] text-white/55 mt-3 max-w-2xl leading-relaxed">
          No habilitamos cobros ni donativos en línea: cualquier apoyo se acuerda por contacto directo y se informa
          antes de recibirse. CIMA A.C. no declara autorización fiscal vigente para donativos deducibles.
        </p>
      </div>
    </section>
  );
}