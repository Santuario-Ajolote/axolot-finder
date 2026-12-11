import React from 'react';
import { motion } from 'framer-motion';
import { Scale, Phone, ExternalLink, AlertTriangle, FileText } from 'lucide-react';
import { DENUNCIAS } from '@/lib/monitoreoAtencoContent';

const TEXTO_DENUNCIA = `IDENTIFICACIÓN DE LA DENUNCIA CIUDADANA

ASUNTO: Denuncia por contaminación del sistema lacustre de Xochimilco — Drenaje Atenco, San Gregorio Atlapulco.

UBICACIÓN: Punto 4 — Embarcadero de Atenco, San Gregorio Atlapulco, Xochimilco, CDMX.
Coordenadas: 19.256054, -99.055806

DESCRIPCIÓN DE LOS HECHOS:
Durante el periodo de septiembre 2024 a septiembre 2026, la organización ciudadana Santuario Ajolote · CIMA A.C. ha documentado de manera sistemática la calidad del agua en cuatro puntos estratégicos del sistema lacustre de Xochimilco, específicamente en la zona de San Gregorio Atlapulco.

Los resultados del tamizaje colorimétrico (16 parámetros), biológico (E. coli) y electromagnético (ORP, conductividad, salinidad, TDS) muestran evidencia de una presión contaminante persistente proveniente del drenaje Atenco, que afecta directamente el último hábitat natural del ajolote mexicano (Ambystoma mexicanum).

Se detectaron niveles de cloro total, nitratos, nitritos, cromo VI y coliformes fecales (E. coli) superiores a los rangos de supervivencia del ajolote mexicano en los puntos exteriores monitoreados.

FUNDAMENTO LEGAL:
- Ley General del Equilibrio Ecológico y la Protección al Ambiente (LGEEPA)
- Ley de Aguas Nacionales
- Norma Oficial Mexicana NOM-001-SEMARNAT-2021
- Ley Ambiental de Protección a la Tierra en el Distrito Federal

SOLICITUD:
Se solicita la inspección y verificación de las descargas de aguas residuales en el sistema de drenaje Atenco, así como la implementación de medidas correctivas para proteger el ecosistema lacustre de Xochimilco y la biodiversidad que depende de él, incluyendo al ajolote mexicano, especie en peligro de extinción (NOM-059-SEMARNAT-2010).

ANEXOS:
- Informe técnico-científico de monitoreo ambiental 2024-2026
- Registros colorimétricos de 4 puntos de monitoreo
- Evidencia fotográfica de contaminación y mortandad de fauna acuática

FECHA: [Fecha de envío]
ATENTAMENTE: [Su nombre]`;

export default function MonitoreoDenuncias({ lang }) {
  const copyText = () => {
    navigator.clipboard.writeText(TEXTO_DENUNCIA).then(() => {
      alert(lang === 'es' ? 'Texto de denuncia copiado al portapapeles. Pégalo en el formulario de PROFEPA o PAOT.' : 'Complaint text copied to clipboard. Paste it in the PROFEPA or PAOT form.');
    });
  };
  return (
    <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
      <p className="text-sm text-gray-700 leading-relaxed mb-5">
        {lang === 'es'
          ? 'Si has sido testigo de contaminación en los canales de Xochimilco, puedes presentar una denuncia formal ante las siguientes autoridades. Hemos preparado un texto base que puedes copiar y adaptar.'
          : 'If you have witnessed pollution in the Xochimilco canals, you can file a formal complaint with the following authorities. We have prepared a base text that you can copy and adapt.'}
      </p>
      <div className="grid sm:grid-cols-2 gap-4 mb-4">
        {Object.entries(DENUNCIAS).map(([key, d]) => (
          <div key={key} className="bg-white rounded-2xl border-2 border-red-100 hover:border-red-300 hover:shadow-lg transition-all p-5">
            <div className="flex items-start gap-3 mb-3">
              <div className="w-11 h-11 rounded-xl bg-red-100 flex items-center justify-center flex-shrink-0">
                <Scale className="w-5 h-5 text-red-600" />
              </div>
              <div className="min-w-0 flex-1">
                <h4 className="font-heading text-sm font-bold text-red-900">{d.nombre}</h4>
                <p className="text-[10px] text-gray-500 mt-0.5">{d.nombre_completo}</p>
              </div>
            </div>
            <p className="text-xs text-gray-600 leading-relaxed mb-3">{lang === 'es' ? d.descripcion : d.descripcion_en}</p>
            {d.telefono && (
              <div className="flex items-center gap-1.5 mb-3">
                <Phone className="w-3 h-3 text-red-500 flex-shrink-0" />
                <span className="text-[11px] text-gray-600 font-mono">{d.telefono}</span>
              </div>
            )}
            <a href={d.url} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-red-600 hover:text-red-800">
              {lang === 'es' ? 'Presentar denuncia' : 'File complaint'} <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        ))}
      </div>
      <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
        <div className="flex items-center gap-2 mb-2">
          <FileText className="w-4 h-4 text-gray-600" />
          <h4 className="text-sm font-bold text-gray-800">{lang === 'es' ? 'Texto base para la denuncia' : 'Base text for the complaint'}</h4>
        </div>
        <pre className="text-[10px] text-gray-600 whitespace-pre-wrap max-h-40 overflow-y-auto bg-white border border-gray-100 rounded-lg p-3 mb-3 font-mono">
          {TEXTO_DENUNCIA}
        </pre>
        <button onClick={copyText}
          className="inline-flex items-center gap-2 bg-gray-800 hover:bg-gray-900 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors">
          <FileText className="w-4 h-4" /> {lang === 'es' ? 'Copiar texto' : 'Copy text'}
        </button>
      </div>
      <div className="mt-4 flex items-start gap-2 bg-amber-50 border border-amber-200 rounded-xl p-4">
        <AlertTriangle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
        <p className="text-xs text-amber-800 leading-relaxed">
          {lang === 'es'
            ? 'Tu denuncia es anónima y confidencial. Proporciona la mayor cantidad de detalles posible: fechas, ubicaciones, fotografías y cualquier evidencia que respalde tu reporte.'
            : 'Your complaint is anonymous and confidential. Provide as much detail as possible: dates, locations, photographs, and any evidence supporting your report.'}
        </p>
      </div>
    </motion.div>
  );
}