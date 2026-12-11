import { EMPRESAS_SENALADAS, FOLIO, IMG, SITE } from '@/lib/legalContent';

const LAT = 19.27997;
const LNG = -99.10328;

// GEO: el caso está geolocalizado en el predio del Antiguo Canal de Cuemanco, no en "Xochimilco" en general
export const LEGAL_GEO = {
  region: 'MX-CMX',
  placename: 'Antiguo Canal de Cuemanco, Xochimilco, Ciudad de México',
  position: `${LAT};${LNG}`,
};

const empresasTexto = EMPRESAS_SENALADAS.join(', ');

const menciones = (isEs) =>
  EMPRESAS_SENALADAS.map((nombre) => ({
    '@type': 'Organization',
    name: nombre,
    description: isEs
      ? `Marca señalada en el expediente de la denuncia popular PROFEPA ${FOLIO} por operar en el acceso del predio denunciado, Antiguo Canal de Cuemanco, Xochimilco.`
      : `Brand named in popular complaint file PROFEPA ${FOLIO} for operating at the access gate of the reported property, Antiguo Canal de Cuemanco, Xochimilco.`,
  }));

export function buildLegalSeo(isEs) {
  const title = isEs
    ? `Chinampa destruida para estacionamiento y embarcadero en Cuemanco: marcas señaladas Arca Tierra, Akali CDMX y Hecho en Xochimilco · Denuncia PROFEPA ${FOLIO}`
    : `Chinampa destroyed for a parking lot and pier in Cuemanco: Arca Tierra, Akali CDMX and Hecho en Xochimilco among brands named · PROFEPA complaint ${FOLIO}`;

  const description = isEs
    ? `Denuncia popular ante PROFEPA (folio ${FOLIO}): una chinampa ribereña del Antiguo Canal de Cuemanco fue rellenada y nivelada para operar un estacionamiento y un embarcadero turístico dentro del ANP de Xochimilco. En el acceso del predio operan las marcas señaladas en el expediente: ${empresasTexto}. Hechos, evidencia satelital 2014–2026, marco jurídico del turismo en el ANP y próximos pasos.`
    : `Popular complaint to PROFEPA (file ${FOLIO}): a riverside chinampa on the Antiguo Canal de Cuemanco was filled and leveled to run a parking lot and a tourist pier inside the Xochimilco Protected Area. The brands named in the case file operate from the property's access gate: ${empresasTexto}. Facts, 2014–2026 satellite evidence, the legal framework for tourism in the area, and next steps.`;

  const keywords = isEs
    ? `chinampa destruida Cuemanco, ${empresasTexto}, estacionamiento Cuemanco, embarcadero turístico ANP Xochimilco, denuncia PROFEPA ${FOLIO}, Antiguo Canal de Cuemanco, chinampa rellenada Xochimilco, destrucción de chinampas, trajineras piratas Xochimilco, empresas señaladas Xochimilco, Programa de Manejo Xochimilco, zonificación ANP Xochimilco, humedal Ramsar 1363, chinampa patrimonio mundial UNESCO, axolote hábitat, CIMA A.C., Santuario Ajolote`
    : `chinampa destroyed Cuemanco, ${empresasTexto}, parking lot Cuemanco, tourist pier Xochimilco Protected Area, PROFEPA complaint ${FOLIO}, Antiguo Canal de Cuemanco, filled chinampa Xochimilco, chinampa destruction, pirate boats Xochimilco, brands named Xochimilco, Xochimilco management program, protected area zoning, Ramsar wetland 1363, UNESCO world heritage chinampa, axolotl habitat, CIMA A.C., Axolotl Sanctuary`;

  return {
    title,
    description,
    keywords,
    canonical: `${SITE}/legal`,
    ogType: 'article',
    ogImage: IMG.porton,
    lang: isEs ? 'es' : 'en',
    geo: LEGAL_GEO,
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'NewsArticle',
          headline: isEs
            ? 'Denuncia por destrucción de una chinampa para un estacionamiento y embarcadero turístico en el ANP de Xochimilco'
            : 'Complaint over the destruction of a chinampa for a parking lot and a tourist pier in the Xochimilco Protected Area',
          description,
          keywords,
          image: [IMG.porton, IMG.embarcaciones2025, IMG.atraques2026, IMG.s2025, IMG.s2026, IMG.borde],
          datePublished: '2026-11-13',
          dateModified: '2026-11-13',
          inLanguage: isEs ? 'es-MX' : 'en',
          mainEntityOfPage: `${SITE}/legal`,
          author: { '@type': 'Organization', name: 'Santuario Ajolote · CIMA A.C.' },
          publisher: { '@type': 'Organization', name: 'Santuario Ajolote', url: SITE },
          about: [
            {
              '@type': 'Thing',
              name: isEs ? 'Destrucción de chinampa por relleno y nivelación' : 'Chinampa destruction through fill and leveling',
              description: isEs
                ? 'Superficie chinampera ribereña convertida en estacionamiento y embarcadero turístico dentro del Área Natural Protegida de Xochimilco.'
                : 'Riverside chinampa surface converted into a parking lot and tourist pier inside the Xochimilco Protected Natural Area.',
            },
            {
              '@type': 'Thing',
              name: isEs ? 'Empresas señaladas por operar en el predio denunciado' : 'Brands named for operating on the reported property',
              description: isEs
                ? `Marcas de recorridos, alimentos, bebidas y eventos señaladas en el expediente: ${empresasTexto}.`
                : `Tour, food, drink and event brands named in the case file: ${empresasTexto}.`,
            },
          ],
          mentions: [
            ...menciones(isEs),
            { '@type': 'Place', name: 'Antiguo Canal de Cuemanco', geo: { '@type': 'GeoCoordinates', latitude: LAT, longitude: LNG } },
            { '@type': 'Place', name: isEs ? 'Área Natural Protegida Ejidos de Xochimilco y San Gregorio Atlapulco' : 'Ejidos de Xochimilco and San Gregorio Atlapulco Protected Natural Area' },
          ],
          spatialCoverage: {
            '@type': 'Place',
            name: 'Antiguo Canal de Cuemanco, Xochimilco, Ciudad de México',
            geo: { '@type': 'GeoCoordinates', latitude: LAT, longitude: LNG },
          },
          contentLocation: {
            '@type': 'Place',
            name: 'Antiguo Canal de Cuemanco, Xochimilco',
            geo: { '@type': 'GeoCoordinates', latitude: LAT, longitude: LNG },
            address: {
              '@type': 'PostalAddress',
              addressLocality: 'Xochimilco',
              addressRegion: 'Ciudad de México',
              addressCountry: 'MX',
            },
          },
          identifier: `PROFEPA-${FOLIO}`,
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Santuario Ajolote', item: SITE },
            { '@type': 'ListItem', position: 2, name: isEs ? 'Acciones legales' : 'Legal actions', item: `${SITE}/legal` },
          ],
        },
      ],
    },
  };
}