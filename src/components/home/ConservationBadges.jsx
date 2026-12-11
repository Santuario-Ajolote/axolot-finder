import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink } from 'lucide-react';

const MODALES = {
  uicn: {
    titulo: 'Lista Roja UICN — En Peligro Crítico (CR)',
    subtitulo: 'International Union for Conservation of Nature — IUCN Red List',
    url: 'https://www.iucnredlist.org/species/1095/177083128',
    urlLabel: 'Ver ficha oficial IUCN',
    color: 'bg-red-700',
    secciones: [
      {
        titulo: '¿Qué es la Lista Roja UICN?',
        contenido: 'La Lista Roja de la Unión Internacional para la Conservación de la Naturaleza (UICN) es el sistema de clasificación más completo y reconocido mundialmente para evaluar el riesgo de extinción de las especies. Fue creada en 1964 y hoy es el estándar científico global de referencia para gobiernos, organizaciones y tratados internacionales.'
      },
      {
        titulo: '¿Por qué está el ajolote en la categoría CR?',
        contenido: 'Ambystoma mexicanum fue categorizado como CR (Critically Endangered — En Peligro Crítico) desde 2006. Esta categoría se asigna cuando una especie enfrenta un riesgo extremadamente alto de extinción en estado silvestre. En el caso del ajolote, las poblaciones silvestres de los canales de Xochimilco se han reducido más del 90% en tan solo 10 años, principalmente por urbanización, contaminación del agua, especies invasoras (tilapia, carpa) y destrucción del hábitat.'
      },
      {
        titulo: '¿Qué implica para México?',
        contenido: 'Aunque la categoría UICN no tiene efecto legal directo, sirve como base científica que obliga moralmente al Estado mexicano a actuar. Es el fundamento internacional que justifica la inclusión del ajolote en la NOM-059, los programas de recuperación de SEMARNAT y las restricciones comerciales bajo CITES. México está comprometido con el Convenio sobre Diversidad Biológica (CDB), que exige la protección de especies CR.'
      },
      {
        titulo: '¿Es ilegal tener un ajolote silvestre?',
        contenido: 'Sí. Capturar un ajolote del medio silvestre (Xochimilco, Tláhuac) es un delito ambiental en México. La LGEEPA y la Ley Federal de Vida Silvestre establecen sanciones de hasta 6 años de prisión y multas de hasta 50,000 días de salario mínimo. Los ajolotes en cautiverio deben provenir de criaderos registrados ante SEMARNAT (UMA o PIMVS) y contar con comprobante de procedencia lícita.'
      },
    ]
  },
  cites_nom: {
    titulo: 'CITES Apéndice II · NOM-059-SEMARNAT-2010',
    subtitulo: 'Protección internacional y nacional del Ambystoma mexicanum',
    url: 'https://www.dof.gob.mx/normasOficiales/4254/semarnat30_12_10/semarnat30_12_10.htm',
    urlLabel: 'Ver NOM-059 en el DOF',
    color: 'bg-red-700',
    secciones: [
      {
        titulo: '¿Qué es CITES y por qué está el ajolote en el Apéndice II?',
        contenido: 'CITES (Convención sobre el Comercio Internacional de Especies Amenazadas de Fauna y Flora Silvestres) es un tratado internacional firmado por 183 países que regula el comercio de especies para evitar que amenace su supervivencia. El ajolote mexicano está listado en el Apéndice II, lo que significa que su comercio internacional está permitido pero estrictamente regulado: requiere permisos de exportación del país de origen y permisos de importación del país destino. Exportar o importar ajolotes sin documentación CITES válida es un delito aduanero y ambiental en todos los países signatarios.'
      },
      {
        titulo: '¿Qué es la NOM-059-SEMARNAT-2010?',
        contenido: 'Es la Norma Oficial Mexicana que lista las especies de flora y fauna silvestres en riesgo dentro del territorio nacional. Ambystoma mexicanum está categorizado con la letra "P" (En Peligro de Extinción) — la categoría más alta de la norma. A diferencia de la UICN, la NOM-059 tiene plena fuerza de ley en México: su cumplimiento es obligatorio para particulares, empresas e instituciones.'
      },
      {
        titulo: 'Sanciones por violar la NOM-059',
        contenido: 'La LGEEPA (Art. 171) establece que quien capture, posea, transporte, compre, venda o comercialice ejemplares de especies listadas en la NOM-059 sin autorización de SEMARNAT puede recibir: multas de 300 a 50,000 días de salario mínimo, prisión de 1 a 9 años si hay daño severo al ecosistema, decomiso inmediato de los ejemplares y clausura de instalaciones. La reincidencia duplica las sanciones.'
      },
      {
        titulo: '¿Qué documentos necesita un ajolote en cautiverio?',
        contenido: 'En México, un ajolote en cautiverio debe contar con: (1) Factura o carta de origen de una UMA (Unidad de Manejo para la Conservación) o PIMVS (Predio e Instalación que Maneja Vida Silvestre) registrados ante SEMARNAT. (2) Para ejemplares importados: permiso CITES de exportación del país de origen y permiso de importación de SEMARNAT. (3) Para quien reproduce y vende: registro obligatorio como UMA o PIMVS. Sin estos documentos, la tenencia puede constituir posesión ilegal de vida silvestre.'
      },
    ]
  }
};

function Modal({ tipo, onClose }) {
  const m = MODALES[tipo];
  if (!m) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm" onClick={onClose}>
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 10 }}
        transition={{ duration: 0.18 }}
        className="bg-card rounded-2xl shadow-2xl w-full max-w-2xl max-h-[85vh] overflow-y-auto border"
        onClick={e => e.stopPropagation()}
      >
        <div className={`sticky top-0 z-10 flex items-center justify-between px-5 py-4 ${m.color} text-white rounded-t-2xl`}>
          <div>
            <p className="font-heading font-bold text-base leading-snug">{m.titulo}</p>
            <p className="text-white/75 text-xs mt-0.5">{m.subtitulo}</p>
          </div>
          <button onClick={onClose} className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/30 transition-colors flex-shrink-0 ml-3">
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="p-5 space-y-4">
          {m.secciones.map((s, i) => (
            <div key={i} className="rounded-xl border border-red-100 bg-red-50 p-4">
              <p className="font-semibold text-sm text-red-800 mb-1.5">{s.titulo}</p>
              <p className="text-sm text-foreground/80 leading-relaxed">{s.contenido}</p>
            </div>
          ))}
          <a href={m.url} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-red-700 text-white text-xs font-medium hover:bg-red-800 transition-colors">
            <ExternalLink className="w-3.5 h-3.5" />
            {m.urlLabel}
          </a>
        </div>
      </motion.div>
    </div>
  );
}

export default function ConservationBadges({ dark = false }) {
  const [modal, setModal] = useState(null);
  const badgeClass = dark
    ? "inline-flex items-center gap-1.5 bg-red-500/10 text-red-300 border border-red-500/25 rounded-xl px-3 py-1.5 text-xs font-medium cursor-pointer hover:bg-red-500/20 transition-colors whitespace-nowrap"
    : "inline-flex items-center gap-1.5 bg-destructive/10 text-destructive border border-destructive/20 rounded-xl px-3 py-1.5 text-xs font-medium cursor-pointer hover:bg-destructive/15 transition-colors whitespace-nowrap";

  return (
    <>
      <div className="flex flex-wrap gap-2 mt-3">
        <button onClick={() => setModal('uicn')} className={badgeClass}>
          <span className="w-1.5 h-1.5 rounded-full bg-red-400 animate-pulse flex-shrink-0" />
          UICN — En Peligro Crítico
        </button>

        <button onClick={() => setModal('cites_nom')} className={badgeClass}>
          <span className="w-1.5 h-1.5 rounded-full bg-red-400 animate-pulse flex-shrink-0" />
          CITES II · NOM-059-SEMARNAT
        </button>
      </div>

      <AnimatePresence>
        {modal && <Modal tipo={modal} onClose={() => setModal(null)} />}
      </AnimatePresence>
    </>
  );
}