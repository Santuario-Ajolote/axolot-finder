import React, { useState } from 'react';

const scenes = [
  [2017, '7 ene 2017', 'S2A_14QMG_20170107_0_L2A'],
  [2021, '1 ene 2021', 'S2B_14QMG_20210101_2_L2A'],
  [2026, '9 feb 2026', 'S2C_14QMG_20260209_0_L2A'],
  ['2026-dic', '6 dic 2026', 'S2C_14QMG_20261206_0_L2A'],
];

const catalog = 'https://earth-search.aws.element84.com/v1/collections/sentinel-2-l2a/items/';

export default function OjoBordeUrbano() {
  const [sceneIndex, setSceneIndex] = useState(0);
  const [reveal, setReveal] = useState(50);
  const [year, date, id] = scenes[sceneIndex];
  return (
    <section id="borde-urbano" className="scroll-mt-24 space-y-3 rounded-2xl border-2 border-amber-300 bg-[#1b140e] p-3 text-[#fff1db] shadow-[0_0_20px_#fbbf2433] sm:p-5">
      <header id="comparador" className="scroll-mt-24">
        <p className="mb-2 font-mono text-xs font-bold uppercase tracking-[.22em] text-amber-300">Antes y después · Sentinel-2</p>
        <h2 className="font-heading text-3xl font-black tracking-tight sm:text-4xl">El borde del humedal, visto desde el cielo</h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-200">Compara el mismo encuadre de Xochimilco en distintas fechas. Mueve el deslizador para seguir la transición entre la mancha urbana y la zona chinampera.</p>
      </header>
      <div className="mx-auto grid max-w-5xl items-stretch gap-4 md:grid-cols-2">
        <figure className="relative w-full min-w-0 overflow-hidden rounded-xl border-2 border-amber-300/80 bg-slate-900">
          <img src="/satelite-paot/borde-2026-dic.jpg" alt="Xochimilco, 6 de diciembre de 2026" className="aspect-[757/731] w-full" />
          <img src={'/satelite-paot/borde-' + year + '.jpg'} alt={'Xochimilco, ' + date} className="absolute inset-0 h-full w-full" style={{ clipPath: 'inset(0 ' + (100 - reveal) + '% 0 0)' }} />
          <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 w-1 -translate-x-1/2 bg-yellow-300 shadow-[0_0_10px_#000]" style={{ left: reveal + '%' }}><span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white bg-yellow-300 px-2 py-1 text-sm font-black text-black shadow-md">↔</span></div>
          <figcaption className="absolute inset-x-2 top-2 flex justify-between gap-2 text-xs font-bold">
            <span className="rounded-lg bg-amber-300 px-2 py-1 text-black">Antes · {date}</span><span className="rounded-lg bg-[#1b140e] px-2 py-1 text-amber-100">Después · 6 dic 2026</span>
          </figcaption>
        </figure>
        <div className="flex min-w-0 flex-col justify-center gap-4 rounded-xl border-2 border-amber-300/60 bg-[#302116] p-5 sm:p-6">
          <h3 className="font-heading text-2xl font-black text-amber-200">Controles del comparador</h3>
          <label className="block text-sm font-bold">Elegir fecha del antes
            <select className="mt-2 w-full rounded-lg border border-emerald-200/30 bg-slate-900 p-2" value={sceneIndex} onChange={(event) => setSceneIndex(Number(event.target.value))}>
              {scenes.slice(0, -1).map(([, label, key], index) => <option key={key} value={index}>{label}</option>)}
            </select>
          </label>
          <label className="block text-sm font-bold">Mover la línea de comparación
            <input className="mt-2 w-full accent-yellow-300" type="range" min="0" max="100" value={reveal} onChange={(event) => setReveal(Number(event.target.value))} />
          </label>
          <div className="grid grid-cols-3 gap-1">
            {[['Antes', 100], ['Mitad', 50], ['Después', 0]].map(([label, position]) => (
              <button key={label} type="button" aria-pressed={reveal === position} onClick={() => setReveal(position)} className={reveal === position ? 'rounded-md bg-yellow-300 px-1 py-2 text-xs font-bold text-black' : 'rounded-md border border-yellow-200/30 px-1 py-2 text-xs font-bold text-yellow-100 hover:bg-yellow-200/10'}>{label}</button>
            ))}
          </div>
          <p className="text-xs leading-relaxed text-orange-100">Sigue los canales, las parcelas y las cubiertas claras cerca del borde urbano. Un techo, un invernadero y un suelo seco pueden parecerse en una imagen.</p>
          <div className="space-y-2 text-xs font-bold text-lime-200">
            <a className="block underline" href={catalog + id} target="_blank" rel="noreferrer">Ficha Sentinel-2 · {date}</a>
            <a className="block underline" href={catalog + scenes[3][2]} target="_blank" rel="noreferrer">Ficha Sentinel-2 · 6 dic 2026</a>
          </div>
        </div>
      </div>
      <p className="text-sm leading-relaxed text-slate-300">Recortes en color natural, misma ventana regional y fechas de temporada seca, con píxeles de 10 m. La toma del 6 de diciembre actualiza la vista y cae en un mes distinto al de las primeras tres escenas. Entre las escenas cambia la extensión aparente de algunas superficies oscuras y la textura en los bordes de la chinampería. Agua, suelo húmedo y sombra pueden verse parecidos, y las cubiertas claras incluyen invernaderos. La serie regional sirve para seleccionar tramos de estudio. A esta escala quedan pendientes la delineación de predios, la medición por colonia y la revisión del resto del perímetro.</p>
      <details className="space-y-2 rounded-xl border border-orange-200/25 p-4 text-sm leading-relaxed text-slate-200">
        <summary className="cursor-pointer font-bold text-orange-200">Qué está documentado y fuentes</summary>
        <p><strong>1989–2006.</strong> Un estudio con imágenes satelitales documentó expansión urbana en Xochimilco y encontró que parte del suelo agrícola o de humedal pasó por usos intermedios, como invernaderos o abandono agrícola. <a className="text-lime-200 underline" href="https://doi.org/10.1080/09640568.2012.683686" target="_blank" rel="noreferrer">Consultar estudio</a></p>
        <p><strong>El Ranchito.</strong> La Recomendación 7/2003 de PAOT ya ubicaba y describía el asentamiento, incluido un antecedente censal de 1994. <a className="text-lime-200 underline" href="https://paot.org.mx/centro/paot/informe2005/doc/rec02-03.pdf#page=199" target="_blank" rel="noreferrer">Consultar recomendación</a></p>
        <p><strong>Ampliación San Marcos Norte.</strong> El expediente PAOT-2020-1327-SOT-374 registra una denuncia por presunta invasión en Canal de San Marcos 68. La ficha indica que el expediente concluyó. Su ficha pública no establece la superficie afectada. <a className="text-lime-200 underline" href="https://paot.org.mx/contenidos_graficas/delegaciones/expediente.php?id_denuncia=44433" target="_blank" rel="noreferrer">Consultar expediente</a></p>
      </details>
      <div className="flex flex-wrap gap-4 text-sm font-bold text-lime-200">
        <a className="underline" href="#visor-paot">Consultar cartografía oficial de PAOT</a>
        <a className="underline" href="https://earth.google.com/web/search/Xochimilco,+Ciudad+de+M%C3%A9xico/" target="_blank" rel="noreferrer">Abrir Xochimilco en Google Earth</a>
      </div>
    </section>
  );
}
