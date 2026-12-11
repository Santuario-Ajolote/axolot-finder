// Marco jurídico del turismo, las embarcaciones y los servicios comerciales en el ANP de Xochimilco.
// Síntesis del análisis de 12 de noviembre de 2026; no es un dictamen ni una autorización.

export const CAPAS = [
  { anio: '1986', es: 'Zona de Monumentos Históricos', en: 'Historic Monuments Zone', det: { es: 'Decreto DOF: Xochimilco, Tláhuac y Milpa Alta', en: 'DOF decree: Xochimilco, Tláhuac and Milpa Alta' } },
  { anio: '1987', es: 'Patrimonio Mundial UNESCO', en: 'UNESCO World Heritage', det: { es: 'Centro Histórico y Xochimilco (criterios ii–v)', en: 'Mexico City and Xochimilco (criteria ii–v)' } },
  { anio: '1992', es: 'ANP Ejidos de Xochimilco y San Gregorio', en: 'Ejidos de Xochimilco Protected Area', det: { es: 'Zona sujeta a conservación ecológica; polígono modificado en 2006', en: 'Ecological conservation zone; boundary amended in 2006' } },
  { anio: '2004', es: 'Sitio Ramsar 1363', en: 'Ramsar Site 1363', det: { es: 'Humedal de importancia internacional · 2,657 ha', en: 'Wetland of international importance · 2,657 ha' } },
  { anio: '2018', es: 'Programa de Manejo', en: 'Management Program', det: { es: 'Gaceta Oficial, 26 de febrero: zonificación y matriz de actividades', en: 'Official Gazette, February 26: zoning and activity matrix' } },
];

export const ZONAS = [
  { key: 'proteccion', es: 'Protección', en: 'Protection', texto: { es: 'Conservar componentes y procesos ecológicos. No debe presumirse compatibilidad con nuevos desarrollos comerciales.', en: 'Preserve ecological components and processes. Compatibility with new commercial development cannot be presumed.' } },
  { key: 'publico', es: 'Uso Público', en: 'Public Use', texto: { es: 'Admite actividades recreativas y servicios, pero sujetos a condiciones, autorizaciones y límites.', en: 'Allows recreational activities and services, but subject to conditions, authorizations and limits.' } },
  { key: 'chat', es: 'Chinampera y Agrícola de Temporal', en: 'Chinampa and Rain-fed Farmland', texto: { es: 'Su objetivo es mantener producción y paisaje chinampero: la matriz es más restrictiva para servicios turísticos comerciales.', en: 'Its purpose is to keep chinampa production and landscape: the matrix is stricter for commercial tourism services.' } },
  { key: 'restauracion', es: 'Restauración ecológica', en: 'Ecological restoration', texto: { es: 'Recuperar funciones ecológicas. Un desarrollo comercial nuevo no puede asumirse compatible.', en: 'Recover ecological functions. A new commercial development cannot be assumed compatible.' } },
];

// Matriz de actividades del Programa de Manejo (síntesis orientativa, páginas 123–127)
// permitida / condicionada / prohibida / dictamen (no clasificada: requiere pronunciamiento expreso)
export const MATRIZ = [
  { act: { es: 'Embarcaciones tradicionales', en: 'Traditional boats' }, chat: 'permitida', up: 'permitida' },
  { act: { es: 'Ecoturismo', en: 'Ecotourism' }, chat: 'permitida', up: 'permitida' },
  { act: { es: 'Turismo tradicional', en: 'Traditional tourism' }, chat: 'prohibida', up: 'permitida' },
  { act: { es: 'Prestación de servicios turísticos', en: 'Tourism services' }, chat: 'prohibida', up: 'permitida' },
  { act: { es: 'Comercio de artesanías y alimentos tradicionales', en: 'Crafts and traditional food' }, chat: 'prohibida', up: 'permitida' },
  { act: { es: 'Infraestructura de ecoturismo de bajo impacto', en: 'Low-impact ecotourism infrastructure' }, chat: 'condicionada', up: 'condicionada' },
  { act: { es: 'Eventos masivos', en: 'Mass events' }, chat: 'prohibida', up: 'prohibida' },
  { act: { es: 'Estacionamiento comercial y obras de acceso', en: 'Commercial parking and access works' }, chat: 'dictamen', up: 'dictamen' },
];

export const CHIP = {
  permitida: 'bg-emerald-100 text-emerald-900 border-emerald-300',
  condicionada: 'bg-amber-100 text-amber-900 border-amber-300',
  prohibida: 'bg-red-100 text-red-900 border-red-300',
  dictamen: 'bg-secondary text-foreground border-border',
};

export const CHIP_LABEL = {
  permitida: { es: 'Permitida', en: 'Allowed' },
  condicionada: { es: 'Condicionada', en: 'Conditional' },
  prohibida: { es: 'Prohibida', en: 'Prohibited' },
  dictamen: { es: 'Requiere dictamen', en: 'Needs a ruling' },
};

export const REGLAS = [
  { ref: 'Regla 39', texto: { es: 'Toda actividad u obra dentro del Área requiere autorización expresa de la SEDEMA conforme al Programa de Manejo.', en: 'Every activity or work inside the Area requires express authorization from SEDEMA under the management program.' } },
  { ref: 'Regla 108', texto: { es: 'Prohíbe el cambio de uso de suelo y cualquier uso distinto del régimen del Área, así como eventos con sonido, luces o vibraciones que afecten flora, fauna, suelo o agua.', en: 'Prohibits land-use change and any use outside the Area’s regime, as well as events with sound, light or vibration affecting flora, fauna, soil or water.' } },
  { ref: 'Art. 138 · Ley Ambiental CDMX', texto: { es: 'Las actividades dentro de un ANP se sujetan al programa de manejo y a la zonificación; se prohíbe lo que afecte la biodiversidad o interrumpa el sistema hidrológico.', en: 'Activities inside a protected area are subject to the management program and zoning; anything harming biodiversity or interrupting the hydrological system is prohibited.' } },
  { ref: 'Art. 28 · LGEEPA', texto: { es: 'La evaluación debe considerar el proyecto completo y sus impactos directos, indirectos, acumulativos y sinérgicos.', en: 'Assessment must consider the entire project and its direct, indirect, cumulative and synergistic impacts.' } },
];

// Lo que una escritura NO otorga
export const NO_OTORGA = [
  { es: 'Derecho sobre el canal', en: 'Rights over the canal' },
  { es: 'Derecho sobre el agua', en: 'Rights over the water' },
  { es: 'Uso de la zona federal', en: 'Use of the federal zone' },
  { es: 'Espacio de navegación', en: 'Navigation space' },
  { es: 'Derecho de atraque', en: 'Mooring rights' },
  { es: 'Autorización ambiental', en: 'Environmental authorization' },
  { es: 'Cambio de uso de suelo', en: 'Land-use change' },
  { es: 'Permiso de obra', en: 'Construction permit' },
];

export const DILIGENCIA = [
  { es: 'Título, folio real, antecedentes agrarios y plano georreferenciado del predio.', en: 'Title, registry folio, agrarian records and a georeferenced plan.' },
  { es: 'Pronunciamiento escrito de SEDEMA sobre zonificación exacta y compatibilidad de cada actividad.', en: 'Written SEDEMA ruling on the exact zoning and compatibility of each activity.' },
  { es: 'Programa de Manejo íntegro, anexos cartográficos y criterios interpretativos vigentes.', en: 'The full management program, map annexes and current interpretation criteria.' },
  { es: 'Determinación de impacto ambiental y de uso de suelo antes de diseñar o ejecutar obra alguna.', en: 'Environmental impact and land-use determination before designing or building anything.' },
  { es: 'Consulta a CONAGUA sobre cauce, zona federal, ocupación y descargas.', en: 'CONAGUA inquiry on channel, federal zone, occupation and discharges.' },
  { es: 'Diagnóstico social plural con chinamperos, familias de trajineros y pueblos originarios.', en: 'A plural social assessment with chinampa farmers, boat families and native communities.' },
];