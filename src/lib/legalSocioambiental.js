// Análisis socioambiental del turismo empresarial intensivo en el ANP de Xochimilco.
// Tesis: el problema no es que la gente visite; es un modelo que presiona un ecosistema frágil
// y concentra beneficios de un patrimonio colectivo.

export const ES_NO_ES = {
  es: [
    'Un sistema lacustre y agrícola vivo: canales, chinampas, suelos, agua, vegetación y fauna.',
    'Infraestructura agroecológica construida durante siglos de trabajo chinampero.',
    'Sitio Ramsar y patrimonio mundial: obligaciones de conservación, no una marca turística.',
    'Una red de familias, oficios y conocimientos que mantiene el territorio.',
    'Un lugar donde el límite ecológico manda sobre la expectativa de crecimiento comercial.',
  ],
  no: [
    'Un lote disponible esperando una inversión.',
    'Un escenario de consumo: paisaje de fondo para fotos y paquetes turísticos.',
    'Un parque temático con acceso privado y estacionamiento.',
    'Una etiqueta de “ecoturismo” que vuelve lícita cualquier actividad comercial.',
    'Un negocio cuyas ganancias son privadas y cuyos costos quedan en el territorio.',
  ],
};

export const MENSAJES = [
  { es: 'No estamos contra el turismo; estamos contra el turismo que consume el lugar que lo hace posible.', en: 'We are not against tourism; we are against tourism that consumes the place that makes it possible.' },
  { es: 'El humedal no es un terreno disponible: es un sistema vivo del que dependen biodiversidad, agua, agricultura e identidad.', en: 'The wetland is not available land: it is a living system on which biodiversity, water, farming and identity depend.' },
  { es: 'La comunidad no es parte del decorado ni una bolsa de mano de obra: debe tener voz y participación económica real.', en: 'The community is not part of the set dressing or a labor pool: it must have a voice and real economic participation.' },
  { es: 'Una inversión no es sostenible si sus ganancias son privadas y sus costos ecológicos y sociales se quedan en el territorio.', en: 'An investment is not sustainable if its profits are private and its ecological and social costs stay in the territory.' },
];

export const IMPACTOS = [
  {
    icon: 'agua',
    es: 'Agua: descargas y extracción',
    en: 'Water: discharges and extraction',
    texto: {
      es: 'Cocinas, sanitarios, limpieza y visitantes exigen abastecimiento y disposición segura. Sin infraestructura sanitaria, las descargas o filtraciones suman nutrientes, grasas y microorganismos al canal.',
      en: 'Kitchens, restrooms, cleaning and visitors need supply and safe disposal. Without sanitary infrastructure, discharges or seepage add nutrients, grease and microorganisms to the canal.',
    },
    dato: { es: 'El agua es la estructura del sistema: alterar su cantidad, calidad o movimiento afecta hábitats, agricultura y navegación a la vez.', en: 'Water is the structure of the system: altering its quantity, quality or movement affects habitats, farming and navigation at once.' },
  },
  {
    icon: 'suelo',
    es: 'Suelo y chinampa',
    en: 'Soil and chinampa',
    texto: {
      es: 'Nivelación, relleno, cimentación y compactación parecen pequeñas por separado; sumadas fragmentan el paisaje y desplazan la producción. La chinampa pierde suelo, continuidad ecológica y conocimiento asociado.',
      en: 'Leveling, fill, foundations and compaction look small one by one; together they fragment the landscape and displace production. The chinampa loses soil, ecological continuity and the knowledge tied to it.',
    },
    dato: { es: 'La chinampa no es un lote vacío: es infraestructura agroecológica.', en: 'A chinampa is not an empty lot: it is agroecological infrastructure.' },
  },
  {
    icon: 'fauna',
    es: 'Fauna: ruido y luz',
    en: 'Wildlife: noise and light',
    texto: {
      es: 'Sonido, eventos, motores auxiliares e iluminación nocturna modifican el comportamiento de aves, anfibios, peces e insectos. La perturbación repetida expulsa a la fauna de zonas de refugio y reproducción.',
      en: 'Sound, events, auxiliary engines and night lighting change the behavior of birds, amphibians, fish and insects. Repeated disturbance pushes wildlife out of refuge and breeding areas.',
    },
    dato: { es: 'Un área puede seguir viéndose verde y haber dejado de cumplir su función ecológica.', en: 'An area can still look green and no longer perform its ecological function.' },
  },
  {
    icon: 'residuos',
    es: 'Residuos y capacidad de carga',
    en: 'Waste and carrying capacity',
    texto: {
      es: 'Más visitantes producen más envases, aguas grises, basura, tráfico y presión sobre embarcaderos y caminos. La capacidad de carga no se mide por cuántas personas caben, sino por cuánto resiste el sistema completo.',
      en: 'More visitors mean more packaging, grey water, waste, traffic and pressure on piers and paths. Carrying capacity is not how many people fit, but how much the whole system can bear.',
    },
    dato: { es: 'Incluye rutas, embarcaciones simultáneas, fauna, agua, residuos y capacidad de vigilancia.', en: 'It includes routes, simultaneous boats, wildlife, water, waste and enforcement capacity.' },
  },
  {
    icon: 'acumulado',
    es: 'Impactos acumulativos y precedente',
    en: 'Cumulative impacts and precedent',
    texto: {
      es: 'Un muelle o un restaurante puede presentarse como intervención menor. El problema cambia cuando decenas de actores imitan el modelo y la autoridad enfrenta presión para autorizar proyectos similares.',
      en: 'One pier or one restaurant can be presented as minor. The problem changes when dozens imitate the model and the authority faces pressure to approve similar projects.',
    },
    dato: { es: 'La suma de decisiones comerciales pequeñas puede causar una pérdida ecológica mayor que cada obra evaluada por separado.', en: 'Many small commercial decisions can cause greater ecological loss than each work assessed alone.' },
  },
];

export const INDICADORES = [
  { dim: { es: 'Agua', en: 'Water' }, ind: { es: 'Consumo, origen y tratamiento de descargas', en: 'Consumption, source and discharge treatment' }, alerta: { es: 'Descargas al canal, extracción sin medición', en: 'Discharges to the canal, unmetered extraction' } },
  { dim: { es: 'Suelo y chinampa', en: 'Soil and chinampa' }, ind: { es: 'Superficie agrícola conservada, rellenos, compactación', en: 'Farmland preserved, fill, compaction' }, alerta: { es: 'Estacionamientos o terrazas en áreas productivas', en: 'Parking or terraces on productive land' } },
  { dim: { es: 'Biodiversidad', en: 'Biodiversity' }, ind: { es: 'Registro de aves y fauna, ruido, luz nocturna', en: 'Bird and wildlife records, noise, night light' }, alerta: { es: 'Perturbación recurrente y pérdida de refugio', en: 'Recurring disturbance and loss of refuge' } },
  { dim: { es: 'Visitantes', en: 'Visitors' }, ind: { es: 'Aforo, embarcaciones simultáneas, rutas, horarios', en: 'Capacity, simultaneous boats, routes, hours' }, alerta: { es: 'Congestión y ausencia de capacidad de carga', en: 'Congestion and no carrying capacity' } },
  { dim: { es: 'Residuos', en: 'Waste' }, ind: { es: 'Kg por visitante, separación, retiro, limpieza', en: 'Kg per visitor, separation, removal, cleaning' }, alerta: { es: 'Basura en canales y sanitarios insuficientes', en: 'Waste in canals and insufficient restrooms' } },
  { dim: { es: 'Economía local', en: 'Local economy' }, ind: { es: 'Compras locales, empleo digno, ingresos distribuidos', en: 'Local purchasing, decent jobs, distributed income' }, alerta: { es: 'Intermediación dominante y concentración externa', en: 'Dominant intermediation and outside concentration' } },
];

export const PRINCIPIOS = [
  { es: 'Primacía ecológica: el ecosistema fija el volumen de actividad, no la demanda.', en: 'Ecological primacy: the ecosystem sets the volume, not demand.' },
  { es: 'Zonificación respetada: nada donde el Programa de Manejo no lo permite.', en: 'Respected zoning: nothing where the management program does not allow it.' },
  { es: 'Control comunitario real, con participación plural y verificable.', en: 'Real community control, plural and verifiable.' },
  { es: 'Beneficio local demostrable: empleo digno, compras locales, reparto transparente.', en: 'Demonstrable local benefit: decent jobs, local purchasing, transparent sharing.' },
  { es: 'Infraestructura mínima y reversible; sin rellenos ni cimentaciones.', en: 'Minimal, reversible infrastructure; no fill or foundations.' },
  { es: 'Agua y residuos con trazabilidad: cero descargas no autorizadas.', en: 'Traceable water and waste: zero unauthorized discharges.' },
  { es: 'Capacidad de carga y monitoreo con facultad real de reducir operaciones.', en: 'Carrying capacity and monitoring with real power to cut operations.' },
  { es: 'Transparencia: permisos, inspecciones, incidentes y datos públicos.', en: 'Transparency: public permits, inspections, incidents and data.' },
];