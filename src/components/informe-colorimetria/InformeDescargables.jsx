import React from 'react';
import { motion } from 'framer-motion';
import { FileText, Download, MapPin, FlaskConical } from 'lucide-react';

const DOCUMENTOS = [
  {
    nombre: 'Datos de Contaminantes y Electroconductividad',
    desc: 'Datos del tamizaje colorimétrico en el punto exterior donde llega toda la contaminación del drenaje Atenco, aguas arriba del sistema de biofiltros.',
    url: 'https://media.base44.com/files/public/6a0001949163ade945a0c48b/2d5173c3d_COLORIMETRIA2426SANGREGORIOPUNTOEXTERIORelectroconductividad.docx',
    coords: '19.262849, -99.055480',
    punto: 'Punto 1 — Exterior',
    mapsUrl: 'https://maps.app.goo.gl/Z76w7Zfcdzd1KhpXA',
  },
  {
    nombre: 'Datos de Contaminantes y Electroconductividad',
    desc: 'Datos del tamizaje colorimétrico dentro de los biofiltros construidos, donde se recibe la contaminación del drenaje Atenco ya filtrada.',
    url: 'https://media.base44.com/files/public/6a0001949163ade945a0c48b/3a44d13fa_COLORIMETRIA2426SANGREGORIOPUNTOinteriorchinampadatoselectroagregados.docx',
    coords: '19.263666, -99.055990',
    punto: 'Punto 2 — Interior',
    mapsUrl: 'https://maps.app.goo.gl/8nEpQqeBDas3mxSs8',
  },
];

export default function InformeDescargables() {
  return (
    <motion.section
      id="descargables"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="scroll-mt-32"
    >
      <div className="flex items-center gap-2 mb-4">
        <div className="w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center flex-shrink-0">
          <FileText className="w-4 h-4 text-emerald-600" />
        </div>
        <h2 className="font-heading text-lg sm:text-xl lg:text-2xl font-bold text-emerald-900">
          Informe de Contaminantes — Exterior e Interior
        </h2>
      </div>
      <div className="pl-10">
        <p className="text-sm text-gray-700 leading-relaxed mb-5">
          Descarga los documentos completos con los datos de tamizaje colorimétrico y electroquímico de cada punto de monitoreo,
          correspondientes al periodo 2024–2026 en San Gregorio Atlapulco, Xochimilco.
        </p>
        <div className="grid sm:grid-cols-2 gap-4">
          {DOCUMENTOS.map((doc, i) => (
            <a
              key={i}
              href={doc.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col p-5 rounded-2xl bg-white border-2 border-emerald-200 hover:border-emerald-400 hover:shadow-xl transition-all"
            >
              <div className="flex items-start gap-3 mb-3">
                <div className="w-11 h-11 rounded-xl bg-emerald-100 flex items-center justify-center flex-shrink-0 group-hover:bg-emerald-200 transition-colors">
                  <FileText className="w-5 h-5 text-emerald-600" />
                </div>
                <div className="min-w-0 flex-1">
                  <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full mb-1">
                    {doc.punto}
                  </span>
                  <p className="text-sm font-bold text-gray-800 leading-tight">{doc.nombre}</p>
                </div>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed mb-3 flex-1">{doc.desc}</p>
              <div className="flex items-center gap-1.5 mb-3">
                <MapPin className="w-3 h-3 text-emerald-500 flex-shrink-0" />
                <span className="text-[11px] text-gray-600 font-mono">{doc.coords}</span>
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                <a
                  href={doc.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="text-[11px] text-cyan-600 hover:text-cyan-800 font-semibold"
                >
                  Ver en Maps
                </a>
                <span className="inline-flex items-center gap-1.5 text-sm font-bold text-emerald-600 group-hover:text-emerald-700">
                  <Download className="w-4 h-4" />
                  Descargar DOCX
                </span>
              </div>
            </a>
          ))}
        </div>
        <div className="mt-5 flex items-start gap-2 bg-amber-50 border border-amber-200 rounded-xl p-4">
          <FlaskConical className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
          <p className="text-xs text-amber-800 leading-relaxed">
            <strong>Nota:</strong> Estos documentos contienen los datos crudos de campo del tamizaje colorimétrico y electroquímico.
            Cada muestreo registra 16 parámetros en ambos puntos (exterior e interior) durante el periodo septiembre 2024 — septiembre 2026.
          </p>
        </div>
      </div>
    </motion.section>
  );
}