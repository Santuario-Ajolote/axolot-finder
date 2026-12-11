import React from 'react';

const oldPlan = 'https://proyectos.sedema.cdmx.gob.mx/datos/storage/app/media/av_decretos/programa_manejo_ejidos2006.pdf';
const decree = 'https://www.proyectos.sedema.cdmx.gob.mx/datos/storage/app/media/av_decretos/decreto_ejidos.pdf';
const newPlan = 'https://www.iecm.mx/www/images/banners/PELO20172018/www/ps/Tlahuac08LINEAMIENTOSFESTIVIDADES.pdf';

const maps = [
  ['plan-2006', 'Zonificación de enero de 2006', oldPlan + '#page=41'],
  ['plan-2018', 'Zonificación de febrero de 2018', newPlan + '#page=78'],
  ['canales-2018', 'Red de canales y detalle de San Gregorio y San Luis', newPlan + '#page=46'],
  ['asentamientos-2018', 'Asentamientos dentro del ANP', newPlan + '#page=71'],
];

export default function OjoPlanesComparados() {
  return (
    <section id="perimetros" className="scroll-mt-24 space-y-6 rounded-[2rem] bg-[#f8efdf] p-5 text-[#261b14] sm:p-9">
      <header>
        <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#822c13]">Territorio protegido y pérdida de canales</p>
        <h2 className="mt-2 font-heading text-4xl font-black">Dónde se recortó el perímetro</h2>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed">El decreto del 8 de diciembre de 2006 redujo la superficie protegida de 2,657.0847 a 2,522.43 ha. El Programa de Manejo del 26 de febrero de 2018 retoma ese límite y sustituye el programa de enero de 2006. El decreto relaciona el recorte con la exclusión de asentamientos para regularizar su situación. Su texto no cuantifica incorporaciones territoriales ni reparte las 134.65 ha de diferencia entre colonias.</p>
        <a className="mt-2 inline-block font-bold text-[#822c13] underline" href={decree + '#page=5'} target="_blank" rel="noreferrer">Leer decreto y lista de exclusiones</a>
      </header>
      <div className="grid gap-3 md:grid-cols-2">
        <article className="rounded-xl border border-[#b76d4c]/40 p-4">
          <h3 className="text-lg font-black">Borde de la cabecera y San Gregorio</h3>
          <p className="mt-2 text-sm leading-relaxed">El decreto menciona El Ranchito, la Isla del Barrio de San Juan, El Infiernito, Barrio la Asunción, La Conchita, Bodoquepa, Ampliación Bodoquepa y San Juan Tlalmancingo. El programa de enero de 2006 ya señalaba presión en el suroeste chinampero, al sur de Barrio 18 y en el borde de Ciénega Chica.</p>
        </article>
        <article className="rounded-xl border border-[#b76d4c]/40 p-4">
          <h3 className="text-lg font-black">Extremo sureste</h3>
          <p className="mt-2 text-sm leading-relaxed">En San Luis Tlaxialtemalco, el decreto cita Camelia, Tonacatepetl y el predio Acuexcomatl, que menciona en relación con equipamiento social. El plano de 2018 sigue siendo una referencia para ubicar el borde; cada predio requiere verificar su geometría y la zona de manejo correspondiente.</p>
        </article>
      </div>
      <div className="rounded-xl border border-[#b76d4c]/40 p-4">
        <h3 className="text-lg font-black">Cómo cambió la zonificación interna</h3>
        <p className="mt-2 text-sm leading-relaxed">Protección conserva 357 ha en ambos programas. La zona chinampera pasa de 1,722.52 a 1,723.11 ha y el uso público de 540 a 442.32 ha. En 2018 se delimitan 516.77 ha de restauración dentro de la zona chinampera. Estas son superficies publicadas por categoría. Para saber qué terrenos cambiaron de zona, hace falta cruzar los planos oficiales.</p>
        <div className="mt-2 flex flex-wrap gap-4 text-sm font-bold text-[#822c13]">
          <a className="underline" href={oldPlan + '#page=30'} target="_blank" rel="noreferrer">Zonificación de 2006</a>
          <a className="underline" href={newPlan + '#page=74'} target="_blank" rel="noreferrer">Zonificación de 2018</a>
        </div>
      </div>
      <div className="overflow-x-auto rounded-xl border border-[#b76d4c]/40">
        <table className="w-full min-w-[30rem] text-left text-sm tabular-nums">
          <caption className="p-3 text-left font-bold">Superficie registrada dentro del ANP en cada inventario</caption>
          <thead className="bg-[#ead8bd]"><tr><th scope="col" className="p-3">Asentamiento</th><th scope="col" className="p-3">Enero 2006</th><th scope="col" className="p-3">Programa 2018</th></tr></thead>
          <tbody>{[['El Ranchito','6.42 ha','2.70 ha'],['Laguna del Toro','0.87 ha','3.50 ha'],['Ampliación Bodoquepa','3.41 ha','6.84 ha'],['Camelia','3.70 ha','1.56 ha']].map(([name,before,after]) => <tr key={name} className="border-t border-[#b76d4c]/30"><th scope="row" className="p-3">{name}</th><td className="p-3">{before}</td><td className="p-3">{after}</td></tr>)}</tbody>
        </table>
      </div>
      <p className="text-sm leading-relaxed">El Ranchito vuelve a aparecer en 2018 pese a figurar en el decreto de exclusión. Los programas usan límites e inventarios diferentes. Las cifras orientan dónde buscar ocupación persistente o nueva, pero la superficie ganada o perdida en cada asentamiento requiere superponer los polígonos.</p>
      <div className="flex flex-wrap gap-4 text-sm font-bold text-[#822c13]">
        <a className="underline" href={oldPlan + '#page=20'} target="_blank" rel="noreferrer">Cuadro 2 · 2006</a>
        <a className="underline" href={newPlan + '#page=70'} target="_blank" rel="noreferrer">Cuadro 13 · 2018</a>
        <a className="underline" href={newPlan + '#page=136'} target="_blank" rel="noreferrer">Transitorios · 2018</a>
      </div>
      <div className="rounded-2xl bg-[#261b14] p-5 text-[#fff1db]">
        <h3 className="font-heading text-2xl font-black">La pérdida de canales sí está documentada</h3>
        <p className="mt-3 text-sm leading-relaxed">El plan de 2006 reportó cierres ligados al avance urbano, a cambios productivos y a vegetación invasora. El de 2018 cita el estudio de Pozo (2016): en San Gregorio Atlapulco, el 45.2% de 205.5 km de red estaba rellenado (unos 92.9 km), el 12.2% seco y el 21.9% obstruido. En San Luis Tlaxialtemalco, el 31% de 43.5 km estaba rellenado (unos 13.5 km). Para la zona de Xochimilco, el diagnóstico señala pérdida de la red fina de apantles, con ramales que terminan poco después de salir de los canales principales.</p>
        <p className="mt-3 text-sm leading-relaxed">Los 203 km aproximados de canales interconectados citados en 2006 y los 221.72 km cartografiados en 2018 incluyen elementos y métodos distintos. Las láminas permiten ubicar sectores para revisar, pero no fijan el nombre, la fecha de desaparición ni la causa de cada tramo. En El Ranchito, el corredor Toltenco–La Noria es un punto de contraste, sujeto a verificar con ortofotos de igual encuadre y trabajo de campo.</p>
        <a href={newPlan + '#page=45'} target="_blank" rel="noreferrer" className="mt-3 inline-block font-bold text-orange-200 underline">Diagnóstico de la red canalera · 2018</a>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        {maps.map(([id,label,url]) => (
          <figure key={id} className="overflow-hidden rounded-xl border border-[#b76d4c]/40 bg-white">
            <a href={url} target="_blank" rel="noreferrer">
              <img src={'/satelite-paot/' + id + '.jpg'} alt={label} loading="lazy" className="aspect-[4/3] w-full object-contain" />
              <figcaption className="p-3 text-sm font-bold text-[#822c13] underline">{label} · abrir lámina oficial</figcaption>
            </a>
          </figure>
        ))}
      </div>
      <aside id="anexo-canales" className="scroll-mt-24 space-y-4 rounded-2xl border-2 border-[#b76d4c]/50 bg-white p-5 sm:p-7">
        <h3 className="font-heading text-2xl font-black">Anexo · canales y apantles de El Ranchito y Barrio 18</h3>
        <p className="text-sm leading-relaxed"><strong>Resultado documental.</strong> PAOT registró relleno y eliminación de canales en el sector investigado en su Recomendación 7/2003. El expediente PAOT-2021-5646-SOT-1200 identifica el Canal de la Noria, junto a Camino de la Ciénega Chica y Muyuguarda, como un tramo denunciado por presunto relleno. La ficha marca el expediente como concluido y el motivo registrado corresponde a la denuncia. Las fuentes revisadas no aportan un conteo local de canales o apantles desaparecidos, ni un metraje consolidado.</p>
        <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed">
          <li><strong>La Noria, Barrio 18 y Amalacachico.</strong> Hay un cauce identificado en la denuncia de 2021. Su longitud afectada y el estado posterior deben verificarse con la resolución y cartografía de detalle.</li>
          <li><strong>El Ranchito, Toltenco y Coacalco.</strong> La recomendación documenta afectaciones a la red en el área investigada. Toltenco y Coacalco sirven como referencias para localizar ramales. La desaparición completa de cada cauce requiere comparar su trazo y sus conexiones.</li>
          <li><strong>Cómo medirlo.</strong> Sobre un mismo polígono de trabajo, digitalizar el eje de cada ramal histórico y localizar su equivalente reciente. Contar por separado los cauces íntegramente perdidos y los tramos interrumpidos, medir la longitud en metros y marcar como indeterminados los segmentos ocultos por vegetación, sombra o falta de cobertura.</li>
        </ul>
        <h4 className="text-lg font-black">Cómo comparar los planos de 2006 y 2018</h4>
        <p className="text-sm leading-relaxed">El plano de enero de 2006 muestra la zonificación anterior al recorte. El plano de 2018 trabaja con el perímetro del decreto de diciembre de 2006 y distingue la subzona de restauración. La comparación permite ubicar cambios de zonificación a escala general. Para medir el área excluida por sector o la longitud de apantles perdidos hace falta georreferenciar ambos planos, cotejar los vértices de los decretos y comparar imágenes de detalle bajo el mismo encuadre.</p>
        <div className="grid gap-2 text-sm font-bold text-[#822c13] sm:grid-cols-2">
          <a className="underline" href="https://paot.org.mx/centro/paot/informe2005/doc/rec02-03.pdf#page=215" target="_blank" rel="noreferrer">PAOT · Recomendación 7/2003</a>
          <a className="underline" href="https://paot.org.mx/contenidos_graficas/delegaciones/expediente.php?id_denuncia=53369" target="_blank" rel="noreferrer">PAOT · ficha Canal de la Noria</a>
          <a className="underline" href={oldPlan} target="_blank" rel="noreferrer">Programa de Manejo · enero de 2006</a>
          <a className="underline" href={newPlan + '#page=26'} target="_blank" rel="noreferrer">Programa de Manejo · febrero de 2018</a>
          <a className="underline" href={decree + '#page=5'} target="_blank" rel="noreferrer">Decreto y cuadro perimetral · diciembre de 2006</a>
          <a className="underline" href="https://paot.org.mx/contenidos/paot_docs/pdf/Informe_Final_Xochimilco.pdf#page=131" target="_blank" rel="noreferrer">PAOT · inventario de ortofotos históricas</a>
        </div>
      </aside>
    </section>
  );
}
