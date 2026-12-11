import React from 'react';
import { Link } from 'react-router-dom';
import { BarChart3, ClipboardCheck, Droplets, Gauge, MapPinned, Ruler } from 'lucide-react';

const steps = [
  { icon: MapPinned, title: 'Separar el territorio', text: 'Definir polígonos verificables para PEX, canales de San Gregorio, Atenco y los puntos de conexión.' },
  { icon: Ruler, title: 'Comparar la misma temporada', text: 'Procesar escenas de igual estación y resolución; registrar nubes, pixeles válidos y método de clasificación.' },
  { icon: Gauge, title: 'Medir niveles y caudales', text: 'Agregar reglas limnimétricas y mediciones de entradas y salidas. El área visible desde el satélite no equivale a profundidad ni volumen.' },
  { icon: ClipboardCheck, title: 'Validar en campo', text: 'Cruzar las escenas con lluvia, operación de plantas, compuertas y aforos fechados; guardar fichas y datos reproducibles.' },
];

export default function OjoMetodo() {
  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="grid gap-7 bg-[#e8efe8] p-5 sm:p-8 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="text-xs font-black uppercase tracking-[0.2em] text-emerald-800">Siguiente etapa del análisis</p>
          <h2 className="mt-2 font-heading text-2xl font-black leading-tight sm:text-3xl">De una señal amplia a una comparación que se pueda comprobar</h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-700">La integración actual ya entrega series ópticas y de radar para el polígono general. La prueba de la hipótesis necesita dividir las zonas y contrastar la clasificación satelital con niveles y flujos medidos en tierra.</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link to="/monitoreo-contaminantes-atenco" className="inline-flex items-center gap-2 rounded-lg bg-emerald-950 px-4 py-2.5 text-xs font-black uppercase tracking-wide text-white transition hover:bg-emerald-800">
              <Droplets className="h-4 w-4" /> Monitoreo de campo
            </Link>
            <a href="https://browser.dataspace.copernicus.eu/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-emerald-950/20 px-4 py-2.5 text-xs font-black uppercase tracking-wide text-emerald-950 transition hover:bg-white">
              <BarChart3 className="h-4 w-4" /> Explorar escenas
            </a>
          </div>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {steps.map(({ icon: Icon, title, text }) => (
            <article key={title} className="rounded-xl border border-emerald-900/10 bg-white/80 p-4">
              <Icon className="h-5 w-5 text-emerald-800" />
              <h3 className="mt-2 font-heading text-sm font-black">{title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">{text}</p>
            </article>
          ))}
        </div>
      </div>
      <div className="border-t border-slate-200 px-5 py-4 text-xs leading-relaxed text-slate-600 sm:px-8">
        <strong className="text-slate-900">Criterio de publicación:</strong> cada conclusión debe identificar fecha del hecho, fecha de publicación, área exacta, instrumento, fuente, incertidumbre y lo que no puede inferirse.
      </div>
    </section>
  );
}
