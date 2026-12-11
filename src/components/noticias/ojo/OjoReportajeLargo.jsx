import React from 'react';
import { ExternalLink, FileSearch, GitBranch, Map, Waves } from 'lucide-react';

const SOURCES = [
  {
    year: '2005',
    title: 'Programa Delegacional de Desarrollo Urbano de Xochimilco',
    authority: 'Gaceta Oficial del Distrito Federal · alojado por PAOT',
    url: 'https://paot.org.mx/centro/programas/df/pdf/2021/PROGRAMA%20DESARROLLO%20URBANO%20XOCHIMILCO%2006mayo05_ter%20%282%29.pdf#page=9',
    finding: 'Describe hundimiento diferencial, modificaciones en niveles de canales y grietas en San Gregorio asociadas con filtraciones desde canales y escurrimiento sin control hacia el acuífero.',
    limit: 'Diagnóstico de planeación que cita antecedentes; no es una medición actual ni prueba filtraciones hacia el PEX.'
  },
  {
    year: '2013 · hidrología y subsidencia',
    title: 'PAOT: extracción de agua, flujo inducido y hundimiento',
    authority: 'PAOT · Informe Final Xochimilco, diciembre de 2013',
    url: 'https://paot.org.mx/contenidos/paot_docs/pdf/Informe_Final_Xochimilco.pdf#page=55',
    finding: 'La explicación hidrogeológica describe un mecanismo regional: la extracción elevada puede inducir flujo de cuerpos superficiales hacia pozos; además revisa la intercepción histórica de manantiales y el secado de lagunas y canales. La figura 58 ubica el proceso regional de hundimiento que afecta San Gregorio Atlapulco.',
    limit: 'El informe advierte que los datos entonces disponibles no permitían concluir sobre extracción por pozos ni calidad del acuífero. No traza una ruta desde la laguna de San Gregorio hasta el PEX.'
  },
  {
    year: '2013 · capas GIS',
    title: 'Capas de uso 2002/2012, humedal 2010 y sistema hidráulico',
    authority: 'PAOT · SIG participativo, figuras 42–43',
    url: 'https://paot.org.mx/contenidos/paot_docs/pdf/Informe_Final_Xochimilco.pdf#page=164',
    finding: 'El informe documenta en su GeoServer capas de agua, humedal, unidades palustres, usos del suelo y el sistema hidráulico; son una pista concreta para separar sectores.',
    limit: 'La captura del informe no confirma que el servicio, los archivos y sus metadatos sigan accesibles hoy.'
  },
  {
    year: '1972',
    title: 'Inicio del archivo Landsat',
    authority: 'USGS · Landsat 1',
    url: 'https://www.usgs.gov/landsat-missions/landsat-1',
    finding: 'El USGS registra el lanzamiento de ERTS-1/Landsat 1 el 23 de julio de 1972.',
    limit: 'El inicio global del programa no implica cobertura útil de Xochimilco para cada año; hay que localizar escena y metadatos.'
  },
  {
    year: '2015',
    title: 'Expediente PAOT-2013-1238-SPA-678',
    authority: 'PAOT · folio PAOT-05/300/200-3988-2015',
    url: 'https://paot.org.mx/sasd02/ficheros/acuerdos/ac_pub/4625_resolucion_678_2013_1.PDF',
    finding: 'Reúne alegaciones de habitantes sobre una costalera y la distribución de agua; registra una visita de octubre de 2014 y una mesa de trabajo de 2015 sobre obras de distribución.',
    limit: 'Las denuncias y los recorridos no cuantifican caudales ni demuestran por sí solos un traslado de agua entre PEX y San Gregorio.'
  },
  {
    year: '2018',
    title: 'Las diatomeas del Parque Ecológico de Xochimilco',
    authority: 'Tavera, Novelo y Orozco · Cymbella, revista de la Facultad de Ciencias, UNAM',
    url: 'https://cymbella.fciencias.unam.mx/articulos/V4/01/Las_diatomeas_del_Parque_Ecologico_de_Xochimilco_Mexico.html',
    finding: 'El artículo calcula agua visible en sitios del PEX y reporta una tendencia progresiva de desecación en los ambientes acuáticos que estudia; registra que un charco se secó en 2009. Los muestreos biológicos ocurrieron mensualmente en 2006–2007.',
    limit: 'Se refiere al PEX y a sus sitios de estudio; no permite extrapolar el patrón a todo Xochimilco ni atribuirlo a una obra específica.'
  },
  {
    year: '2019',
    title: 'Análisis espacio-temporal del ANP, 1987–2016',
    authority: 'Damián Zamora Rivas · tesis de Ingeniería Geofísica, UNAM',
    url: 'https://repositorio.unam.mx/contenidos/3468327',
    finding: 'Existe un antecedente académico de análisis Landsat de largo plazo para el ANP Ejidos de Xochimilco y San Gregorio Atlapulco.',
    limit: 'El proyecto actual debe recuperar y revisar el texto, clases, polígonos, escenas y validación antes de comparar sus cifras con una nueva serie.'
  },
  {
    year: '2026',
    title: 'Catálogo de datos del observatorio',
    authority: 'Copernicus Data Space · Sentinel Hub / STAC',
    url: 'https://documentation.dataspace.copernicus.eu/APIs/SentinelHub/Data/Landsat8-9.html',
    finding: 'La aplicación ya consulta colecciones Sentinel y Landsat para su polígono general y ahora conserva consultas históricas por fecha con identificadores del catálogo.',
    limit: 'La integración disponible hoy no contiene todas las escenas previas a 2013, ni separa todavía los cuatro sectores de comparación.'
  }
];

const INDICATORS = [
  ['Agua superficial', 'MNDWI / NDWI y clasificación de pixeles', 'Extensión visible de agua en cada escena. No mide profundidad, volumen ni corriente.'],
  ['Vegetación', 'NDVI y NDMI', 'Verdor y humedad relativa de la cubierta. Puede ayudar a distinguir vegetación densa, suelo húmedo y cambios estacionales; requiere validación local.'],
  ['Humedad bajo nubes', 'Radar Sentinel-1 VV / VH', 'Respuesta de retrodispersión. Puede detectar cambios de superficie con nubes, pero la vegetación inundada, el barro y la geometría alteran la señal.'],
  ['Calidad del agua', 'Muestreo de laboratorio, no solo satélite', 'El color de una imagen no identifica coliformes, metales, plaguicidas ni la fuente de una descarga. Hace falta muestreo y cadena de custodia.'],
  ['Volumen y dirección', 'Aforos, reglas limnimétricas y registros de operación', 'La imagen no dice cuánta agua entró, por dónde salió ni qué compuerta o bomba estaba funcionando.']
];

export default function OjoReportajeLargo() {
  return (
    <article className="space-y-8">
      <header className="grid gap-5 rounded-2xl border border-emerald-950/10 bg-white p-5 shadow-sm sm:p-8 lg:grid-cols-[1fr_290px] lg:items-end">
        <div>
          <p className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-emerald-800"><FileSearch className="h-4 w-4" /> La Voz del Humedal · investigación satelital y documental</p>
          <h2 className="mt-3 max-w-4xl font-heading text-3xl font-black leading-[1.02] tracking-tight text-slate-950 sm:text-5xl">¿Quién decide dónde permanece el agua?</h2>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-700 sm:text-lg">
            El satélite puede seguir la huella del agua y la vegetación, escena por escena. La pregunta de este proyecto es cómo las obras, la operación y las prioridades del sistema hídrico pudieron cambiar esa huella entre el Parque Ecológico, los canales de San Gregorio Atlapulco y el embarcadero de Atenco.
          </p>
        </div>
        <aside className="rounded-xl bg-[#e8f0e7] p-4 text-sm leading-relaxed text-emerald-950">
          <p className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest"><Waves className="h-4 w-4" /> Hipótesis, no veredicto</p>
          <p className="mt-2">La infraestructura puede ordenar quién recibe agua, dónde y cuándo. Para saber si ocurrió aquí, cada cambio debe coincidir con registros de obra y operación y con mediciones comparables de los sectores.</p>
        </aside>
      </header>

      <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-2xl bg-[#102d2b] p-5 text-white sm:p-8">
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-lime-200">El proyecto</p>
          <h3 className="mt-2 font-heading text-2xl font-black sm:text-3xl">Una investigación de territorio, redes y decisiones</h3>
          <div className="mt-4 space-y-3 text-sm leading-relaxed text-white/80">
            <p>El espejo de agua no es una pieza aislada. Está conectado con canales, compuertas, plantas de tratamiento, bombeo, lluvia, suelos agrícolas, hundimientos y usos urbanos. Cada imagen registra una parte del sistema en una fecha y bajo una estación determinada.</p>
            <p>El análisis contrasta cada cambio visible con las políticas y obras del sistema hidráulico: pregunta si aparecen diferencias persistentes entre sectores, qué patrones anteceden o siguen a cada obra y qué factores naturales o de mantenimiento también pueden explicar lo observado.</p>
            <p>La tesis de trabajo de La Voz del Humedal es que la disponibilidad del agua puede haber sido reorganizada por decisiones de infraestructura y operación. Esa es una hipótesis que la base debe poder confirmar, debilitar o descartar. No es una conclusión jurídica ni una atribución de responsabilidad.</p>
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8">
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-emerald-800">La pregunta que guía cada escena</p>
          <h3 className="mt-2 font-heading text-xl font-black leading-snug text-slate-950">¿Qué cambió en el sistema y a quién alcanzó ese cambio?</h3>
          <ol className="mt-4 space-y-3 text-sm text-slate-700">
            <li className="flex gap-3"><span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-emerald-900 text-xs font-black text-white">1</span><span>Ubicar la fecha de la imagen y la temporada; revisar nubes, sensor y resolución.</span></li>
            <li className="flex gap-3"><span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-emerald-900 text-xs font-black text-white">2</span><span>Separar el PEX, el sistema de canales de San Gregorio, Atenco y las conexiones hidráulicas con polígonos oficiales verificables.</span></li>
            <li className="flex gap-3"><span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-emerald-900 text-xs font-black text-white">3</span><span>Contrastar los cambios con proyectos, plantas, compuertas, aforos, lluvia y testimonios fechados.</span></li>
            <li className="flex gap-3"><span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-emerald-900 text-xs font-black text-white">4</span><span>Publicar cada resultado con la escena, la regla usada, el área válida y lo que no puede concluirse.</span></li>
          </ol>
        </div>
      </section>

      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="bg-slate-950 px-5 py-5 text-white sm:px-7">
          <p className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-lime-200"><Map className="h-4 w-4" /> Indicadores y alcance</p>
          <h3 className="mt-2 font-heading text-2xl font-black">Qué muestran las señales y qué queda fuera del encuadre</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] border-collapse text-left">
            <thead className="bg-slate-100 text-[9px] uppercase tracking-wide text-slate-500"><tr><th className="px-4 py-3">Variable</th><th className="px-4 py-3">Indicador</th><th className="px-4 py-3">Interpretación y límite</th></tr></thead>
            <tbody>{INDICATORS.map(([variable, indicator, limit]) => <tr key={variable} className="border-t border-slate-200 align-top"><td className="px-4 py-3 text-xs font-black text-slate-900">{variable}</td><td className="px-4 py-3 text-xs font-semibold text-emerald-900">{indicator}</td><td className="px-4 py-3 text-xs leading-relaxed text-slate-600">{limit}</td></tr>)}</tbody>
          </table>
        </div>
        <div className="grid gap-3 border-t border-slate-200 bg-amber-50 p-5 text-sm leading-relaxed text-amber-950 sm:grid-cols-2 sm:px-7">
          <p><strong>Lo que sí puede aportar la teledetección:</strong> cambios de extensión superficial, patrones de vegetación y humedad, temporalidad, zonas con cambios coincidentes y lugares que merecen inspección.</p>
          <p><strong>Lo que requiere otros instrumentos:</strong> profundidad, nivel, caudal, calidad microbiológica o química, origen de una descarga, operación de compuertas y atribución de responsabilidad. Se requieren aforos, análisis de laboratorio, documentos de operación y recorridos fechados.</p>
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
        <div className="flex items-start gap-3">
          <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-emerald-900 text-white"><GitBranch className="h-5 w-5" /></div>
          <div>
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-emerald-800">Plan de investigación</p>
            <h3 className="mt-1 font-heading text-2xl font-black text-slate-950">Cómo se construirá un registro que resista revisión</h3>
          </div>
        </div>
        <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {[
            ['1 · Recuperar', 'Solicitar o localizar la escena original, sus metadatos, el producto, el sensor, la escala y la licencia de uso.'],
            ['2 · Delimitar', 'Recuperar y verificar las capas PAOT de usos 2002/2012, humedal 2010, cuerpos de agua y sistema hidráulico; acordar máscaras actuales de PEX, San Gregorio, Atenco y conexiones.'],
            ['3 · Procesar', 'Aplicar una versión fija de índices, máscara de nubes, resolución y umbrales; guardar fecha, porcentaje válido y escena fuente.'],
            ['4 · Contrastar', 'Comparar la misma temporada y sumar niveles, aforos, lluvia, operación de plantas, compuertas y obras documentadas.']
          ].map(([title, text]) => <article key={title} className="rounded-xl bg-slate-50 p-4"><h4 className="font-heading text-sm font-black text-slate-900">{title}</h4><p className="mt-2 text-xs leading-relaxed text-slate-600">{text}</p></article>)}
        </div>
        <p className="mt-5 rounded-xl border border-slate-200 bg-white p-4 text-sm leading-relaxed text-slate-700">
          El informe PAOT de 2013 propuso muestreos integrales al menos cada cuatro meses y análisis periódicos de bacterias, metales, plaguicidas, aceites, grasas y detergentes. El observatorio satelital complementa esa ruta de monitoreo: no reemplaza los análisis de agua que el propio informe recomendó.
        </p>
      </section>

      <section className="rounded-2xl bg-[#102d2b] p-5 text-white sm:p-8">
        <div className="max-w-3xl">
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-lime-200">Fuentes documentales consultadas</p>
          <h3 className="mt-2 font-heading text-2xl font-black">El punto de partida queda abierto para auditoría</h3>
          <p className="mt-3 text-sm leading-relaxed text-white/75">Cada enlace lleva al documento o ficha institucional que sustenta la afirmación. Las hipótesis editoriales permanecen marcadas como hipótesis; las escenas e índices que se agreguen a la base conservarán su identificador y método.</p>
        </div>
        <div className="mt-5 grid gap-3 md:grid-cols-2">
          {SOURCES.map((source) => (
            <article key={source.year + source.title} className="rounded-xl border border-white/10 bg-white/5 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2"><span className="rounded-full bg-lime-200/10 px-2.5 py-1 text-[9px] font-black uppercase tracking-wide text-lime-100">{source.year} · {source.authority}</span><a href={source.url} target="_blank" rel="noopener noreferrer" aria-label={'Abrir fuente: ' + source.title} className="inline-flex items-center gap-1 text-[10px] font-black text-lime-100 hover:underline">Abrir fuente <ExternalLink className="h-3 w-3" /></a></div>
              <h4 className="mt-3 font-heading text-base font-black">{source.title}</h4>
              <p className="mt-2 text-xs leading-relaxed text-white/75"><strong className="text-white">Aporta:</strong> {source.finding}</p>
              <p className="mt-2 text-xs leading-relaxed text-white/60"><strong className="text-white/80">Límite:</strong> {source.limit}</p>
            </article>
          ))}
        </div>
      </section>
    </article>
  );
}
