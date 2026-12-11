// Medios del Proyecto Refugio de la Tortuga Casquito de Xochimilco
const BASE = 'https://media.base44.com/images/public/6a0001949163ade945a0c48b';

export const TORTUGA_MEDIA = {
  hero: `${BASE}/bcfe9fe47_caradetortugasindedo24.jpeg`,
  holding: `${BASE}/333bef636_tortuga23.jpeg`,
  weighing: `${BASE}/f36c43948_sadodetortuga12.jpeg`,
  marking: `${BASE}/e69b3c5d3_marcandoaltoga070.jpeg`,
  held: `${BASE}/ec1477739_totuga22.jpeg`,
  plastron1: `${BASE}/b26348afc_WhatsAppImage2026-09-08at134015.jpeg`,
  plastron2: `${BASE}/c3adde3e2_torugaq23.jpeg`,
  plastron3: `${BASE}/89fcac59d_totug33.jpeg`,
  measuring: `${BASE}/c1fdf0924_contadodetoruga23.jpeg`,
  numbered: `${BASE}/3588ea606_tortugaajolotariocoopertivahuertourbano.jpeg`,
  draPhoto: `${BASE}/8418f7fca_draporter.JPG`,
  cimaLogo: `${BASE}/94a47ce0d_1000025302.png`,
};

export const TORTUGA_GALLERY = [
  { url: TORTUGA_MEDIA.hero, caption: { es: 'Ejemplar de tortuga casquito — vista frontal', en: 'Helmeted turtle specimen — frontal view' } },
  { url: TORTUGA_MEDIA.holding, caption: { es: 'Trabajo de campo con ejemplares vivos', en: 'Fieldwork with live specimens' } },
  { url: TORTUGA_MEDIA.weighing, caption: { es: 'Pesaje con báscula digital — 823.5 g', en: 'Weighing with digital scale — 823.5 g' } },
  { url: TORTUGA_MEDIA.measuring, caption: { es: 'Medición morfométrica con calibrador', en: 'Morphometric measurement with caliper' } },
  { url: TORTUGA_MEDIA.marking, caption: { es: 'Marcado individual del plastrón', en: 'Individual plastron marking' } },
  { url: TORTUGA_MEDIA.plastron2, caption: { es: 'Vista ventral — patrón del plastrón', en: 'Ventral view — plastron pattern' } },
  { url: TORTUGA_MEDIA.plastron3, caption: { es: 'Biometría detallada del plastrón', en: 'Detailed plastron biometry' } },
  { url: TORTUGA_MEDIA.numbered, caption: { es: 'Ejemplar identificado en ajolotario', en: 'Identified specimen at axolotl sanctuary' } },
];

// Modelo: de la investigación a la conservación
export const TORTUGA_MODEL = [
  { es: 'Investigación', en: 'Research', icon: '🔬' },
  { es: 'Monitoreo', en: 'Monitoring', icon: '📊' },
  { es: 'Manejo', en: 'Management', icon: '🛡️' },
  { es: 'Refugio', en: 'Refuge', icon: '🏠' },
  { es: 'Reproducción', en: 'Reproduction', icon: '🥚' },
  { es: 'Restauración', en: 'Restoration', icon: '🌱' },
  { es: 'Educación', en: 'Education', icon: '📚' },
  { es: 'Participación', en: 'Participation', icon: '👥' },
];

// Líneas del modelo integral
export const TORTUGA_LINES = [
  { num: 1, es: 'Investigación Genética', en: 'Genetic Research', icon: '🧬', desc: { es: 'Muestreo, análisis y caracterización de la población.', en: 'Sampling, analysis, and population characterization.' } },
  { num: 2, es: 'Monitoreo', en: 'Monitoring', icon: '👁️', desc: { es: 'Identificación y seguimiento de ejemplares.', en: 'Identification and tracking of specimens.' } },
  { num: 3, es: 'Conservación Ex Situ', en: 'Ex Situ Conservation', icon: '🏛️', desc: { es: 'Manejo responsable de ejemplares cuando sea necesario.', en: 'Responsible specimen management when needed.' } },
  { num: 4, es: 'Restauración de Hábitat', en: 'Habitat Restoration', icon: '🌱', desc: { es: 'Recuperación de condiciones ecológicas.', en: 'Recovery of ecological conditions.' } },
  { num: 5, es: 'Educación y Participación', en: 'Education & Participation', icon: '📚', desc: { es: 'Formación de ciudadanos, estudiantes y productores.', en: 'Training citizens, students, and producers.' } },
  { num: 6, es: 'Protección y Denuncia', en: 'Protection & Reporting', icon: '⚖️', desc: { es: 'Red ciudadana contra captura y comercio ilegal.', en: 'Citizen network against illegal capture and trade.' } },
];

export const TORTUGA_SECTIONS = [
  {
    num: 1,
    title: { es: 'Resumen Ejecutivo', en: 'Executive Summary' },
    body: {
      es: 'El Refugio de la Tortuga Casquito de Xochimilco es un proyecto de conservación de una población de tortuga dulceacuícola vinculada históricamente al sistema lacustre de Xochimilco.\n\nLa especie objetivo es Kinosternon hirtipes hirtipes. El proyecto surge ante la necesidad de conocer el estado actual de estas poblaciones, determinar su diversidad y estructura genética, y generar un espacio especializado para la conservación, investigación, educación ambiental y recuperación de hábitat.\n\nActualmente el proyecto se encuentra en proceso de registro de la UMA, mientras continúa el muestreo: 8 ejemplares muestreados con material biológico destinado a análisis genéticos.',
      en: 'The Helmeted Turtle Refuge of Xochimilco is a conservation project for a freshwater turtle population historically linked to the Xochimilco lake system.\n\nThe target species is Kinosternon hirtipes hirtipes. The project arises from the need to understand the current status of these populations, determine their genetic diversity and structure, and create a specialized space for conservation, research, environmental education, and habitat recovery.\n\nThe project is currently in the UMA registration process, while sampling continues: 8 specimens sampled with biological material destined for genetic analysis.',
    },
  },
  {
    num: 2,
    title: { es: 'La Hipótesis Científica', en: 'The Scientific Hypothesis' },
    body: {
      es: 'El proyecto busca evaluar la hipótesis de que Xochimilco constituye un reservorio genético y un sitio de importancia histórica para Kinosternon hirtipes hirtipes, mediante herramientas de genética de conservación.\n\nEsta hipótesis no se presenta como un hecho demostrado, sino como una pregunta científica que debe ser sometida a análisis. Las muestras obtenidas permitirán comparar los ejemplares de Xochimilco y determinar su relación genética con otras poblaciones.',
      en: 'The project seeks to evaluate the hypothesis that Xochimilco constitutes a genetic reservoir and a site of historical importance for Kinosternon hirtipes hirtipes, using conservation genetics tools.\n\nThis hypothesis is not presented as a proven fact, but as a scientific question that must be subjected to analysis. The samples obtained will allow comparing Xochimilco specimens and determining their genetic relationship with other populations.',
    },
    quote: {
      es: 'Antes de preguntarnos cuántas tortugas podemos salvar, tenemos que descubrir cuánta historia genética de Xochimilco todavía vive dentro de ellas.',
      en: 'Before asking how many turtles we can save, we must discover how much genetic history of Xochimilco still lives within them.',
    },
  },
  {
    num: 3,
    title: { es: 'El Proyecto Ya Está Generando Información', en: 'The Project Is Already Generating Data' },
    body: {
      es: 'A diferencia de un proyecto únicamente conceptual, el Refugio ya inició su fase de investigación. Hasta el momento: 8 tortugas casquito han sido muestreadas y se cuenta con material biológico destinado a análisis genéticos.\n\nEsto representa el primer conjunto de información para comenzar a caracterizar la población. La siguiente etapa consiste en ampliar el número de muestras y fortalecer la investigación.',
      en: 'Unlike a purely conceptual project, the Refuge has already begun its research phase. To date: 8 helmeted turtles have been sampled and biological material is available for genetic analysis.\n\nThis represents the first set of information to begin characterizing the population. The next stage involves expanding the number of samples and strengthening the research.',
    },
    mediaPair: [TORTUGA_MEDIA.weighing, TORTUGA_MEDIA.holding],
    mediaCaption: { es: 'Pesaje y trabajo de campo con ejemplares vivos', en: 'Weighing and fieldwork with live specimens' },
  },
  {
    num: 4,
    title: { es: '¿Por Qué la Genética de Conservación?', en: 'Why Conservation Genetics?' },
    body: {
      es: 'La conservación moderna ya no puede basarse únicamente en contar individuos. También necesitamos saber qué diversidad genética contienen.\n\nUna población pequeña puede tener aparentemente suficientes ejemplares, pero si todos presentan una diversidad genética muy reducida puede existir riesgo elevado de: endogamia, pérdida de variabilidad, reducción de capacidad adaptativa, enfermedades, problemas reproductivos y vulnerabilidad frente a cambios ambientales.\n\nLa información genética será utilizada como herramienta para tomar decisiones futuras de manejo.',
      en: 'Modern conservation can no longer be based solely on counting individuals. We also need to know what genetic diversity they contain.\n\nA small population may appear to have enough specimens, but if all have very low genetic diversity, there may be a high risk of: inbreeding, loss of variability, reduced adaptive capacity, disease, reproductive problems, and vulnerability to environmental changes.\n\nGenetic information will be used as a tool for future management decisions.',
    },
    mediaPair: [TORTUGA_MEDIA.measuring, TORTUGA_MEDIA.marking],
    mediaCaption: { es: 'Medición morfométrica y marcado individual', en: 'Morphometric measurement and individual marking' },
  },
  {
    num: 5,
    title: { es: 'Liderazgo Científico: Dra. Gracia Patricia González-Porter', en: 'Scientific Leadership: Dr. Gracia Patricia González-Porter' },
    body: {
      es: 'El componente científico del proyecto está encabezado por la Dra. Gracia Patricia González-Porter, Jefa del Laboratorio de Restauración Ecológica de CIMA A.C. y eminencia mundial en conservación genética de tortugas.\n\nDoctorada en Ciencias Biológicas por la UNAM con Mención Honorífica, realizó investigación en el Laboratorio de Genética del Smithsonian Conservation Biology Institute y el Museo Nacional de Historia Natural en Washington D.C. Especialista en herpetología, genética de poblaciones y manejo de especies en peligro de extinción.\n\nLidera el Proyecto de Tortugas de Xochimilco (Kinosternon hirtipes hirtipes) desde 2020, patrocinado por Turtle Conservation Fund y Chelonian Research Foundation. Pertenece a Turtle Survival Alliance y al IUCN/SSC Tortoise and Freshwater Turtle Specialist Group.',
      en: 'The scientific component of the project is led by Dr. Gracia Patricia González-Porter, Head of the Ecological Restoration Laboratory at CIMA A.C. and a world eminence in genetic conservation of turtles.\n\nPhD in Biological Sciences from UNAM with Honorable Mention, she conducted research at the Genetics Laboratory of the Smithsonian Conservation Biology Institute and the National Museum of Natural History in Washington D.C. Specialist in herpetology, population genetics, and management of endangered species.\n\nShe leads the Xochimilco Turtle Project (Kinosternon hirtipes hirtipes) since 2020, sponsored by the Turtle Conservation Fund and Chelonian Research Foundation. She belongs to the Turtle Survival Alliance and the IUCN/SSC Tortoise and Freshwater Turtle Specialist Group.',
    },
    isDraSection: true,
  },
  {
    num: 6,
    title: { es: 'De la Investigación a la Conservación', en: 'From Research to Conservation' },
    body: {
      es: 'El Refugio no pretende ser únicamente un lugar donde se mantienen tortugas. Su objetivo es construir una infraestructura de conservación que integra investigación, monitoreo, manejo, refugio, reproducción, restauración, educación y participación ciudadana.',
      en: 'The Refuge is not intended to be solely a place where turtles are kept. Its goal is to build a conservation infrastructure that integrates research, monitoring, management, refuge, reproduction, restoration, education, and citizen participation.',
    },
    isModel: true,
  },
  {
    num: 7,
    title: { es: 'No Podemos Conservar la Tortuga sin Conservar Xochimilco', en: 'We Cannot Conserve the Turtle Without Conserving Xochimilco' },
    body: {
      es: 'La tortuga casquito forma parte del ecosistema. El Refugio debe conectarse con la recuperación de cuerpos de agua, restauración de canales, recuperación de vegetación, calidad del agua, conservación de chinampas y reducción de contaminación.\n\nNo queremos solamente salvar tortugas dentro de un refugio. Queremos trabajar para que algún día el territorio vuelva a ser capaz de sostener poblaciones saludables de tortuga en libertad.',
      en: 'The helmeted turtle is part of the ecosystem. The Refuge must connect with the recovery of water bodies, canal restoration, vegetation recovery, water quality, chinampa conservation, and pollution reduction.\n\nWe do not just want to save turtles inside a refuge. We want to work so that one day the territory can again sustain healthy wild turtle populations.',
    },
    mediaPair: [TORTUGA_MEDIA.numbered, TORTUGA_MEDIA.plastron2],
    mediaCaption: { es: 'Ejemplar identificado y vista ventral del plastrón', en: 'Identified specimen and ventral plastron view' },
  },
  {
    num: 8,
    title: { es: 'Protección y Denuncia Ciudadana', en: 'Protection & Citizen Reporting' },
    body: {
      es: 'Una de las amenazas principales es el comercio y extracción ilegal de tortugas. Se han identificado denuncias relacionadas con la venta de estas tortugas en mercados de la Ciudad de México.\n\nPor ello, el proyecto incorpora un mecanismo ciudadano para reportar posibles casos de venta, captura, posesión sospechosa o comercio ilegal. La información recibida se canaliza conforme a los procedimientos legales correspondientes.\n\nCiencia + Comunidad + Conservación + Vigilancia.',
      en: 'One of the main threats is the illegal trade and extraction of turtles. Complaints related to the sale of these turtles in Mexico City markets have been identified.\n\nTherefore, the project incorporates a citizen mechanism to report possible cases of sale, capture, suspicious possession, or illegal trade. The information received is channeled according to corresponding legal procedures.\n\nScience + Community + Conservation + Surveillance.',
    },
    hasAlertButton: true,
  },
  {
    num: 9,
    title: { es: 'Modelo Integral del Refugio', en: 'Comprehensive Refuge Model' },
    body: {
      es: 'Seis líneas de trabajo estructuran el proyecto.',
      en: 'Six lines of work structure the project.',
    },
    isLines: true,
  },
];