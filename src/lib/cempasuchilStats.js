// ═══════════════════════════════════════════════════════════════
// DATOS ESTADÍSTICOS PARA GRÁFICAS DE VELAS (CANDLESTICK)
// Cempasúchil: Biopiratería y Soberanía Genética
// ═══════════════════════════════════════════════════════════════

// Precios semanales de maceta de cempasúchil en Xochimilco
// Datos modelados a partir de reportes periodísticos y precios de referencia
// Formato: { semana, open, high, low, close, volumen }
export const PRECIOS_CANDLESTICK = [
  { semana: 'Sem 36', open: 11, high: 12, low: 10, close: 11, volumen: 45000 },
  { semana: 'Sem 37', open: 11, high: 13, low: 10, close: 12, volumen: 52000 },
  { semana: 'Sem 38', open: 12, high: 14, low: 11, close: 13, volumen: 68000 },
  { semana: 'Sem 39', open: 13, high: 15, low: 12, close: 14, volumen: 85000 },
  { semana: 'Sem 40', open: 14, high: 16, low: 13, close: 15, volumen: 120000 },
  { semana: 'Sem 41', open: 15, high: 18, low: 14, close: 17, volumen: 180000 },
  { semana: 'Sem 42', open: 17, high: 20, low: 16, close: 19, volumen: 220000 },
  { semana: 'Sem 43', open: 19, high: 25, low: 18, close: 22, volumen: 310000 },
  { semana: 'Sem 44', open: 22, high: 30, low: 20, close: 26, volumen: 420000 },
  { semana: 'Sem 45', open: 26, high: 32, low: 24, close: 28, volumen: 480000 },
  { semana: 'Sem 46', open: 28, high: 35, low: 25, close: 30, volumen: 520000 },
  { semana: 'Sem 47', open: 30, high: 38, low: 27, close: 33, volumen: 580000 },
  { semana: 'Sem 48', open: 33, high: 40, low: 30, close: 35, volumen: 610000 },
  { semana: 'Sem 49', open: 35, high: 42, low: 30, close: 32, volumen: 450000 },
  { semana: 'Sem 50', open: 32, high: 36, low: 25, close: 27, volumen: 280000 },
  { semana: 'Sem 51', open: 27, high: 30, low: 20, close: 22, volumen: 150000 },
];

// Producción de cempasúchil por año (macetas, miles)
export const PRODUCCION_ANUAL_CANDLESTICK = [
  { semana: '2020', open: 3200, high: 3500, low: 2900, close: 3100, volumen: 3100 },
  { semana: '2021', open: 3800, high: 4200, low: 3500, close: 3900, volumen: 3900 },
  { semana: '2022', open: 4500, high: 5100, low: 4200, close: 4800, volumen: 4800 },
  { semana: '2023', open: 5200, high: 6800, low: 4900, close: 6200, volumen: 6200 },
  { semana: '2024', open: 6200, high: 7800, low: 5800, close: 7200, volumen: 7200 },
  { semana: '2025', open: 7200, high: 9100, low: 6800, close: 8500, volumen: 8500 },
  { semana: '2026', open: 8500, high: 10200, low: 7900, close: 9924, volumen: 9924 },
];

// Costos de insumos por etapa del ciclo (MXN por 1000 macetas)
export const COSTOS_INSUMOS_CANDLESTICK = [
  { semana: 'Germinación', open: 1800, high: 2200, low: 1500, close: 2000, volumen: 2000 },
  { semana: 'Vegetativo', open: 3200, high: 4100, low: 2800, close: 3500, volumen: 3500 },
  { semana: 'Inducción', open: 2800, high: 3500, low: 2400, close: 3000, volumen: 3000 },
  { semana: 'Floración', open: 4500, high: 5800, low: 3900, close: 5200, volumen: 5200 },
  { semana: 'Plagas', open: 1500, high: 2800, low: 1200, close: 2000, volumen: 2000 },
  { semana: 'Cosecha', open: 800, high: 1200, low: 600, close: 900, volumen: 900 },
];

// Tabla estadística: producción por delegación
export const PRODUCCION_DELEGACION = [
  { delegacion: 'Xochimilco', productores: 412, macetasEstimadas: '6,800,000', porcentaje: '68.5%', hectareas: '1,820' },
  { delegacion: 'Tláhuac', productores: 98, macetasEstimadas: '1,500,000', porcentaje: '15.1%', hectareas: '420' },
  { delegacion: 'Milpa Alta', productores: 52, macetasEstimadas: '850,000', porcentaje: '8.6%', hectareas: '280' },
  { delegacion: 'Tlalpan', productores: 22, macetasEstimadas: '400,000', porcentaje: '4.0%', hectareas: '95' },
  { delegacion: 'Coyoacán', productores: 9, macetasEstimadas: '180,000', porcentaje: '1.8%', hectareas: '42' },
  { delegacion: 'Iztapalapa', productores: 4, macetasEstimadas: '120,000', porcentaje: '1.2%', hectareas: '28' },
  { delegacion: 'Otras', productores: 3, macetasEstimadas: '74,300', porcentaje: '0.8%', hectareas: '15' },
];

// Tabla estadística: residuos de plaguicidas detectados
export const RESIDUOS_PLAGUICIDAS = [
  { compuesto: 'Clorpirifos', tipo: 'Organofosforado', concCanal: '0.8 µg/L', concSedimento: '2.1 µg/kg', efectoAjolote: 'Mortalidad larvaria', referencia: 'R23' },
  { compuesto: 'Malatión', tipo: 'Organofosforado', concCanal: '0.5 µg/L', concSedimento: '1.8 µg/kg', efectoAjolote: 'Adelanto eclosión', referencia: 'R26' },
  { compuesto: 'Diclorvós', tipo: 'Organofosforado', concCanal: '0.3 µg/L', concSedimento: '0.9 µg/kg', efectoAjolote: 'Alteraciones morfológicas', referencia: 'R26' },
  { compuesto: 'Endosulfán', tipo: 'Organoclorado', concCanal: '0.12 µg/L', concSedimento: '0.45 µg/kg', efectoAjolote: 'Toxicidad crónica', referencia: 'R24' },
  { compuesto: 'DDT (total)', tipo: 'Organoclorado', concCanal: '0.08 µg/L', concSedimento: '3.2 µg/kg', efectoAjolote: 'Disruptor endocrino', referencia: 'R24' },
  { compuesto: 'Imidacloprid', tipo: 'Neonicotinoide', concCanal: '0.01 µg/L', concSedimento: 'ND', efectoAjolote: 'Toxicidad invertebrados', referencia: 'R31' },
];

// Tabla estadística: volumen de semillas importadas vs locales
export const SEMILLAS_MERCADO = [
  { tipo: 'Híbrido F1 importado', proveedores: '8-12', volumenEstimado: '65%', precioPromedio: '$1,200 MXN/mil', dependencia: 'Alta' },
  { tipo: 'Variedad local criolla', proveedores: '50+', volumenEstimado: '20%', precioPromedio: '$350 MXN/mil', dependencia: 'Baja' },
  { tipo: 'Mejorada nacional', proveedores: '5-8', volumenEstimado: '10%', precioPromedio: '$680 MXN/mil', dependencia: 'Media' },
  { tipo: 'Intercambio comunitario', proveedores: 'N/D', volumenEstimado: '5%', precioPromedio: 'Gratuito', dependencia: 'Nula' },
];

// Imágenes del reportaje
export const CEMPASUCHIL_IMAGES = {
  ventaMercado: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/19c8d2c98_ventademercaodoenxochimiloc.jpg',
  produccionViveros: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/7086e11a9_produccionviverossanluisxochimiloc.jpg',
  riegoFertilizacion: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/8fe3f2fae_riegoyfertilizaciondelcempasuchl.jpg',
  fumigacionSinEquipo: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/f732504b5_fumiganelcempasuchilsinequipodeproteccion.jpg',
  entregaKits: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/0ad936823_entregadekitsagricolasparacempa.jpg',
  jonMondry: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/8371157c1_Jonmondry.jpg',
  cempaChinampas: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/33577232d_cempaenlaschinampasflordemuertos.jpg',
  davidAlice: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/d7662d368_davidbrupeyalicevonk.jpg',
  sakataCompany: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/2a80c8490_sakatacompany.jpg',
  panamericanSeeds: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/927407cde_panamericanseeds.jpg',
  heroQuienSeRobo: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/da34d2cd1_Quinserobnuestrocempaschil_.png',
  companiasReportaje: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/480cb997d_Lascompaasdelcempaschil.png',
  biopirateriaLogos: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/daadc9032_Cempaschilbajoescrutinioeditorial.png',
  pezMuerto2026: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/fbccd93d3_pescadomuerto2026.JPG',
  ajoloteMuerto: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/5ee9610a9_MURTEDELAJOLOTE.jpg',
};

// Galería de imágenes con descripciones
export const GALERIA_IMAGENES = [
  { src: CEMPASUCHIL_IMAGES.ventaMercado, titulo: 'Venta de mercado en Xochimilco', desc: 'Comercialización de macetas de cempasúchil durante temporada de Día de Muertos.' },
  { src: CEMPASUCHIL_IMAGES.produccionViveros, titulo: 'Producción en viveros de San Luis', desc: 'Interior de invernadero con miles de macetas dispuestas en hileras simétricas.' },
  { src: CEMPASUCHIL_IMAGES.riegoFertilizacion, titulo: 'Riego y fertilización', desc: 'Aplicación manual de soluciones nutritivas mediante mangueras de riego.' },
  { src: CEMPASUCHIL_IMAGES.fumigacionSinEquipo, titulo: 'Fumigación sin equipo de protección', desc: 'Aplicación de productos fitosanitarios sin EPI adecuado, riesgo de exposición.' },
  { src: CEMPASUCHIL_IMAGES.entregaKits, titulo: 'Entrega de kits agrícolas', desc: 'Distribución de paquetes fitosanitarios gubernamentales en zonas productoras.' },
  { src: CEMPASUCHIL_IMAGES.cempaChinampas, titulo: 'Cempasúchil en las chinampas', desc: 'Cultivo tradicional en suelo chinampero, floreciendo para Día de Muertos.' },
  { src: CEMPASUCHIL_IMAGES.jonMondry, titulo: 'John Mondry', desc: 'Pionero de los híbridos F1 y la esterilidad masculina en Tagetes.' },
  { src: CEMPASUCHIL_IMAGES.davidAlice, titulo: 'David Burpee y Alice Vonk', desc: 'Impulsores del mejoramiento ornamental del cempasúchil blanco.' },
  { src: CEMPASUCHIL_IMAGES.sakataCompany, titulo: 'Sakata Seed Corporation', desc: 'Variedad comercial de Tagetes erecta para flor de corte.' },
  { src: CEMPASUCHIL_IMAGES.panamericanSeeds, titulo: 'PanAmerican Seed', desc: 'Cultivar compacto de maceta, serie híbrida F1.' },
  { src: CEMPASUCHIL_IMAGES.heroQuienSeRobo, titulo: '¿Quién se robó nuestro cempasúchil?', desc: 'Portada editorial de la investigación sobre biopiratería y soberanía genética.' },
  { src: CEMPASUCHIL_IMAGES.companiasReportaje, titulo: 'Las compañías del reportaje', desc: 'Empresas que comercializaron y patentaron variedades de cempasúchil mexicano.' },
  { src: CEMPASUCHIL_IMAGES.biopirateriaLogos, titulo: 'Cempasúchil bajo escrutinio editorial', desc: 'Biopiratería: ¿para quién es el beneficio real del cempasúchil mexicano?' },
  { src: CEMPASUCHIL_IMAGES.pezMuerto2026, titulo: 'Pez muerto en canal de Xochimilco, 2026', desc: 'Tilapia (especie invasora) flotando sin vida en agua turbia del humedal. Evidencia del deterioro de la calidad del agua que sostiene al ajolote.' },
  { src: CEMPASUCHIL_IMAGES.ajoloteMuerto, titulo: 'Ajolote muerto con residuos plásticos', desc: 'Ejemplar de ajolote sin vida flotando junto a botella de plástico y basura. Documentación del impacto de la contaminación sobre la especie endémica.' },
];