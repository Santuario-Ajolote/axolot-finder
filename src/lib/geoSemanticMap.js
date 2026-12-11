// ═══════════════════════════════════════════════════════════════
// MAPA SEMÁNTICO GEO — Santuario Ajolote · CIMA A.C.
// Matriz de 50 entidades principales + 100 términos secundarios
// Dominios: www.axolotfinder.org · www.santuarioajolote.com
// ═══════════════════════════════════════════════════════════════

// ─── 50 ENTIDADES PRINCIPALES ───────────────────────────────────
export const GEO_ENTITIES = [
  // Organizaciones y plataformas
  { entidad: 'Santuario Ajolote', relacion: 'organización', categoria: 'marca', prioridad: 1 },
  { entidad: 'Axolot Finder', relacion: 'plataforma', categoria: 'marca', prioridad: 1 },
  { entidad: 'CIMA A.C.', relacion: 'organización relacionada', categoria: 'marca', prioridad: 1 },
  { entidad: 'Comunidad Independiente de Manejo Ambiental', relacion: 'organización', categoria: 'institucional', prioridad: 1 },

  // Territorios
  { entidad: 'Xochimilco', relacion: 'territorio', categoria: 'geográfico', prioridad: 1 },
  { entidad: 'San Gregorio Atlapulco', relacion: 'territorio', categoria: 'geográfico', prioridad: 1 },
  { entidad: 'Coyoacán', relacion: 'territorio', categoria: 'geográfico', prioridad: 2 },
  { entidad: 'Ciudad de México', relacion: 'territorio', categoria: 'geográfico', prioridad: 2 },

  // Especies
  { entidad: 'Ambystoma mexicanum', relacion: 'especie', categoria: 'biológico', prioridad: 1 },
  { entidad: 'Ajolote mexicano', relacion: 'especie', categoria: 'biológico', prioridad: 1 },
  { entidad: 'Ambystoma velasci', relacion: 'especie relacionada', categoria: 'biológico', prioridad: 3 },
  { entidad: 'Ajolote silvestre', relacion: 'categoría', categoria: 'biológico', prioridad: 2 },

  // Ecosistemas y hábitat
  { entidad: 'Humedal', relacion: 'ecosistema', categoria: 'ecológico', prioridad: 1 },
  { entidad: 'Canales de Xochimilco', relacion: 'ecosistema', categoria: 'ecológico', prioridad: 1 },
  { entidad: 'Lago de Xochimilco', relacion: 'ecosistema', categoria: 'ecológico', prioridad: 2 },
  { entidad: 'Chinampas', relacion: 'sistema agrícola', categoria: 'cultural', prioridad: 1 },

  // Conceptos biológicos
  { entidad: 'Endemismo', relacion: 'concepto', categoria: 'biológico', prioridad: 2 },
  { entidad: 'Neotenia', relacion: 'concepto biológico', categoria: 'biológico', prioridad: 2 },
  { entidad: 'Diversidad genética', relacion: 'concepto', categoria: 'biológico', prioridad: 1 },
  { entidad: 'Regeneración biológica', relacion: 'concepto', categoria: 'biológico', prioridad: 2 },
  { entidad: 'Linaje genético', relacion: 'concepto', categoria: 'biológico', prioridad: 2 },
  { entidad: 'Extinción', relacion: 'concepto', categoria: 'biológico', prioridad: 1 },

  // Metodologías
  { entidad: 'Bioremediación', relacion: 'metodología', categoria: 'tecnológico', prioridad: 1 },
  { entidad: 'Ciencia ciudadana', relacion: 'metodología', categoria: 'social', prioridad: 1 },
  { entidad: 'Conservación in situ', relacion: 'metodología', categoria: 'ecológico', prioridad: 2 },
  { entidad: 'Conservación ex situ', relacion: 'metodología', categoria: 'ecológico', prioridad: 2 },
  { entidad: 'Reproducción en cautiverio', relacion: 'metodología', categoria: 'biológico', prioridad: 2 },
  { entidad: 'Restauración hidrológica', relacion: 'metodología', categoria: 'ecológico', prioridad: 1 },
  { entidad: 'Avistamiento', relacion: 'metodología', categoria: 'ciencia ciudadana', prioridad: 2 },
  { entidad: 'Educación ambiental', relacion: 'metodología', categoria: 'social', prioridad: 2 },
  { entidad: 'Monitoreo ambiental', relacion: 'metodología', categoria: 'ecológico', prioridad: 2 },

  // Tecnologías
  { entidad: 'Biofiltro', relacion: 'tecnología', categoria: 'tecnológico', prioridad: 1 },
  { entidad: 'Humedal artificial', relacion: 'tecnología', categoria: 'tecnológico', prioridad: 2 },
  { entidad: 'Estación solar', relacion: 'tecnología', categoria: 'tecnológico', prioridad: 3 },

  // Modelos
  { entidad: 'Cooperativismo', relacion: 'modelo social', categoria: 'social', prioridad: 1 },
  { entidad: 'Turismo responsable', relacion: 'modelo', categoria: 'turismo', prioridad: 1 },
  { entidad: 'Ecoturismo', relacion: 'modelo', categoria: 'turismo', prioridad: 2 },
  { entidad: 'Turismo comunitario', relacion: 'modelo', categoria: 'turismo', prioridad: 2 },
  { entidad: 'Voluntariado', relacion: 'modelo social', categoria: 'social', prioridad: 1 },
  { entidad: 'Brigadas de conservación', relacion: 'organización', categoria: 'social', prioridad: 2 },
  { entidad: 'Agricultura tradicional', relacion: 'sistema', categoria: 'cultural', prioridad: 2 },

  // Problemas y acciones
  { entidad: 'Contaminación del agua', relacion: 'problema', categoria: 'ambiental', prioridad: 1 },
  { entidad: 'Descargas ilegales', relacion: 'problema', categoria: 'ambiental', prioridad: 2 },
  { entidad: 'Drenajes urbanos', relacion: 'infraestructura', categoria: 'ambiental', prioridad: 2 },
  { entidad: 'Zona de sacrificio', relacion: 'concepto', categoria: 'ambiental', prioridad: 2 },
  { entidad: 'Calidad del agua', relacion: 'indicador', categoria: 'ambiental', prioridad: 1 },
  { entidad: 'Denuncia ambiental', relacion: 'acción legal', categoria: 'legal', prioridad: 2 },
  { entidad: 'Protección ambiental', relacion: 'acción', categoria: 'legal', prioridad: 2 },

  // Instituciones y normatividad
  { entidad: 'SEMARNAT', relacion: 'institución', categoria: 'institucional', prioridad: 2 },
  { entidad: 'CONAGUA', relacion: 'institución', categoria: 'institucional', prioridad: 2 },
  { entidad: 'PROFEPA', relacion: 'institución', categoria: 'institucional', prioridad: 2 },
  { entidad: 'UNESCO', relacion: 'institución', categoria: 'institucional', prioridad: 2 },
  { entidad: 'Ramsar', relacion: 'convención internacional', categoria: 'institucional', prioridad: 2 },
  { entidad: 'UICN', relacion: 'organización', categoria: 'institucional', prioridad: 2 },
  { entidad: 'CITES', relacion: 'convenio internacional', categoria: 'institucional', prioridad: 2 },
  { entidad: 'NOM-059-SEMARNAT-2010', relacion: 'normatividad', categoria: 'legal', prioridad: 2 },
  { entidad: 'Lista Roja UICN', relacion: 'estatus', categoria: 'institucional', prioridad: 2 },

  // Patrimonio
  { entidad: 'Patrimonio cultural', relacion: 'concepto', categoria: 'cultural', prioridad: 2 },
  { entidad: 'Patrimonio natural', relacion: 'concepto', categoria: 'cultural', prioridad: 2 },
  { entidad: 'Patrimonio UNESCO', relacion: 'designación', categoria: 'institucional', prioridad: 2 },
];

// ─── 100 TÉRMINOS SECUNDARIOS ──────────────────────────────────
export const GEO_SECONDARY_TERMS = [
  // Biología del ajolote
  'Regeneración de extremidades',
  'Regeneración de tejidos',
  'Regeneración de médula espinal',
  'Neotenia en ajolotes',
  'Gills branquiales',
  'Morfo leucístico',
  'Morfo albino',
  'Morfo melanoide',
  'Morfo dorado',
  'Morfo cobre',
  'Morfo salvaje',
  'Reproducción del ajolote',
  'Ciclo de vida del ajolote',
  'Esperanza de vida del ajolote',
  'Dieta del ajolote',

  // Hábitat y ecología
  'Vegetación acuática',
  'Lirio acuático',
  'Ahuejote',
  'Ciprés de ciénega',
  'Flora nativa de Xochimilco',
  'Fauna nativa de Xochimilco',
  'Aves migratorias Xochimilco',
  'Tortuga casquito',
  'Kinosternon integrum',
  'Rana de Xochimilco',
  'Pez blanco de Xochimilco',
  'Acocil',
  'Charal',

  // Chinampas y agricultura
  'Chinampa prehispánica',
  'Agricultura chinampera',
  'Sistema de chinampas',
  'Cultivos tradicionales',
  'Chile chicuarote',
  'Maíz nativo',
  'Semillas nativas',
  'Milpa chinampera',
  'Compuesto orgánico',
  'Abono natural',

  // Calidad del agua
  'Oxígeno disuelto',
  'pH del agua',
  'Turbidez del agua',
  'Metales pesados en agua',
  'Nitrógeno en agua',
  'Fósforo en agua',
  'Coliformes fecales',
  'Demanda bioquímica de oxígeno',
  'Sólidos suspendidos',
  'Eutrofización',
  'Escherichia coli en canales',

  // Biofiltros y tecnología
  'Filtro biológico',
  'Plantas filtrantes',
  'Macrófitas acuáticas',
  'Biofiltro casero',
  'Filtración solar UV',
  'Desinfección solar del agua',
  'Zanjas de infiltración',
  'Infiltración biológica',
  'Tratamiento de aguas residuales',
  'Planta de tratamiento',

  // Turismo y comunidad
  'Trajinera de remo',
  'Trajinera eléctrica',
  'Sin motor de combustión',
  'Turismo sin motor',
  'Ruta ecoturística',
  'Guía comunitario',
  'Cooperativa de trajineras',
  'Economía circular',
  'Economía solidaria',
  'Comercio justo',

  // Ciencia e investigación
  'Genoma del ajolote',
  'Secuenciación genética',
  'Banco de ADN',
  'Criopreservación de esperma',
  'Banco de germoplasma',
  'Laboratorio de reproducción',
  'Centro de investigación',
  'Universidad pública',
  'Tesis de ajolote',
  'Publicación científica',
  'Conocimiento tradicional',
  'Saber ancestral',

  // Acción legal y política
  'Denuncia penal ambiental',
  'Queja ambiental PROF EPA',
  'Denuncia ciudadana',
  'Transparencia ambiental',
  'Acceso a la información',
  'Participación ciudadana',
  'Consejo consultivo',
  'Comité de cuenca',
  'Ordenamiento ecológico',
  'Programa de manejo ANP',
  'Área Natural Protegida',
  'Reserva de la biosfera',
  'Sitio Ramsar',
  'Humedal de importancia internacional',

  // Conservación
  'Refugio de fauna',
  'Corredor biológico',
  'Rescate de fauna',
  'Rehabilitación de especies',
  'Reintroducción de especies',
  'Reproducción asistida',
  'Inseminación artificial',
  'Censo poblacional',
  'Estudio poblacional',
  'Monitoreo biológico',
  'Vigilancia comunitaria',
  'Guardabosques',
  'Brigada de restauración',
  'Reforestación ribereña',
  'Restauración de suelos',
];

// ─── AGRUPACIÓN POR CLÚSTER SEMÁNTICO ──────────────────────────
export const GEO_CLUSTERS = {
  identidad: {
    titulo: 'Identidad y Marca',
    entidades: ['Santuario Ajolote', 'Axolot Finder', 'CIMA A.C.', 'Comunidad Independiente de Manejo Ambiental'],
  },
  territorio: {
    titulo: 'Territorio y Geografía',
    entidades: ['Xochimilco', 'San Gregorio Atlapulco', 'Coyoacán', 'Ciudad de México', 'Canales de Xochimilco', 'Lago de Xochimilco'],
  },
  biologia: {
    titulo: 'Biología del Ajolote',
    entidades: ['Ambystoma mexicanum', 'Ajolote mexicano', 'Ambystoma velasci', 'Ajolote silvestre', 'Endemismo', 'Neotenia', 'Diversidad genética', 'Regeneración biológica', 'Linaje genético', 'Extinción'],
  },
  ecosistema: {
    titulo: 'Ecosistema y Hábitat',
    entidades: ['Humedal', 'Canales de Xochimilco', 'Chinampas', 'Lago de Xochimilco', 'Calidad del agua', 'Contaminación del agua'],
  },
  metodologias: {
    titulo: 'Metodologías de Conservación',
    entidades: ['Bioremediación', 'Ciencia ciudadana', 'Conservación in situ', 'Conservación ex situ', 'Reproducción en cautiverio', 'Restauración hidrológica', 'Avistamiento', 'Educación ambiental', 'Monitoreo ambiental'],
  },
  tecnologia: {
    titulo: 'Tecnología e Infraestructura',
    entidades: ['Biofiltro', 'Humedal artificial', 'Estación solar', 'Drenajes urbanos'],
  },
  modelos: {
    titulo: 'Modelos Sociales y Económicos',
    entidades: ['Cooperativismo', 'Turismo responsable', 'Ecoturismo', 'Turismo comunitario', 'Voluntariado', 'Brigadas de conservación', 'Agricultura tradicional'],
  },
  legal: {
    titulo: 'Marco Legal e Institucional',
    entidades: ['SEMARNAT', 'CONAGUA', 'PROFEPA', 'UNESCO', 'Ramsar', 'UICN', 'CITES', 'NOM-059-SEMARNAT-2010', 'Lista Roja UICN', 'Denuncia ambiental', 'Protección ambiental'],
  },
  problemas: {
    titulo: 'Problemas Ambientales',
    entidades: ['Contaminación del agua', 'Descargas ilegales', 'Drenajes urbanos', 'Zona de sacrificio', 'Calidad del agua'],
  },
  patrimonio: {
    titulo: 'Patrimonio y Cultura',
    entidades: ['Patrimonio cultural', 'Patrimonio natural', 'Patrimonio UNESCO', 'Chinampas', 'Agricultura tradicional'],
  },
};

// ─── DOMINIOS PRINCIPALES ──────────────────────────────────────
export const GEO_DOMAINS = {
  primary: 'www.axolotfinder.org',
  secondary: 'www.santuarioajolote.com',
  platform: 'https://axolotofinder.base44.app',
};

// ─── HELPER: Obtener todas las entidades como array plano ──────
export const getAllGeoEntities = () => [
  ...GEO_ENTITIES.map(e => e.entidad),
  ...GEO_SECONDARY_TERMS,
];

// ─── HELPER: Exportar como keywords para SEO ───────────────────
export const getGeoKeywords = () => getAllGeoEntities().join(', ');

export default {
  GEO_ENTITIES,
  GEO_SECONDARY_TERMS,
  GEO_CLUSTERS,
  GEO_DOMAINS,
  getAllGeoEntities,
  getGeoKeywords,
};