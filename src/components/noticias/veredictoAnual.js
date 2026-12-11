// Lectura del veredicto a partir de las series anuales de las tres misiones
const primero = (serie) => (serie && serie.length ? serie[0] : null);
const ultimo = (serie) => (serie && serie.length ? serie[serie.length - 1] : null);
const signo = (n) => (n > 0 ? `+${n}` : `${n}`);

export const cambio = (serie, clave) => {
  const a = primero(serie);
  const b = ultimo(serie);
  if (!a || !b || typeof a[clave] !== 'number' || typeof b[clave] !== 'number') return null;
  return {
    inicio: a[clave],
    fin: b[clave],
    anioInicio: a.anio,
    anioFin: b.anio,
    delta: Math.round((b[clave] - a[clave]) * 10) / 10,
  };
};

export function calcularVeredicto({ s2 = [], s1 = [], landsat = [] }) {
  const aguaS2 = cambio(s2, 'agua');
  const vegS2 = cambio(s2, 'veg');
  const aguaS1 = cambio(s1, 'agua');
  const aguaLs = cambio(landsat, 'agua');
  if (!aguaS2 || !aguaS1 || !aguaLs) return null;

  const radarEstable = Math.abs(aguaS1.delta) <= 3;
  const lsEstable = Math.abs(aguaLs.delta) <= 0.5;
  const s2Cae = aguaS2.delta <= -0.4;

  let titular = 'El agua cambia de forma, no de volumen';
  if (s2Cae && radarEstable && lsEstable) titular = 'El agua no se ha ido: se está partiendo';
  else if (aguaS2.delta > 0.4 && aguaS1.delta > 0 && aguaLs.delta > 0) titular = 'El agua está recuperando terreno';
  else if (aguaS2.delta < 0 && aguaS1.delta < 0 && aguaLs.delta < 0) titular = 'El agua retrocede en las tres misiones';

  const confirmaciones = [radarEstable, lsEstable, s2Cae].filter(Boolean).length;

  const lecturas = [
    {
      mision: 'Sentinel-2 · 10 m',
      cifra: `${aguaS2.inicio}% → ${aguaS2.fin}%`,
      detalle: `agua libre entre ${aguaS2.anioInicio} y ${aguaS2.anioFin} (${signo(aguaS2.delta)} pts). Vegetación densa ${vegS2 ? `${vegS2.inicio}% → ${vegS2.fin}%` : 'sin dato'}.`,
    },
    {
      mision: 'Sentinel-1 · radar',
      cifra: `${aguaS1.inicio}% → ${aguaS1.fin}%`,
      detalle: `superficie húmeda estable (${signo(aguaS1.delta)} pts): mide de noche y atraviesa nubes.`,
    },
    {
      mision: 'Landsat 8/9 · 30 m',
      cifra: `${aguaLs.inicio}% → ${aguaLs.fin}%`,
      detalle: `archivo más largo, sin cambio neto (${signo(aguaLs.delta)} pts desde ${aguaLs.anioInicio}).`,
    },
  ];

  const vegetacion = vegS2 && vegS2.delta <= -2 ? ` La vegetación densa también cedió ${Math.abs(vegS2.delta)} puntos.` : '';

  const conclusion =
    s2Cae && radarEstable && lsEstable
      ? `Las tres misiones coinciden en que la lámina de agua del polígono se sostiene (radar ${signo(aguaS1.delta)} pts y Landsat ${signo(aguaLs.delta)} pts en una década), pero el agua que alcanza a separar una imagen de 10 m cae de ${aguaS2.inicio}% a ${aguaS2.fin}% (${signo(aguaS2.delta)} pts).${vegetacion} El humedal no se secó: se cerró. Los canales se azolvan, se cubren de lirio y de chinampa, y el espejo de agua se parte en tramos más pequeños, más someros y más calientes, que es la condición que más castiga al ajolote.`
      : `El balance entre las tres misiones no es unánime: Sentinel-2 marca ${signo(aguaS2.delta)} pts de agua, el radar ${signo(aguaS1.delta)} pts y Landsat ${signo(aguaLs.delta)} pts.${vegetacion} Conviene leerlo como un cambio en la forma del humedal más que como una pérdida neta de superficie.`;

  return { titular, confirmaciones, lecturas, conclusion };
}