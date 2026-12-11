import React, { useState } from 'react';

const assets = {
  "asentamientos": "https://media.base44.com/images/public/6a0001949163ade945a0c48b/5803e9c2a67a8b1c4e2aa2b4ee88d824_paot-asentamientos.jpg",
  "canales": "https://media.base44.com/images/public/6a0001949163ade945a0c48b/acc0cb7654f0cd0312655fd608a514b1_paot-canales.jpg",
  "zonificacion": "https://media.base44.com/images/public/6a0001949163ade945a0c48b/de277b138d9883c931a75e3734e14cb7_paot-zonificacion.jpg",
  "suelos": "https://media.base44.com/images/public/6a0001949163ade945a0c48b/7216d336c1ea1862bf2dede196729767_paot-suelos.jpg",
  "climas": "https://media.base44.com/images/public/6a0001949163ade945a0c48b/210958ccfed4afef35c503f1c0f89567_paot-climas.jpg",
  "curvas": "https://media.base44.com/images/public/6a0001949163ade945a0c48b/33a7f4fdf2d55c9fa3c85fa4e06aacb7_paot-curvas.jpg",
  "construcciones": "https://media.base44.com/images/public/6a0001949163ade945a0c48b/228c8a4b648d70d06033a07283e5fad3_paot-construcciones.jpg",
  "paisajes": "https://media.base44.com/images/public/6a0001949163ade945a0c48b/5dbf76d946cd84f066b2058612e7a43f_paot-paisajes.jpg",
  "humedal": "https://media.base44.com/images/public/6a0001949163ade945a0c48b/0f77edba7670bfa63800facb794575e1_paot-humedal.jpg",
  "prioridades": "https://media.base44.com/images/public/6a0001949163ade945a0c48b/dd5de1e39c7fa5bebdeda03e6d8906e9_paot-prioridades.jpg"
};
const gazette = 'https://www.iecm.mx/www/images/banners/PELO20172018/www/ps/Tlahuac08LINEAMIENTOSFESTIVIDADES.pdf';
const zones = [
  ['Protección', '357 ha', 'bg-green-600', 'Conserva los humedales y su funcionamiento hidráulico. Incluye el Lago de Conservación de Flora y Fauna, Ciénega Grande y Ciénega Chica.'],
  ['Chinampera y Agrícola de Temporal', '1,723.11 ha', 'bg-yellow-400', 'Prioriza la producción tradicional, la rehabilitación de chinampas y la conectividad de canales. Incluye Xochimilco, San Gregorio y San Luis Tlaxialtemalco.'],
  ['Restauración Ecológica', '516.77 ha', 'bg-orange-400', 'Subzona dentro de la zona chinampera. Incluye áreas inundables y sectores presionados por la expansión urbana. El programa contempla reapertura de canales y renivelación de chinampas.'],
  ['Uso Público', '442.32 ha', 'bg-purple-500', 'Concentra sitios de recreación, educación e investigación, incluido el Parque Ecológico. La infraestructura de uso público debe ser la mínima indispensable y compatible con la conservación.'],
];
const layers = [
  ['canales', 'Canales · 2000', 'La red azul muestra el trazado cartografiado. Es una referencia para localizar cruces y posibles cortes, que deben verificarse en imágenes posteriores o en campo.'],
  ['humedal', 'Humedal · 2010', 'El azul indica el polígono delimitado por esa capa, que incluye márgenes alrededor del lago. Su superficie puede diferir de la lámina de agua visible.'],
  ['paisajes', 'Paisajes · 2012', 'La clasificación distingue áreas acuáticas, chinampas, terrenos agropecuarios y urbanos. El área cubierta por la clasificación se debe comprobar antes de comparar superficies.'],
  ['construcciones', 'Construcciones · 2014', 'Las manchas moradas se agrupan en varios contactos con la ciudad. Sirven para localizar edificaciones registradas y seleccionar tramos de revisión.'],
  ['curvas', 'Curvas de nivel · 2014', 'El trazado naranja representa cotas. Con el intervalo de curvas y niveles medidos puede orientar la búsqueda de depresiones y conexiones hidráulicas.'],
  ['asentamientos', 'Asentamientos · 2017', 'Los polígonos rojos forman conjuntos en el borde de Ampliación San Marcos y otros barrios. Esta capa y la de construcciones de 2014 miden objetos distintos, de modo que sus superficies requieren homologación antes de estimar crecimiento.'],
  ['suelos', 'Edafología', 'Separa unidades de suelo y cuerpos de agua. Puede orientar el muestreo de infiltración y encharcamiento junto con el relieve y datos de campo.'],
  ['climas', 'Climas', 'Distingue las unidades C(w1) y C(w0). Es contexto regional. Para explicar una inundación concreta se requieren datos de lluvia y niveles de esa fecha.'],
  ['prioridades', 'Prioridades de conservación', 'La leyenda ordena el índice de muy baja a muy alta prioridad. La zonificación normativa se consulta en el Programa de Manejo.'],
];

export default function OjoZonificacion() {
  const [selected, setSelected] = useState(0);
  const [key, label, interpretation] = layers[selected];

  return (
    <section id="zonificacion" className="scroll-mt-24 space-y-7 rounded-3xl border border-emerald-200/30 bg-[#101d17] p-5 text-white sm:p-8">
      <header>
        <h2 className="font-heading text-3xl font-black sm:text-5xl">Zonificación y Programa de Manejo</h2>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-200">SEDEMA identifica el Programa de Manejo publicado el 26 de febrero de 2018 para el ANP Ejidos de Xochimilco y San Gregorio Atlapulco. Sus 2,522.43 hectáreas se organizan en tres zonas y una subzona de restauración.</p>
      </header>
      <figure className="overflow-hidden rounded-xl bg-black">
        <a href={assets.zonificacion} target="_blank" rel="noreferrer">
          <img src={assets.zonificacion} alt="Zonificación del ANP en PAOT con protección en verde, chinampería en amarillo, restauración en naranja y uso público en morado" className="w-full" loading="lazy" />
        </a>
        <figcaption className="p-3 text-sm text-slate-200">Captura del SIG-PAOT. Selecciona el mapa para ampliarlo. <a href={gazette + '#page=78'} target="_blank" rel="noreferrer" className="text-yellow-200 underline">Ver el mapa publicado en Gaceta</a></figcaption>
      </figure>
      <div className="grid gap-3 sm:grid-cols-2">
        {zones.map(([name, area, color, description]) => (
          <article key={name} className="rounded-xl border border-emerald-200/20 p-4">
            <h3 className="flex items-center gap-2 font-bold"><span aria-hidden="true" className={'size-3 shrink-0 rounded-sm ' + color} />{name}</h3>
            <p className="mt-2 text-xl font-black text-emerald-200">{area}</p><p className="mt-2 text-sm leading-relaxed text-slate-200">{description}</p>
          </article>
        ))}
      </div>
      <div className="space-y-3 rounded-xl bg-emerald-950/70 p-4 text-sm leading-relaxed text-slate-200">
        <h3 className="text-xl font-black text-white">Qué reglas aplican al borde lacustre</h3>
        <p>La matriz marca como prohibidas las obras para uso habitacional y los eventos masivos en las cuatro columnas. La limpieza, desazolve y reapertura de canales aparece permitida con una nota específica para Protección. Las reglas administrativas también prohíben rellenar canales, zanjas o apantles y ampliar asentamientos.</p>
        <p>En El Ranchito y Ampliación San Marcos, la coincidencia visual entre la red histórica y los polígonos rojos señala tramos prioritarios para inspección. Para evaluar una intervención concreta hay que ubicarla con coordenadas en el polígono oficial, consultar su zona, revisar la actividad y las notas de la matriz, y comprobar antecedentes y autorizaciones aplicables.</p>
        <div className="flex flex-wrap gap-4 font-bold text-yellow-200">
          <a className="underline" href={gazette + '#page=123'} target="_blank" rel="noreferrer">Matriz oficial de usos</a>
          <a className="underline" href={gazette + '#page=129'} target="_blank" rel="noreferrer">Reglas administrativas</a>
          <a className="underline" href="https://proyectos.sedema.cdmx.gob.mx/anp/assets/pages/ejidosX.php" target="_blank" rel="noreferrer">Ficha de SEDEMA</a>
        </div>
      </div>
      <div className="space-y-3">
        <h3 className="font-heading text-2xl font-black">Cruza la zonificación con otras capas</h3>
        <p className="text-sm leading-relaxed text-slate-200">El mosaico QuickBird del visor indica 2007–2008. Los años de las capas identifican sus registros temáticos. Para medir pérdida de canales o chinampas hace falta alinear geometrías, verificar fechas y comparar categorías equivalentes.</p>
        <label className="block text-sm font-bold">Elige una capa
          <select value={selected} onChange={(event) => setSelected(Number(event.target.value))} className="ml-2 max-w-full rounded-lg border border-emerald-200/30 bg-[#182a21] px-2 py-2 text-white">
            {layers.map(([id, name], index) => <option key={id} value={index}>{name}</option>)}
          </select>
        </label>
        <figure className="overflow-hidden rounded-xl bg-black">
          <a href={assets[key]} target="_blank" rel="noreferrer"><img src={assets[key]} alt={'Captura del SIG-PAOT, ' + label} className="w-full" loading="lazy" /></a>
          <figcaption aria-live="polite" className="p-4 text-sm leading-relaxed text-slate-200"><strong className="text-yellow-200">{label}.</strong> {interpretation}</figcaption>
        </figure>
      </div>
    </section>
  );
}
