import React from 'react';

const datedLayers = [
  ['2000', 'Canales Xochimilco y Tláhuac 2000', 'Trazado histórico para ubicar canales y cruces.'],
  ['2000', 'Viveros Xochimilco año 2000', 'Referencia para distinguir uso productivo y cobertura construida.'],
  ['2010', 'Zona de humedal 2010', 'Huella histórica del humedal para contrastar con la ocupación de sus bordes.'],
  ['2012', 'Paisajes zona ecológica 2012', 'Unidades de paisaje para comparar cambios en territorios semejantes.'],
  ['2014', 'construcciones xochimilco 2014', 'Referencia de edificaciones para contrastar con los canales y las escenas posteriores.'],
  ['2014', 'Curvas de Nivel Xochimilco 2014', 'Contexto topográfico para investigar depresiones y posibles encharcamientos.'],
  ['2017', 'Asentamientos Programa de Manejo Xochimilco 2017', 'Inventario temático de asentamientos. Su geometría y criterio de registro pueden diferir de la capa de construcciones.'],
  ['2018', 'Programa de Manejo ANP Xochimilco 2018', 'Referencia de planeación. El año se transcribe de la etiqueta del visor.'],
];

const undatedLayers = [
  'Áreas prioritarias para la conservación de los ecosistemas y la biodiversidad',
  'Polígono sitio RAMSAR 1363',
  'Áreas Censadas ANP Xochimilco',
  'Embarcaderos ANP Xochimilco',
  'Climas Programa de Manejo Xochimilco',
  'Edafología Programa de Manejo Xochimilco',
  'Programa de manejo ANP Xochimilco',
  'Sitio Patrimonial Xochimilco, Tláhuac y Milpa Alta',
];

export default function OjoCapasLacustres() {
  return (
    <section id="capas-lacustres" className="scroll-mt-24 space-y-4 rounded-xl border border-lime-300/30 bg-slate-900 p-4 sm:p-5">
      <header>
        <h3 className="font-heading text-xl font-black">Capas de la zona lacustre de PAOT</h3>
        <p className="mt-2 text-sm text-slate-200">Inventario del panel «Zona Lacustre». La fecha corresponde al nombre de la capa en el visor. La fecha de levantamiento, la escala y la precisión se deben comprobar en sus metadatos.</p>
      </header>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[35rem] border-collapse text-left text-sm">
          <thead className="text-lime-200">
            <tr><th scope="col" className="p-2">Año indicado</th><th scope="col" className="p-2">Capa en PAOT</th><th scope="col" className="p-2">Qué permite examinar</th></tr>
          </thead>
          <tbody>
            {datedLayers.map(([year, name, use]) => (
              <tr key={name} className="border-t border-slate-700">
                <td className="p-2 align-top font-bold text-yellow-200">{year}</td>
                <th scope="row" className="p-2 text-left align-top font-semibold">{name}</th>
                <td className="p-2 align-top text-slate-300">{use}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <details className="rounded-lg border border-slate-700 p-3 text-sm">
        <summary className="cursor-pointer font-bold text-lime-200">Otras ocho capas sin año visible en el nombre</summary>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-slate-200">
          {undatedLayers.map((name) => <li key={name}>{name}</li>)}
        </ul>
      </details>
      <p className="text-sm leading-relaxed text-slate-300">Para revisar toda la periferia por tramos de un metro se requiere el límite vectorial verificado y cartografía de detalle con cobertura comparable. Las escenas Sentinel-2 de esta página tienen píxeles de 10 m. El inventario de PAOT orienta el cruce de fuentes; la medición de cambios y la cobertura completa del perímetro están pendientes.</p>
      <a href="http://sig.sigpaot.mx:8008/mapguide/sig/siginterno.php" target="_blank" rel="noopener noreferrer" className="inline-block rounded-lg bg-yellow-300 px-4 py-2 text-sm font-bold text-black hover:bg-yellow-200">Abrir PAOT y activar «Zona Lacustre»</a>
    </section>
  );
}
