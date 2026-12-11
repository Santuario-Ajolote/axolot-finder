import React, { useState } from 'react';
import OjoCapasLacustres from './OjoCapasLacustres';

const report = 'https://paot.org.mx/contenidos/paot_docs/pdf/Informe_Final_Xochimilco.pdf';
const maps = [
  [55, 'Figura 15 · Extracción y flujo inducido', 'Esquema regional de la evolución del bombeo, el abatimiento y el intercambio entre aguas superficiales y subterráneas.'],
  [84, 'Figuras 20–21 · Flujo subterráneo', 'Diagramas conceptuales de recarga, tránsito y descarga a escalas local, intermedia y regional.'],
  [150, 'Figura 34 · Inundabilidad', 'Simulación basada en un modelo de elevación del terreno con celdas de 5 m.'],
  [152, 'Figura 36 · Escenario de inundación', 'Escenario potencial de anegamiento utilizado para identificar zonas vulnerables.'],
  [156, 'Figura 38 · Red de canales', 'Delimitación de canales con imagen GeoEye de mayo de 2012.'],
  [183, 'Figura 58 · Hundimiento en San Gregorio', 'Vista del nivel de análisis del SIG Participativo para explorar la subsidencia regional.'],
];

const relief = [
  [147, 'Figura 31 · Modelo de elevación del terreno', 'Mosaico de rejillas INEGI de 5 m. Los colores representan cotas del terreno y permiten reconocer depresiones y cambios de altura.'],
  [148, 'Figura 32 · Comparación de resolución LiDAR', 'La rejilla detallada, generada a partir de los archivos LAS, representa bordos y caminos con más detalle que la rejilla de 5 m.'],
  [149, 'Figura 33 · Perfil de un grupo de chinampas', 'El corte muestra las diferencias de altura entre parcelas. Las partes bajas son candidatas a anegarse según el nivel del agua y su conexión con los canales.'],
];

export default function OjoHidrologia() {
  return (
    <section id="hidrologia" className="scroll-mt-24 space-y-5 rounded-2xl border border-lime-300/30 bg-slate-950 p-5 text-white sm:p-8">
      <header>
        <h2 className="font-heading text-3xl font-black sm:text-4xl">Cómo circula el agua en Xochimilco</h2>
        <p className="mt-2 max-w-3xl text-sm text-slate-200">Tres mapas para seguir el agua tratada, los escurrimientos de lluvia y la salida por el drenaje regional.</p>
      </header>
      <WaterRoutes />
      <details className="rounded-xl border border-lime-300/25 p-4">
        <summary className="cursor-pointer font-bold text-lime-200">Acuífero, inundabilidad y perfiles LiDAR</summary>
        <div className="mt-3 space-y-4">
          <p className="text-sm leading-relaxed text-slate-200">Las descargas naturales de agua subterránea alimentaban históricamente el lago. PAOT documenta la relación regional entre bombeo, abatimiento y hundimiento. Las láminas LiDAR muestran relieve y zonas bajas. La profundidad de los cauces requiere medir el fondo sumergido.</p>
          <MapGallery figures={[...maps, ...relief]} />
        </div>
      </details>
      <section id="visor-paot" className="scroll-mt-24 rounded-xl border border-lime-300/30 bg-lime-300/5 p-4 sm:p-5">
        <h3 className="font-heading text-xl font-black">Visor oficial de PAOT</h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-200">Abre el visor y usa el buscador o el panel de capas para ubicar Xochimilco. Busca por separado los sectores de interés y comprueba la fecha y procedencia de las capas antes de compararlas.</p>
        <div className="mt-4 flex flex-wrap items-center gap-4 text-sm font-bold">
          <a className="rounded-lg bg-yellow-300 px-4 py-2 text-black hover:bg-yellow-200" href="http://sig.sigpaot.mx:8008/mapguide/sig/siginterno.php" target="_blank" rel="noopener noreferrer">Abrir mapa interactivo de PAOT</a>
        </div>
        <p className="mt-2 text-xs text-slate-300">El visor abre en otra pestaña porque PAOT lo sirve por HTTP.</p>
      </section>
      <OjoCapasLacustres />
      <section id="denuncia-paot" className="scroll-mt-24 rounded-xl border border-yellow-300/30 bg-yellow-300/5 p-4 sm:p-5">
        <h3 className="font-heading text-xl font-black">Presentar una denuncia ambiental ante PAOT</h3>
        <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm leading-relaxed text-slate-200">
          <li>Ubica el sitio y prepara una referencia clara, como el canal, embarcadero, colonia o coordenadas.</li>
          <li>Describe qué observaste y cuándo. Ten a la mano fotos o documentos si los tienes.</li>
          <li>Completa el formulario oficial y conserva el acuse y las instrucciones de seguimiento que te indique PAOT.</li>
        </ol>
        <div className="mt-4 flex flex-wrap items-center gap-4 text-sm font-bold">
          <a className="rounded-lg bg-yellow-300 px-4 py-2 text-black hover:bg-yellow-200" href="https://paot.org.mx/denunciantes/inicia-tu-denuncia.php" target="_blank" rel="noopener noreferrer">Iniciar denuncia en PAOT</a>
          <a className="text-lime-200 underline" href="https://paot.org.mx/denunciantes/denunciantes.php" target="_blank" rel="noopener noreferrer">Consultar otras vías de atención</a>
        </div>
      </section>
    </section>
  );
}

function MapGallery({ figures }) {
  return (
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {figures.map(([page, title, description]) => (
          <figure key={page} className="overflow-hidden rounded-xl border border-slate-700 bg-slate-900">
            <a href={report + '#page=' + page} target="_blank" rel="noreferrer" className="block">
              <img src={'/satelite-paot/figura-' + page + '.jpg'} alt={title} loading="lazy" className="aspect-[4/3] w-full bg-white object-contain" />
              <figcaption className="p-4 text-sm">
                <span className="font-bold text-lime-200">{title}</span>
                <span className="mt-1 block text-slate-300">{description}</span>
                <span className="mt-2 block text-xs text-yellow-200">Abrir lámina original · p. {page}</span>
              </figcaption>
            </a>
            <a href={'/satelite-paot/figura-' + page + '.jpg'} download className="mx-4 mb-4 inline-block text-xs font-bold text-lime-200 underline">Descargar lámina JPG</a>
          </figure>
        ))}
      </div>
  );
}

const hydraulicReport = "https://repositorio-socioecologia.conahcyt.mx/jspui/bitstream/1000/406/1/Proyecto%20Conceptual%20San%20Gregorio%20Xochimilco%20%28corregido%29.pdf";
const routes = [
  {
    label: 'Entradas de agua tratada', page: 47,
    title: 'De las plantas a los canales',
    steps: [
      ['Cerro de la Estrella', 'Parque Ecológico, pista de canotaje, La Draga, Fernando Celada, Canal 27–Zacapa, Chalco–Caltongo, Mercado de Flores y Floricultor.'],
      ['San Luis Tlaxialtemalco', 'México 70, Atenco, La Fábrica y una descarga identificada junto a la PTAR de CORENADR.'],
      ['Río Churubusco y San Lorenzo', 'El cuadro registra un aporte de la PTAR Río Churubusco al Canal Nacional. También ubica la descarga de San Lorenzo en Moctezuma, con 0 L/s en ese registro.'],
    ],
    note: 'El estudio identifica 23 puntos en el sistema hidroagrícola regional. Los caudales del cuadro corresponden al levantamiento del informe. Para conocer el suministro actual se requieren aforos por punto y bitácoras de las plantas.',
    source: 'Cuadro 4 · Planta, punto receptor y caudal', sourcePage: 49,
  },
  {
    label: 'Lluvia y vasos reguladores', page: 45,
    title: 'Cómo se contienen los escurrimientos',
    steps: [
      ['Sierra sur → Canal de Chalco', 'El canal intercepta escurrimientos que bajan hacia la zona lacustre y los conduce a Ciénega Grande. Allí se suman aportes del río San Buenaventura antes de descargar al drenaje.'],
      ['Ciénega Chica y Ciénega Grande', 'El programa de manejo de 2006 las describe como lagunas artificiales de regulación para ayudar a controlar inundaciones.'],
      ['Río Santiago → vaso San Lucas', 'El informe documenta la entrada del río al vaso. El mapa del Eje Hídrico Sur también ubica Canal Japón, Vaso San Lorenzo, Laguna de San Gregorio y Laguna Tláhuac-Xico.'],
    ],
    note: 'La presencia de dos cuerpos de agua en el mapa no confirma que operen en serie. La conexión efectiva depende de cotas, estructuras y condiciones de operación.',
    source: 'Mapa oficial del Eje Hídrico Sur · 2025', sourceUrl: 'https://www.obras.cdmx.gob.mx/storage/app/media/Informes-De-Gobierno-2024-2030/2025-09-01-ANEXO-ESTADISTICO-PRIMER-INFORME-DE-GOBIERNO.pdf#page=80',
  },
  {
    label: 'Salidas y drenaje', page: 51,
    title: 'La salida regional identificada',
    steps: [
      ['Colector División del Norte–Miramontes e interceptor Canal de Chalco', 'Reciben aguas residuales y pluviales en la cuenca de Xochimilco.'],
      ['Planta de bombeo Miramontes → Río Churubusco', 'El informe indica que ambos colectores llegan a la planta, desde donde descargan al cajón de Río Churubusco.'],
      ['Dentro del humedal', 'El agua también se pierde por evaporación y uso agrícola. El sentido de flujo en un canal concreto se verifica con niveles, aforos y registros de compuertas.'],
    ],
    note: 'La ruta de drenaje regional no identifica una salida para cada laguna. El aporte de Cerro de la Estrella al Parque Ecológico está documentado. Un traslado desde la laguna de San Gregorio al Parque Ecológico sigue sin demostrarse.',
    source: 'Descripción del drenaje · sección 2.6', sourcePage: 50,
  },
];

function WaterRoutes() {
  const [selected, setSelected] = useState(0);
  const route = routes[selected];
  const figure = '/satelite-paot/red-hidrica-' + route.page + '.jpg';

  return (
    <div className="space-y-4 rounded-2xl border border-cyan-200/25 bg-cyan-950/25 p-4 sm:p-5">
      <div className="flex flex-wrap gap-2" aria-label="Seleccionar ruta del agua">
        {routes.map(({ label }, index) => (
          <button key={label} type="button" aria-pressed={selected === index} onClick={() => setSelected(index)} className={selected === index ? 'rounded-full bg-cyan-200 px-3 py-2 text-sm font-black text-slate-950' : 'rounded-full border border-cyan-200/35 px-3 py-2 text-sm font-bold text-cyan-100 hover:bg-cyan-900'}>{label}</button>
        ))}
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="space-y-3">
          <h3 className="font-heading text-2xl font-black text-cyan-100">{route.title}</h3>
          <ol className="space-y-2 border-l-2 border-cyan-200/35 pl-3">
            {route.steps.map(([title, description]) => <li key={title} className="rounded-lg bg-slate-950/60 p-3 text-sm"><strong className="text-cyan-200">{title}</strong><p className="mt-1 leading-relaxed text-slate-200">{description}</p></li>)}
          </ol>
        </div>
        <figure className="overflow-hidden rounded-xl bg-white text-slate-950">
          <a href={hydraulicReport + '#page=' + route.page} target="_blank" rel="noreferrer"><img src={figure} alt={'Mapa técnico: ' + route.label} loading="lazy" className="max-h-96 w-full object-contain" /></a>
          <figcaption className="flex flex-wrap gap-x-4 gap-y-1 p-3 text-xs font-bold">
            <a href={figure} target="_blank" rel="noreferrer" className="underline">Ampliar mapa</a>
            <a href={hydraulicReport + '#page=' + route.page} target="_blank" rel="noreferrer" className="underline">Lámina original · p. {route.page}</a>
          </figcaption>
        </figure>
      </div>
      <p className="text-sm leading-relaxed text-slate-200">{route.note}</p>
      <a className="text-sm font-bold text-cyan-200 underline" href={route.sourceUrl || hydraulicReport + '#page=' + route.sourcePage} target="_blank" rel="noreferrer">{route.source}</a>
    </div>
  );
}
