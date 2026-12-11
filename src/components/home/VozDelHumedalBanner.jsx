import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { MEDIA, SLUG } from '@/lib/entrevistaBastida';
import { ZONA_PORTADA as z } from '@/lib/zonaSacrificioPortada';
import MemoriaAguaDestacada from '@/components/home/MemoriaAguaDestacada';

import SatelitePrimeraPlana from '@/components/noticias/SatelitePrimeraPlana';

const items=[
 {section:'Investigación · Agua y territorio',title:'Xochimilco: Zona de sacrificio',summary:'Decisiones hidráulicas, contaminación y desigualdad ambiental en el humedal.',url:z.url,image:z.aerial},
 {section:'01 · Seguimiento ambiental',title:'SOS Atenco',summary:'Contaminación, drenajes y conflicto hídrico en San Gregorio Atlapulco.',url:'/sos-atenco',image:'https://media.base44.com/images/public/6a0001949163ade945a0c48b/bcae733c42ac5937331e0e6d9e013079_atlapulco-aristegui-archivo-cuartoscuro.jpg'},
 {section:'02 · Entrevista',title:'Xochimilco: la historia no es una mercancía',summary:'Luis Abel Bastida reflexiona sobre cultura, territorio y turismo.',url:'/entrevistas/'+SLUG,image:MEDIA.portrait.url},
 {section:'03 · Manifiesto comunitario',title:'A los empresarios de Arca Tierra',summary:'Las voces de Xochimilco ante el despojo y los impactos del turismo.',url:'/noticias/voces-de-xochimilco-arca-tierra.html',image:'https://media.base44.com/images/public/6a0001949163ade945a0c48b/4fcec8d5b_arcatierra2.JPG'}
];
export default function VozDelHumedalBanner(){
 const hoy=new Date().toLocaleDateString('es-MX',{weekday:'long',day:'numeric',month:'long',year:'numeric',timeZone:'America/Mexico_City'});
 return <section aria-labelledby="voz-home-heading" className="px-3 py-4 sm:px-6 lg:px-8">
 <div className="mx-auto max-w-5xl">
 <div className="relative bg-[#f9f6ed] text-[#24231f] border border-[#62594b] p-1.5 sm:p-2 shadow-sm">
 <div className="border border-[#a59b87]">
 <header className="px-3 sm:px-6 pt-2">
 <div className="flex flex-wrap justify-between items-center gap-1 border-b border-[#8b8171] pb-2 text-xs sm:text-sm font-semibold">
 <span className="capitalize">{hoy}</span><span className="uppercase tracking-wide text-[#963126]">Edición digital · Xochimilco</span>
 </div>
 <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-3 gap-y-2 py-3 sm:py-4 lg:grid-cols-[minmax(7.5rem,1fr)_minmax(0,3fr)_minmax(12.5rem,1.7fr)] lg:gap-x-4">
 <Link to="/noticias" aria-label="Ir a La Voz del Humedal" className="order-1 justify-self-start">
 <span className="extra-extra-stamp inline-block bg-[#a32d24] text-white px-2 py-1.5 text-xs font-black uppercase tracking-wider motion-reduce:!animate-none sm:px-3 sm:text-sm lg:text-lg">¡Extra, extra!</span>
 </Link>
 <Link to="/noticias" className="order-3 col-span-2 block min-w-0 text-center hover:text-[#8a2820] lg:order-2 lg:col-span-1">
 <p className="uppercase text-xs sm:text-sm font-bold tracking-[.18em] text-[#963126]">Santuario Ajolote · CIMA A.C.</p>
 <h2 id="voz-home-heading" className="font-heading font-black tracking-tight text-[clamp(2.2rem,4vw,4.3rem)] leading-[1.03] mt-1">La Voz del Humedal</h2>
 <p className="font-heading italic text-sm sm:text-lg mt-1 leading-snug">Periodismo comunitario sobre Xochimilco, el ajolote y la defensa del humedal</p>
 </Link>
 <MemoriaAguaDestacada />
 </div>
 <div className="border-y-4 border-double border-[#3d382e] flex flex-wrap items-center justify-between gap-2 py-1.5">
 <span className="font-heading text-sm sm:text-base font-bold">Sumario editorial</span>
 <Link to="/noticias" className="font-bold text-sm underline underline-offset-4">Ir al periódico →</Link>
 </div>
 </header>
 <div className="grid gap-4 px-3 py-3 sm:px-6 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-6">
 <div className="flex min-w-0 flex-col gap-4">
 <SatelitePrimeraPlana compact />
 <article className="flex grow flex-col justify-center border-y-4 border-double border-[#8b8171] bg-[#f3ead9] p-4 sm:p-6">
 <p className="text-xs font-black uppercase tracking-widest text-[#963126]">Expediente · Borde chinampero</p>
 <h3 className="mt-2 font-heading text-2xl font-black leading-tight sm:text-3xl">
 <Link to="/el-ranchito-barrio-18" className="hover:underline">El Ranchito y Barrio 18, entre la ciudad y los canales</Link>
 </h3>
 <p className="mt-2 text-sm leading-relaxed sm:text-base">El avance urbano sobre el humedal se entiende mejor al mirar de cerca su borde sur. El expediente de CIMA A.C. reúne mapas históricos, decretos y denuncias para reconstruir cómo cambió esta zona chinampera y ubicar los canales que requieren verificación en campo.</p>
 <Link to="/el-ranchito-barrio-18" className="mt-3 inline-flex items-center gap-2 self-start text-sm font-bold text-[#963126] underline underline-offset-4">
 Leer el expediente <ArrowRight aria-hidden="true" size={16} />
 </Link>
 </article>
 </div>
 <aside className="min-w-0 border-t-2 lg:border-t-0 lg:border-l border-[#8b8171] pt-3 lg:pt-0 lg:pl-6" aria-label="En esta edición">
 <h3 className="font-heading font-black text-2xl border-b border-[#8b8171] pb-2">En esta edición</h3>
 <div className="divide-y divide-[#b9ae9b]">
 {items.map(item=><div key={item.url} className="py-3">
 <Link to={item.url} className="flex gap-3 items-start group/story">
 <div className="flex-1 min-w-0">
 <p className="text-xs sm:text-sm text-[#963126] uppercase tracking-wide font-bold">{item.section}</p>
 <h4 className="font-heading text-xl sm:text-2xl font-bold leading-tight mt-1 group-hover/story:underline">{item.title}</h4>
 <p className="text-sm sm:text-base leading-snug mt-1">{item.summary}</p>
 </div>
 <img src={item.image} alt="" loading="lazy" className="h-20 w-20 sm:h-24 sm:w-24 shrink-0 object-cover border border-[#a59b87]"/>
 </Link>
 {item.section.startsWith('03')&&<Link to="/foro/arca-tierra" className="mt-2 inline-block text-sm font-bold underline text-[#963126]">Agregar mi comentario →</Link>}
 </div>)}
 </div>
 </aside>
 </div>
 <Link to="/noticias" className="flex min-h-14 items-center justify-center gap-3 bg-[#292720] text-[#fffaf0] px-4 py-4 sm:px-6 font-heading text-xl sm:text-2xl font-bold hover:bg-[#403b31] text-center">Leer el periódico completo <ArrowRight size={25} className="shrink-0"/></Link>
 </div></div></div>
 </section>;
}