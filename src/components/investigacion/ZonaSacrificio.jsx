import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronDown, ChevronRight, ExternalLink, Scale, BookOpen, AlertTriangle, Leaf, FileText, Send, Globe } from 'lucide-react';

// ─── IMAGE GALLERY ───────────────────────────────────────────────────────────
const GALLERY = [
  { src: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/a4cad9675_manuelramosxocihmiloc12.JPG', caption: 'Canal de Xochimilco · Fotografía histórica Manuel Ramos' },
  { src: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/39aa04ab9_PRIMERFOTOAEREA.JPG', caption: 'Primera fotografía aérea de Xochimilco' },
  { src: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/9923f01c1_cuemanco.JPG', caption: 'Canal de Cuemanco, Xochimilco' },
  { src: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/9eb3e3a3f_ciudaddemexicoenglobotrazodecanaleshastaxochimilco.JPG', caption: 'Ciudad de México en globo · Traza de canales hasta Xochimilco' },
  { src: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/c36df2421_QnVzAIkcCschPFVad5oXFSzBYQwv91xCw2DO6ATqUcI1gataSgkqhBt7dRWCDsAwBsqpHhgQ9BIlaGil7JHEvSomR35ppZYbGcLS59BoFUxEKyGK1-zcbWiSbDwpGlG8u5--8j7t9DPnepLYiJIm8gy7gWvzXXOYGAYr_OEH1v9ES1mam3amoxITbFL6kZYd.jpg', caption: 'Canal de Xochimilco 1928' },
  { src: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/3712a2cdd_69201ff43caff.jpeg', caption: 'Archivo Histórico y Hemeroteca de Xochimilco · Primera fotografía aérea del centro' },
  { src: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/0a6a04e29_clarabrugada1.JPG', caption: 'Alcaldes de Morena liberan ajolotes en Xochimilco — La contradicción simbólica' },
  { src: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/3b68c5505_arcatierra2.JPG', caption: 'Arca Tierra: restaurante en embarcación motorizada en Xochimilco' },
  { src: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/8040370c1_arcatierra2.JPG', caption: 'Turismo extractivo en los canales de Xochimilco' },
];

const MAPS = [
  { src: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/2aa37e12b_acentamientosirregualres2.JPG', caption: 'Fig. 61 — Asentamientos humanos regulares en la zona de estudio' },
  { src: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/8d85508b0_acentamientosirregulares.JPG', caption: 'Fig. 60 — Estructura urbano-rural de la poligonal de estudio' },
  { src: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/1bd8656c8_oxigenodelhumedal.JPG', caption: 'Porcentaje de Oxígeno en los canales del humedal' },
  { src: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/a19983b66_redesderenagedelhumedal.JPG', caption: 'Fig. 7 — Red de drenaje de las delegaciones Xochimilco y Tláhuac' },
  { src: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/0d515f786_comparacionhistoriadellagoorginalahoy.JPG', caption: 'Fig. 6 — Comparación del sistema lacustre original y el actual' },
  { src: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/1724367dd_alimentacionplantastratadorasdeagua.JPG', caption: 'Fig. 1 — Infraestructura de agua tratada en Xochimilco y Tláhuac (SACMEX)' },
];

// ─── VIDEOS DE EVIDENCIA ─────────────────────────────────────────────────────
const VIDEOS = [
  { src: 'https://media.base44.com/videos/public/6a0001949163ade945a0c48b/77bb7013a_Xochimilcolanzaungritodeauxilioporaguasnegrasyhedor_NoticiasconFranciscoZea.mp4', title: 'Xochimilco lanza un grito de auxilio por aguas negras y hedor', tag: '📺 Noticias Francisco Zea', color: 'red' },
  { src: 'https://media.base44.com/videos/public/6a0001949163ade945a0c48b/38629b739_SesecancanalesdeXochimilcoenfrentanunacrisisporlareduccindeagua_DPCNachoLozano.mp4', title: 'Canales de Xochimilco en crisis por reducción de agua', tag: '📺 DPC · Nacho Lozano', color: 'red' },
  { src: 'https://media.base44.com/videos/public/6a0001949163ade945a0c48b/1a59911fd_Perdidadelhbitatdelajoloteporurbanizacinhrizontal.mp4', title: 'Pérdida del hábitat del ajolote por urbanización horizontal', tag: '🎬 Evidencia territorial', color: 'amber' },
  { src: 'https://media.base44.com/videos/public/6a0001949163ade945a0c48b/fc34b7925_caltongochinamapas.mp4', title: 'Caltongo — Chinampas en deterioro', tag: '📍 Registro de campo', color: 'amber' },
  { src: 'https://media.base44.com/videos/public/6a0001949163ade945a0c48b/aedb15518_WhatsAppVideo2023-07-19at70314PM.mp4', title: 'Descarga ilegal en canal · Julio 2023', tag: '⚠️ Denuncia ciudadana', color: 'red' },
  { src: 'https://media.base44.com/videos/public/6a0001949163ade945a0c48b/9317d23f4_WhatsAppVideo2023-06-13at70059PM1.mp4', title: 'Contaminación canal Xochimilco · Junio 2023', tag: '⚠️ Denuncia ciudadana', color: 'red' },
  { src: 'https://media.base44.com/videos/public/6a0001949163ade945a0c48b/1fea86960_Mayo16.mp4', title: 'Estado de los canales · Mayo 2024', tag: '📍 Registro de campo', color: 'amber' },
  { src: 'https://media.base44.com/videos/public/6a0001949163ade945a0c48b/3a27fe7e7_ssstikio_1703137206731.mp4', title: 'Turismo motorizado en zona de conservación', tag: '🚤 Turismo extractivo', color: 'orange' },
];

// ─── COMPARISON TABLE DATA ────────────────────────────────────────────────────
const TABLE_ROWS = [
  { indicator: 'Recepción de aguas contaminadas', endho: 'Muy alta', xochi: 'Alta', endhoColor: 'bg-red-200 text-red-900', xochiColor: 'bg-orange-200 text-orange-900' },
  { indicator: 'Pérdida de biodiversidad', endho: 'Alta', xochi: 'Muy alta', endhoColor: 'bg-orange-200 text-orange-900', xochiColor: 'bg-red-200 text-red-900' },
  { indicator: 'Comunidades indígenas afectadas', endho: 'Sí', xochi: 'Sí', endhoColor: 'bg-red-100 text-red-800', xochiColor: 'bg-red-100 text-red-800' },
  { indicator: 'Dependencia de decisiones externas', endho: 'Alta', xochi: 'Alta', endhoColor: 'bg-orange-100 text-orange-800', xochiColor: 'bg-orange-100 text-orange-800' },
  { indicator: 'Beneficio económico local', endho: 'Bajo', xochi: 'Bajo', endhoColor: 'bg-gray-100 text-gray-700', xochiColor: 'bg-gray-100 text-gray-700' },
  { indicator: 'Beneficio para la metrópoli', endho: 'Muy alto', xochi: 'Muy alto', endhoColor: 'bg-green-100 text-green-800', xochiColor: 'bg-green-100 text-green-800' },
  { indicator: 'Degradación acumulativa', endho: 'Sí', xochi: 'Sí', endhoColor: 'bg-red-100 text-red-800', xochiColor: 'bg-red-100 text-red-800' },
  { indicator: 'Patrimonio biocultural amenazado', endho: 'Moderado', xochi: 'Extremo', endhoColor: 'bg-yellow-100 text-yellow-800', xochiColor: 'bg-red-200 text-red-900' },
];

// ─── 7 CRITERIA ──────────────────────────────────────────────────────────────
const CRITERIA = [
  {
    n: '1', title: 'Concentración espacial del daño',
    body: 'Los canales de Xochimilco acumulan simultáneamente múltiples formas de contaminación: descargas de aguas residuales de zonas urbanas adyacentes, escurrimientos agrícolas con pesticidas y fertilizantes, residuos sólidos del turismo masivo, aceites e hidrocarburos de embarcaciones motorizadas y sedimentos que reducen la profundidad de los canales. Estudios de SACMEX y la UNAM han medido niveles de oxígeno disuelto por debajo del mínimo vital para el ajolote en más del 60% de los canales monitoreados. La Delegación Xochimilco recibe contaminación generada en otras 12 alcaldías de la CDMX sin recibir compensación proporcional por los daños.'
  },
  {
    n: '2', title: 'Beneficio externo',
    body: 'El humedal de Xochimilco provee servicios ecosistémicos valuados en miles de millones de pesos anuales a la Ciudad de México: regulación hídrica, recarga de acuíferos, captura de carbono, amortiguamiento de inundaciones y producción de alimentos. Sin embargo, los ingresos fiscales generados por el turismo (estimado en más de 500 millones de pesos anuales) no regresan al territorio en inversión ambiental proporcional. La extracción histórica de agua para abastecer a la metrópoli —documentada desde el Porfiriato— es el ejemplo más claro: Xochimilco proveyó agua potable a la capital durante décadas mientras su propio sistema lacustre colapsaba.'
  },
  {
    n: '3', title: 'Existencia de poblaciones vulnerables',
    body: 'Los pueblos originarios de Xochimilco constituyen comunidades con estructuras políticas, culturales y económicas propias que han sido progresivamente erosionadas. San Gregorio Atlapulco, Santa Cruz Acalpixca, San Luis Tlaxialtemalco, Santiago Tulyehualco, San Andrés Mixquic y San Francisco Tlalnepantla concentran comunidades chinamperas cuya actividad agrícola ancestral ya no es económicamente viable debido al deterioro del agua y la presión inmobiliaria. El desplazamiento no siempre es físico: es fundamentalmente económico y cultural. Los hijos de chinamperos se convierten en empleados del turismo, choferes de trajinera o trabajadores de construcción.'
  },
  {
    n: '4', title: 'Externalización de costos',
    body: 'Los costos del deterioro de Xochimilco son pagados en múltiples formas por sus habitantes: pérdida de fuentes de ingreso agrícola, enfermedades relacionadas con el contacto con agua contaminada, depreciación del valor productivo de las chinampas, costos de tratamiento médico por exposición crónica a aguas residuales y pérdida de patrimonio cultural intangible. Ninguno de estos costos aparece en los balances económicos del turismo ni en las cuentas nacionales. La contaminación generada por la ciudad se externaliza hacia el humedal sin compensación. Este es el mecanismo central de toda zona de sacrificio: privatizar ganancias y socializar pérdidas.'
  },
  {
    n: '5', title: 'Invisibilización política',
    body: 'A pesar de que la crisis ambiental de Xochimilco está documentada desde los años 1980 en estudios académicos, informes de gobierno y diagnósticos de organismos internacionales, la respuesta institucional ha sido sistemáticamente insuficiente. Los planes de manejo del Área Natural Protegida han sido incumplidos reiteradamente. Las inspecciones de descargas ilegales son esporádicas y las sanciones, raras. El modelo turístico actual —trajineras, eventos masivos, restaurantes flotantes— genera impactos ambientales acumulativos que rara vez son sometidos a evaluación de impacto ambiental seria. La "ajolotización" cosmética del gobierno capitalino es el ejemplo más reciente de esta invisibilización: se celebra el símbolo mientras se ignora la crisis real.'
  },
  {
    n: '6', title: 'Imposibilidad de contener los daños',
    body: 'La trayectoria de deterioro de Xochimilco muestra una curva de colapso acumulativo que ninguna intervención puntual ha logrado revertir. En 1998: 6,000 ajolotes por km². En 2004: menos de 1,000. En 2014: 36 ejemplares. Los estudios del Laboratorio de Restauración Ecológica de la UNAM (2024-2025) sugieren que la población actual podría ser aún menor. La tilapia y la carpa —especies invasoras introducidas en los años 1970— ya están completamente establecidas y no pueden ser erradicadas con los recursos disponibles. El hundimiento del suelo, causado por la sobreextracción de agua subterránea, es irreversible a escala humana. El daño no es un evento: es un proceso estructural en curso.'
  },
  {
    n: '7', title: 'Relación colonial o extractiva',
    body: 'La relación entre la Ciudad de México y Xochimilco tiene una estructura históricamente colonial que persiste hasta hoy. Durante el periodo prehispánico, Xochimilco fue incorporado al sistema tributario de México-Tenochtitlan. Durante el Virreinato, sus recursos agrícolas e hídricos fueron apropiados por la economía colonial. Durante el Porfiriato, sus manantiales fueron canalizados hacia la ciudad. Durante el siglo XX, su suelo fue utilizado como receptor de agua residual tratada de baja calidad. En el siglo XXI, su imagen y biodiversidad son explotadas turística y simbólicamente. En cada periodo histórico, Xochimilco aporta y recibe menos. Esta asimetría estructural es la definición precisa de una relación extractiva.'
  },
];

// ─── LEGAL BASES ─────────────────────────────────────────────────────────────
const LEGAL = [
  {
    title: 'Art. 4° Constitucional — Derecho Humano al Medio Ambiente Sano',
    body: 'Reforma publicada en el DOF el 8 de febrero de 2012. Establece que toda persona tiene derecho a un medio ambiente sano para su desarrollo y bienestar, y que el daño y deterioro ambiental generará responsabilidad para quien lo provoque. La Suprema Corte de Justicia de la Nación ha interpretado este derecho en su doble dimensión: individual (protección de la salud y calidad de vida) y colectiva (protección de ecosistemas completos, incluso sin daño humano inmediato). Esto significa que la desaparición de especies, la degradación de humedales y la pérdida de biodiversidad pueden constituir afectaciones jurídicas por sí mismas, independientemente de si existe un daño humano identificable. Para Xochimilco, esto implica que el declive documentado del ajolote y la contaminación crónica de los canales podrían constituir una vulneración continuada de este derecho humano.'
  },
  {
    title: 'LGEEPA — Ley General del Equilibrio Ecológico y la Protección al Ambiente',
    body: 'La LGEEPA es el ordenamiento federal de mayor jerarquía en materia ambiental. Establece la obligación del Estado de conservar ecosistemas acuáticos, humedales, especies nativas, biodiversidad y servicios ecosistémicos. Contiene instrumentos clave como la Evaluación de Impacto Ambiental (EIA), la Auditoría Ambiental, el Sistema Nacional de Áreas Naturales Protegidas y la Denuncia Popular Ambiental. En el caso de Xochimilco, es relevante que la ley establece el principio de impacto acumulativo: no basta evaluar cada proyecto por separado, sino considerar el efecto conjunto de múltiples intervenciones sobre el ecosistema. La suma de trajineras motorizadas, restaurantes flotantes, eventos masivos, campos deportivos y urbanización irregular puede constituir un impacto acumulativo ilegal aunque cada elemento individual parezca menor.'
  },
  {
    title: 'Ley Ambiental de la Ciudad de México (2024)',
    body: 'La nueva Ley Ambiental de la CDMX representa uno de los marcos jurídicos más avanzados de América Latina. Incorpora el reconocimiento explícito de los derechos de la naturaleza, lo que significa que los ecosistemas —incluido el humedal de Xochimilco— dejan de ser considerados únicamente recursos y pasan a ser sujetos colectivos de protección jurídica. Reconoce el derecho de los pueblos originarios a la consulta previa, libre e informada sobre decisiones que afecten su territorio. Fortalece los mecanismos de justicia ambiental y establece un Sistema de Responsabilidad Ambiental. Para Xochimilco, esta ley significa que cualquier proyecto turístico, comercial o de infraestructura en la zona podría ser impugnado si no cumple con estándares de protección del ecosistema y consulta comunitaria.'
  },
  {
    title: 'Ley de Responsabilidad Ambiental de la Ciudad de México',
    body: 'Esta ley introduce en el ámbito local el concepto de responsabilidad objetiva por daño ambiental: quien daña el ambiente está obligado a repararlo, independientemente de si actuó con dolo o culpa. Establece mecanismos de reparación integral que incluyen restauración ecológica (volver el ecosistema a su estado previo), compensación (cuando la restauración no es posible) e indemnización a comunidades afectadas. Crea juzgados ambientales especializados con capacidad de ordenar medidas cautelares inmediatas. El concepto de "daño ambiental biocultural" —daño simultáneo a biodiversidad, patrimonio cultural e identidad comunitaria— es especialmente relevante para Xochimilco, donde la degradación ecológica destruye también prácticas chinamperas, lenguas y memoria histórica.'
  },
  {
    title: 'Convención Ramsar — Humedal de Importancia Internacional',
    body: 'Xochimilco fue designado Sitio Ramsar en 2004 (Sitio No. 1363). La Convención Ramsar es un tratado internacional que obliga a México a mantener las características ecológicas del humedal, desarrollar planes de manejo participativos y reportar periódicamente el estado de conservación del sitio ante la Secretaría de la Convención. La "condición desfavorable" del sitio, documentada en múltiples evaluaciones, podría activar el mecanismo de "Registro de Montreux" — una lista de humedales Ramsar bajo amenaza grave que genera presión diplomática internacional sobre el Estado parte. Adicionalmente, Xochimilco forma parte de la Zona Patrimonio Mundial de la UNESCO (1987), lo que añade obligaciones de protección bajo la Convención del Patrimonio Mundial y activa el escrutinio del Comité del Patrimonio Mundial.'
  },
  {
    title: 'Responsabilidad por Omisión — El debate jurídico central',
    body: 'Uno de los debates más relevantes del derecho ambiental contemporáneo aplica directamente a Xochimilco: la responsabilidad no recae únicamente sobre quien contamina activamente, sino también sobre quien permite, tolera o autoriza actividades incompatibles con la conservación. Esto incluye: funcionarios que autorizan eventos masivos sin evaluación de impacto ambiental adecuada; autoridades que no realizan inspecciones ante denuncias de descargas ilegales; dependencias que incumplen planes de manejo del Área Natural Protegida; y órganos de gobierno que diseñan políticas turísticas incompatibles con la capacidad ecológica del humedal. La literatura jurídica internacional sobre "responsabilidad estructural del Estado" sostiene que cuando el deterioro ambiental es conocido, persistente y afecta derechos colectivos, la inacción institucional puede constituir una violación autónoma del derecho a un medio ambiente sano.'
  },
];

// ─── REFERENCES ──────────────────────────────────────────────────────────────
const REFS = [
  'Juskus, R. (2023). Sacrifice Zones: A Genealogy and Analysis of an Environmental Justice Concept. Environmental Humanities, 15(1), 3–24.',
  'Lerner, S. (2010). Sacrifice Zones: The Front Lines of Toxic Chemical Exposure in the United States.',
  'Bullard, R. (1990). Dumping in Dixie: Race, Class and Environmental Quality.',
  'Nixon, R. (2011). Slow Violence and the Environmentalism of the Poor.',
  'Klein, N. (2014). This Changes Everything: Capitalism vs. The Climate.',
  'Svampa, M. (2019). Las fronteras del neoextractivismo en América Latina.',
  'Observatorio de Zonas de Sacrificio en México (2024). Definición y tipología de zonas de sacrificio: climática, verde y metabólica. Proyecto colectivo impulsado por Conexiones Climáticas con el apoyo de la Fundación Heinrich Böll en México. https://www.zonasdesacrificio.mx',
  'Millan, M. (activista e investigadora Mapuche). Concepto de terricidio como forma de ecocidio, etnocidio y genocidio a través de la degradación de toda forma de vida.',
];

// ─── SUB-COMPONENTS ──────────────────────────────────────────────────────────

function ImageModal({ img, onClose }) {
  return (
    <AnimatePresence>
      {img && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/90 p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.85, opacity: 0 }}
            className="relative max-w-4xl w-full"
            onClick={e => e.stopPropagation()}
          >
            <button onClick={onClose} className="absolute -top-10 right-0 text-white/70 hover:text-white flex items-center gap-1 text-sm">
              <X className="w-5 h-5" /> Cerrar
            </button>
            <img src={img.src} alt={img.caption} className="w-full rounded-xl shadow-2xl max-h-[80vh] object-contain" />
            <p className="mt-3 text-white/70 text-sm text-center italic">{img.caption}</p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Accordion({ title, children, defaultOpen = false, accent = 'amber' }) {
  const [open, setOpen] = useState(defaultOpen);
  const accentMap = {
    amber: 'border-amber-500 text-amber-700 bg-amber-50',
    red: 'border-red-500 text-red-700 bg-red-50',
    indigo: 'border-indigo-500 text-indigo-700 bg-indigo-50',
    emerald: 'border-emerald-500 text-emerald-700 bg-emerald-50',
  };
  return (
    <div className={`border-l-4 ${accentMap[accent]} rounded-r-xl mb-3 overflow-hidden`}>
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-5 py-4 font-bold text-sm text-left"
      >
        {title}
        {open ? <ChevronDown className="w-4 h-4 flex-shrink-0" /> : <ChevronRight className="w-4 h-4 flex-shrink-0" />}
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: 'auto' }}
            exit={{ height: 0 }}
            className="overflow-hidden"
          >
            <div className="px-5 pb-5 text-sm leading-relaxed text-gray-700">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function DenunciaModal({ type, onClose }) {
  const [copied, setCopied] = useState(false);
  const semarnatText = `ASUNTO: Denuncia ciudadana por posible daño ambiental continuado en el Humedal de Xochimilco.

A la autoridad competente:

Quien suscribe, en ejercicio de mi derecho constitucional a un medio ambiente sano (Art. 4° CPEUM), comparezco para denunciar:

HECHOS
1. El Humedal de Xochimilco constituye un ecosistema de importancia ambiental, cultural y biológica reconocido como Sitio Ramsar y Patrimonio Mundial UNESCO.
2. Diversos estudios científicos han documentado durante décadas procesos de deterioro consistentes en: contaminación del agua, descargas de drenaje, pérdida de biodiversidad (especialmente del ajolote mexicano Ambystoma mexicanum), degradación de canales y chinampas, introducción de especies invasoras, urbanización irregular y presión turística incompatible con la capacidad ecológica del humedal.
3. Estas afectaciones representan una amenaza al ecosistema y a los derechos de los pueblos originarios que históricamente han habitado este territorio.

FUNDAMENTO
• Artículo 4° CPEUM
• Ley General del Equilibrio Ecológico y la Protección al Ambiente (LGEEPA)
• Ley Ambiental de la Ciudad de México (2024)
• Ley de Responsabilidad Ambiental de la Ciudad de México
• Principios de prevención y precaución ambiental
• Derechos de la naturaleza reconocidos en la CDMX

SOLICITO
PRIMERO: Se admita la presente denuncia ambiental.
SEGUNDO: Se realice una investigación integral sobre las fuentes de contaminación.
TERCERO: Se identifique a los responsables de acciones u omisiones que contribuyan al deterioro.
CUARTO: Se realice una evaluación pública del estado ecológico del humedal.
QUINTO: Se diseñe e implemente un programa de restauración ecológica con metas verificables.
SEXTO: Se garantice la participación efectiva de los pueblos originarios en toda decisión.
SÉPTIMO: Se me informe sobre las acciones realizadas derivadas de esta denuncia.

Nombre:
Domicilio:
Correo electrónico:
Teléfono:
Fecha:
Firma:`;

  const locatelText = `Exijo la investigación, restauración y protección integral del Humedal de Xochimilco ante el deterioro ambiental documentado durante décadas. Solicito que las autoridades competentes evalúen las fuentes de contaminación, determinen responsabilidades y establezcan medidas obligatorias de restauración ecológica, protección del ajolote, recuperación de chinampas y salvaguarda de los derechos bioculturales de los pueblos originarios. El derecho humano a un medio ambiente sano debe ser garantizado de manera efectiva en Xochimilco.

Nombre:
Firma:
Fecha:
Municipio o alcaldía:`;

  const text = type === 'semarnat' ? semarnatText : locatelText;
  const title = type === 'semarnat' ? 'Denuncia SEMARNAT / PAOT' : 'Denuncia Locatel / Sistema SUAC CDMX';
  const url = type === 'semarnat' ? 'https://www.profepa.gob.mx/innovaportal/v/9199/1/mx/12_que_puedes_denunciar.html' : 'https://311locatel.cdmx.gob.mx/';

  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/80 p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, y: 30 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 30 }}
        className="relative bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden flex flex-col"
        onClick={e => e.stopPropagation()}
      >
        <div className="bg-gradient-to-r from-slate-800 to-slate-700 px-6 py-4 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <Scale className="w-5 h-5 text-amber-400" />
              <span className="text-white font-bold text-sm">{title}</span>
            </div>
            <p className="text-slate-300 text-xs mt-1">Modelo de denuncia ciudadana</p>
          </div>
          <button onClick={onClose} className="text-white/60 hover:text-white"><X className="w-5 h-5" /></button>
        </div>
        <div className="flex-1 overflow-y-auto p-5">
          <pre className="text-xs text-gray-700 whitespace-pre-wrap font-sans leading-relaxed bg-gray-50 rounded-xl p-4 border border-gray-200">{text}</pre>
        </div>
        <div className="border-t border-gray-200 px-5 py-4 flex flex-col sm:flex-row gap-3">
          <button onClick={handleCopy} className="flex-1 bg-slate-800 hover:bg-slate-700 text-white text-sm font-bold py-2.5 rounded-xl transition">
            {copied ? '✓ Copiado' : '📋 Copiar texto'}
          </button>
          <a href={url} target="_blank" rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-400 text-black text-sm font-bold py-2.5 rounded-xl transition">
            <ExternalLink className="w-4 h-4" />
            {type === 'semarnat' ? 'Ir a SEMARNAT' : 'Ir a Locatel SUAC'}
          </a>
        </div>
      </motion.div>
    </motion.div>
  );
}

// ─── MAIN COMPONENT ───────────────────────────────────────────────────────────
export default function ZonaSacrificio() {
  const [selectedImg, setSelectedImg] = useState(null);
  const [denunciaType, setDenunciaType] = useState(null);
  const [activeCriteria, setActiveCriteria] = useState(null);

  return (
    <div className="bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white">
      <ImageModal img={selectedImg} onClose={() => setSelectedImg(null)} />
      <AnimatePresence>
        {denunciaType && <DenunciaModal type={denunciaType} onClose={() => setDenunciaType(null)} />}
      </AnimatePresence>

      {/* ── HERO ── */}
      <section className="relative overflow-hidden px-4 sm:px-6 lg:px-8 pt-14 pb-16 border-b-4 border-red-700/60">
        <div className="absolute inset-0">
          <img src="https://media.base44.com/images/public/6a0001949163ade945a0c48b/a4cad9675_manuelramosxocihmiloc12.JPG"
            alt="Canal histórico Xochimilco" className="w-full h-full object-cover opacity-15" />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/60 via-slate-950/70 to-slate-950" />
        </div>

        <div className="relative max-w-4xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="inline-flex items-center gap-2 bg-red-600/30 border border-red-500/50 rounded-full px-4 py-1.5 mb-6">
              <AlertTriangle className="w-4 h-4 text-red-400" />
              <span className="text-red-300 text-xs font-bold uppercase tracking-widest">Investigación Especial · Ecología de la Injusticia</span>
            </div>
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-black leading-tight mb-4">
              Xochimilco<br />
              <span className="text-red-500">Zona de Sacrificio</span>
            </h1>
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto mb-6">
              Un análisis histórico, ambiental, sociológico y etnopolítico desde la ecología de la injusticia
            </p>
            <div className="flex flex-wrap justify-center gap-2 mb-8">
              {['Justicia Ambiental','Pueblos Originarios','Zona de Sacrificio','Humedal Ramsar','Derecho Ambiental','Terricidio','Observatorio MX'].map(t => (
                <span key={t} className="bg-red-900/40 border border-red-700/50 text-red-300 text-xs px-3 py-1 rounded-full">{t}</span>
              ))}
            </div>
          </motion.div>

          {/* Abstract */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="bg-slate-800/60 border border-slate-700/50 rounded-2xl p-6 sm:p-8 text-left">
            <div className="flex items-center gap-2 mb-3">
              <BookOpen className="w-4 h-4 text-amber-400" />
              <span className="text-amber-400 text-xs font-bold uppercase tracking-wider">Resumen</span>
            </div>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              El concepto de <strong className="text-white">zona de sacrificio</strong> describe territorios donde los costos ambientales, sociales y culturales del desarrollo económico son concentrados sistemáticamente sobre determinadas poblaciones para beneficiar a otras regiones. Este artículo analiza si el humedal de Xochimilco puede caracterizarse como una zona de sacrificio bajo los criterios desarrollados por la literatura internacional de justicia ambiental.
            </p>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed mt-3">
              Se propone además una nueva categoría conceptual: <strong className="text-amber-300">zona de sacrificio cultural</strong>, para describir procesos de erosión deliberada de identidades, lenguas, conocimientos tradicionales y formas de vida indígenas. A partir de una comparación con la <strong className="text-white">Presa Endhó (Hidalgo)</strong>, se argumenta que Xochimilco constituye una forma particular de zona de sacrificio urbana donde convergen contaminación hídrica, extractivismo territorial, desplazamiento cultural y marginación histórica de pueblos originarios.
            </p>

            {/* Bloque Observatorio */}
            <div className="mt-6 bg-red-950/50 border border-red-700/40 rounded-2xl p-5 text-left">
              <div className="flex items-center gap-2 mb-3">
                <Globe className="w-4 h-4 text-red-400" />
                <span className="text-red-400 text-xs font-bold uppercase tracking-wider">Observatorio de Zonas de Sacrificio en México</span>
              </div>
              <p className="text-slate-300 text-sm leading-relaxed mb-3">
                El <strong className="text-red-300">Observatorio de Zonas de Sacrificio en México</strong> define estas zonas como lugares que han sido <em>sistemáticamente designados sacrificables</em> por políticas oficiales o no oficiales de gobierno, mostrando una clara y constante degradación socioecológica relacionada al modelo de desarrollo y progreso.
              </p>
              <p className="text-slate-300 text-sm leading-relaxed mb-3">
                Para el Observatorio, la degradación de estos territorios representa una forma de <strong className="text-red-300">terricidio</strong> — concepto propuesto por la activista e investigadora Mapuche <strong className="text-white">Moira Millan</strong> — que constituye simultáneamente una forma de ecocidio, etnocidio y genocidio a través de la degradación de toda forma de vida en nombre del progreso abstracto.
              </p>
              <div className="grid sm:grid-cols-3 gap-3 mt-4 mb-4">
                {[
                  { tipo: '🌡️ Climática', desc: 'Territorios sacrificados por catástrofes diferidas de la crisis climática.' },
                  { tipo: '🌿 Verde', desc: 'Afectados por extractivismo bajo el discurso del desarrollo sostenible.' },
                  { tipo: '🏭 Metabólica', desc: 'Próximas a infraestructuras contaminantes vinculadas a grandes centros de consumo.' },
                ].map(t => (
                  <div key={t.tipo} className="bg-red-900/30 border border-red-800/40 rounded-xl p-3">
                    <p className="text-red-300 font-bold text-xs mb-1">{t.tipo}</p>
                    <p className="text-slate-400 text-xs leading-relaxed">{t.desc}</p>
                  </div>
                ))}
              </div>
              <p className="text-slate-400 text-xs leading-relaxed mb-3">
                Xochimilco puede clasificarse como una <strong className="text-red-300">zona de sacrificio metabólica</strong>: concentra los desechos hídricos y ambientales de la metrópoli, de forma análoga al Valle del Mezquital y su relación histórica con la Ciudad de México.
              </p>
              <a href="https://www.zonasdesacrificio.mx/mapeo-participativo" target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-red-600/30 border border-red-500/50 hover:bg-red-600/50 text-red-200 text-xs font-bold px-4 py-2 rounded-xl transition">
                <ExternalLink className="w-3.5 h-3.5" /> Participa en el Mapeo Participativo de Zonas de Sacrificio en México
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── GALERÍA HISTÓRICA ── */}
      <section className="px-4 sm:px-6 lg:px-8 pb-14">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center gap-3 mb-6">
            <div className="h-px flex-1 bg-slate-700" />
            <span className="text-slate-400 text-xs font-bold uppercase tracking-widest">Archivo Visual Histórico</span>
            <div className="h-px flex-1 bg-slate-700" />
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {GALLERY.map((img, i) => (
              <motion.button key={i} whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}
                onClick={() => setSelectedImg(img)}
                className="relative aspect-[4/3] rounded-xl overflow-hidden group border border-slate-700/50">
                <img src={img.src} alt={img.caption} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-all" />
                <div className="absolute bottom-0 left-0 right-0 p-2 translate-y-full group-hover:translate-y-0 transition-transform">
                  <p className="text-white text-[10px] leading-tight">{img.caption}</p>
                </div>
              </motion.button>
            ))}
          </div>
          <p className="text-center text-slate-500 text-xs mt-3">Clic en las imágenes para ampliar</p>
        </div>
      </section>

      {/* ── 7 CRITERIOS ── */}
      <section className="px-4 sm:px-6 lg:px-8 pb-14">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center gap-3 mb-2">
            <span className="bg-amber-500 text-black text-xs font-black px-3 py-1 rounded-full">Marco Teórico</span>
          </div>
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white mb-2">7 Criterios de Juskus (2023)</h2>
          <p className="text-slate-400 text-sm mb-8">Una zona de sacrificio posee siete características fundamentales. Clic en cada criterio para ver su aplicación en Xochimilco.</p>

          <div className="grid sm:grid-cols-2 gap-3">
            {CRITERIA.map((c, i) => (
              <motion.button key={i} whileHover={{ scale: 1.01 }}
                onClick={() => setActiveCriteria(activeCriteria === i ? null : i)}
                className={`text-left p-5 rounded-xl border transition-all ${
                  activeCriteria === i
                    ? 'bg-amber-500/20 border-amber-500/50'
                    : 'bg-slate-800/50 border-slate-700/50 hover:border-amber-500/30'
                }`}>
                <div className="flex items-start gap-3">
                  <span className="w-7 h-7 rounded-full bg-amber-500 text-black text-xs font-black flex items-center justify-center flex-shrink-0 mt-0.5">{c.n}</span>
                  <div>
                    <p className="font-bold text-white text-sm">{c.title}</p>
                    <AnimatePresence>
                      {activeCriteria === i && (
                        <motion.p initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
                          className="text-slate-300 text-xs mt-2 leading-relaxed overflow-hidden">
                          {c.body}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* ── HISTORIA EXTRACTIVA ── */}
      <section className="px-4 sm:px-6 lg:px-8 pb-14">
        <div className="max-w-5xl mx-auto">
          <div className="bg-slate-800/40 border border-slate-700/40 rounded-2xl p-6 sm:p-8">
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white mb-6">Xochimilco como territorio extractivo</h2>
            <div className="space-y-2">
              <Accordion title="⚡ Periodo Prehispánico — La reciprocidad ecológica" defaultOpen accent="emerald">
                <p className="mb-3">Antes de la conquista española, Xochimilco era uno de los sistemas agrícolas más sofisticados del planeta. Las chinampas —campos de cultivo construidos sobre el lago mediante la acumulación de lodo y vegetación acuática— permitían producir <strong>maíz, amaranto, chile, flores, hortalizas y plantas medicinales</strong> de forma intensiva y sostenible durante todo el año.</p>
                <p className="mb-3">El sistema chinampero de Xochimilco abastecía de alimentos a gran parte del Valle de México, incluyendo a la gran metrópoli de México-Tenochtitlan. Los canales entre chinampas no eran únicamente vías de comunicación: funcionaban como un sistema hidráulico integrado que regulaba la temperatura del agua, controlaba plagas naturalmente y mantenía la biodiversidad acuática.</p>
                <p>En este periodo existía una relación de <strong>reciprocidad ecológica</strong> entre la sociedad y el humedal: el lago proveía recursos y la sociedad mantenía la infraestructura chinampera. El ajolote era parte fundamental de este ecosistema como depredador punta y regulador de la red trófica.</p>
              </Accordion>
              <Accordion title="🏛️ Periodo Virreinal — Extracción colonial (1521–1810)" accent="amber">
                <p className="mb-3">Tras la conquista española comienza el primer gran proceso de ruptura del sistema ecológico-social de Xochimilco. La Corona española impuso un sistema de tributación que exigía a las comunidades indígenas entregar productos agrícolas, trabajo forzado (<em>mita</em>) y recursos naturales. Las autoridades políticas tradicionales fueron desplazadas o subordinadas a estructuras coloniales.</p>
                <p className="mb-3">Las tierras comunales fueron progresivamente apropiadas mediante mecanismos legales e ilegales. La economía chinampera dejó de ser autónoma y se subordinó a las demandas del mercado colonial. Las técnicas agrícolas prehispánicas se mantuvieron porque eran productivamente superiores, pero el control de los excedentes pasó a manos externas.</p>
                <p>El humedal dejó de ser un territorio autónomo y se convirtió en una <strong>periferia productiva de la Ciudad de México</strong>. Esta subordinación territorial nunca fue revertida — se profundizó en cada periodo histórico posterior.</p>
              </Accordion>
              <Accordion title="🏭 Siglo XIX y Porfiriato — El extractivismo hídrico (1876–1911)" accent="amber">
                <p className="mb-3">Durante el Porfiriato, la modernización acelerada de la Ciudad de México transformó la relación con Xochimilco de extractivismo agrícola a <strong>extractivismo hídrico</strong>. La ciudad necesitaba agua potable para su creciente población urbana e industrial, y los manantiales de Xochimilco —de los más puros del Valle de México— fueron identificados como la solución.</p>
                <p className="mb-3">Entre 1908 y 1910, el ingeniero Manuel Marroquín y Rivera diseñó el sistema de captación y bombeo de los manantiales de Xochimilco hacia la ciudad. Se construyeron acueductos, estaciones de bombeo y obras de infraestructura que comenzaron a desviar el agua subterránea que alimentaba el lago. Esta extracción fue el inicio del colapso hidrológico del sistema lacustre.</p>
                <p>Por primera vez en su historia, el agua de Xochimilco era explotada sistemáticamente para beneficio de otra región. <strong>La lógica de zona de sacrificio estaba establecida.</strong></p>
              </Accordion>
              <Accordion title="🔻 Siglo XX — Hundimiento, urbanización y colapso (1900–2000)" accent="red">
                <p className="mb-3">A partir de la primera mitad del siglo XX se intensifica el bombeo de agua subterránea en todo el Valle de México, causando hundimiento diferencial del suelo. En algunas zonas de la Ciudad de México el hundimiento ha superado los 10 metros en un siglo. Xochimilco se hundió de forma no uniforme, alterando la hidrología del sistema de canales y reduciendo la conectividad entre cuerpos de agua.</p>
                <p className="mb-3">La expansión urbana de la posguerra (1940–1970) fue devastadora: decenas de miles de hectáreas de humedal fueron desecadas, rellenadas y urbanizadas. Los lagos de Texcoco, Chalco y Xochimilco —que en la época prehispánica formaban un sistema lacustre continuo de más de 1,500 km²— quedaron reducidos a fragmentos aislados.</p>
                <p className="mb-3">La introducción de carpas y tilapias en los años 1970 como iniciativa gubernamental de "acuicultura popular" fue un error ecológico de consecuencias devastadoras: estas especies invasoras depredaron los huevos y crías del ajolote y compitieron por los mismos recursos alimenticios.</p>
                <p>En 1987, la UNESCO declaró a Xochimilco Patrimonio de la Humanidad. La paradoja es brutal: mientras el mundo reconocía el valor del humedal, el Estado mexicano continuaba las políticas que lo destruían. <strong>La celebración simbólica coexistía con el sacrificio real.</strong></p>
              </Accordion>
              <Accordion title="🔴 Siglo XXI — La ajolotización simbólica y la crisis terminal (2000–presente)" accent="red">
                <p className="mb-3">En el siglo XXI, el deterioro de Xochimilco alcanza dimensiones críticas. La población de ajolotes silvestres colapsa de aproximadamente 1,000/km² en 2002 a 36/km² en 2014. Los estudios del Laboratorio de Restauración Ecológica de la UNAM (2024-2025) sugieren que la cifra actual podría ser aún menor.</p>
                <p className="mb-3">La paradoja contemporánea es la <strong>"ajolotización simbólica"</strong>: mientras el gobierno de la Ciudad de México convierte al ajolote en mascota mundialista, brand institucional y símbolo turístico omnipresente, la especie real continúa desapareciendo en los canales contaminados de Xochimilco. El billete de 50 pesos con la imagen de "Gorda" circula más que ningún ajolote silvestre.</p>
                <p>El turismo masivo de trajinera —estimado en más de 2 millones de visitantes anuales antes de la pandemia— genera presiones acumulativas sobre el ecosistema: ruido subacuático, hidrocarburos de motores fueraborda, compactación de márgenes, generación de residuos y alteración de la fauna. <strong>El territorio es explotado turísticamente mientras se prohíbe formalmente su deterioro.</strong></p>
              </Accordion>
            </div>
          </div>
        </div>
      </section>

      {/* ── MAPAS CIENTÍFICOS ── */}
      <section className="px-4 sm:px-6 lg:px-8 pb-14">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center gap-3 mb-6">
            <div className="h-px flex-1 bg-slate-700" />
            <span className="text-slate-400 text-xs font-bold uppercase tracking-widest">Cartografía & Evidencia Científica</span>
            <div className="h-px flex-1 bg-slate-700" />
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {MAPS.map((img, i) => (
              <motion.button key={i} whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}
                onClick={() => setSelectedImg(img)}
                className="relative aspect-[4/3] rounded-xl overflow-hidden group border border-slate-700/50">
                <img src={img.src} alt={img.caption} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/60 transition-all" />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-2">
                  <p className="text-white text-[10px] leading-tight italic">{img.caption}</p>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* ── TABLA COMPARATIVA ── */}
      <section className="px-4 sm:px-6 lg:px-8 pb-14">
        <div className="max-w-5xl mx-auto">
          <div className="bg-slate-800/40 border border-slate-700/40 rounded-2xl p-6 sm:p-8 overflow-hidden">
            <h2 className="font-heading text-2xl font-bold text-white mb-2">Indicadores comparativos</h2>
            <p className="text-slate-400 text-sm mb-6">La Presa Endhó (Hidalgo) como caso análogo · Dos zonas de sacrificio del Valle de México</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[500px] text-sm">
                <thead>
                  <tr className="border-b border-slate-700">
                    <th className="text-left py-3 px-3 text-slate-400 font-semibold">Indicador</th>
                    <th className="text-center py-3 px-3 text-blue-400 font-semibold">Presa Endhó</th>
                    <th className="text-center py-3 px-3 text-amber-400 font-semibold">Xochimilco</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  {TABLE_ROWS.map((r, i) => (
                    <tr key={i} className="hover:bg-slate-700/20 transition-colors">
                      <td className="py-3 px-3 text-slate-300 text-xs">{r.indicator}</td>
                      <td className="py-3 px-3 text-center">
                        <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-semibold ${r.endhoColor}`}>{r.endho}</span>
                      </td>
                      <td className="py-3 px-3 text-center">
                        <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-semibold ${r.xochiColor}`}>{r.xochi}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* ── ZONA DE SACRIFICIO CULTURAL ── */}
      <section className="px-4 sm:px-6 lg:px-8 pb-14">
        <div className="max-w-5xl mx-auto">
          <div className="relative overflow-hidden rounded-2xl">
            <img src="https://media.base44.com/images/public/6a0001949163ade945a0c48b/39aa04ab9_PRIMERFOTOAEREA.JPG"
              alt="Primera foto aérea" className="absolute inset-0 w-full h-full object-cover opacity-20" />
            <div className="relative bg-gradient-to-r from-indigo-950/90 to-slate-900/90 border border-indigo-700/40 p-6 sm:p-10 rounded-2xl">
              <span className="bg-indigo-500 text-white text-xs font-black px-3 py-1 rounded-full">Nueva Categoría Conceptual</span>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white mt-4 mb-4">
                Zona de Sacrificio <span className="text-indigo-400">Cultural</span>
              </h2>
              <div className="bg-indigo-900/50 border border-indigo-700/50 rounded-xl p-5 mb-5">
                <p className="text-indigo-100 text-sm leading-relaxed italic">
                  "Territorio donde procesos económicos, urbanos o institucionales generan la erosión sistemática de identidades, conocimientos y formas de vida tradicionales, transfiriendo los beneficios culturales y económicos hacia sectores externos mientras los costos son absorbidos por las comunidades locales."
                </p>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <p className="text-indigo-300 text-xs font-bold uppercase mb-2">Lo que desaparece</p>
                  <ul className="space-y-1">
                    {['Lenguas y dialectos locales','Conocimientos tradicionales','Técnicas agrícolas chinamperas','Memoria histórica colectiva','Prácticas rituales comunitarias','Formas de organización indígena'].map(i => (
                      <li key={i} className="text-slate-300 text-xs flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 flex-shrink-0" />{i}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="text-amber-300 text-xs font-bold uppercase mb-2">Ajolotización simbólica</p>
                  <p className="text-slate-300 text-xs leading-relaxed">
                    Proceso mediante el cual un organismo se transforma en símbolo cultural mientras su ecosistema real continúa deteriorándose.
                  </p>
                  <div className="mt-3 bg-amber-500/20 border border-amber-500/30 rounded-xl p-3">
                    <p className="text-amber-300 text-xs font-bold">La imagen prospera.</p>
                    <p className="text-slate-300 text-xs">El hábitat desaparece.</p>
                  </div>
                  <p className="text-slate-400 text-xs mt-3 leading-relaxed">
                    Se celebra a Xochimilco como patrimonio mundial mientras desaparecen los sujetos históricos que crearon ese patrimonio.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── DERECHO AMBIENTAL ── */}
      <section className="px-4 sm:px-6 lg:px-8 pb-14">
        <div className="max-w-5xl mx-auto">
          <div className="bg-slate-800/40 border border-slate-700/40 rounded-2xl p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-6">
              <Scale className="w-6 h-6 text-amber-400" />
              <div>
                <h2 className="font-heading text-2xl font-bold text-white">Marco Jurídico</h2>
                <p className="text-slate-400 text-xs">Del concepto académico al posible incumplimiento del Derecho Ambiental Mexicano</p>
              </div>
            </div>
            <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-4 mb-6">
              <p className="text-amber-200 text-sm font-semibold">Pregunta jurídica central:</p>
              <p className="text-white text-base font-bold mt-1">¿Puede existir una zona de sacrificio dentro de un Estado que reconoce constitucionalmente el derecho humano a un medio ambiente sano?</p>
            </div>
            <div className="space-y-2">
              {LEGAL.map((l, i) => (
                <Accordion key={i} title={l.title} accent="indigo">
                  <p>{l.body}</p>
                </Accordion>
              ))}
            </div>
            <div className="mt-6 grid sm:grid-cols-3 gap-3">
              {[
                { t: 'Prevención', b: 'Evitar daños antes de que ocurran.' },
                { t: 'Precaución', b: 'Actuar aun cuando exista incertidumbre científica.' },
                { t: 'Restauración', b: 'Reparar los daños causados al ecosistema.' },
              ].map(p => (
                <div key={p.t} className="bg-indigo-900/40 border border-indigo-700/40 rounded-xl p-4">
                  <p className="text-indigo-300 font-bold text-sm mb-1">{p.t}</p>
                  <p className="text-slate-400 text-xs">{p.b}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── VIDEOS DE EVIDENCIA ── */}
      <section className="px-4 sm:px-6 lg:px-8 pb-14">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px flex-1 bg-red-900/60" />
            <span className="text-red-400 text-xs font-bold uppercase tracking-widest flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
              Archivo de Evidencias · Daño Ambiental Documentado
            </span>
            <div className="h-px flex-1 bg-red-900/60" />
          </div>
          <div className="bg-red-950/30 border border-red-800/30 rounded-xl px-5 py-3 mb-6 flex items-start gap-3">
            <AlertTriangle className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" />
            <p className="text-red-200 text-xs leading-relaxed">
              Los siguientes videos documentan evidencia visual de contaminación, descargas ilegales, turismo extractivo y deterioro del ecosistema en los canales de Xochimilco. Constituyen parte del acervo de evidencia ciudadana sobre el daño ambiental continuado.
            </p>
          </div>

          {/* Motor image highlight — clicable para popup */}
          <button
            onClick={() => setSelectedImg({ src: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/c722032ab_motor.JPG', caption: 'Motor de embarcación con turistas en zona de conservación — Xochimilco' })}
            className="mb-5 w-full rounded-xl overflow-hidden border border-red-800/40 relative group text-left"
          >
            <img src="https://media.base44.com/images/public/6a0001949163ade945a0c48b/c722032ab_motor.JPG"
              alt="Motor de embarcación turística en canal de conservación Xochimilco"
              className="w-full h-40 object-cover object-center group-hover:scale-105 transition-transform duration-500" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent group-hover:from-black/60 transition-all" />
            <div className="absolute bottom-0 left-0 right-0 p-4 flex items-center justify-between">
              <div>
                <span className="bg-red-600 text-white text-xs font-bold px-2 py-0.5 rounded mr-2">🚤 Turismo extractivo</span>
                <span className="text-white text-xs">Motor de embarcación con turistas en zona de conservación — Xochimilco</span>
              </div>
              <span className="text-white/70 text-xs border border-white/40 rounded px-2 py-0.5 bg-black/30 flex-shrink-0">🔍 Ver foto</span>
            </div>
          </button>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {VIDEOS.map((v, i) => {
              const tagColors = {
                red: 'bg-red-600/20 border-red-700/40 text-red-300',
                amber: 'bg-amber-600/20 border-amber-700/40 text-amber-300',
                orange: 'bg-orange-600/20 border-orange-700/40 text-orange-300',
              };
              return (
                <div key={i} className="bg-slate-800/60 border border-slate-700/50 rounded-xl overflow-hidden">
                  <video
                    src={v.src}
                    controls
                    playsInline
                    preload="metadata"
                    className="w-full aspect-video object-cover bg-black"
                  />
                  <div className="p-3">
                    <span className={`inline-block text-[10px] font-bold px-2 py-0.5 rounded border mb-2 ${tagColors[v.color]}`}>{v.tag}</span>
                    <p className="text-slate-200 text-xs font-semibold leading-snug">{v.title}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── CONCLUSIÓN ── */}
      <section className="px-4 sm:px-6 lg:px-8 pb-14">
        <div className="max-w-5xl mx-auto">
          <div className="bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 rounded-2xl p-6 sm:p-10">
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white mb-5">Conclusión</h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-4">
              El humedal de Xochimilco puede interpretarse como una <strong className="text-amber-300">zona de sacrificio socioecológica y cultural</strong> creada por siglos de extracción hídrica, expansión urbana y subordinación territorial al crecimiento de la Ciudad de México.
            </p>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-4">
              Al igual que la Presa Endhó, Xochimilco absorbe costos ambientales que permiten la reproducción material de la metrópoli. Sin embargo, Xochimilco añade una dimensión singular: no sólo se sacrifican ecosistemas, sino <strong className="text-white">memorias, lenguas, conocimientos y formas de vida</strong> que constituyen uno de los patrimonios bioculturales más importantes de América.
            </p>
            <div className="bg-amber-500/15 border border-amber-500/30 rounded-xl p-5">
              <p className="text-amber-200 text-sm font-bold mb-1">La pregunta central</p>
              <p className="text-white text-base leading-relaxed">
                ¿Está la sociedad mexicana dispuesta a transformar una <span className="text-red-400">zona de sacrificio</span> en una <span className="text-emerald-400">zona de reparación biocultural</span>, donde la supervivencia del ajolote, de las chinampas y de los pueblos originarios sea una condición indispensable para la justicia ambiental?
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── DENUNCIAS ── */}
      <section className="px-4 sm:px-6 lg:px-8 pb-14">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-8">
            <span className="bg-red-600 text-white text-xs font-black px-3 py-1 rounded-full">Acción Ciudadana</span>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white mt-4 mb-2">Modelos de Denuncia Ciudadana</h2>
            <p className="text-slate-400 text-sm max-w-xl mx-auto">
              El deterioro de Xochimilco puede denunciarse ante autoridades ambientales. Utiliza los siguientes formatos preparados por expertos en derecho ambiental.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
              onClick={() => setDenunciaType('semarnat')}
              className="bg-gradient-to-br from-slate-700 to-slate-800 border border-slate-600 hover:border-amber-500/50 rounded-2xl p-6 text-left transition-all">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-green-600/20 border border-green-600/30 flex items-center justify-center">
                  <Leaf className="w-5 h-5 text-green-400" />
                </div>
                <div>
                  <p className="font-bold text-white text-sm">Denuncia Federal</p>
                  <p className="text-slate-400 text-xs">SEMARNAT / PAOT</p>
                </div>
              </div>
              <p className="text-slate-300 text-xs leading-relaxed">Denuncia formal ante la Secretaría del Medio Ambiente y Recursos Naturales o la Procuraduría Ambiental y del Ordenamiento Territorial. Incluye todos los fundamentos jurídicos.</p>
              <div className="mt-4 flex items-center gap-2 text-amber-400 text-xs font-bold">
                <FileText className="w-4 h-4" /> Ver formato completo →
              </div>
            </motion.button>

            <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
              onClick={() => setDenunciaType('locatel')}
              className="bg-gradient-to-br from-slate-700 to-slate-800 border border-slate-600 hover:border-amber-500/50 rounded-2xl p-6 text-left transition-all">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-blue-600/20 border border-blue-600/30 flex items-center justify-center">
                  <Globe className="w-5 h-5 text-blue-400" />
                </div>
                <div>
                  <p className="font-bold text-white text-sm">Denuncia CDMX</p>
                  <p className="text-slate-400 text-xs">Locatel / Sistema SUAC</p>
                </div>
              </div>
              <p className="text-slate-300 text-xs leading-relaxed">Formato conciso para el sistema de denuncias ciudadanas de la Ciudad de México. Ideal para campañas masivas de denuncia ciudadana a través de Locatel y el portal SUAC.</p>
              <div className="mt-4 flex items-center gap-2 text-amber-400 text-xs font-bold">
                <Send className="w-4 h-4" /> Ver formato y enviar →
              </div>
            </motion.button>
          </div>
          <div className="mt-4 grid sm:grid-cols-3 gap-3">
            <a href="https://www.profepa.gob.mx/innovaportal/v/9199/1/mx/12_que_puedes_denunciar.html" target="_blank" rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-green-700/20 border border-green-700/40 hover:bg-green-700/30 text-green-300 text-xs font-bold py-3 rounded-xl transition">
              <ExternalLink className="w-4 h-4" /> Portal PROFEPA — Denuncia Ambiental Popular
            </a>
            <a href="https://311locatel.cdmx.gob.mx/" target="_blank" rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-blue-700/20 border border-blue-700/40 hover:bg-blue-700/30 text-blue-300 text-xs font-bold py-3 rounded-xl transition">
              <ExternalLink className="w-4 h-4" /> 311 Locatel CDMX — Sistema SUAC
            </a>
            <a href="https://www.zonasdesacrificio.mx/mapeo-participativo" target="_blank" rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-red-700/20 border border-red-700/40 hover:bg-red-700/30 text-red-300 text-xs font-bold py-3 rounded-xl transition">
              <ExternalLink className="w-4 h-4" /> Mapeo Participativo — Observatorio Zonas de Sacrificio MX
            </a>
          </div>
        </div>
      </section>

      {/* ── REFERENCIAS ── */}
      <section className="px-4 sm:px-6 lg:px-8 pb-16">
        <div className="max-w-5xl mx-auto">
          <div className="border-t border-slate-800 pt-8">
            <h3 className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-4">Referencias principales</h3>
            <ul className="space-y-2">
              {REFS.map((r, i) => (
                <li key={i} className="text-slate-500 text-xs leading-relaxed flex gap-2">
                  <span className="text-slate-600 flex-shrink-0">[{i + 1}]</span>{r}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}