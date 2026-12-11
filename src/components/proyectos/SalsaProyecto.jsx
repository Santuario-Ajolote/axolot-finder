import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, MapPin, Instagram as InstagramIcon, ArrowUpRight, Quote } from 'lucide-react';
import { SALSA_INTRO, SALSA_SECTIONS } from '@/lib/salsaChicuaroteProyecto';
import FichaProducto from '@/components/proyectos/FichaProducto';
import CicloEconomiaCircular from '@/components/proyectos/CicloEconomiaCircular';
import PrecioJusto from '@/components/proyectos/PrecioJusto';
import MetaSociedadCivil from '@/components/proyectos/MetaSociedadCivil';
import DestinoIngresos from '@/components/proyectos/DestinoIngresos';
import AguaChinampa from '@/components/proyectos/AguaChinampa';
import AguaAjolote from '@/components/proyectos/AguaAjolote';
import HistoriaTresAnios from '@/components/proyectos/HistoriaTresAnios';
import SalsaMaestra from '@/components/proyectos/SalsaMaestra';
import SalsaPuntosVenta from '@/components/proyectos/SalsaPuntosVenta';

function Block({ block }) {
  if (block.t === 'p') {
    return <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">{block.text}</p>;
  }

  if (block.t === 'h') {
    return (
      <h3 className="font-heading text-base sm:text-lg font-bold text-foreground leading-snug pt-2 border-l-4 border-red-400 pl-3">
        {block.text}
      </h3>
    );
  }

  if (block.t === 'historia') {
    return <HistoriaTresAnios />;
  }

  if (block.t === 'maestra') {
    return <SalsaMaestra />;
  }

  if (block.t === 'puntosventa') {
    return <SalsaPuntosVenta />;
  }

  if (block.t === 'ficha') {
    return <FichaProducto />;
  }

  if (block.t === 'ciclo') {
    return <CicloEconomiaCircular />;
  }

  if (block.t === 'precio') {
    return <PrecioJusto />;
  }

  if (block.t === 'meta') {
    return <MetaSociedadCivil />;
  }

  if (block.t === 'destino') {
    return <DestinoIngresos />;
  }

  if (block.t === 'agua') {
    return <AguaChinampa />;
  }

  if (block.t === 'ajolote') {
    return <AguaAjolote />;
  }

  if (block.t === 'list') {
    return (
      <ul className="space-y-2">
        {block.items.map((item, i) => (
          <li
            key={i}
            className="flex items-start gap-2 text-sm text-foreground bg-red-50/60 border border-red-100 rounded-lg px-3 py-2 leading-relaxed"
          >
            <CheckCircle2 className="w-4 h-4 text-red-600 flex-shrink-0 mt-0.5" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    );
  }

  if (block.t === 'quote') {
    return (
      <blockquote className="rounded-xl bg-gradient-to-r from-red-50 to-amber-50 border-l-4 border-red-500 px-4 py-3">
        <p className="font-heading text-sm sm:text-base font-semibold text-red-900 leading-snug">{block.text}</p>
      </blockquote>
    );
  }

  if (block.t === 'big') {
    return (
      <p className="font-heading text-xl sm:text-3xl font-black text-center bg-gradient-to-r from-red-600 via-orange-500 to-amber-500 bg-clip-text text-transparent leading-tight py-2">
        {block.text}
      </p>
    );
  }

  if (block.t === 'puntos') {
    return (
      <div className="grid sm:grid-cols-2 gap-3">
        {block.items.map((p) => (
          <div key={p.nombre} className="rounded-2xl border-2 border-red-200 bg-white p-4 shadow-sm">
            <p className="font-heading text-sm font-bold text-foreground leading-snug">{p.nombre}</p>
            <p className="text-xs text-muted-foreground mt-1.5 flex items-start gap-1.5 leading-relaxed">
              <MapPin className="w-3.5 h-3.5 text-red-600 flex-shrink-0 mt-0.5" />
              {p.direccion}
            </p>
            <div className="flex flex-wrap items-center gap-3 mt-3">
              <a
                href={p.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-fuchsia-700 hover:text-fuchsia-900"
              >
                <InstagramIcon className="w-3.5 h-3.5" />
                {p.instagramLabel}
              </a>
              <a
                href={p.maps}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 hover:text-emerald-900"
              >
                Ver ubicación
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        ))}
      </div>
    );
  }

  return null;
}

export default function SalsaProyecto() {
  return (
    <div className="max-w-3xl mx-auto space-y-10">
      {/* Introducción */}
      <div className="space-y-4">
        <div className="rounded-2xl bg-gradient-to-br from-slate-900 to-red-950 px-5 py-5 text-center">
          <Quote className="w-5 h-5 text-amber-300 mx-auto mb-2" />
          <p className="font-heading text-lg sm:text-2xl font-bold text-white leading-snug">
            No estamos vendiendo una salsa. Estamos construyendo una economía circular para salvar el humedal.
          </p>
        </div>
        {SALSA_INTRO.slice(1).map((p, i) => (
          <p key={i} className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            {p}
          </p>
        ))}
      </div>

      {/* Secciones I–X */}
      {SALSA_SECTIONS.map((section, idx) => (
        <motion.section
          key={section.num}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="space-y-4"
        >
          <div className="flex items-start gap-3">
            <span className="flex-shrink-0 w-10 h-10 rounded-xl bg-gradient-to-br from-red-600 to-orange-500 text-white font-heading font-black text-sm flex items-center justify-center shadow-md">
              {section.num}
            </span>
            <h2 className="font-heading text-xl sm:text-2xl font-bold text-foreground leading-tight pt-1">
              {section.title}
            </h2>
          </div>
          {section.blocks.map((block, i) => (
            <Block key={i} block={block} />
          ))}
          {idx < SALSA_SECTIONS.length - 1 && <div className="h-px bg-border/60 pt-2" />}
        </motion.section>
      ))}

    </div>
  );
}