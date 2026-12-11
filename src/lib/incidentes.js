export const INCIDENT_TYPES = [
  { value: 'drenaje', label: 'Drenaje', emoji: '🚽', color: '#6b7280' },
  { value: 'contaminacion_agua', label: 'Contaminación del agua', emoji: '☣️', color: '#dc2626' },
  { value: 'basura', label: 'Basura', emoji: '🗑️', color: '#92400e' },
  { value: 'ruido', label: 'Ruido', emoji: '🔊', color: '#d97706' },
  { value: 'lanchas_motor', label: 'Lanchas de motor', emoji: '⛵', color: '#0891b2' },
  { value: 'violencia', label: 'Violencia', emoji: '⚡', color: '#7c3aed' },
  { value: 'tala', label: 'Tala', emoji: '🪚', color: '#065f46' },
  { value: 'invasion_suelo', label: 'Invasión de suelo', emoji: '🏚️', color: '#b45309' },
  { value: 'incendio', label: 'Incendio', emoji: '🔥', color: '#ea580c' },
  { value: 'descarga_quimica', label: 'Descarga química', emoji: '🧪', color: '#be123c' },
  { value: 'pesca_ilegal', label: 'Pesca ilegal', emoji: '🎣', color: '#0e7490' },
  { value: 'maltrato_animal', label: 'Maltrato animal', emoji: '🐾', color: '#9f1239' },
  { value: 'noticia_relevante', label: 'Noticia relevante', emoji: '📰', color: '#1d4ed8' },
  { value: 'reportaje', label: 'Reportaje', emoji: '📝', color: '#1e3a8a' },
  { value: 'reportaje_grafico', label: 'Reportaje gráfico', emoji: '📸', color: '#0f766e' },
  { value: 'otra', label: 'Otra incidencia', emoji: '📋', color: '#374151' },
];

export function getTypeInfo(value) {
  return INCIDENT_TYPES.find((t) => t.value === value) || INCIDENT_TYPES[INCIDENT_TYPES.length - 1];
}

export const SEVERITY = {
  critical: { label: 'Crítico', color: '#dc2626', chip: 'bg-red-100 text-red-800' },
  high: { label: 'Alto', color: '#f97316', chip: 'bg-orange-100 text-orange-800' },
  moderate: { label: 'Moderado', color: '#fbbf24', chip: 'bg-amber-100 text-amber-800' },
  low: { label: 'Bajo', color: '#84cc16', chip: 'bg-lime-100 text-lime-800' },
};

export function getSeverity(value) {
  return SEVERITY[value] || SEVERITY.moderate;
}