import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Landmark, BookOpen, Droplets, TreePine, Leaf, Globe, ChevronDown, ChevronUp, Plus, X, Archive, Search, FileText, Filter } from 'lucide-react';
import { Input } from '@/components/ui/input';
import SubmitDocumentForm from '@/components/historia/SubmitDocumentForm';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';
import PageMeta from '@/components/SEO/PageMeta';
import { getPageSeo } from '@/lib/seoConfig';

const HISTORIA_SECTIONS = [
  {
    id: 'prehispanico',
    icon: Landmark,
    color: 'bg-amber-100 text-amber-800 border-amber-200',
    headerBg: 'from-amber-50 to-amber-100/30',
    badge: '🏺 Época Prehispánica · 1200 a.C. – 1521',
    title: 'El Gran Lago y la Civilización Mexica',
    image: 'https://images.unsplash.com/photo-1518638150340-f706e86654de?w=800&q=80',
    imageAlt: 'Pirámides y lago azteca',
    intro: 'Xochimilco — "lugar donde florecen las flores" en náhuatl — fue el corazón acuático de la civilización mexica. El sistema lacustre del Valle de México cubría más de 1,500 km², uno de los ecosistemas más productivos del mundo antiguo.',
    paragraphs: [
      'El lago de Xochimilco, junto con los lagos de Texcoco, Chalco, Xaltocan y Zumpango, formaba un sistema interconectado que sostenía a millones de personas. Las aguas dulces del sur (Xochimilco y Chalco) eran separadas de las salinas del norte (Texcoco) mediante el albarradón de Nezahualcóyotl, una obra de ingeniería hidráulica monumental de 16 km de longitud.',
      'Las chinampas — literalmente "en la cerca de cañas" — fueron la innovación agrícola más brillante de Mesoamérica. Estas islas artificiales construidas sobre capas de vegetación lacustre y sedimento lacustre fértil permitían cosechas múltiples al año sin necesidad de lluvia. La productividad agrícola de las chinampas superaba a la de cualquier sistema agrícola europeo contemporáneo.',
      'El ajolote era un elemento central de la cosmovisión mexica. Xólotl, deidad nahua del rayo y guía de los muertos, era representado con cabeza de ajolote. La dualidad xólotl-quetzalcóatl simbolizaba la transformación y el viaje al inframundo (Mictlán). Los ajolotes eran considerados animales sagrados y consumidos en rituales religiosos.',
      'Tenochtitlán, construida sobre una isla en el lago de Texcoco, dependía directamente de las chinampas de Xochimilco para su alimentación. Calzadas monolíticas de piedra conectaban la isla capital con tierra firme, y canoas tlatelolca transportaban diariamente toneladas de alimentos frescos al gran mercado de Tlatelolco.',
    ],
    data: [
      { label: '1,500 km²', desc: 'Extensión total del sistema lacustre en 1200 a.C.' },
      { label: '20,000+ chinampas', desc: 'En su apogeo prehispánico, siglo XV' },
      { label: '16 km', desc: 'Longitud del albarradón de Nezahualcóyotl' },
      { label: '300,000+ hab.', desc: 'Población estimada de Tenochtitlán en 1500' },
    ],
  },
  {
    id: 'colonial',
    icon: Globe,
    color: 'bg-rose-100 text-rose-800 border-rose-200',
    headerBg: 'from-rose-50 to-rose-100/20',
    badge: '⚔️ Época Colonial · 1521 – 1810',
    title: 'La Conquista del Agua — Drenaje y Transformación',
    image: 'https://images.unsplash.com/photo-1539635278303-d4002c07eae3?w=800&q=80',
    imageAlt: 'Arquitectura colonial México',
    intro: 'La llegada de los españoles en 1521 inició el proceso de destrucción sistemática del sistema lacustre. En menos de un siglo, siglos de ingeniería hidráulica mexica comenzaron a ser desmantelados bajo la nueva lógica colonial europea.',
    paragraphs: [
      'La conquista de Tenochtitlán por Hernán Cortés en 1521 fue posible en parte gracias a la destrucción del sistema de agua. Los españoles, con mentalidad continental europea, veían los lagos como obstáculos al desarrollo urbano. El primer gran desagüe fue ordenado en 1607 para controlar inundaciones recurrentes en la nueva capital virreinal.',
      'El Desagüe del Valle de México, iniciado en 1607 bajo el virrey Luis de Velasco II, fue la obra de ingeniería más ambiciosa de la época colonial en América. Consistía en un túnel y tajo abierto de 6.5 km a través de las montañas para drenar el lago de Texcoco hacia el río Tula. Esta obra modificó irreversiblemente la hidrología del Valle de México.',
      'Las chinampas de Xochimilco sobrevivieron al período colonial por su utilidad económica: seguían produciendo alimentos esenciales para la capital virreinal. Los monjes franciscanos y dominicos documentaron la agricultura chinampera y la vida lacustre en crónicas que hoy son fuentes históricas invaluables.',
      'El ajolote fue documentado por los primeros naturalistas europeos con asombro. Francisco Hernández, médico del rey Felipe II, lo describió en su obra "Historia Natural de Nueva España" (1570s) como un animal con propiedades medicinales. Los aztecas lo usaban para tratar enfermedades respiratorias y como alimento de alto valor proteico.',
    ],
    data: [
      { label: '1607', desc: 'Inicio del Gran Desagüe del Valle de México' },
      { label: '6.5 km', desc: 'Longitud del túnel colonial de drenaje' },
      { label: '1570s', desc: 'Francisco Hernández documenta al ajolote por primera vez' },
      { label: '-40%', desc: 'Reducción estimada del lago en el período colonial' },
    ],
  },
  {
    id: 'siglo19',
    icon: BookOpen,
    color: 'bg-blue-100 text-blue-800 border-blue-200',
    headerBg: 'from-blue-50 to-blue-100/20',
    badge: '🔬 Siglo XIX · 1810 – 1900',
    title: 'El Ajolote Conquista Europa — Ciencia y Modernidad',
    image: 'https://images.unsplash.com/photo-1532094349884-543559373b87?w=800&q=80',
    imageAlt: 'Laboratorio científico siglo XIX',
    intro: 'El siglo XIX fue paradójico para Xochimilco: mientras el lago comenzaba su declive acelerado, el ajolote conquistaba los laboratorios científicos de Europa y se convertía en uno de los organismos más estudiados de la biología mundial.',
    paragraphs: [
      'La Intervención Francesa en México (1862-1867) tuvo una consecuencia científica inesperada: la expedición naturalista organizada por Napoleón III envió especímenes de ajolotes al Museo Nacional de Historia Natural de París en 1863. Auguste Duméril, director del museo, los recibió con el objetivo de estudiar su historia natural para demostrar la evolución de anfibios.',
      'En 1864, Duméril observó algo sorprendente: los ajolotes en el laboratorio de París se reprodujeron sin completar la metamorfosis típica de los anfibios. Nacían crías perfectamente formadas de padres que mantenían características larvarias (branquias externas, cuerpo acuático). Este fenómeno, llamado neotenia, revolucionó la biología del desarrollo del siglo XIX.',
      'El descubrimiento de la neotenia generó un debate científico internacional. ¿Era el ajolote una especie independiente o una larva de salamandra que nunca metamorfoseaba? Darwin, Thomas Huxley y otros grandes biólogos de la época discutieron el caso del ajolote como evidencia de plasticidad evolutiva y variación morfológica.',
      'En México, el liberal Benito Juárez impulsó la Reforma (1857-1861) y la modernización del país. La Ciudad de México se expandió aceleradamente. En 1866, el ingeniero Francisco de Garay presentó el Proyecto General de Desagüe del Valle de México, que sería ejecutado entre 1886 y 1900 bajo Porfirio Díaz, drenando finalmente los lagos mediante el Gran Canal del Desagüe.',
    ],
    data: [
      { label: '1863', desc: 'Ajolotes llegan al Museo de Historia Natural de París' },
      { label: '1864', desc: 'Duméril descubre la neotenia en laboratorio' },
      { label: '1886–1900', desc: 'Gran Canal del Desagüe destruye los lagos del Valle de México' },
      { label: '32 Gb', desc: 'Tamaño del genoma del ajolote — 10x mayor que el humano' },
    ],
  },
  {
    id: 'siglo20',
    icon: Droplets,
    color: 'bg-cyan-100 text-cyan-800 border-cyan-200',
    headerBg: 'from-cyan-50 to-cyan-100/20',
    badge: '🌊 Siglo XX · 1900 – 2000',
    title: 'Urbanización Masiva y Colapso del Humedal',
    image: 'https://images.unsplash.com/photo-1508247967583-7d982ea01526?w=800&q=80',
    imageAlt: 'Ciudad de México crecimiento urbano',
    intro: 'El siglo XX fue el más destructivo para el ecosistema de Xochimilco. La explosión demográfica de la Ciudad de México, la industrialización y la construcción de infraestructura urbana transformaron irreversiblemente el paisaje lacustre.',
    paragraphs: [
      'A principios del siglo XX, el Valle de México aún conservaba vestigios del gran sistema lacustre. Xochimilco y Chalco mantenían zonas lacustres, chinampas activas y poblaciones de ajolotes relativamente estables. Sin embargo, la revolución industrializadora de Porfirio Díaz y la posterior urbanización posrevolucionaria cambiarían todo.',
      'Entre 1940 y 1970, la población de la Ciudad de México creció de 1.7 a 8.7 millones de habitantes. Esta explosión demográfica requirió agua potable masiva. Se perforaron miles de pozos en el acuífero del Valle de México, provocando hundimientos del suelo de hasta 9 metros en algunas zonas de la ciudad. El abatimiento del acuífero alteró el flujo hídrico natural hacia los lagos.',
      'En 1987, la UNESCO declaró a Xochimilco Patrimonio Cultural de la Humanidad y Zona de Monumentos Históricos. Paradójicamente, este reconocimiento llegó cuando el ecosistema ya estaba gravemente degradado. En 1992, los lagos de Xochimilco y San Gregorio Atlapulco fueron declarados Área Natural Protegida (ANP), pero sin recursos ni autoridad real para su protección.',
      'Las especies invasoras llegaron con devastadoras consecuencias. La tilapia (Oreochromis niloticus), introducida en los años 70 para proveer proteína barata, y la carpa (Cyprinus carpio), introducida décadas antes, colonizaron los canales y compitieron agresivamente con el ajolote por alimento y espacio. La población de ajolotes colapsó de ~6,000 individuos/km² en 1998 a 36/km² en 2014.',
    ],
    data: [
      { label: '1987', desc: 'UNESCO declara Xochimilco Patrimonio Cultural de la Humanidad' },
      { label: '1992', desc: 'Declaración de Área Natural Protegida (ANP)' },
      { label: '-99.4%', desc: 'Reducción poblacional del ajolote entre 1998 y 2014' },
      { label: '9 m', desc: 'Hundimiento máximo de suelo por sobreexplotación del acuífero' },
    ],
  },
  {
    id: 'chinampas',
    icon: Leaf,
    color: 'bg-green-100 text-green-800 border-green-200',
    headerBg: 'from-green-50 to-green-100/20',
    badge: '🌿 Tecnología Milenaria · 1000 a.C. – Presente',
    title: 'Las Chinampas: Ingeniería Hidráulica, Memoria y Resistencia',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80',
    imageAlt: 'Chinampas y canales de Xochimilco',
    intro: 'Las chinampas no son "jardines flotantes" — son estructuras de ingeniería hidráulica construidas manualmente con sedimentos, vegetación acuática y sistemas de anclaje mediante el ahuejote (Salix bonplandiana). La FAO las reconoció como Patrimonio Agrícola Mundial por su productividad, resiliencia climática y sostenibilidad ecológica. Santuario Ajolote A.C. impulsa su rescate desde Xochimilco.',
    paragraphs: [
      'Las chinampas poseen un origen anterior al Imperio Mexica. Evidencias arqueobotánicas en San Gregorio Atlapulco confirman construcción y uso agrícola intensivo desde el Posclásico Medio y Tardío — más de 1,000 años de antigüedad. Los mexicas perfeccionaron y expandieron el sistema, pero no fueron sus inventores. La FAO las reconoció como uno de los sistemas agrícolas más eficientes de la historia humana: productividad intensiva, captura de carbono, eficiencia hídrica y resiliencia climática integradas en un solo paisaje cultural vivo.',
      'La chinampa funciona mediante captación de sedimentos, manejo hidráulico, control biológico, fertilización natural, regulación térmica, oxigenación hídrica y reciclaje de nutrientes. Su elemento estructural clave es el ahuejote (Salix bonplandiana), árbol nativo que fija el suelo, evita erosión, regula la humedad, estabiliza los bordes y sirve como refugio para la fauna. Sin ahuejotes, las chinampas colapsan. El ajolote mexicano evolucionó dentro del sistema lacustre que las chinampas estabilizaban: filtraban agua, mantenían oxigenación y generaban refugios biológicos. La desaparición de las chinampas provocó fragmentación ecológica, contaminación y el colapso del hábitat del ajolote.',
      'La desaparición progresiva de las chinampas responde a colonización española y destrucción del sistema lacustre, expansión urbana y relleno de canales, sobreextracción del acuífero con hundimientos de hasta 9 metros, pérdida de rentabilidad campesina y migración laboral, ruptura de la transmisión oral intergeneracional, y turismo extractivo que folcloriza la chinampa sin protegerla ni compensar a los productores. Hoy se suma la gentrificación ecológica: empresas que utilizan la chinampa como narrativa de marketing ecológico ("greenwashing"), invisibilizando a los chinamperos tradicionales y convirtiendo la crisis ambiental en experiencia turística de lujo para extranjeros.',
      'En 1975, el Dr. Arturo Gómez-Pompa descubrió que los pantanos del Plan Balancán-Tenosique en Tabasco tenían características similares al "agua-lodo" chinampero de Mixquic. Con un chinampero de Xochimilco —el señor Julio Jiménez— construyó las primeras chinampas tropicales modernas del país en la vega del río San Pedro. En semanas cosecharon chile, yuca, lechuga, maíz, melón y frijol: un suelo agrícola creado desde un pantano. El INIREB replicó la experiencia en Hidalgo, Veracruz y Tabasco (Proyecto Camellones Chontales), demostrando que la tecnología chinampera es escalable y adaptable a otros humedales tropicales.',
      'Santuario Ajolote A.C. trabaja actualmente en la reconstrucción experimental de chinampas mediante técnicas tradicionales heredadas por productores locales. Logró reconstruir una chinampa modelo de 8×6 metros y desarrolla un Programa de Rescate con seis ejes: rescate del conocimiento oral, reconstrucción ecológica de canales y apantles, restauración hidráulica con biofiltros, conservación biocultural del ajolote, ciencia comunitaria con monitoreo ambiental, y defensa territorial contra urbanización y extractivismo. Restaurar las chinampas significa recuperar memoria, agua, biodiversidad y soberanía ecológica — salvar el último gran humedal vivo de la Ciudad de México.',
    ],
    data: [
      { label: '+1,000 años', desc: 'Antigüedad documentada del sistema chinampero' },
      { label: 'FAO Patrimonio', desc: 'Reconocimiento como Patrimonio Agrícola Mundial' },
      { label: '1976 Tabasco', desc: 'Primeras chinampas tropicales modernas — Dr. Gómez-Pompa' },
      { label: '8×6 m', desc: 'Chinampa experimental reconstruida por Santuario Ajolote A.C.' },
    ],
  },
  {
    id: 'siglo21',
    icon: TreePine,
    color: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    headerBg: 'from-emerald-50 to-emerald-100/20',
    badge: '🌿 Siglo XXI · 2000 – Presente',
    title: 'Crisis Crítica y Resistencia — La Lucha por Sobrevivir',
    image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&q=80',
    imageAlt: 'Naturaleza y conservación',
    intro: 'El siglo XXI comenzó con una doble realidad: el ajolote mexicano es el animal más estudiado en laboratorios del mundo, pero está funcionalmente extinto en su hábitat natural. Esta paradoja define la crisis de conservación más urgente de México.',
    paragraphs: [
      'El censo poblacional 2019-2023 realizado por CIMA A.C. confirmó lo que muchos científicos temían: solo 2 avistamientos confirmados en 595 entrevistas a pescadores y chinamperos de Xochimilco y Tláhuac. El Índice de Integridad Biótica (IIB) del ecosistema registró 6/25 — un ecosistema gravemente alterado, cercano al colapso funcional.',
      'En 2018, un consorcio científico internacional publicó el ensamblaje completo del genoma del ajolote: 32 gigabases, el más grande jamás secuenciado en un vertebrado. Este hito científico, liderado por Nowoshilow et al. (Nature, 2018), transformó la investigación regenerativa mundial. La ironía: mientras la ciencia alcanzaba su cúspide, las poblaciones silvestres desaparecían.',
      'Organizaciones como CIMA A.C. — Santuario Ajolote trabajan desde las chinampas para reconstruir poblaciones en cautiverio con 11 familias genéticas históricas, ~800 ejemplares reproducidos en 5 años, y acciones legales contra Arca Tierra por el uso de motores de gasolina contaminantes en el humedal. La lucha combina ciencia, derecho ambiental y economía circular.',
      'Las amenazas actuales son múltiples y sistémicas: contaminación por aguas residuales sin tratar, motores de gasolina en los canales, canchas de fútbol sobre humedales, turismo masivo no regulado, corrupción política que permite permisos ilegales, y la desaparición progresiva de chinamperos activos. Sin una intervención integral urgente, el ajolote podría desaparecer de Xochimilco antes de 2030.',
    ],
    data: [
      { label: '2 avistamientos', desc: 'En 595 entrevistas — censo CIMA A.C. 2019-2023' },
      { label: '2018', desc: 'Genoma completo del ajolote secuenciado — Nature' },
      { label: '11 familias', desc: 'Genéticas conservadas por CIMA A.C. en Xochimilco' },
      { label: '<2030', desc: 'Fecha crítica de posible extinción funcional silvestre' },
    ],
  },
];

function HistoriaCard({ section, index }) {
  const [expanded, setExpanded] = useState(index === 0);
  const Icon = section.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08 }}
      className={`rounded-2xl border overflow-hidden shadow-sm hover:shadow-lg transition-all ${section.color.includes('amber') ? 'border-amber-200/60' : section.color.includes('rose') ? 'border-rose-200/60' : section.color.includes('blue') ? 'border-blue-200/60' : section.color.includes('cyan') ? 'border-cyan-200/60' : 'border-emerald-200/60'}`}
    >
      {/* Hero Image */}
      <div className="relative h-48 overflow-hidden">
        <img src={section.image} alt={section.imageAlt} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <Badge className={`text-xs border mb-2 ${section.color}`}>{section.badge}</Badge>
          <h2 className="font-heading text-xl font-bold text-white leading-tight">{section.title}</h2>
        </div>
        <div className={`absolute top-3 right-3 w-9 h-9 rounded-xl flex items-center justify-center bg-white/90`}>
          <Icon className="w-5 h-5 text-gray-700" />
        </div>
      </div>

      {/* Intro always visible */}
      <div className={`bg-gradient-to-br ${section.headerBg} px-5 py-4`}>
        <p className="text-sm font-medium leading-relaxed text-foreground italic">{section.intro}</p>
      </div>

      {/* Data pills */}
      <div className="px-5 py-3 grid grid-cols-2 sm:grid-cols-4 gap-2 bg-card/80">
        {section.data.map((d, i) => (
          <div key={i} className={`rounded-xl p-2.5 border text-center ${section.color.replace('text-', 'border-').replace('bg-', 'bg-').split(' ')[0]} bg-white/60`}>
            <p className={`font-heading font-bold text-sm ${section.color.split(' ')[1]}`}>{d.label}</p>
            <p className="text-xs text-muted-foreground mt-0.5 leading-tight">{d.desc}</p>
          </div>
        ))}
      </div>

      {/* Expandable content */}
      <div className="bg-card">
        <button
          onClick={() => setExpanded(!expanded)}
          className="w-full flex items-center justify-between px-5 py-3 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors border-t border-border/40"
        >
          {expanded ? 'Ocultar historia detallada' : 'Leer historia completa →'}
          {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>

        {expanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="px-5 pb-6 space-y-4 border-t border-border/40"
          >
            {section.paragraphs.map((para, i) => (
              <p key={i} className="text-sm leading-7 text-foreground">{para}</p>
            ))}
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}

const TYPE_ICONS = { foto: '📷', video: '🎥', documento: '📄', tesis: '📚', otro: '📎' };
const TYPE_LABELS = { foto: 'Fotografía', video: 'Video', documento: 'Documento', tesis: 'Tesis', otro: 'Otro' };
const STATUS_COLORS = { approved: 'bg-emerald-100 text-emerald-800', pending: 'bg-amber-100 text-amber-800', rejected: 'bg-red-100 text-red-800' };
const STATUS_LABELS = { approved: '✅ Aprobado', pending: '⏳ En revisión', rejected: '❌ Rechazado' };

function DocumentosHistoricos({ search, typeFilter, onShowForm }) {

  const { data: docs = [], isLoading } = useQuery({
    queryKey: ['historicalDocs'],
    queryFn: () => base44.entities.HistoricalDocument.filter({ status: 'approved' }, '-created_date', 100),
  });

  const filtered = useMemo(() => {
    return docs.filter(doc => {
      const matchType = typeFilter === 'all' || doc.document_type === typeFilter;
      const q = search.toLowerCase();
      const matchSearch = !q || 
        doc.name?.toLowerCase().includes(q) ||
        doc.description?.toLowerCase().includes(q) ||
        doc.author?.toLowerCase().includes(q) ||
        doc.year?.toLowerCase().includes(q);
      return matchType && matchSearch;
    });
  }, [docs, search, typeFilter]);

  return (
    <div className="space-y-5">
      {/* Header con botón */}
      <div className="flex items-center gap-4 justify-between flex-wrap">
        <div className="flex items-center gap-3 flex-1">
          <div className="h-px flex-1 bg-border" />
          <h2 className="font-heading font-bold text-lg whitespace-nowrap flex items-center gap-2">
            <Archive className="w-5 h-5 text-amber-700" /> Archivo Histórico
          </h2>
          <div className="h-px flex-1 bg-border" />
        </div>
        <button 
          onClick={onShowForm}
          className="group inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-medium text-sm transition-all shadow-sm hover:shadow-md">
          <Plus className="w-4 h-4 transition-transform group-hover:rotate-90" />
          Agregar
        </button>
      </div>

      {isLoading ? (
        <div className="py-8 text-center text-sm text-muted-foreground">Cargando archivo…</div>
      ) : docs.length === 0 ? (
        <div className="rounded-2xl border border-amber-200/40 bg-amber-50/40 p-8 text-center">
          <Archive className="w-10 h-10 text-amber-400 mx-auto mb-3" />
          <p className="text-sm text-muted-foreground">Aún no hay documentos aprobados en el archivo.</p>
          <p className="text-xs text-muted-foreground mt-1">¡Sé el primero en contribuir!</p>
        </div>
      ) : (
        <>
          {/* Contador */}
          {search || typeFilter !== 'all' ? (
            <p className="text-xs text-muted-foreground">
              {filtered.length} resultado{filtered.length !== 1 ? 's' : ''} de {docs.length} documentos
            </p>
          ) : (
            <p className="text-xs text-muted-foreground">{docs.length} documento{docs.length !== 1 ? 's' : ''} en el archivo</p>
          )}

          {/* Resultados */}
          {filtered.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-border p-8 text-center">
              <Search className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
              <p className="text-sm text-muted-foreground">No se encontraron documentos con esos criterios.</p>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filtered.map(doc => (
                <motion.div key={doc.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                  className="rounded-2xl border border-amber-200/60 bg-card shadow-sm hover:shadow-md transition-all p-4 space-y-2 flex flex-col">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-2xl">{TYPE_ICONS[doc.document_type] || '📎'}</span>
                    <Badge className="text-xs bg-emerald-100 text-emerald-800">✅ Verificado</Badge>
                  </div>
                  <h3 className="font-heading font-bold text-sm leading-snug">{doc.name}</h3>
                  <div className="flex flex-wrap gap-x-3 gap-y-0.5">
                    {doc.year && <p className="text-xs text-muted-foreground font-medium">📅 {doc.year}</p>}
                    {doc.author && <p className="text-xs text-muted-foreground">✍️ {doc.author}</p>}
                  </div>
                  <p className="text-xs text-foreground leading-relaxed line-clamp-3 flex-1">{doc.description}</p>
                  {doc.file_urls?.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {doc.file_urls.map((url, i) => (
                        <a key={i} href={url} target="_blank" rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs text-primary border border-primary/20 rounded-lg px-2 py-1 hover:bg-primary/5 transition-colors">
                          <FileText className="w-3 h-3" /> Archivo {i + 1}
                        </a>
                      ))}
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default function HistoriaXochimilco() {
  const [showForm, setShowForm] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    return params.get('form') === '1';
  });
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <PageMeta {...getPageSeo('historiaXochimilco', 'es')} />

      {/* Sección de búsqueda */}
      {(
        <>
          {/* Buscador prominente al inicio */}
          <div className="space-y-4">
            <h2 className="font-heading text-2xl font-bold">Archivo Histórico Comunitario</h2>
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Buscar por nombre, autor, año, descripción…"
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  className="pl-9 rounded-xl h-11 text-base"
                />
              </div>
              <div className="flex gap-2 flex-wrap">
                {[
                  { value: 'all', label: '📂 Todos' },
                  { value: 'foto', label: '📷 Fotos' },
                  { value: 'video', label: '🎥 Videos' },
                  { value: 'documento', label: '📄 Docs' },
                  { value: 'tesis', label: '📚 Tesis' },
                  { value: 'otro', label: '📎 Otros' },
                ].map(f => (
                  <button key={f.value} onClick={() => setTypeFilter(f.value)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all ${typeFilter === f.value ? 'bg-amber-500 text-white shadow-sm' : 'bg-muted text-muted-foreground hover:bg-amber-100 hover:text-amber-800'}`}>
                    {f.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Archivo histórico comunitario - Documentos */}
          <DocumentosHistoricos search={search} typeFilter={typeFilter} onShowForm={() => setShowForm(true)} />
        </>
      )}

      {/* Historia de Xochimilco */}
      {<>

      {/* Header - Historia de Xochimilco */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-3 pt-8">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-2xl bg-amber-100 flex items-center justify-center">
            <Landmark className="w-6 h-6 text-amber-700" />
          </div>
          <div>
            <h1 className="font-heading text-3xl font-bold">Historia de Xochimilco</h1>
            <p className="text-muted-foreground text-sm">Del lago azteca a la crisis ecológica — 3,000 años de historia del agua, las chinampas y el ajolote</p>
          </div>
        </div>

        {/* Timeline visual */}
        <div className="flex items-center gap-0 overflow-x-auto pb-2 pt-4">
          {[
            { year: '1200 a.C.', label: 'Lago prehispánico', color: 'bg-amber-500' },
            { year: '1521', label: 'Conquista española', color: 'bg-rose-500' },
            { year: '1863', label: 'Ciencia europea', color: 'bg-blue-500' },
            { year: '1987', label: 'Patrimonio UNESCO', color: 'bg-cyan-500' },
            { year: '2024', label: 'Crisis crítica', color: 'bg-red-600' },
          ].map((t, i, arr) => (
            <React.Fragment key={t.year}>
              <div className="flex flex-col items-center flex-shrink-0">
                <div className={`w-4 h-4 rounded-full ${t.color} shadow-md`} />
                <p className="text-xs font-bold mt-1 whitespace-nowrap">{t.year}</p>
                <p className="text-xs text-muted-foreground whitespace-nowrap max-w-[70px] text-center leading-tight mt-0.5">{t.label}</p>
              </div>
              {i < arr.length - 1 && <div className="h-0.5 flex-1 bg-gradient-to-r from-border to-border min-w-[30px] mb-6" />}
            </React.Fragment>
          ))}
        </div>
      </motion.div>

      {/* Historia sections */}
      <div className="space-y-6">
        {HISTORIA_SECTIONS.map((section, i) => (
          <HistoriaCard key={section.id} section={section} index={i} />
        ))}
      </div>

      {/* Footer citation */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
        className="rounded-2xl border border-border/50 bg-muted/30 p-5 text-center space-y-2">
        <Leaf className="w-6 h-6 text-primary mx-auto" />
        <p className="text-sm font-medium">Fuentes históricas y científicas</p>
        <p className="text-xs text-muted-foreground leading-relaxed">
          CIMA A.C. · UNAM · UNESCO · Archivo General de la Nación · Museo Nacional de Antropología · Nature (Nowoshilow et al. 2018) · Frontiers in Cell and Developmental Biology (2022) · Crónicas de Francisco Hernández (1570s)
        </p>
      </motion.div>

      </>}

      {/* Modal formulario */}
      <AnimatePresence>
        {showForm && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
            <motion.div initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }}
              className="bg-card rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between px-6 py-4 border-b border-border/50 sticky top-0 bg-card z-10">
                <div>
                  <h2 className="font-heading font-bold text-lg">Agregar Documento Histórico</h2>
                  <p className="text-xs text-muted-foreground">Tu contribución será revisada antes de publicarse</p>
                </div>
                <button onClick={() => setShowForm(false)} className="rounded-lg p-1.5 hover:bg-muted/50 transition-colors">
                  <X className="w-5 h-5 text-muted-foreground" />
                </button>
              </div>
              <div className="px-6 py-4">
                <SubmitDocumentForm onClose={() => setShowForm(false)} />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}