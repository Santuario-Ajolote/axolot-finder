import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowLeft, ArrowUpRight, Satellite } from 'lucide-react';

const study = 'https://jensen.limnology.wisc.edu/wp-content/uploads/sites/1733/2021/11/Merlin-Uribe_etal_2012_JEPM.pdf';
const decree = 'https://www.proyectos.sedema.cdmx.gob.mx/datos/storage/app/media/av_decretos/decreto_ejidos.pdf#page=5';
const format = new Intl.NumberFormat('es-MX', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const cover = [
  ['Superficie urbana', 4984.36, 6107.22],
  ['Humedal', 1322.84, 661.75],
  ['Agricultura chinampera', 788.92, 262.00],
  ['Chinampería en transición', 130.71, 652.52],
  ['Invernaderos', 2.00, 244.36],
];
const legal = [['Superficie decretada del ANP', 2657.0847, 2522.43]];
const number = (value) => format.format(value);
const delta = (value) => (value >= 0 ? '+' : '−') + number(Math.abs(value));

export default function OjoAlarma() {
  return (
    <div className="space-y-2">
    <header className="relative isolate overflow-hidden rounded-[2rem] border border-orange-200/30 bg-[#14110d] text-[#fff1db]">
      <img src="/satelite-paot/borde-2026-dic.jpg" alt="" fetchPriority="high" className="absolute inset-0 -z-20 h-full w-full object-cover object-center opacity-65" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-[#140d09] via-[#140d09]/95 to-[#140d09]/40" />
      <div className="px-5 py-6 sm:px-10 sm:py-9 lg:px-12">
        <Link to="/noticias" className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-orange-100"><ArrowLeft className="size-4" /> La Voz del Humedal</Link>
        <div className="mt-7 grid items-center gap-5 lg:grid-cols-[1fr_15rem]">
          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-[.25em] text-orange-300">El ojo en el cielo · Alarma Xochimilco</p>
            <h1 className="mt-3 max-w-4xl font-heading text-5xl font-black leading-[.93] tracking-tight sm:text-7xl lg:text-8xl">Estamos perdiendo <span className="text-orange-300">el humedal</span></h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-orange-50 sm:text-lg">En 2006, la ocupación urbana fue uno de los motivos para recortar el área protegida. La urbanización amenaza algo más que la superficie protegida: al sustituir chinampas y cortar canales, puede desarticular un ecosistema vivo. La pregunta es qué hará el próximo Programa de Manejo frente a los nuevos asentamientos y ampliaciones.</p>
          </div>
          <a href="#comparador" aria-label="Ir al comparador satelital" className="group relative hidden h-48 place-items-center rounded-full border border-dashed border-orange-200/60 lg:grid">
            <div className="absolute h-16 w-[112%] -rotate-[22deg] rounded-[50%] border-2 border-orange-200/65" />
            <Satellite aria-hidden="true" className="size-24 -rotate-12 text-orange-200 drop-shadow-[0_0_14px_#fb923c] transition-transform motion-safe:group-hover:-translate-y-2" strokeWidth={1.2} />
          </a>
        </div>
        <nav aria-label="Evidencias del reportaje" className="mt-6 flex flex-wrap gap-2 text-sm font-bold">
          <a className="rounded-full border border-orange-100/45 px-4 py-2" href="#mediciones">Mediciones</a>
          <a className="rounded-full border border-orange-100/45 px-4 py-2" href="#tesis-perimetro">¿Otro recorte?</a>
          <a className="rounded-full border border-orange-100/45 px-4 py-2" href="#zonificacion">Mapas y zonificación</a>
          <a className="inline-flex items-center gap-2 rounded-full bg-orange-300 px-4 py-2 text-black hover:bg-orange-200" href="#comparador">Comparar fechas <ArrowDown className="size-4" /></a>
        </nav>
        <p className="mt-5 font-mono text-xs text-orange-100/85">Imagen de fondo: Sentinel-2 · 6 de diciembre de 2026</p>
      </div>
    </header>
      <Link to="/el-ranchito-barrio-18" className="group flex items-center justify-between gap-3 rounded-xl border-2 border-amber-200 bg-gradient-to-r from-yellow-300 via-amber-300 to-orange-400 px-4 py-2.5 text-[#261b14] shadow-[0_4px_24px_#fb923c55] transition hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-200 sm:px-6">
        <span className="flex flex-wrap items-center gap-x-3 gap-y-0.5">
          <span className="rounded-md bg-[#261b14] px-2.5 py-1 text-[10px] font-black uppercase tracking-widest text-yellow-200">Expediente</span>
          <span className="font-heading text-base font-black leading-tight sm:text-xl">El Ranchito y Barrio 18</span>
        </span>
        <span className="flex shrink-0 items-center gap-2 rounded-full bg-[#261b14] p-2 text-yellow-200 sm:px-3">
          <span className="hidden text-xs font-black sm:inline">Abrir expediente</span>
          <ArrowUpRight aria-hidden="true" className="size-4 transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5" />
        </span>
      </Link>
    </div>
  );
}

export function OjoMediciones() {
  const [view, setView] = useState('cover');
  const isCover = view === 'cover';
  const rows = isCover ? cover : legal;
  const years = isCover ? ['1989', '2006'] : ['1992', '2006'];
  const max = isCover ? 6107.22 : 2657.0847;
  return (
    <section id="mediciones" className="scroll-mt-24 space-y-5 rounded-[2rem] bg-[#f8efdf] p-5 text-[#261b14] sm:p-9">
      <header>
        <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#822c13]">Dos medidas verificables</p>
        <h2 className="mt-2 font-heading text-4xl font-black tracking-tight sm:text-5xl">La pérdida en cifras</h2>
      </header>
      <div className="grid gap-3 sm:grid-cols-3">
        {[
          ['−661.09 ha', 'Humedal clasificado', 'Zona de estudio regional · 1989–2006'],
          ['+1,122.86 ha', 'Superficie urbana', 'Misma zona de estudio · 1989–2006'],
          ['−134.65 ha', 'Superficie legal del ANP', 'Diferencia entre decretos · 1992–2006'],
        ].map(([value, label, scope]) => (
          <div key={label} className="rounded-2xl border border-[#b76d4c]/35 bg-[#fff8ef] p-4">
            <p className="text-3xl font-black tabular-nums text-[#822c13] sm:text-4xl">{value}</p>
            <p className="mt-1 font-bold">{label}</p>
            <p className="mt-1 text-xs">{scope}</p>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap gap-2" aria-label="Elegir medición">
        {[['cover', 'Cobertura del suelo'], ['legal', 'Perímetro decretado']].map(([id, label]) => (
          <button key={id} type="button" onClick={() => setView(id)} aria-pressed={view === id} className={view === id ? 'rounded-full bg-[#822c13] px-4 py-2 text-sm font-bold text-white' : 'rounded-full border border-[#822c13]/40 px-4 py-2 text-sm font-bold text-[#822c13]'}>{label}</button>
        ))}
      </div>
      <div className="overflow-x-auto rounded-xl border border-[#b76d4c]/35">
        <table className="w-full min-w-[34rem] text-left text-sm tabular-nums">
          <caption className="sr-only">Superficie en hectáreas y diferencia entre fechas</caption>
          <thead className="bg-[#ead8bd]"><tr><th scope="col" className="p-3">Indicador</th><th scope="col" className="p-3">{years[0]} · ha</th><th scope="col" className="p-3">{years[1]} · ha</th><th scope="col" className="p-3">Cambio · ha</th></tr></thead>
          <tbody>{rows.map(([label, before, after]) => (
            <tr key={label} className="border-t border-[#b76d4c]/30">
              <th scope="row" className="p-3">{label}</th>
              {[before, after].map((value, i) => <td key={i} className="p-3"><span>{number(value)}</span><span aria-hidden="true" className="mt-1 block h-1.5 rounded bg-[#bd9d7c]/30"><span className={i === 0 ? 'block h-full rounded bg-[#82634c]' : 'block h-full rounded bg-[#ab4625]'} style={{ width: 100 * value / max + '%' }} /></span></td>)}
              <td className="p-3 font-black">{delta(after - before)}</td>
            </tr>
          ))}</tbody>
        </table>
      </div>
      <p className="max-w-3xl text-sm leading-relaxed">{isCover ? 'La clasificación histórica de Merlín-Uribe y colaboradores cubrió 10,672.12 ha de Xochimilco. En esa ventana el humedal clasificado se redujo aproximadamente a la mitad. Los cambios netos de cada categoría tienen destinos distintos y no se pueden sumar como hectáreas urbanizadas.' : 'El decreto de 2006 modificó la superficie de 2,657.0847 a 2,522.43 hectáreas, una diferencia del 5.07%. La cifra mide el cambio del límite legal. Para saber qué parte del área excluida se urbanizó hay que cruzar ambos polígonos con coberturas comparables.'}</p>
      <a href={isCover ? study + '#page=7' : decree} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 font-bold text-[#822c13] underline">{isCover ? 'Estudio original · mapa y tabla 2' : 'Decreto oficial · comparación y cuadro de coordenadas'}<ArrowUpRight className="size-4" /></a>
      <div className="space-y-3 rounded-2xl border border-[#b76d4c]/40 bg-[#fff8ef] p-4 sm:p-5">
        <h3 className="font-heading text-2xl font-black">Cuánto se recortó y cuánto se ocupó</h3>
        <div className="grid gap-3 sm:grid-cols-2">
          <p className="rounded-xl bg-[#f8efdf] p-3 text-sm"><strong className="block text-2xl text-[#822c13]">−134.65 ha · −5.07%</strong>Recorte legal neto de toda el ANP. Pasó de 2,657.0847 ha en 1992 a 2,522.43 ha en diciembre de 2006. El Programa de 2018 mantuvo ese perímetro.</p>
          <p className="rounded-xl bg-[#f8efdf] p-3 text-sm"><strong className="block text-2xl text-[#822c13]">82.93 ha · 3.29%</strong>Ocupación registrada dentro del ANP por el inventario de asentamientos irregulares del Programa de 2018. Es una referencia histórica sobre el perímetro de 2,522.43 ha.</p>
        </div>
        <p className="text-sm leading-relaxed">Cada cifra mide algo distinto: cambio del límite legal, ocupación inventariada dentro del área y pérdida de cobertura de humedal en el estudio regional. Sumarlas duplicaría o mezclaría superficies de distinto alcance.</p>
        <p className="text-sm leading-relaxed"><strong>Ocupación actual:</strong> las fuentes revisadas no ofrecen una cifra comparable para todo el perímetro. Puede estimarse cruzando el polígono oficial y el inventario de 2018 con ortofotos recientes, delimitando las construcciones y rellenos por fecha y verificando en campo los casos dudosos. La estimación puede reportar hectáreas ocupadas y metros de canal interrumpidos. La situación jurídica de cada predio requiere revisar zonificación, licencias y expedientes.</p>
        <p className="text-sm leading-relaxed"><strong>¿Cuánto tendría que reducirse?</strong> El área ocupada sirve para dimensionar la presión y decidir dónde inspeccionar, contener la expansión y restaurar canales. Por sí sola no determina un recorte futuro del ANP.</p>
        <a className="text-sm font-bold text-[#822c13] underline" href="https://www.iecm.mx/www/images/banners/PELO20172018/www/ps/Tlahuac05LINEAMIENTOSACIERTAELECCION2018.pdf#page=70" target="_blank" rel="noreferrer">Cuadro 13 · Inventario oficial de 2018</a>
      </div>
      <details className="rounded-xl border border-[#b76d4c]/40 bg-[#fff8ef] p-4" open>
        <summary className="cursor-pointer font-bold text-[#822c13]">Qué cambió entre los Programas de Manejo de 2006 y 2018</summary>
        <div className="mt-3 space-y-3">
          <p className="text-sm">El programa de 2018 mantuvo el perímetro fijado en diciembre de 2006. Esta tabla compara las superficies publicadas por zona dentro de cada programa.</p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[31rem] text-left text-sm tabular-nums">
              <caption className="sr-only">Comparación de zonificación en hectáreas</caption>
              <thead className="bg-[#ead8bd]"><tr><th scope="col" className="p-2">Zona</th><th scope="col" className="p-2">2006 · ha</th><th scope="col" className="p-2">2018 · ha</th><th scope="col" className="p-2">Diferencia · ha</th></tr></thead>
              <tbody>
                {[
                  ['Protección', '357.00', '357.00', '0.00'],
                  ['Chinampera y Agrícola de Temporal', '1,722.52', '1,723.11', '+0.59'],
                  ['Uso Público', '540.00', '442.32', '−97.68'],
                  ['Restauración Ecológica', 'Sin desglose', '516.77', '—'],
                ].map(([label, before, after, change]) => (
                  <tr key={label} className="border-t border-[#b76d4c]/30"><th scope="row" className="p-2">{label}</th><td className="p-2">{before}</td><td className="p-2">{after}</td><td className="p-2 font-bold">{change}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm">La subzona de Restauración Ecológica está incluida en la zona chinampera de 2018. La diferencia de Uso Público compara categorías de manejo. Para saber qué predios cambiaron de zona o se urbanizaron hay que superponer los planos y contrastarlos con imágenes fechadas.</p>
          <div className="flex flex-wrap gap-4 text-sm font-bold text-[#822c13]">
            <a className="underline" href="https://proyectos.sedema.cdmx.gob.mx/datos/storage/app/media/av_decretos/programa_manejo_ejidos2006.pdf#page=30" target="_blank" rel="noreferrer">Programa 2006</a>
            <a className="underline" href="https://www.iecm.mx/www/images/banners/PELO20172018/www/ps/Tlahuac08LINEAMIENTOSFESTIVIDADES.pdf#page=74" target="_blank" rel="noreferrer">Programa 2018</a>
            <a className="underline" href="#perimetros">Ver los mapas comparados</a>
          </div>
        </div>
      </details>
    </section>
  );
}

export function OjoTesisPerimetro() {
  const map = 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/5803e9c2a67a8b1c4e2aa2b4ee88d824_paot-asentamientos.jpg';

  return (
    <section id="tesis-perimetro" className="scroll-mt-24 overflow-hidden rounded-[2rem] border border-orange-200/30 bg-[#261b14] text-[#fff1db]">
      <div className="space-y-3 p-5 sm:p-6">
        <p className="font-mono text-xs font-bold uppercase tracking-widest text-orange-300">Tesis de CIMA A.C.</p>
        <h2 className="max-w-4xl font-heading text-2xl font-black tracking-tight sm:text-4xl">¿Volverá a reducirse el área protegida para acomodar la mancha urbana?</h2>
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1"><strong className="font-mono text-3xl text-orange-300">−134.65 ha</strong><span className="text-sm text-orange-100">Recorte neto del ANP en diciembre de 2006</span></div>
        <p className="max-w-3xl text-sm leading-relaxed">El programa de 2018 mantuvo el perímetro fijado en 2006. La próxima revisión plantea una pregunta: ¿se frenará la expansión urbana o volverá a invocarse para justificar otro recorte?</p>
        <details className="rounded-xl border border-orange-200/25 px-4 py-2">
          <summary className="cursor-pointer font-bold text-orange-200">Leer la tesis y cómo se verifica</summary>
          <div className="mt-3 space-y-3">
        <p className="max-w-4xl text-base leading-relaxed">El decreto de diciembre de 2006 excluyó asentamientos del perímetro del ANP para regularizar su situación. La superficie protegida se redujo en 134.65 hectáreas netas. El Programa de Manejo de 2018 retomó ese límite. El precedente es que una ocupación ya establecida puede convertirse en argumento para excluir territorio protegido.</p>
        <p className="max-w-4xl text-base leading-relaxed">La próxima revisión pondrá a prueba cómo se responde a los nuevos asentamientos y a las ampliaciones dentro del ANP. Si se vuelve a justificar un recorte por la ocupación existente, el riesgo es perder protección justo donde la chinampería y sus canales enfrentan mayor presión. ¿Se recuperarán los cauces y se contendrá la expansión, o el nuevo límite terminará siguiendo la urbanización? Actualizar el programa y modificar el perímetro son actos distintos. Cualquier propuesta futura debe examinarse por sus propios documentos, predios y efectos.</p>
        <p className="max-w-4xl text-sm leading-relaxed text-orange-100/90">Para seguir esa decisión, el reportaje cruza el límite legal con los inventarios de asentamientos, las imágenes por fecha y la red de canales. Así se pueden distinguir ocupaciones anteriores, nuevas construcciones y ampliaciones, además de ubicar los tramos donde conviene verificar rellenos o cortes.</p>
          </div>
        </details>
      </div>
      <section id="por-que-se-pierde" className="scroll-mt-24 space-y-3 border-t border-orange-200/25 p-5 sm:p-6">
        <h3 className="font-heading text-2xl font-black">¿Quién gana cuando se pierde suelo de conservación?</h3>
        <p className="max-w-4xl text-sm leading-relaxed">La hipótesis social de CIMA es que la falta de vivienda accesible genera demanda, y que quienes controlan, fraccionan o revenden suelo pueden lucrar con esa necesidad. Una vivienda, un bordo o un acceso consolidado cambia el terreno. Cuando la vigilancia llega tarde o surge una promesa de regularización, la ocupación puede hacerse más difícil de revertir. Para saber qué ocurrió en cada sitio hay que reconstruir quién vendió, quién cobró, qué autoridad supo del caso y qué hizo.</p>
        <div className="grid gap-3 sm:grid-cols-2">
          <details className="rounded-xl border border-orange-200/25 px-4 py-3">
            <summary className="cursor-pointer font-bold text-orange-200">¿Qué opciones de vivienda tenían las familias?</summary>
            <p className="mt-2 text-sm leading-relaxed">Jill Wigle documentó en Xochimilco el peso de la búsqueda de vivienda entre hogares de menores ingresos y el papel de las negociaciones sobre regularización. Es una vía para entender cómo llegan algunas familias. También importa distinguir a quien compra para habitar de quien subdivide o vende repetidamente para obtener ganancias.</p>
            <a className="mt-2 inline-block text-sm font-bold text-orange-200 underline" href="https://doi.org/10.1016/j.cities.2010.04.003" target="_blank" rel="noreferrer">Estudio sobre el modelo de Xochimilco</a>
          </details>
          <details className="rounded-xl border border-orange-200/25 px-4 py-3">
            <summary className="cursor-pointer font-bold text-orange-200">¿Se vende y lotifica suelo protegido?</summary>
            <p className="mt-2 text-sm leading-relaxed">PAOT registró una denuncia de invasión y lotificación en Santa Cecilia Tepetlapa en 2016. En noviembre de 2025, la Fiscalía informó de dos vinculaciones a proceso por presunta venta ilegal de terrenos y fraude y reportó la recuperación de 20.58 ha en ese poblado. La vinculación es una etapa procesal. Los casos ubican un problema investigado en la alcaldía; su relación con El Ranchito y Barrio 18 sigue por comprobarse.</p>
            <div className="mt-2 flex flex-wrap gap-3 text-sm font-bold text-orange-200">
              <a className="underline" href="https://paot.org.mx/contenidos_graficas/delegaciones/expediente.php?id_denuncia=25280" target="_blank" rel="noreferrer">Expediente PAOT</a>
              <a className="underline" href="https://www.fgjcdmx.gob.mx/comunicacion/nota/CS2025-329" target="_blank" rel="noreferrer">Comunicado de Fiscalía</a>
            </div>
          </details>
          <details className="rounded-xl border border-orange-200/25 px-4 py-3">
            <summary className="cursor-pointer font-bold text-orange-200">¿Falló la vigilancia o hubo corrupción?</summary>
            <p className="mt-2 text-sm leading-relaxed">Hay que cotejar las fechas de las denuncias con visitas, clausuras, resoluciones y su cumplimiento. Las imágenes muestran cambios físicos como construcciones, accesos o rellenos. Para saber si hubo un cambio autorizado del uso de suelo se requieren actos oficiales. Para atribuir corrupción hacen falta pruebas de beneficios indebidos, acuerdos o intervención irregular de funcionarios.</p>
          </details>
          <details className="rounded-xl border border-orange-200/25 px-4 py-3">
            <summary className="cursor-pointer font-bold text-orange-200">¿Se intercambian promesas de regularización por apoyo político?</summary>
            <p className="mt-2 text-sm leading-relaxed">Una tesis de la UNAM estudió el papel de líderes y procesos electorales en la consolidación de La Herradura de Huitepec. Para contrastar esa posibilidad en el borde lacustre se necesitan testimonios corroborados, promesas fechadas y decisiones trazables. Una red inmobiliaria organizada en El Ranchito o Barrio 18 requeriría evidencia de vendedores, lotificaciones, cobros o intermediarios conectados.</p>
            <a className="mt-2 inline-block text-sm font-bold text-orange-200 underline" href="https://tesiunamdocumentos.dgb.unam.mx/ptd2014/abril/0711111/0711111.pdf#page=115" target="_blank" rel="noreferrer">Caso de estudio · UNAM</a>
          </details>
        </div>
      </section>
      <figure className="border-t border-orange-200/25">
        <a href={map} target="_blank" rel="noreferrer" aria-label="Ampliar mapa de asentamientos de PAOT"><img src={map} alt="Mapa del SIG-PAOT con polígonos rojos de asentamientos cerca de Ampliación San Marcos, La Asunción y San Lorenzo" className="max-h-[28rem] w-full bg-black/30 object-contain" loading="lazy" /></a>
        <figcaption className="space-y-2 p-4 text-sm leading-relaxed sm:px-6">
          <p><strong className="text-orange-300">En rojo: asentamientos registrados en la capa de asentamientos del SIG-PAOT.</strong> Se observan concentraciones junto a Ampliación San Marcos y otros barrios del borde sur. Los polígonos indican la extensión registrada por esa capa. Para fechar una ocupación y verificar su situación actual se requieren imágenes comparables y expedientes.</p>
          <div className="flex flex-wrap gap-4 font-bold text-orange-200">
            <a className="underline" href={decree} target="_blank" rel="noreferrer">Decreto de diciembre de 2006</a>
            <a className="underline" href="#perimetros">Comparativo de los programas 2006 y 2018</a>
            <Link className="underline" to="/el-ranchito-barrio-18">Expediente El Ranchito y Barrio 18</Link>
          </div>
        </figcaption>
      </figure>
    </section>
  );
}
