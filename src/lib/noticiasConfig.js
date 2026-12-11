const IMG = (id) => `https://media.base44.com/images/public/6a0001949163ade945a0c48b/${id}`;

// Fotografía editorial generada para el portal de noticias
export const NOTICIAS_IMAGES = {
  hero: IMG('ee749fdc1_generated_image.png'),
  redaccion: IMG('98b470aae_generated_image.png'),
  ajolotes: IMG('b95811d46_generated_image.png'),
  contaminacion: IMG('cb934435d_generated_image.png'),
  chinampas: IMG('1ec11b41e_generated_image.png'),
  crisis_hidrica: IMG('a4be6d81b_generated_image.png'),
  drenajes: IMG('3857a6f9d_generated_image.png'),
  extincion: IMG('4385bd7f6_generated_image.png'),
  restauracion: IMG('76d3c8ed1_generated_image.png'),
  santuario_ajolote: IMG('a3764afba_generated_image.png'),
  otro: IMG('98b470aae_generated_image.png'),
};

export const TEMA_CONFIG = {
  ajolotes: { label: 'Ajolotes', bar: 'bg-emerald-500', chip: 'bg-emerald-100 text-emerald-800', image: NOTICIAS_IMAGES.ajolotes },
  contaminacion: { label: 'Contaminación', bar: 'bg-red-500', chip: 'bg-red-100 text-red-800', image: NOTICIAS_IMAGES.contaminacion },
  drenajes: { label: 'Drenajes', bar: 'bg-orange-500', chip: 'bg-orange-100 text-orange-800', image: NOTICIAS_IMAGES.drenajes },
  crisis_hidrica: { label: 'Crisis hídrica', bar: 'bg-blue-500', chip: 'bg-blue-100 text-blue-800', image: NOTICIAS_IMAGES.crisis_hidrica },
  chinampas: { label: 'Chinampas', bar: 'bg-lime-600', chip: 'bg-lime-100 text-lime-800', image: NOTICIAS_IMAGES.chinampas },
  restauracion: { label: 'Restauración', bar: 'bg-teal-500', chip: 'bg-teal-100 text-teal-800', image: NOTICIAS_IMAGES.restauracion },
  extincion: { label: 'Extinción', bar: 'bg-rose-500', chip: 'bg-rose-100 text-rose-800', image: NOTICIAS_IMAGES.extincion },
  santuario_ajolote: { label: 'Santuario Ajolote', bar: 'bg-primary', chip: 'bg-primary/10 text-primary', image: NOTICIAS_IMAGES.santuario_ajolote },
  otro: { label: 'General', bar: 'bg-slate-400', chip: 'bg-slate-100 text-slate-700', image: NOTICIAS_IMAGES.otro },
};

export const TEMA_OPTIONS = Object.entries(TEMA_CONFIG).map(([value, cfg]) => ({ value, label: cfg.label }));

export function parseMeta(doc) {
  try { return JSON.parse(doc.admin_notes || '{}'); } catch { return {}; }
}

export function getTema(doc) {
  const tema = parseMeta(doc).tema || 'otro';
  return TEMA_CONFIG[tema] ? tema : 'otro';
}

// Foto de la nota: la subida por la redacción o la foto editorial del tema
export function getNoticiaImage(doc) {
  return doc.file_urls?.[0] || TEMA_CONFIG[getTema(doc)].image;
}

export function formatFecha(value) {
  if (!value) return '';
  const date = new Date(value.length <= 10 ? `${value}T12:00:00` : value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString('es-MX', { day: '2-digit', month: 'long', year: 'numeric' });
}

// Fecha larga a partir de "YYYY-MM-DD" — usada en las cabeceras de la hemeroteca
export function formatDiaLargo(value) {
  if (!value) return '';
  const date = new Date(`${value}T12:00:00`);
  if (Number.isNaN(date.getTime())) return value;
  const texto = date.toLocaleDateString('es-MX', {
    weekday: 'long', day: '2-digit', month: 'long', year: 'numeric',
  });
  return texto.charAt(0).toUpperCase() + texto.slice(1);
}

export function esReciente(doc, horas = 24) {
  const ref = new Date(doc.created_date || doc.year || 0).getTime();
  return Date.now() - ref <= horas * 60 * 60 * 1000;
}