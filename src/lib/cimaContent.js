// Contenido editorial de la página institucional CIMA A.C. (/cima)
// Fuente: config/cima-content.json + config/cima-i18n.json (es-MX)

export const CIMA_LOGOS = {
  horizontal: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/7c2ee6c6f_Logotipopositivo2.png',
  escudo: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/cc03e1808_lopngbalnco.png',
  cima: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/5fbbe1b2a_1000025302.png',
};

export const CIMA_IMG = {
  hero: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/0ad936823_entregadekitsagricolasparacempa.jpg',
  voluntariado:
    'https://media.base44.com/images/public/6a0001949163ade945a0c48b/e180b6270_accioncomunitariadecolectadechilechicuaroteen5chinampas.jpeg',
  chinampa: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/0ed838bde_chinamparestaurada2.jpg',
  canal: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/165dbce81_canaldelossabinos.jpeg',
  sanGregorio: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/1fb6b96c1_Sangregorio3.jpg',
  ajolote: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/26f4afb9a_Ajolote.jpg',
  cultivo: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/6d18c1b14_Donagutinysuchilera.jpeg',
};

export const CIMA = {
  legalName: 'Comunidad Independiente de Manejo Ambiental, Asociación Civil',
  publicName: 'CIMA A.C.',
  email: 'gerardtraverse@cimaac.org',
  igUrl: 'https://www.instagram.com/cimacomunidadambientalmx/',
  igHandle: '@cimacomunidadambientalmx',
  founded: '25 de enero de 2023',
  deed: '13 de febrero de 2023 · Morelia, Michoacán',
  motto: 'El medio ambiente es una causa social',
  subtitle:
    'Unimos ciencia, comunidades y acción colectiva para defender el agua, los territorios y la biodiversidad.',
  aboutText:
    'Comunidad Independiente de Manejo Ambiental es una asociación civil mexicana sin fines de lucro, constituida en 2023. Articula proyectos de conservación, ciencia ciudadana, educación ambiental y organización social. CIMA A.C. es la asociación principal; Santuario Ajolote y AxolotlFinder son iniciativas que impulsa.',
  mission:
    'Defender el ambiente, el conocimiento y los derechos comunitarios mediante ciencia, educación, restauración, organización social y acción territorial con las personas que habitan los ecosistemas.',
  vision:
    'Territorios en los que la biodiversidad y el bienestar comunitario se protegen mutuamente mediante participación, evidencia científica y economías locales justas.',
};

export const EJES = [
  {
    id: 'agua',
    icon: 'droplets',
    title: 'Agua, aire y suelo',
    statute: 'Prevención, control y remediación de la contaminación del agua, aire y suelo.',
    practice: 'Monitoreo de canales y drenajes, tamizajes de campo y red de biofiltros comunitarios.',
    join: 'Reportar descargas y participar en jornadas de muestreo.',
    proyecto: { label: 'Monitoreo Atenco', href: '/monitoreo-contaminantes-atenco' },
  },
  {
    id: 'restauracion',
    icon: 'leaf',
    title: 'Restauración y biodiversidad',
    statute: 'Conservación, restauración ecológica y manejo sustentable de los recursos naturales.',
    practice: 'Rehabilitación de chinampas, humedales artificiales y refugios de fauna local.',
    join: 'Brigadas de restauración y registro de avistamientos.',
    proyecto: { label: 'Red de biofiltros', href: '/red-de-biofiltros' },
  },
  {
    id: 'investigacion',
    icon: 'flask',
    title: 'Ciencia e innovación social',
    statute: 'Investigación científica y tecnológica aplicada, tecnologías ambientales y educación.',
    practice: 'Protocolos reproducibles, datos ciudadanos georreferenciados y publicación abierta.',
    join: 'Compartir una publicación o sumarte a un protocolo de campo.',
    proyecto: { label: 'Observatorio', href: '/science' },
  },
  {
    id: 'comunidad',
    icon: 'graduation',
    title: 'Educación y organización',
    statute: 'Apoyo, capacitación y asesoría a la población; organización ciudadana.',
    practice: 'Talleres de agua y biodiversidad, formación de juventudes y asesoría legal ambiental.',
    join: 'Solicitar un taller o sumarte al voluntariado remoto.',
    proyecto: { label: 'Abogado del ANP', href: '/asistente-legal-anp' },
  },
  {
    id: 'agroecologia',
    icon: 'sprout',
    title: 'Territorio y agroecología',
    statute: 'Proyectos productivos agroecológicos y desarrollo urbano y rural sustentable.',
    practice: 'Semillas nativas, chile chicuarote, economías comunitarias y precio justo al productor.',
    join: 'Comprar directo o acompañar una cosecha.',
    proyecto: { label: 'Chile Chicuarote', href: '/proyectos/chile-chicuarote' },
  },
  {
    id: 'inclusion',
    icon: 'scale',
    title: 'Justicia socioambiental',
    statute: 'Apoyo a pueblos y comunidades indígenas, equidad de género y fortalecimiento asociativo.',
    practice: 'Acompañamiento a comunidades, denuncia ciudadana y acceso a la información.',
    join: 'Presentar una denuncia popular o colaborar como aliado.',
    proyecto: { label: 'Denuncia ambiental', href: '/reporte-incidencia' },
  },
];

export const PROYECTOS = [
  {
    name: 'Santuario Ajolote',
    tag: 'Iniciativa impulsada',
    text: 'Conservación del ajolote, restauración biocultural y educación ambiental en Xochimilco.',
    href: '/santuario-ajolote',
    img: CIMA_IMG.ajolote,
  },
  {
    name: 'AxolotlFinder',
    tag: 'Iniciativa impulsada',
    text: 'Tecnología y ciencia ciudadana: avistamientos, registros genéticos y datos abiertos.',
    href: '/wild-sightings',
    img: CIMA_IMG.canal,
  },
  {
    name: 'Rescate del Chile Chicuarote',
    tag: 'Proyecto de CIMA',
    text: 'Semillas nativas, economía circular y dignidad del productor chinampero.',
    href: '/proyectos/chile-chicuarote',
    img: CIMA_IMG.cultivo,
  },
  {
    name: 'Red de biofiltros',
    tag: 'Proyecto de CIMA',
    text: 'Metodología abierta de filtración y recuperación de agua en chinampas.',
    href: '/red-de-biofiltros',
    img: CIMA_IMG.chinampa,
  },
  {
    name: 'Refugio Tortuga Casquito',
    tag: 'Iniciativa acompañada',
    text: 'Protección de fauna local y restauración de biofiltros en San Gregorio Atlapulco.',
    href: '/proyectos/refugio-tortuga-casquito',
    img: CIMA_IMG.sanGregorio,
  },
];

export const METODO = [
  'Identificación participativa del problema',
  'Hipótesis verificable y protocolo',
  'Muestreo, bitácora y georreferenciación no sensible',
  'Calibración y control de calidad',
  'Contraste con análisis instrumental y/o laboratorio',
  'Evaluación de incertidumbre y límites',
  'Devolución a la comunidad y publicación responsable',
];

export const RIGOR = [
  { stage: 'Observación de campo', method: 'Registro visual y bitácora', evidence: 'Documentado' },
  { stage: 'Tamizaje', method: 'Tiras colorimétricas en sitio', evidence: 'Provisional' },
  { stage: 'Validación', method: 'Medición instrumental y laboratorio', evidence: 'En verificación' },
  { stage: 'Resultado contrastado', method: 'Análisis con incertidumbre declarada', evidence: 'Por publicar' },
];

export const TERRITORIOS = [
  {
    name: 'Xochimilco, Ciudad de México',
    status: 'Área de trabajo documentada',
    note: 'Se muestran centros de zona, nunca refugios o predios exactos.',
    img: CIMA_IMG.canal,
  },
  {
    name: 'San Gregorio Atlapulco, Xochimilco',
    status: 'Área de trabajo documentada',
    note: 'Centro de población; no se publican ubicaciones sensibles.',
    img: CIMA_IMG.sanGregorio,
  },
];

export const FAQ = [
  {
    q: '¿Qué es CIMA A.C.?',
    a: 'Es una asociación civil mexicana sin fines de lucro dedicada a la acción socioambiental con base en su objeto estatutario (Artículo 2 de sus estatutos).',
  },
  {
    q: '¿Qué relación tiene con Santuario Ajolote y AxolotlFinder?',
    a: 'CIMA A.C. es la asociación principal que impulsa esos proyectos; cada uno conserva su propia identidad y no son personas morales subsidiarias.',
  },
  {
    q: '¿En qué territorios trabaja?',
    a: 'Su trabajo documentado se concentra en Xochimilco y San Gregorio Atlapulco, Ciudad de México. Otras regiones se muestran solo cuando existe expediente aprobado.',
  },
  {
    q: '¿Cómo se hacen los estudios ambientales?',
    a: 'Con un protocolo explícito: muestreo georreferenciado, control de calidad y contraste instrumental. Un tamizaje de campo no equivale a un diagnóstico de laboratorio.',
  },
  {
    q: '¿Cómo puedo participar?',
    a: 'Escribe a gerardtraverse@cimaac.org según tu perfil: comunidad, estudiante o investigación, o voluntariado y alianzas.',
  },
  {
    q: '¿CIMA puede recibir donativos deducibles?',
    a: 'No se declara autorización fiscal vigente. Cualquier apoyo se canaliza por contacto institucional y se informa antes de recibirlo.',
  },
];

export const REDES_CIMA = [
  {
    name: 'Instagram',
    handle: CIMA.igHandle,
    url: CIMA.igUrl,
    desc: 'Trabajo en territorio, monitoreo y comunidad.',
  },
];

export const REDES_PROYECTOS = [
  { name: 'Instagram', handle: '@santuarioajolote', url: 'https://www.instagram.com/santuarioajolote' },
  { name: 'TikTok', handle: '@santuarioajolote', url: 'https://www.tiktok.com/@santuarioajolote' },
  { name: 'YouTube', handle: '@santuarioajolote', url: 'https://www.youtube.com/@santuarioajolote' },
  { name: 'LinkedIn', handle: 'santuarioajolote', url: 'https://www.linkedin.com/in/santuarioajolote/' },
];