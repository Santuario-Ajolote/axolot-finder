import React from 'react';
import { Mail, Users, ShieldCheck } from 'lucide-react';
import { CIMA, CIMA_IMG } from '@/lib/cimaContent';

export default function CimaPeople() {
  return (
    <section id="personas" className="bg-[#F4F3E9] py-12 scroll-mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-6 items-stretch">
        <div className="rounded-3xl overflow-hidden bg-[#0B1C29] text-white relative">
          <img
            src={CIMA_IMG.sanGregorio}
            alt="Paisaje de San Gregorio Atlapulco, zona chinampera de Xochimilco"
            className="absolute inset-0 w-full h-full object-cover opacity-35"
            loading="lazy"
          />
          <div className="relative p-5 sm:p-7">
            <p className="text-[11px] font-black uppercase tracking-widest text-[#43BAA8] mb-2">Dirección y fundación</p>
            <h2 className="font-heading text-xl sm:text-3xl font-bold leading-tight">Gerard Traverse Ikbal</h2>
            <p className="text-xs font-semibold text-[#43BAA8] mt-0.5">Director y fundador de CIMA A.C.</p>
            <p className="text-xs text-white/75 mt-3 leading-relaxed">
              Semblanza en preparación. El acta registra la presidencia inicial; la vigencia registral del cargo se
              confirma antes de presentar atribuciones jurídicas actuales.
            </p>
            <a
              href={`mailto:${CIMA.email}?subject=Contacto%20institucional%20CIMA%20A.C.`}
              className="inline-flex items-center gap-2 mt-4 px-4 py-2 rounded-xl bg-[#43BAA8] text-[#0B1C29] font-bold text-xs hover:bg-[#5cd0bd] transition-colors"
            >
              <Mail className="w-3.5 h-3.5" /> {CIMA.email}
            </a>
          </div>
        </div>

        <div className="grid gap-3">
          <div className="rounded-2xl bg-white border border-emerald-100 p-4 shadow-sm">
            <p className="flex items-center gap-1.5 text-[11px] font-black uppercase tracking-wider text-[#16725B] mb-1.5">
              <Users className="w-3.5 h-3.5" /> Equipos y comunidades
            </p>
            <p className="text-xs leading-relaxed text-foreground/70">
              Colaboran personas de comunidades chinamperas, estudiantes, investigadores, voluntarios y aliados como
              Tradición Chinampa. Se reconocen como aliados, no como propiedad de la asociación, y no se atribuyen
              cargos no confirmados.
            </p>
          </div>
          <div className="rounded-2xl bg-white border border-emerald-100 p-4 shadow-sm">
            <p className="flex items-center gap-1.5 text-[11px] font-black uppercase tracking-wider text-[#16725B] mb-1.5">
              <ShieldCheck className="w-3.5 h-3.5" /> Transparencia y datos personales
            </p>
            <p className="text-xs leading-relaxed text-foreground/70">
              No publicamos el acta constitutiva íntegra, domicilios particulares, RFC, CURP ni identificaciones. Los
              indicadores se publican solo con fuente primaria y estado de verificación.
            </p>
          </div>
          <div className="rounded-2xl border border-dashed border-emerald-300 bg-white/60 px-4 py-3">
            <p className="text-[11px] text-foreground/60 leading-relaxed">
              Datos en proceso de sistematización; no se publican cifras sin documentación.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}