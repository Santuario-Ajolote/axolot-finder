import React from 'react';
import { motion } from 'framer-motion';
import { FileText, Download, MapPin, FlaskConical } from 'lucide-react';
import { DESCARGAS } from '@/lib/monitoreoAtencoContent';

export default function MonitoreoDescargables({ lang }) {
  return (
    <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
      <p className="text-sm text-gray-700 leading-relaxed mb-5">
        {lang === 'es'
          ? 'Descarga los documentos originales con los datos crudos de campo del tamizaje colorimétrico y electroquímico de cada punto de monitoreo, correspondientes al periodo 2024-2026 en San Gregorio Atlapulco, Xochimilco.'
          : 'Download the original documents with raw field data from the colorimetric and electrochemical screening of each monitoring point, corresponding to the 2024-2026 period in San Gregorio Atlapulco, Xochimilco.'}
      </p>
      <div className="grid sm:grid-cols-2 gap-4">
        {DESCARGAS.map((doc, i) => (
          <a key={i} href={doc.url} target="_blank" rel="noopener noreferrer"
            className={`group flex flex-col p-5 rounded-2xl bg-white border-2 hover:shadow-xl transition-all ${
              doc.punto === null ? 'border-amber-300 hover:border-amber-500 bg-amber-50/30' : 'border-emerald-200 hover:border-emerald-400'
            }`}>
            <div className="flex items-start gap-3 mb-3">
              <div className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors ${
                doc.punto === null ? 'bg-amber-100 group-hover:bg-amber-200' : 'bg-emerald-100 group-hover:bg-emerald-200'
              }`}>
                <FileText className={`w-5 h-5 ${doc.punto === null ? 'text-amber-600' : 'text-emerald-600'}`} />
              </div>
              <div className="min-w-0 flex-1">
                {doc.punto && (
                  <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full mb-1">
                    {doc.punto}
                  </span>
                )}
                {doc.punto === null && (
                  <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full mb-1">
                    {lang === 'es' ? 'Informe Completo' : 'Full Report'}
                  </span>
                )}
                <p className="text-sm font-bold text-gray-800 leading-tight">{doc.nombre}</p>
              </div>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed mb-3 flex-1">{doc.desc}</p>
            {doc.coords && (
              <div className="flex items-center gap-1.5 mb-3">
                <MapPin className="w-3 h-3 text-emerald-500 flex-shrink-0" />
                <span className="text-[11px] text-gray-600 font-mono">{doc.coords}</span>
              </div>
            )}
            <div className="flex items-center justify-between pt-3 border-t border-gray-100">
              {doc.mapsUrl ? (
                <a href={doc.mapsUrl} target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()}
                  className="text-[11px] text-cyan-600 hover:text-cyan-800 font-semibold">
                  {lang === 'es' ? 'Ver en Maps' : 'View on Maps'}
                </a>
              ) : <span />}
              <span className={`inline-flex items-center gap-1.5 text-sm font-bold ${
                doc.punto === null ? 'text-amber-600 group-hover:text-amber-700' : 'text-emerald-600 group-hover:text-emerald-700'
              }`}>
                <Download className="w-4 h-4" /> DOCX
              </span>
            </div>
          </a>
        ))}
      </div>
      <div className="mt-5 flex items-start gap-2 bg-amber-50 border border-amber-200 rounded-xl p-4">
        <FlaskConical className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
        <p className="text-xs text-amber-800 leading-relaxed">
          {lang === 'es'
            ? 'Estos documentos contienen los datos crudos de campo del tamizaje colorimétrico y electroquímico. Cada muestreo registra 16 parámetros en los 4 puntos durante el periodo septiembre 2024 - septiembre 2026.'
            : 'These documents contain raw field data from the colorimetric and electrochemical screening. Each sampling records 16 parameters at the 4 points during the September 2024 - September 2026 period.'}
        </p>
      </div>
    </motion.div>
  );
}