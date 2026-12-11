import React from 'react';

export default function MemoriaAguaBanner() {
  return (
    <article className="my-7 grid overflow-hidden border-y-4 border-double border-foreground bg-card text-card-foreground sm:grid-cols-[1.25fr_1fr]">
      <div className="flex flex-col items-start justify-center p-5 sm:p-7">
        <p className="text-xs font-black uppercase tracking-[.18em] text-primary">Reportaje especial · Memoria histórica</p>
        <h2 className="mt-3 font-heading text-3xl font-black leading-tight sm:text-4xl">Cuando la ciudad se llevó el agua</h2>
        <p className="mt-3 max-w-prose text-base leading-relaxed">La memoria de San Luis Tlaxialtemalco: manantiales, acueductos y una deuda que atraviesa más de un siglo.</p>
        <a href="/noticias/cuando-nos-llevaron-el-agua.html" className="mt-4 font-bold text-primary underline underline-offset-4">Leer el reportaje y ver las cinco infografías →</a>
      </div>
      <figure className="m-0 flex flex-col bg-foreground text-background">
        <img src="https://media.base44.com/images/public/6a0001949163ade945a0c48b/74362e2f569f180509ee985e5f10c98f_Acuexcomac_manantial_archivo_UACM.png" alt="Personas nadando en el manantial El Encanto de Acuexcómac, San Luis Tlaxialtemalco" className="h-48 w-full object-cover object-center sm:h-full sm:min-h-56" />
        <figcaption className="px-3 py-2 text-[10px]">Manantial El Encanto · Archivo Histórico de Xochimilco / UACM. Fecha exacta no confirmada. <a href="https://www.repositorioinstitucionaluacm.mx/jspui/bitstream/123456789/3120/1/Web%20si%20planeas%20Milpa.pdf#page=12" target="_blank" rel="noreferrer" className="underline">Ver fuente</a></figcaption>
      </figure>
    </article>
  );
}
