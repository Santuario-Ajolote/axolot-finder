// El Kizamán, el Perro del Agua — columna de opinión semanal de La Voz del Humedal

export const KIZAMAN_IMAGE =
  'https://media.base44.com/images/public/6a0001949163ade945a0c48b/13399925b_generated_image.png';

export const KIZAMAN_LOGO =
  'https://base44.app/api/apps/6a0001949163ade945a0c48b/files/mp/public/6a0001949163ade945a0c48b/6cbcb0e03_kizaman-logo.png';

export const KIZAMAN_AUTOR = 'El Kizamán, el Perro del Agua';

export const KIZAMAN_FIRMA = 'Por El Kizamán, el Perro del Agua, guardián de Xólotl';

export const KIZAMAN_CAPTION =
  'Grabado prehispánico del perro de agua, guardián de Xólotl. Ilustración generada para esta columna.';

export const kizamanImage = (columna) => columna?.image_url || KIZAMAN_IMAGE;

export const kizamanParrafos = (columna) =>
  (columna?.body || '')
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);