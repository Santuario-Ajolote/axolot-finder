import React from 'react';
import SosBanner from './SosBanner';

export default function SosHero({ c, lang }) {
  const es = lang === 'es';
  return (
    <header>
      <SosBanner showCount article>
      <div className="w-full px-4 pb-6 pt-2 text-left text-white sm:px-7 lg:px-11">
        <div className="space-y-2 border-l-4 border-yellow-400 bg-zinc-950/80 px-0 py-3 pl-3 text-base leading-relaxed sm:text-xl">
        <h2 className="font-heading text-xl font-black leading-tight sm:text-3xl">{es ? 'CIMA sigue a la espera de respuesta de las autoridades' : 'CIMA is still waiting for a response from the authorities'}</h2>
        <p>{es ? 'El 3 de septiembre pedimos atención urgente por la contaminación del agua en San Gregorio Atlapulco. Al 24 de noviembre de 2026, han pasado 82 días y en CIMA aún no hemos recibido respuesta de las autoridades a ese llamado.' : 'On September 3 we called for urgent action on water pollution in San Gregorio Atlapulco. As of November 24, 2026, 82 days have passed and we at CIMA have yet to receive a response from the authorities to that appeal.'}</p>
        <p>{es ? 'El 20 de noviembre, durante un recorrido por los canales de Atenco, el equipo de Santuario Ajolote y CIMA registró lecturas de oxígeno disuelto de cero en las siete estaciones visitadas.' : 'On November 20, during a survey of the Atenco canals, the Santuario Ajolote and CIMA team recorded dissolved oxygen readings of zero at all seven stations visited.'}</p>
        <h3 className="pt-3 font-bold text-yellow-300">{es ? 'Documentos para entender qué está pasando en Atenco' : 'Documents explaining what is happening in Atenco'}</h3>
        <div className="flex flex-wrap gap-3">
          <a href="/denuncia-contaminacion-san-gregorio" className="inline-flex min-h-11 max-w-full items-center justify-center rounded-md border-2 border-yellow-400 bg-yellow-400 px-4 py-2 text-center text-base font-bold leading-tight text-black hover:border-yellow-200 hover:bg-yellow-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">{es ? 'Leer el comunicado de septiembre' : 'Read the September appeal'}</a>
          <a href="/reporte-extraordinario-atenco" className="inline-flex min-h-11 max-w-full items-center justify-center rounded-md border-2 border-yellow-400 bg-yellow-400 px-4 py-2 text-center text-base font-bold leading-tight text-black hover:border-yellow-200 hover:bg-yellow-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">{es ? 'Reporte de Atenco del 30 de octubre' : 'October 30 Atenco report'}</a>
          <a href="/monitoreo-contaminantes-atenco" className="inline-flex min-h-11 max-w-full items-center justify-center rounded-md border-2 border-yellow-400 bg-yellow-400 px-4 py-2 text-center text-base font-bold leading-tight text-black hover:border-yellow-200 hover:bg-yellow-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
            {es ? 'Datos del monitoreo 2024–2026' : 'Monitoring data 2024–2026'}
          </a>
        </div>
      </div>
        <ul className="mt-5 grid grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-4">
          {c.chips.map((x) => (
            <li key={x} className="flex min-h-16 items-center justify-center border-2 border-yellow-400 bg-red-700 px-3 py-3 text-center text-lg font-black leading-tight sm:min-h-20 sm:text-2xl">{x}</li>
          ))}
        </ul>
        <p className="mt-5 text-sm font-bold uppercase tracking-widest text-yellow-300">{c.report} · {c.place}</p>
      </div>
      </SosBanner>
    </header>
  );
}