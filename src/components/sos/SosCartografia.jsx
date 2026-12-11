import React from 'react';
import { Play } from 'lucide-react';
import { Dialog, DialogTrigger, DialogContent, DialogTitle } from '@/components/ui/dialog';

const assets = [
  "https://media.base44.com/videos/public/6a0001949163ade945a0c48b/a14c7adb8_01_ANP_completa.mp4",
  "https://media.base44.com/videos/public/6a0001949163ade945a0c48b/4126e3f26_02_Red_completa.mp4",
  "https://media.base44.com/videos/public/6a0001949163ade945a0c48b/fda312137_03_Salida_de_Atenco.mp4",
  "https://media.base44.com/videos/public/6a0001949163ade945a0c48b/cd2fe1214_04_Bordo_y_ramales.mp4",
  "https://media.base44.com/videos/public/6a0001949163ade945a0c48b/68a69c7dc_05_Estaciones.mp4",
  "https://media.base44.com/videos/public/6a0001949163ade945a0c48b/bd6c7e56c_06_SOS_ajolote.mp4",
  "https://media.base44.com/images/public/6a0001949163ade945a0c48b/dedacf44c_Vista_ANP.jpg",
  "https://media.base44.com/images/public/6a0001949163ade945a0c48b/1f48579ef_Vista_red.jpg"
];
const es = {
  place: 'Atenco · San Gregorio Atlapulco, Xochimilco',
  title: 'La red de canales bajo alerta',
  intro: 'Desde el embarcadero de Atenco hasta los ramales y el bordo, la comunidad señala 18,75 km de canales dentro del área natural protegida.',
  clips: ['El área natural protegida', 'La red completa', 'El embarcadero de Atenco', 'El bordo y sus ramales', 'Las estaciones de muestreo', 'SOS por el ajolote silvestre'],
  legend: 'El contorno blanco delimita el área protegida. El rojo marca los canales señalados. El amarillo ilustra el avance reportado desde Atenco por toda la red. La velocidad del flujo sigue por medir.',
  heading: 'Qué proporción representa',
  stats: [
    ['18,75 km', 'de canales señalados', 'Los 62 trazos rojos sumaban 23,41 km. Al unirlos y descontar las partes que coincidían exactamente, quedaron 18,75 km dibujados, incluido el bordo.'],
    ['7 de 7', 'estaciones con lectura de cero', 'El 100 % de las estaciones visitadas registró una lectura de oxígeno disuelto en cero, según el reporte comunitario del 20 de noviembre de 2026.'],
    ['9,2 %', 'de la longitud histórica', 'Los 18,75 km dibujados equivalen aproximadamente al 9,2 % de los 203 km de canales conectados que recoge la ficha histórica del sistema lacustre.']
  ],
  area: '¿Cuánta superficie está afectada?', note: 'La superficie contaminada sigue por determinar. Para estimarla hacen falta los anchos o las orillas de los canales, una delimitación actual de la zona de comparación y mediciones que indiquen hasta dónde llega la afectación.',
  source: 'Consultar la ficha histórica Ramsar', view: 'Abrir video', maps: ['Ampliar mapa del área protegida', 'Ampliar mapa de los canales']
};
const en = {
  place: es.place, title: 'The canal network under alert',
  intro: 'From the Atenco landing to the branches and the embankment, the community has identified 18.75 km of canals inside the protected area.',
  clips: ['The protected area', 'The entire network', 'The Atenco landing', 'The embankment and branches', 'Sampling stations', 'SOS for the wild axolotl'],
  legend: 'White outlines the protected area. Red marks the canals identified by the community. Yellow illustrates the reported spread from Atenco across the network. Flow speed has yet to be measured.',
  heading: 'What proportion does this represent?',
  stats: [
    ['18.75 km', 'of canals reported', 'The 62 red lines originally totalled 23.41 km. Merging exact overlaps left 18.75 km of mapped canals, including the embankment.'],
    ['7 of 7', 'stations with a zero reading', 'All stations visited recorded a dissolved oxygen reading of zero, according to the community report of November 20, 2026.'],
    ['9.2%', 'of the historical canal length', 'The mapped network equals approximately 9.2% of the 203 km of connected canals described in the historical Ramsar information sheet.']
  ],
  area: 'How much surface area is affected?', note: 'The affected surface area remains unknown. An estimate requires canal widths or bank outlines, a current boundary for comparison, and measurements showing how far the impact extends.',
  source: 'Read the historical Ramsar information sheet', view: 'Open video', maps: ['Enlarge the protected area map', 'Enlarge the canal network map']
};

export default function SosCartografia({ lang }) {
  const t = lang === 'es' ? es : en;
  return <section aria-labelledby="atenco-red" className="space-y-6">
    <div className="overflow-hidden rounded-lg border border-slate-800 bg-[#102523] text-white">
      <div className="border-t-4 border-yellow-300 px-5 py-5 sm:px-7">
        <p className="text-xs font-bold uppercase tracking-widest text-yellow-300">{t.place}</p>
        <h2 id="atenco-red" className="mt-2 font-heading text-3xl font-black leading-tight sm:text-4xl">{t.title}</h2>
        <p className="mt-3 max-w-prose text-base leading-relaxed">{t.intro}</p>
      </div>
      <div className="grid grid-cols-2 gap-3 px-4 pb-5 lg:grid-cols-4 sm:gap-5 sm:px-7">
        {[0, 1, 2, 4].map(i => (
          <Dialog key={assets[i]}>
            <DialogTrigger asChild>
              <button type="button" aria-label={t.view + ' · ' + t.clips[i]} className="group overflow-hidden rounded border border-white/30 bg-black/30 text-left hover:border-yellow-300 focus-visible:outline-yellow-300">
                <span className="relative block">
                  <img src={'/sos-atenco-media/mapa-' + (i + 1) + '.jpg'} alt="" width="600" height="600" className="aspect-square w-full object-contain" />
                  <span className="absolute bottom-2 right-2 grid h-9 w-9 place-items-center rounded-full bg-yellow-300 text-black shadow">
                    <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                  </span>
                </span>
                <span className="block px-3 py-2 text-sm font-bold sm:text-base">{t.clips[i]}</span>
              </button>
            </DialogTrigger>
            <DialogContent aria-describedby={undefined} className="w-[96vw] max-w-5xl gap-2 border-white/25 bg-black p-3 text-white">
              <DialogTitle className="pr-8 text-base">{t.clips[i]}</DialogTitle>
              <video controls playsInline autoPlay src={assets[i]} poster={'/sos-atenco-media/mapa-' + (i + 1) + '.jpg'} aria-label={t.clips[i]} className="h-[min(76dvh,90vw)] w-full object-contain" />
            </DialogContent>
          </Dialog>
        ))}
      </div>
      <div className="border-t border-white/25 px-5 py-4 text-sm leading-relaxed"><p>{t.legend}</p><div className="mt-2 flex flex-wrap gap-x-5 gap-y-2">{t.maps.map((name,i)=><a key={name} className="underline text-yellow-200" href={assets[6+i]}>{name}</a>)}</div></div>
    </div>
    <h2 className="px-4 font-heading text-3xl font-black sm:px-7">{t.heading}</h2>
    <dl className="grid gap-4 sm:grid-cols-3">{t.stats.map(([number,label,body])=><div key={label} className="border-t-4 border-red-700 bg-stone-100 p-4 text-stone-950">
      <dt><strong className="block font-heading text-4xl font-black tracking-tight text-red-800">{number}</strong><span className="mt-1 block font-bold">{label}</span></dt>
      <dd className="mt-2 text-sm leading-relaxed">{body}</dd></div>)}</dl>
    <aside className="border-l-4 border-amber-500 pl-4"><h3 className="font-bold">{t.area}</h3><p className="mt-1 text-sm leading-relaxed">{t.note}</p><a href="https://rsis.ramsar.org/RISapp/files/RISrep/MX1363RIS.pdf" className="mt-2 inline-block text-sm font-bold underline">{t.source}</a></aside>
  </section>;
}
