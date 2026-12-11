import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ZONA_PORTADA as z } from '@/lib/zonaSacrificioPortada';
export default function ZonaPrimeraPlana({compact=false, smallImages=false, home=false}){
return <article className="min-w-0">
 <Link to={z.url} className="group block">
 <p className="inline-block bg-red-700 text-white px-2 py-1 text-[10px] font-black uppercase tracking-[.18em]">Investigación especial · Justicia ambiental</p>
 <h2 className={'font-heading font-black leading-[.95] tracking-tight mt-3 '+(home?'text-3xl lg:text-4xl':compact?'text-4xl lg:text-5xl':'text-5xl lg:text-7xl')}>Xochimilco:<span className="block text-red-700">Zona de sacrificio</span></h2>
 <p className={'font-heading font-bold leading-tight mt-3 '+(home?'text-base sm:text-lg':compact?'text-xl':'text-2xl sm:text-3xl')}>La ciudad tomó su agua. El humedal recibe sus desechos.</p>
 <figure className={home ? "mt-2 border-y border-foreground/70 py-1" : "mt-4 border-y-2 border-foreground/70 py-1"}>
 <div className={home ? "grid grid-cols-3 gap-1 h-20 sm:h-24 w-full overflow-hidden bg-stone-950" : smallImages ? "grid grid-cols-3 gap-1 h-24 sm:h-36 w-full overflow-hidden bg-stone-950" : "grid grid-cols-[1.2fr_1fr] gap-1 aspect-[1.8] overflow-hidden bg-stone-950"}>
 <img src={z.history} alt="Canal histórico de Xochimilco, archivo Manuel Ramos" className="w-full h-full object-cover min-h-0" loading="lazy"/>
 <img src={z.drainage} alt="Mapa de la red de drenaje de Xochimilco y Tláhuac" className="w-full h-full object-cover min-h-0" loading="lazy"/>
 {smallImages && <img src={z.aerial} alt="Fotografía aérea histórica de Xochimilco" className="w-full h-full object-cover min-h-0" loading="lazy"/>}
 </div><figcaption className="text-[10px] text-muted-foreground py-1">Archivo histórico Manuel Ramos / Cartografía de drenaje del expediente{smallImages ? " / Fotografía aérea histórica de Xochimilco." : "."}</figcaption></figure>
 <div className={home ? "flex items-center gap-2 bg-stone-950 text-white px-2 py-1.5" : "flex items-center gap-3 bg-stone-950 text-white px-3 py-3"}>
 <strong className={home ? "text-2xl font-black text-red-400" : "text-4xl font-black text-red-400"}>99.4%</strong><span className="text-xs sm:text-sm">Caída de la densidad estimada del ajolote silvestre entre 1998 y 2014 · UAM / UNAM</span>
 </div>
 <p className={home ? "mt-2 text-xs leading-snug text-foreground/85 line-clamp-2" : "mt-3 text-sm leading-relaxed text-foreground/85"}>{z.deck}</p>
 <p className="mt-2 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Redacción La Voz del Humedal · {z.date}</p>
 <span className={home ? "mt-1.5 inline-flex items-center gap-1 text-xs font-bold text-red-700 underline underline-offset-4" : "mt-3 inline-flex items-center gap-2 font-bold text-red-700 underline underline-offset-4"}>Leer reportaje completo <ArrowRight className="w-4 h-4"/></span>
 </Link>
</article>}