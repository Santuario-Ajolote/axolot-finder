import React from 'react';
import { ExternalLink, FileCheck2, Microscope } from 'lucide-react';

const records = [
  {
    period: '1985 · referencia histórica',
    published: 'Programa publicado en la Gaceta el 6 de mayo de 2005',
    title: 'Grietas, filtraciones y desniveles',
    body: 'El Programa Delegacional de Desarrollo Urbano describe hundimiento diferencial, niveles distintos en los canales y grietas en San Gregorio que pueden permitir filtraciones desde los canales hacia el acuífero. Es un antecedente de planeación, no un aforo contemporáneo ni una medición de la laguna.',
    url: 'https://paot.org.mx/centro/programas/df/pdf/2021/PROGRAMA%20DESARROLLO%20URBANO%20XOCHIMILCO%2006mayo05_ter%20%282%29.pdf#page=9',
    source: 'Gaceta Oficial del Distrito Federal · Programa Delegacional de Desarrollo Urbano de Xochimilco',
    tag: 'Documento oficial',
  },
  {
    period: '2006–2009 · sitios del PEX',
    published: 'Artículo científico publicado en 2018',
    title: 'El espejo de agua del PEX también disminuía',
    body: 'El estudio calculó superficie de agua visible en imágenes satelitales y reportó pérdida en los cuerpos de agua examinados en el Parque Ecológico. Sus observaciones ecológicas abarcaron cuatro sitios y muestreos mensuales en 2006 y 2007; uno de los charcos estudiados se secó en 2009. Este registro no permite extrapolar a décadas posteriores.',
    url: 'https://cymbella.fciencias.unam.mx/articulos/V4/01/Las_diatomeas_del_Parque_Ecologico_de_Xochimilco_Mexico.html',
    source: 'Tavera, Novelo y Orozco · Cymbella 4(1), pp. 3–46',
    tag: 'Estudio con satélite',
  },
  {
    period: '2013 · diagnóstico regional',
    published: 'Informe final PAOT · diciembre de 2013',
    title: 'Extracción, flujo inducido y hundimiento',
    body: 'En su explicación hidrogeológica, PAOT describe que una extracción elevada puede inducir flujo desde cuerpos de agua superficial hacia pozos; también resume la intercepción histórica de manantiales, el secado de lagunas y canales y el uso posterior de agua residual tratada para sostener cuerpos superficiales. La figura 58 identifica el proceso de hundimiento regional que afecta San Gregorio Atlapulco. El informe advierte que los registros disponibles entonces no bastaban para concluir sobre extracción por pozos ni calidad del acuífero.',
    url: 'https://paot.org.mx/contenidos/paot_docs/pdf/Informe_Final_Xochimilco.pdf#page=55',
    extraUrl: 'https://paot.org.mx/contenidos/paot_docs/pdf/Informe_Final_Xochimilco.pdf#page=183',
    source: 'PAOT · Informe Final Xochimilco · figura 15, p. 55; figura 58, p. 183; límites de datos, p. 45',
    tag: 'Estudio institucional',
  },
  {
    period: '2013–2015 · expediente PAOT',
    published: 'Resolución administrativa del 28 de agosto de 2015',
    title: 'Denuncia y observaciones en San Gregorio',
    body: 'En el expediente PAOT-2013-1238-SPA-678, habitantes reportaron pérdida de agua en estiaje. En la visita del 6 de octubre de 2014, PAOT asentó que el canal principal estaba abastecido y con nivel considerable, además de describir viveros húmedos y terreno lodoso. El expediente documenta reportes y diligencias; no cuantifica filtraciones ni identifica un traslado al PEX.',
    url: 'https://paot.org.mx/sasd02/ficheros/acuerdos/ac_pub/4625_resolucion_678_2013_1.PDF#page=4',
    source: 'PAOT · folio PAOT-05/300/200-3988-2015',
    tag: 'Expediente primario',
  },
];

export default function OjoEvidencia() {
  return (
    <section className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-black uppercase tracking-[0.2em] text-emerald-800">Archivo de evidencia</p>
          <h2 className="mt-2 font-heading text-2xl font-black sm:text-3xl">Qué dicen los documentos</h2>
        </div>
        <span className="inline-flex items-center gap-2 text-xs font-bold text-slate-500"><FileCheck2 className="h-4 w-4" /> Fuentes primarias y límites documentales</span>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {records.map((record) => (
          <article key={record.title} className="flex flex-col rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-black uppercase tracking-wide text-emerald-900">{record.tag}</span>
              <span className="text-[11px] font-bold text-slate-500">{record.period}</span>
            </div>
            <p className="mt-3 text-[10px] font-black uppercase tracking-[0.12em] text-slate-400">{record.published}</p>
            <h3 className="mt-1 font-heading text-lg font-black leading-snug">{record.title}</h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{record.body}</p>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3">
              <span className="inline-flex items-start gap-1.5 text-[11px] font-semibold leading-relaxed text-slate-500"><Microscope className="mt-0.5 h-3.5 w-3.5 shrink-0" />{record.source}</span>
              <div className="flex flex-wrap gap-3">
                <a href={record.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs font-black text-emerald-900 hover:underline">
                  Abrir fuente <ExternalLink className="h-3.5 w-3.5" />
                </a>
                {record.extraUrl && <a href={record.extraUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs font-black text-emerald-900 hover:underline">Figura San Gregorio <ExternalLink className="h-3.5 w-3.5" /></a>}
              </div>
            </div>
          </article>
        ))}
      </div>
      <p className="rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-xs leading-relaxed text-amber-950">
        <strong>Precisión sobre el informe PAOT de 2013:</strong> sí plantea un mecanismo regional de flujo desde aguas superficiales hacia pozos de extracción y analiza el hundimiento que afecta San Gregorio. No localiza ese flujo en la laguna de San Gregorio ni prueba que su agua haya sido conducida al Parque Ecológico. Para establecerlo hay que separar los polígonos, verificar escenas y contrastar caudales, pozos, obras y niveles.
      </p>
    </section>
  );
}
