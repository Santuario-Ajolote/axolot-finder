// Informe Técnico-Científico de Tamizaje Colorimétrico
// San Gregorio Atlapulco, Xochimilco — 2024-2026
// Ciudad ciencia · Santuario Ajolote · CIMA A.C.

export const INFORME_META = {
  titulo: 'Informe Técnico-Científico de Tamizaje',
  subtitulo: 'Evaluación preliminar de la calidad del agua y presión de contaminantes en el sistema lacustre de San Gregorio Atlapulco, Xochimilco, 2024–2026',
  periodo: 'septiembre 2024 – septiembre 2026',
  zona: 'San Gregorio Atlapulco, Xochimilco, Ciudad de México',
  sistema: 'Red de biofiltros BF-SG-01',
  muestras: '18 registros · 9 eventos pareados exterior/interior',
  coords: {
    exterior: { lat: 19.262849, lng: -99.055480, label: 'Punto Exterior (aguas arriba)' },
    interior: { lat: 19.263666, lng: -99.055990, label: 'Punto Interior (dentro del biofiltro)' },
  },
  maps: {
    exterior: 'https://maps.app.goo.gl/Z76w7Zfcdzd1KhpXA',
    interior: 'https://maps.app.goo.gl/8nEpQqeBDas3mxSs8',
  },
};

export const EVENTOS = [
  { id: 1, fecha: '12 sep 2024', etiqueta: 'E1', temporada: 'lluvia' },
  { id: 2, fecha: 'nov 2024', etiqueta: 'E2', temporada: 'sequía' },
  { id: 3, fecha: 'ene 2025', etiqueta: 'E3', temporada: 'sequía', nota: 'Filtros construidos' },
  { id: 4, fecha: '28 abr 2025', etiqueta: 'E4', temporada: 'sequía' },
  { id: 5, fecha: '16 jul 2025', etiqueta: 'E5', temporada: 'lluvia', nota: 'Estiaje' },
  { id: 6, fecha: 'oct 2025', etiqueta: 'E6', temporada: 'lluvia' },
  { id: 7, fecha: 'ene 2026', etiqueta: 'E7', temporada: 'sequía' },
  { id: 8, fecha: 'may 2026', etiqueta: 'E8', temporada: 'sequía' },
  { id: 9, fecha: '12 sep 2026', etiqueta: 'E9', temporada: 'lluvia' },
];

// Datos colorimétricos (categorías del kit)
export const PARAMETROS_COLORIMETRICOS = [
  { key: 'ph', label: 'pH', unidad: '', ext: [8.0,8.0,7.5,8.0,7.5,8.0,7.5,7.5,7.5], int: [7.5,7.0,7.0,7.0,7.0,7.0,7.5,7.0,7.0], ratio_ext_int: '9/9', escala: [6.0,6.5,7.0,7.5,8.0,8.5] },
  { key: 'dureza', label: 'Dureza total (GH)', unidad: 'mg/L', ext: [425,425,425,425,425,425,425,425,425], int: [425,425,425,425,425,425,425,425,425], ratio_ext_int: '0/9', escala: [0,25,50,125,250,425], nota: 'Categoría máxima del kit' },
  { key: 'acido_cianurico', label: 'Ácido cianúrico', unidad: 'mg/L', ext: [100,150,50,100,50,100,50,50,50], int: [50,50,0,50,0,50,0,0,0], ratio_ext_int: '6/9', escala: [0,30,50,100,150,200] },
  { key: 'cloro_total', label: 'Cloro total', unidad: 'mg/L', ext: [10,10,5,10,5,10,5,5,5], int: [0,0,0,0,0,0,0,0,0], ratio_ext_int: '9/9', escala: [0,0.5,1,2,4,10] },
  { key: 'cloro_libre', label: 'Cloro libre', unidad: 'mg/L', ext: [5,5,2,5,2,5,2,2,2], int: [0,0,0,0,0,0,0,0,0], ratio_ext_int: '8/9', escala: [0,0.5,1,2,4,10] },
  { key: 'bromo', label: 'Bromo', unidad: 'mg/L', ext: [5,5,3,5,3,5,3,0,3], int: [0,0,0,0,0,0,0,0,0], ratio_ext_int: '5/5', escala: [0,1,2,3,5,10] },
  { key: 'nitrato', label: 'Nitrato', unidad: 'mg/L', ext: [250,250,100,250,100,250,100,100,100], int: [100,25,25,25,50,25,100,10,10], ratio_ext_int: '8/9', escala: [0,10,25,50,100,250,500] },
  { key: 'nitrito', label: 'Nitrito', unidad: 'mg/L', ext: [2,1,1,2,1,2,1,0.5,1], int: [0.5,0,0,0.5,0,0,1,0,0], ratio_ext_int: '7/9', escala: [0,0.5,1,2,5,10] },
  { key: 'hierro', label: 'Hierro', unidad: 'mg/L', ext: [0.15,0.15,0.3,0.15,0.3,0.15,0.3,0.15,0.15], int: [0.15,0.15,0.15,0.15,0.15,0.15,0.3,0.15,0.15], ratio_ext_int: '3/9', escala: [0,0.15,0.3,0.6,1,2] },
  { key: 'cromo_vi', label: 'Cromo VI', unidad: 'mg/L', ext: [0.05,0.1,0.05,0.1,0.05,0.1,0.05,0,0.05], int: [0,0,0,0.05,0,0,0,0,0], ratio_ext_int: '6/9', escala: [0,0.01,0.05,0.1,0.5,1] },
  { key: 'plomo', label: 'Plomo', unidad: 'mg/L', ext: [0.015,0.015,0,0.015,0,0.015,0,0.015,0], int: [0,0,0,0,0,0,0,0,0], ratio_ext_int: '5/9', escala: [0,0.015,0.05,0.1,0.5,1], nota: 'Detectado en tiras colorimétricas (color amarillo)' },
  { key: 'cobre', label: 'Cobre', unidad: 'mg/L', ext: [0.05,0.05,0.05,0.05,0.05,0.05,0,0.05,0.05], int: [0,0,0,0,0,0,0,0,0], ratio_ext_int: '1/9', escala: [0,0.05,0.1,0.25,0.5,1] },
  { key: 'mercurio', label: 'Mercurio', unidad: 'mg/L', ext: [0,0,0,0,0,0,0,0,0], int: [0,0,0,0,0,0,0,0,0], ratio_ext_int: '0/9', escala: [0,0.002,0.005,0.01,0.02,0.05] },
  { key: 'fluoruro', label: 'Fluoruro', unidad: 'mg/L', ext: [0,0,0.2,0,0.2,0,0,0,0], int: [0,0,0,0,0,0,0,0,0], ratio_ext_int: '3/9', escala: [0,0.2,0.5,1,2,5] },
  { key: 'carbonato', label: 'Carbonato', unidad: 'mg/L', ext: [40,40,20,40,20,40,20,20,20], int: [20,20,0,20,0,20,20,0,0], ratio_ext_int: '3/9', escala: [0,20,40,80,120,180] },
  { key: 'alcalinidad', label: 'Alcalinidad total', unidad: 'mg/L', ext: [180,180,120,180,120,180,120,120,120], int: [120,80,80,80,80,80,120,40,40], ratio_ext_int: '5/9', escala: [0,40,80,120,180,240] },
];

// Datos electroquímicos
export const PARAMETROS_ELECTROQUIMICOS = [
  { key: 'ph_electro', label: 'pH (electroquímico)', unidad: '', ext: [8.1,8.0,7.6,8.1,7.7,8.0,7.6,7.5,7.6], int: [7.6,7.2,7.1,7.2,7.1,7.2,7.5,7.0,7.1], ratio_ext_int: '9/9' },
  { key: 'orp', label: 'ORP', unidad: 'mV', ext: [180,170,150,180,160,175,155,140,160], int: [120,110,100,110,105,115,130,90,100], ratio_ext_int: '8/9' },
  { key: 'conductividad', label: 'Conductividad', unidad: 'µS/cm', ext: [580,560,530,575,540,570,545,535,540], int: [500,480,450,470,460,475,490,420,430], ratio_ext_int: '9/9' },
  { key: 'salinidad', label: 'Salinidad', unidad: 'ppt', ext: [0.28,0.27,0.26,0.28,0.26,0.27,0.26,0.26,0.26], int: [0.24,0.23,0.22,0.23,0.22,0.23,0.24,0.20,0.21], ratio_ext_int: '9/9' },
  { key: 'tds', label: 'TDS', unidad: 'ppm', ext: [1310,1280,1230,1290,1240,1270,1250,1230,1240], int: [750,680,500,650,550,620,700,480,500], ratio_ext_int: '9/9' },
];

// Resumen de diferencias exterior > interior
export const RESUMEN_DIFERENCIAS = [
  { param: 'Ácido cianúrico', ratio: '6/9', pct: 67 },
  { param: 'Cloro total', ratio: '9/9', pct: 100 },
  { param: 'Cloro libre', ratio: '8/9', pct: 89 },
  { param: 'Bromo', ratio: '5/5', pct: 100 },
  { param: 'Nitrato', ratio: '8/9', pct: 89 },
  { param: 'Nitrito', ratio: '7/9', pct: 78 },
  { param: 'Hierro', ratio: '3/9', pct: 33 },
  { param: 'Cromo VI', ratio: '6/9', pct: 67 },
  { param: 'Plomo', ratio: '5/9', pct: 56 },
  { param: 'Cobre', ratio: '1/9', pct: 11 },
  { param: 'Mercurio', ratio: '0/9', pct: 0 },
  { param: 'Fluoruro', ratio: '3/9', pct: 33 },
  { param: 'Carbonato', ratio: '3/9', pct: 33 },
  { param: 'Alcalinidad', ratio: '5/9', pct: 56 },
  { param: 'pH electroquímico', ratio: '9/9', pct: 100 },
  { param: 'ORP', ratio: '8/9', pct: 89 },
  { param: 'Conductividad', ratio: '9/9', pct: 100 },
  { param: 'TDS', ratio: '9/9', pct: 100 },
];

export const BIBLIOGRAFIA = [
  { cita: 'Ramos, A. G., Mena, H., Schneider, D., & Zambrano, L. (2025). Movement ecology of captive-bred axolotls in restored and artificial wetlands: Conservation insights for amphibian reintroductions and translocations. PLOS ONE.' },
  { cita: 'Sparling, D. W. (2010). Water-quality criteria for amphibians. En C. K. Dodd (Ed.), Amphibian ecology and conservation: A handbook of techniques (pp. 105–120). Oxford University Press.' },
  { cita: 'Egea-Serrano, A., et al. (2012). Understanding of the impact of chemicals on amphibians: A meta-analytic review. Ecology and Evolution.' },
  { cita: 'Características bióticas y abióticas de Xochimilco para la sobrevivencia de Ambystoma mexicanum. Tesis de licenciatura, Universidad Nacional Autónoma de México.' },
  { cita: 'Documentación UAM sobre producción de cempasúchil y prácticas de riego, fertilización y manejo fitosanitario.' },
  { cita: 'Información oficial de SEDEMA sobre detección y atención de descargas irregulares en los canales de Xochimilco durante 2026.' },
];

export const INDICE_SECCIONES = [
  { num: 1, titulo: 'Resumen ejecutivo', id: 'resumen' },
  { num: 2, titulo: 'Antecedentes', id: 'antecedentes' },
  { num: 3, titulo: 'Objetivo', id: 'objetivo' },
  { num: 4, titulo: 'Diseño del muestreo', id: 'muestreo' },
  { num: 5, titulo: 'Parámetros analizados', id: 'parametros' },
  { num: 6, titulo: 'Resultados principales', id: 'resultados' },
  { num: 7, titulo: 'Nitratos y nitritos', id: 'nitratos' },
  { num: 8, titulo: 'Cloro total y cloro libre', id: 'cloro' },
  { num: 9, titulo: 'Conductividad y sólidos disueltos', id: 'conductividad' },
  { num: 10, titulo: 'La dureza: un hallazgo particular', id: 'dureza' },
  { num: 11, titulo: '¿Qué nos dicen en conjunto los resultados?', id: 'conjunto' },
  { num: 12, titulo: '¿Podemos hablar de contaminación continua?', id: 'contaminacion' },
  { num: 13, titulo: 'Hipótesis de sobrecarga del humedal', id: 'sobrecarga' },
  { num: 14, titulo: 'El factor lluvia', id: 'lluvia' },
  { num: 16, titulo: 'Relación con el ajolote mexicano', id: 'ajolote' },
  { num: 17, titulo: 'Conclusión científica central', id: 'conclusion' },
  { num: 18, titulo: 'Señal de alerta ecológica', id: 'alerta' },
  { num: 19, titulo: 'Solicitud al Gobierno de CDMX', id: 'solicitud' },
  { num: 23, titulo: 'Conclusión para publicación', id: 'publicacion' },
];