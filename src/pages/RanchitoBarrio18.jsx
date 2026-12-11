import React from 'react';
import { Link } from 'react-router-dom';
import SeoHead from '@/components/SEO/SeoHead';

const media = 'https://media.base44.com/';
const app = 'public/6a0001949163ade945a0c48b/';
const assets = (type, name) => media + type + '/' + app + name;
const law = 'https://paot.org.mx/centro/leyes-normas-htmls/ley-ambiental-de-2850.html';
const plan = 'https://www.iecm.mx/www/images/banners/PELO20172018/www/ps/Tlahuac08LINEAMIENTOSFESTIVIDADES.pdf';
const oldPlan = 'https://proyectos.sedema.cdmx.gob.mx/datos/storage/app/media/av_decretos/programa_manejo_ejidos2006.pdf';
const decree = 'https://www.proyectos.sedema.cdmx.gob.mx/datos/storage/app/media/av_decretos/decreto_ejidos.pdf';
const recommendation = 'https://paot.org.mx/centro/paot/informe2005/doc/rec02-03.pdf';
const map = assets('images', '5803e9c2a67a8b1c4e2aa2b4ee88d824_paot-asentamientos.jpg');
const external = 'font-bold text-orange-200 underline underline-offset-4 hover:text-white';
const card = 'rounded-2xl border border-orange-200/25 bg-[#261b14] p-5 sm:p-8';

const history = [
  ['1989', 'Expropiación y Plan de Rescate Ecológico', 'El decreto federal de 1992 remite a la expropiación publicada el 21 de noviembre de 1989. En el marco del rescate ecológico, el DDF se comprometió a dotar de lotes urbanizados para vivienda a exejidatarios afectados. La crónica de La Jornada de 2026 reconstruye cómo se entregó Barrio 18 con calles y servicios.', 'Antecedente expropiatorio y destino habitacional · DOF', 'https://diariooficial.gob.mx/abrirPDF.php?anio=1992&archivo=17111992-MAT.pdf&repo=repositorio%2F#page=23'],
  ['1992', 'El origen documentado de Barrio 18', 'El predio de 53.061331 ha, al sur de Ciénega Chica y dentro del exejido de Xochimilco, se destinó a lotificación. El decreto publicado el 17 de noviembre autorizó al DDF a entregar gratuitamente los lotes a personas que habían formado parte del ejido. El antecedente explica la formación de esa colonia. Las ocupaciones posteriores del borde requieren su propia revisión.', 'Decreto federal · DOF', 'https://diariooficial.gob.mx/abrirPDF.php?anio=1992&archivo=17111992-MAT.pdf&repo=repositorio%2F#page=21'],
  ['2003', 'PAOT investiga el borde chinampero', 'La Recomendación 7/2003 ubica El Ranchito junto a Ampliación San Marcos Norte y el Canal de la Noria. Registra relleno de chinampas y eliminación de cauces en el sector investigado. Su estimación de 9.56 ha corresponde a la envolvente histórica del asentamiento que describe.', 'Recomendación 7/2003', recommendation + '#page=199'],
  ['2006', 'El decreto cambia el límite protegido', 'En enero, el programa registró 6.42 ha de El Ranchito dentro del área protegida. En diciembre, el decreto de modificación mencionó El Ranchito entre los asentamientos cuya exclusión motivó el recorte. El ANP pasó de 2,657.0847 a 2,522.43 ha. Las 134.65 ha de diferencia corresponden a toda el área protegida.', 'Decreto de modificación', decree + '#page=5'],
  ['2018', 'El Ranchito vuelve a aparecer en el inventario', 'El cuadro 13 del nuevo programa reporta 2.70 ha bajo el nombre El Ranchito dentro del ANP y señala presión de construcción al sur de Barrio 18. Para distinguir qué parte quedó dentro o fuera del límite hacen falta las geometrías de cada inventario y del decreto.', 'Programa de Manejo · cuadros y mapa', plan + '#page=70'],
];
const reports = [
  ['PAOT-2003/CAJRD-097/SPA-49', 'Ciénega Chica y entorno de Barrio 18. La Recomendación 7/2003 documenta afectaciones por ocupación, cascajo y relleno de canales en el sector investigado.', recommendation + '#page=183'],
  ['PAOT-2020-1194-SOT-328', 'Barrio 18, Canal Nacional. Denuncia por obras presuntamente realizadas sin permisos. La ficha registra el expediente como concluido.', 'https://paot.org.mx/contenidos_graficas/delegaciones/expediente.php?id_denuncia=44300'],
  ['PAOT-2020-1327-SOT-374', 'Ampliación San Marcos Norte, Canal de San Marcos. Denuncia por presunta invasión de canales. La ficha registra el expediente como concluido.', 'https://paot.org.mx/contenidos_graficas/delegaciones/expediente.php?id_denuncia=44433'],
  ['PAOT-2021-5646-SOT-1200', 'Canal de la Noria, junto a Barrio 18 y Amalacachico. Denuncia por presunto relleno y construcción de una barda. La ficha registra el expediente como concluido.', 'https://paot.org.mx/contenidos_graficas/delegaciones/expediente.php?id_denuncia=53369'],
  ['PAOT-2024-814-SOT-221', 'Circuito Cuemanco Norte, Barrio 18. Denuncia por pisos adicionales presuntamente contrarios a la zonificación. La ficha registra el expediente como concluido.', 'https://paot.org.mx/contenidos_graficas/delegaciones/expediente.php?id_denuncia=70442'],
];
const evidence = [
  ['Nota informativa a la diputada Circe Camacho', 'CIMA solicita investigar construcciones y rellenos, detener las obras denunciadas y aplicar medidas correctivas.', assets('files', 'df69a672c_NotaInformativaCIMAACdenunciaelranchitocirce.pdf')],
  ['Carta de CIMA y Santuario Ajolote a SEDEMA · 11 dic 2025', 'Recapitula aproximadamente seis años de gestiones y solicita intervención interinstitucional en El Ranchito.', assets('files', '2e27041af_CartaDenuncia6aos.pdf')],
  ['Captura del registro SUAC', 'Documento de seguimiento publicado por CIMA.', assets('images', '82e3db72a_suacranchitto.JPG')],
  ['Respuesta de la Alcaldía', 'Captura de la atención registrada en SUAC.', assets('images', 'bdc7d77fb_Suac24011112361462.JPG')],
  ['Captura de reapertura del folio', 'Documento de seguimiento publicado por CIMA.', assets('images', '363725fd8_reabrirsuac.JPG')],
  ['Video de monitoreo · El Ranchito', 'Registro audiovisual publicado por CIMA.', assets('videos', 'ad2d9394f_Monitoreoelranchito.mp4')],
];

export default function RanchitoBarrio18() {
  return (
    <div className="min-h-screen bg-[#18110d] text-[#fff1db]">
      <SeoHead title="El Ranchito y Barrio 18: historia y denuncias en Xochimilco" description="Expediente de CIMA A.C. sobre el borde chinampero de Xochimilco: decretos de 1992 y 2006, Programa de Manejo de 2018, folio SUAC, mapas históricos y videos." canonical="https://axolotfinder.org/el-ranchito-barrio-18" alternateCanonical="https://axolotfinder.org/en/el-ranchito-barrio-18.html" ogImage="https://media.base44.com/images/public/6a0001949163ade945a0c48b/5803e9c2a67a8b1c4e2aa2b4ee88d824_paot-asentamientos.jpg" ogType="article" lang="es" geo={{ region: "MX-CMX", placename: "El Ranchito y Barrio 18, Xochimilco" }} schema={{"@context": "https://schema.org", "@type": "Article", "headline": "El Ranchito y Barrio 18: historia y denuncias en Xochimilco", "description": "Expediente de CIMA A.C. sobre el borde chinampero de Xochimilco: decretos de 1992 y 2006, Programa de Manejo de 2018, folio SUAC, mapas históricos y videos.", "url": "https://axolotfinder.org/el-ranchito-barrio-18", "mainEntityOfPage": "https://axolotfinder.org/el-ranchito-barrio-18", "image": ["https://media.base44.com/images/public/6a0001949163ade945a0c48b/5803e9c2a67a8b1c4e2aa2b4ee88d824_paot-asentamientos.jpg"], "inLanguage": "es-MX", "publisher": {"@type": "Organization", "name": "La Voz del Humedal · CIMA A.C.", "url": "https://axolotfinder.org/cima"}, "contentLocation": {"@type": "Place", "name": "El Ranchito y Barrio 18, Xochimilco", "address": {"@type": "PostalAddress", "addressLocality": "Xochimilco", "addressRegion": "Ciudad de México", "addressCountry": "MX"}}, "citation": ["https://diariooficial.gob.mx/abrirPDF.php?anio=1992&archivo=17111992-MAT.pdf&repo=repositorio%2F#page=21", "https://www.proyectos.sedema.cdmx.gob.mx/datos/storage/app/media/av_decretos/decreto_ejidos.pdf#page=5", "https://www.iecm.mx/www/images/banners/PELO20172018/www/ps/Tlahuac08LINEAMIENTOSFESTIVIDADES.pdf#page=70", "https://paot.org.mx/centro/leyes-normas-htmls/ley-ambiental-de-2850.html", "https://paot.org.mx/centro/paot/informe2005/doc/rec02-03.pdf#page=199", "https://paot.org.mx/contenidos_graficas/delegaciones/expediente.php?id_denuncia=53369"]}} />
      <main className="mx-auto max-w-6xl space-y-5 px-4 py-6 sm:px-6">
        <header className={card}>
          <Link className={external} to="/salud-del-humedal">Participa en la encuesta de salud del humedal</Link>
          <div className="flex flex-wrap items-center justify-between gap-3"><Link className={external} to="/satelite">← Volver a Satélite</Link><a className={external} href="/en/el-ranchito-barrio-18.html" lang="en" hreflang="en">English summary</a></div>
          <p className="mt-6 font-mono text-xs font-bold uppercase tracking-widest text-orange-300">La Voz del Humedal · Expediente territorial</p>
          <h1 className="mt-2 font-heading text-4xl font-black sm:text-6xl">El Ranchito y Barrio 18</h1>
          <p className="mt-3 max-w-3xl text-base leading-relaxed">Cómo se formó Barrio 18 en el borde de la Ciénega Chica, cómo se recortó el área protegida y qué han denunciado CIMA y otras personas sobre construcciones y rellenos en la red chinampera.</p>
          <nav aria-label="Secciones del expediente" className="mt-5 flex flex-wrap gap-2 text-sm font-bold">
            {[['historia','Historia y mapa'],['archivo-visual','Archivo visual'],['videos-del-area','Videos del área'],['marco-legal','Qué dice la ley'],['denuncias-cima','Denuncias de CIMA'],['expedientes-paot','Expedientes PAOT']].map(([id,name]) => <a key={id} className="rounded-full border border-orange-200/50 px-4 py-2 hover:bg-orange-100/15" href={'#' + id}>{name}</a>)}
          </nav>
        </header>
        <section id="historia" className={card + ' scroll-mt-24 space-y-4'}>
          <h2 className="font-heading text-3xl font-black">De la Ciénega Chica a un borde urbano</h2>
          <figure>
            <a href={map} target="_blank" rel="noreferrer"><img src={map} alt="Mapa SIG-PAOT con asentamientos en rojo junto al borde chinampero" className="w-full rounded-xl" loading="lazy" /></a>
            <figcaption className="mt-2 text-sm">SIG-PAOT. Los polígonos rojos representan asentamientos inventariados. El mapa orienta la revisión del territorio. Para ubicar un lote se requieren linderos georreferenciados.</figcaption>
          </figure>
          <div className="grid gap-3 sm:grid-cols-2">
            {history.map(([year,title,body,label,url]) => <article key={year} className="rounded-xl border border-orange-200/25 p-4"><p className="font-mono font-bold text-orange-300">{year}</p><h3 className="mt-1 text-lg font-black">{title}</h3><p className="mt-2 text-sm leading-relaxed">{body}</p><a className={external + ' mt-2 inline-block text-sm'} href={url} target="_blank" rel="noreferrer">{label}</a></article>)}
          </div>
          <a className={external} href={oldPlan + '#page=20'} target="_blank" rel="noreferrer">Consultar programa de 2006 e inventario de asentamientos</a>
        </section>
        <section id="archivo-visual" className={card + ' scroll-mt-24 space-y-4'}>
          <h2 className="font-heading text-3xl font-black">Archivo visual e histórico</h2>
          <p className="text-sm leading-relaxed">La nota informativa de CIMA incluye un mapa de referencia, fotografías y capturas anotadas de El Ranchito. El año 2019 aparece en el recuadro de una de las imágenes. La fecha de las otras tomas no se indica en las láminas.</p>
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              ['anexo-mapa','Mapa institucional incluido en la denuncia','Ubica el sector que CIMA señala respecto del ANP. El círculo es una referencia de ubicación.'],
              ['anexo-2019','Vista aérea con recuadro rotulado «2019»','El montaje muestra el contacto entre construcciones y vegetación. La fecha de la imagen principal y la superficie afectada quedan por verificar.'],
              ['anexo-campo','Registro de campo aportado por CIMA','La foto muestra escombros y construcciones. El punto y la fecha del registro requieren cotejo con el expediente.'],
              ['anexo-poligono','Captura con un sector marcado en amarillo','La anotación orienta la lectura de la denuncia. Para usarla como límite de un predio se requieren coordenadas y cartografía oficial.'],
              ['anexo-panoramica','Vista panorámica de El Ranchito','El anexo identifica el sitio y muestra el contacto entre la trama urbana y el área chinampera.'],
              ['figura-156','Red de canales delineada a partir de GeoEye · 2012','Lámina del Informe Final de PAOT, útil como referencia regional de la red de canales.'],
            ].map(([id,title,caption]) => <figure key={id} className="overflow-hidden rounded-xl border border-orange-200/25 bg-black/30">
              <a href={'/satelite-paot/' + id + '.jpg'} target="_blank" rel="noreferrer"><img src={'/satelite-paot/' + id + '.jpg'} alt={title} loading="lazy" className="aspect-[4/3] w-full object-contain" /></a>
              <figcaption className="p-4 text-sm"><strong className="text-orange-200">{title}</strong><p className="mt-1 leading-relaxed">{caption}</p></figcaption>
            </figure>)}
          </div>
          <p className="text-sm leading-relaxed">PAOT inventarió fotografías históricas de 1974 y ortofotos de 2000, 2001, 2008, 2010 y 2012. Todavía falta localizar una toma de 1974 que se pueda verificar sobre el predio preciso de Barrio 18.</p>
          <div className="flex flex-wrap gap-4 text-sm">
            <a className={external} href="https://www.files.cenapred.unam.mx/es/BibliotecaVirtual/1990C1/1990-12-6-C1-N124.PDF#page=1" target="_blank" rel="noreferrer">Hemeroteca · nota de 1990 sobre el rescate ecológico</a>
            <a className={external} href="https://estatico.jornada.com.mx/2026/09/27/capital/025n1cap" target="_blank" rel="noreferrer">Crónica y fotografías de Barrio 18 · La Jornada</a>
            <a className={external} href="https://paot.org.mx/contenidos/paot_docs/pdf/Informe_Final_Xochimilco.pdf#page=131" target="_blank" rel="noreferrer">Inventario aerofotográfico de PAOT</a>
          </div>
        </section>
        <section id="videos-del-area" className={card + ' scroll-mt-24 space-y-4'}>
          <h2 className="font-heading text-3xl font-black">Videos del área</h2>
          <p className="text-sm leading-relaxed">Material audiovisual aportado al expediente de El Ranchito y Barrio 18. Las fechas y horas de los tres clips de WhatsApp se transcriben de sus nombres de archivo.</p>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
  [
    "https://media.base44.com/videos/public/6a0001949163ade945a0c48b/4e7a3ed8db259a1a7c4272d01ec7fed1_ranchito-20230605-113951.mp4",
    "Recorrido · 11:39:51",
    "5 de junio de 2023"
  ],
  [
    "https://media.base44.com/videos/public/6a0001949163ade945a0c48b/b5e8f337d4f38d131fab38eb7be9464f_ranchito-20230605-114145.mp4",
    "Recorrido · 11:41:45",
    "5 de junio de 2023"
  ],
  [
    "https://media.base44.com/videos/public/6a0001949163ade945a0c48b/6de7746c13cc0bd1e9d38e82ff0e37df_ranchito-20230605-114339.mp4",
    "Recorrido · 11:43:39",
    "5 de junio de 2023"
  ],
  [
    "https://media.base44.com/videos/public/6a0001949163ade945a0c48b/b7056bb705b25df8a7a4a93ec80317df_ranchito-edicion.mp4",
    "Video editado en Clipchamp",
    "Fecha de grabación sin verificar"
  ],
  [
    "https://media.base44.com/videos/public/6a0001949163ade945a0c48b/988fe52a550954fd2e2b380a4514a34e_ranchito-santuario.mp4",
    "Video de Santuario Ajolote",
    "Fecha de grabación sin verificar"
  ],
  [
    "https://media.base44.com/videos/public/6a0001949163ade945a0c48b/b1d28df3a75571e0266b969a0315b50f_ranchito-habitat.mp4",
    "Pérdida del hábitat del ajolote por urbanización horizontal",
    "Fecha de grabación sin verificar"
  ]
].map(([url,title,caption]) => <figure key={url} className="overflow-hidden rounded-xl border border-orange-200/25 bg-black/30">
              <video controls playsInline preload="none" aria-label={title} className="aspect-video w-full bg-black object-contain">
                <source src={url} type="video/mp4" />
              </video>
              <figcaption className="space-y-1 p-4 text-sm">
                <h3 className="font-bold text-orange-200">{title}</h3><p>{caption}</p>
                <a className={external} href={url} target="_blank" rel="noreferrer">Abrir video en otra pestaña</a>
              </figcaption>
            </figure>)}
          </div>
        </section>
        <section id="marco-legal" className={card + ' scroll-mt-24 space-y-4'}>
          <h2 className="font-heading text-3xl font-black">Qué dice la ley</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            <article><h3 className="font-bold text-orange-200">Dentro del ANP · artículo 138</h3><p className="mt-1 text-sm leading-relaxed">La Ley Ambiental de la CDMX prohíbe establecer asentamientos irregulares, crear nuevos asentamientos regulares o expandirlos territorialmente, así como interrumpir o afectar el sistema hidrológico. El Programa de Manejo de 2018 especifica las restricciones sobre relleno de canales, zanjas y apantles.</p></article>
            <article><h3 className="font-bold text-orange-200">Suelo de conservación · artículos 94 y 98</h3><p className="mt-1 text-sm leading-relaxed">La ley define este suelo como no susceptible de urbanización y exige autorización, licencia, permiso u opinión previa de SEDEMA para intervenir, según corresponda. Si un predio quedó fuera del ANP, su clasificación y los instrumentos urbanísticos y ambientales aplicables deben verificarse por separado.</p></article>
            <article><h3 className="font-bold text-orange-200">Modificar el perímetro · artículos 139 a 141</h3><p className="mt-1 text-sm leading-relaxed">El límite está en el decreto. La modificación de la extensión exige observar las formalidades legales de una declaratoria. La actualización del Programa de Manejo, por sí sola, no autoriza construir ni modifica el perímetro por decreto.</p></article>
            <article><h3 className="font-bold text-orange-200">Tenencia y venta · artículos 145 y 147 a 148</h3><p className="mt-1 text-sm leading-relaxed">La propiedad o posesión dentro del ANP queda sujeta a restricciones. En actos y contratos relativos a esos inmuebles deben constar las limitaciones del decreto. Tener un contrato o una escritura no sustituye los permisos de una obra ni determina por sí solo el uso de suelo.</p></article>
          </div>
          <p className="text-sm leading-relaxed">Para evaluar una obra concreta se necesita ubicarla en el polígono oficial, verificar la zonificación, revisar las autorizaciones aplicables y documentar qué ocurrió con el cauce. Las reglas anteriores describen el marco actual. Los hechos de 1992 y 2006 se explican por los decretos de su época.</p>
          <div className="flex flex-wrap gap-4"><a className={external} href={law} target="_blank" rel="noreferrer">Ley Ambiental de la CDMX</a><a className={external} href={plan + '#page=129'} target="_blank" rel="noreferrer">Reglas del Programa de Manejo</a></div>
        </section>
        <section id="denuncias-cima" className={card + ' scroll-mt-24 space-y-4'}>
          <h2 className="font-heading text-3xl font-black">Denuncias de CIMA desde 2019</h2>
          <p className="text-sm leading-relaxed">El archivo de AxolotFinder sitúa el inicio del seguimiento de CIMA en 2019. El folio que identifica es <strong>SUAC-2401112361462</strong>. CIMA reporta que se marcó como atendido y después se reabrió. El portal reúne estos materiales sobre construcciones y relleno de cauces. El estado de trámite y la verificación de medidas correctivas en campo son datos distintos.</p>
          <ul className="grid gap-3 sm:grid-cols-2">{evidence.map(([label,body,url]) => <li key={url} className="rounded-xl border border-orange-200/25 p-4"><a className={external} href={url} target="_blank" rel="noreferrer">{label}</a><p className="mt-1 text-sm">{body}</p></li>)}</ul>
          <Link className={external} to="/legal">Abrir archivo de denuncias de CIMA en AxolotFinder</Link>
        </section>
        <section id="expedientes-paot" className={card + ' scroll-mt-24 space-y-4'}>
          <h2 className="font-heading text-3xl font-black">Expedientes públicos localizados</h2>
          <p className="text-sm">Las fichas registran hechos denunciados. El estado «Concluida» indica cierre administrativo. Para conocer el resultado y las medidas adoptadas hay que consultar la resolución de cada expediente.</p>
          <ul className="divide-y divide-orange-200/25">{reports.map(([folio,body,url]) => <li key={folio} className="py-3"><a className={external} href={url} target="_blank" rel="noreferrer">{folio}</a><p className="mt-1 text-sm">{body}</p></li>)}</ul>
          <a className={external} href="https://paot.org.mx/denunciantes/inicia-tu-denuncia.php" target="_blank" rel="noreferrer">Presentar una denuncia en PAOT</a>
        </section>
      </main>
    </div>
  );
}
