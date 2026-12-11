export const hoyISO = () => new Date().toISOString().slice(0, 10);

export const restarDias = (dias) =>
  new Date(Date.now() - dias * 86400000).toISOString().slice(0, 10);

export const fmtFecha = (iso) => {
  if (!iso) return '';
  return new Date(`${iso}T12:00:00`).toLocaleDateString('es-MX', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
};

// Misiones satelitales disponibles en Copernicus Data Space
export const SATELITES = [
  {
    key: 's2',
    nombre: 'Sentinel-2',
    detalle: 'Óptico · 10 m',
    uso: 'Clasifica agua, vegetación densa, cultivo y suelo seco del polígono chinampero.',
    desde: '2015-06-27',
    base: '2015-08-06',
    nota: 'Clasificación por NDVI y NDWI · píxeles con nube descartados · escena más cercana dentro de ±7 días',
    dias: 7,
    leyenda: [
      { color: '#0d61ad', label: 'Agua' },
      { color: '#176a29', label: 'Vegetación densa' },
      { color: '#8cad52', label: 'Cultivo / vegetación rala' },
      { color: '#b39e70', label: 'Suelo seco y urbano' },
      { color: '#bcc2cc', label: 'Nubes' },
    ],
  },
  {
    key: 's1',
    nombre: 'Sentinel-1',
    detalle: 'Radar · 10 m',
    uso: 'Atraviesa nubes y opera de noche, así que muestra el agua incluso en temporada de lluvias.',
    desde: '2014-10-03',
    base: '2015-11-14',
    nota: 'Radar: opera de noche y atraviesa nubes · escena dentro de ±12 días',
    dias: 12,
    leyenda: [
      { color: '#0e1413', label: 'Agua (retorno bajo)' },
      { color: '#5a6b52', label: 'Vegetación y suelo' },
      { color: '#d9e6d2', label: 'Superficies duras' },
    ],
  },
  {
    key: 'landsat',
    nombre: 'Landsat 8/9',
    detalle: 'Óptico · 30 m',
    uso: 'Color natural con archivo Landsat 8/9 desde 2013; la escena útil depende de cobertura, nubes y disponibilidad del producto.',
    desde: '2013-01-01',
    base: '2016-04-15',
    nota: 'Color natural · consulta dentro de ±20 días · Landsat 8/9 desde 2013; verificar producto y fecha de adquisición',
    dias: 20,
    leyenda: [
      { color: '#26445c', label: 'Agua: canales, lagunas y suelo encharcado' },
      { color: '#4a6b3c', label: 'Vegetación: chinampas sembradas y vegetación densa' },
      { color: '#b9a887', label: 'Suelo y urbano: tierra seca, calles y construcciones' },
      { color: '#dfe3e6', label: 'Nubes: se descartan al elegir la escena con menos nubes' },
    ],
  },
];

// Paleta de la imagen clasificada (coincide con el evalscript del servidor)
export const LEYENDA_MAPA = [
  { color: '#0d61ad', label: 'Agua' },
  { color: '#176a29', label: 'Vegetación densa' },
  { color: '#8cad52', label: 'Cultivo / vegetación rala' },
  { color: '#b39e70', label: 'Suelo seco y urbano' },
  { color: '#bcc2cc', label: 'Nubes' },
];

// Textos explicativos de cada comparación: qué se ve y cómo se lee
export const LECTURA_COMPARACION = {
  s2: [
    { titulo: 'Qué ves', texto: 'no es una foto: es un mapa clasificado. Cada píxel se pintó según lo que el satélite midió en el suelo.' },
    { titulo: 'Azul', texto: 'agua: canales, lagunas y suelo encharcado.' },
    { titulo: 'Verde', texto: 'vegetación. Verde oscuro es vegetación densa; verde claro es cultivo o vegetación rala.' },
    { titulo: 'Café y gris', texto: 'suelo seco, calles y construcciones; el gris claro son nubes y se descarta del cálculo.' },
    { titulo: 'Qué comparar', texto: 'un canal que antes era azul y hoy aparece verde o café es azolve o chinampa ganada al agua; si el azul crece, el agua está recuperando superficie.' },
  ],
  s1: [
    { titulo: 'Qué ves', texto: 'tampoco es una foto: es el eco de un pulso de radar. Funciona de noche y atraviesa las nubes.' },
    { titulo: 'Oscuro', texto: 'agua: la superficie lisa rebota el pulso lejos del satélite y casi no regresa señal.' },
    { titulo: 'Gris verdoso', texto: 'vegetación y suelo húmedo: el pulso se dispersa entre hojas y tallos.' },
    { titulo: 'Claro', texto: 'superficies duras: casas, calles, techos metálicos y bordes de chinampa.' },
    { titulo: 'Para qué sirve', texto: 'es la única capa que sigue funcionando en temporada de lluvias, cuando la vista óptica está tapada por nubes.' },
  ],
  landsat: [
    { titulo: 'Qué ves', texto: 'una foto de color natural, como la vería el ojo humano desde 705 km de altura.' },
    { titulo: 'Resolución de 30 m', texto: 'cada píxel cubre 30 × 30 metros: se distingue un canal o una chinampa, nunca un ajolote.' },
    { titulo: 'Azul, verde y beige', texto: 'azul es agua y suelo encharcado, verde son chinampas sembradas y vegetación, beige es suelo seco y zona urbana.' },
    { titulo: 'Qué comparar', texto: 'un canal que se cerró y hoy es tierra, una chinampa abandonada (verde que se vuelve beige) o la mancha urbana que avanza.' },
    { titulo: 'Archivo desde 2013', texto: 'Landsat 8/9 permite consultar productos desde 2013; la imagen de cada fecha debe comprobarse en el catálogo y no todos los años garantizan una escena útil.' },
  ],
};