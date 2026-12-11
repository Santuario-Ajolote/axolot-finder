import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft, ExternalLink, Microscope, FlaskConical, Leaf, BookOpen, Dna, Beaker, FileText, ChevronDown, ChevronUp, Landmark, Users } from 'lucide-react';
import SeoHead from '@/components/SEO/SeoHead';
import { getPageSeo } from '@/lib/seoConfig';
import CempasuchilImageDivider from '@/components/cempasuchil/CempasuchilImageDivider';
import { CEMPASUCHIL_IMAGES } from '@/lib/cempasuchilStats';

function Section({ id, title, icon: Icon, children, className = '' }) {
  return (
    <section id={id} className={`scroll-mt-24 ${className}`}>
      <div className="flex items-center gap-3 mb-6">
        {Icon && (
          <div className="w-10 h-10 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center flex-shrink-0">
            <Icon className="w-5 h-5" />
          </div>
        )}
        <h2 className="font-heading text-xl sm:text-2xl lg:text-3xl font-bold text-foreground">{title}</h2>
      </div>
      {children}
    </section>
  );
}

function Table({ headers, rows, colorClass = 'border-purple-200' }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-border shadow-sm">
      <table className="w-full text-xs sm:text-sm">
        <thead>
          <tr className="bg-purple-50">
            {headers.map((h, i) => (
              <th key={i} className="text-left font-bold text-purple-900 px-3 py-2.5 border-b border-purple-200 whitespace-nowrap">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-purple-50/30'}>
              {row.map((cell, j) => (
                <td key={j} className={`px-3 py-2.5 border-b ${colorClass} text-foreground align-top`}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Collapsible({ title, children, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="rounded-xl border border-border overflow-hidden bg-card">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-4 py-3 bg-purple-50 hover:bg-purple-100 transition-colors text-left"
      >
        <span className="font-semibold text-sm text-purple-900">{title}</span>
        {open ? <ChevronUp className="w-4 h-4 text-purple-700 flex-shrink-0" /> : <ChevronDown className="w-4 h-4 text-purple-700 flex-shrink-0" />}
      </button>
      {open && <div className="p-4">{children}</div>}
    </div>
  );
}

export default function CienciaMexicanaCempasuchil() {
  const seo = getPageSeo('cienciaMexicanaCempasuchil', 'es');

  return (
    <div className="min-h-screen bg-background">
      <SeoHead {...seo} />

      {/* Breadcrumb */}
      <div className="bg-purple-900 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-2 flex items-center gap-2 text-xs">
          <Link to="/" className="hover:text-amber-300">Inicio</Link>
          <span>›</span>
          <Link to="/observatorio-cempasuchil" className="hover:text-amber-300">Observatorio Cempasúchil</Link>
          <span>›</span>
          <span className="text-amber-300">Anexo: Ciencia Mexicana</span>
        </div>
      </div>

      {/* Hero */}
      <header className="relative overflow-hidden bg-gradient-to-br from-purple-950 via-purple-900 to-amber-900 text-white">
        <div className="absolute inset-0 opacity-20">
          <img src={CEMPASUCHIL_IMAGES.davidAlice} alt="" className="w-full h-full object-cover" loading="lazy" />
          <div className="absolute inset-0 bg-gradient-to-br from-purple-950/80 via-purple-900/70 to-amber-900/80" />
        </div>
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="inline-flex items-center gap-1.5 bg-amber-400/30 text-amber-100 text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-full mb-4 border border-amber-300/50">
            <Microscope className="w-3 h-3" /> Anexo Informativo · Investigación Paralela
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold mb-3 leading-tight">
            México y su papel científico en la floricultura del cempasúchil
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="text-white/85 text-sm sm:text-base max-w-3xl leading-relaxed">
            Historia de la investigación genética, el mejoramiento vegetal y la biotecnología mexicana sobre Tagetes erecta. Universidades y centros científicos de México · 2026.
          </motion.p>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-12">

        {/* Introducción */}
        <Section id="introduccion" title="Introducción: México también ha desarrollado ciencia genética sobre su flor originaria" icon={BookOpen}>
          <div className="space-y-4 text-sm text-muted-foreground leading-relaxed">
            <p className="text-base sm:text-lg font-medium text-foreground leading-relaxed">
              La investigación documental permite establecer que México no solamente conserva el cempasúchil como patrimonio cultural y agrícola, sino que cuenta con una trayectoria científica propia en el estudio y mejoramiento de sus recursos genéticos.
            </p>
            <p>
              Desde la década de 1990, investigadores de la <strong className="text-foreground">Universidad Autónoma Chapingo</strong>, el <strong className="text-foreground">Colegio de Postgraduados</strong>, la <strong className="text-foreground">Universidad Nacional Autónoma de México</strong>, el <strong className="text-foreground">Instituto Politécnico Nacional</strong> y, posteriormente, el <strong className="text-foreground">Centro de Investigación Científica de Yucatán</strong> han desarrollado estudios sobre reproducción, domesticación, hibridación, diversidad genética, cromosomas, pigmentos y transformación genética de Tagetes erecta.
            </p>
            <p>
              Entre los avances documentados destacan los cruzamientos experimentales entre poblaciones silvestres y cultivadas, la obtención y caracterización de progenies con distintos niveles de ploidía, el análisis de cientos de accesiones mexicanas, la identificación de materiales con potencial para producir carotenoides y la transformación genética estable de plantas de cempasúchil en laboratorio.
            </p>
            <p>
              El panorama científico es, por tanto, más amplio de lo que suele presentarse en la discusión sobre las empresas semilleras internacionales. Existe también una diferencia importante entre investigar la diversidad genética, desarrollar una variedad comercial y producir una planta transgénica. No son procesos equivalentes y cada uno tiene antecedentes mexicanos específicos.
            </p>
            <p>
              Para este apartado se consideran prioritariamente los trabajos realizados por instituciones mexicanas, tanto si fueron publicados en español como en inglés. Se distingue <em>Tagetes erecta</em>, la especie principal del cempasúchil ornamental, de otros integrantes del género <em>Tagetes</em>, para no atribuir a una especie resultados obtenidos en otra.
            </p>
          </div>
        </Section>

        {/* I. Primeros estudios */}
        <Section id="primeros-estudios" title="I. Los primeros estudios mexicanos: comprender la diversidad antes de modificarla" icon={Leaf}>
          <div className="space-y-6">
            <div className="rounded-xl bg-card border border-border p-4">
              <h3 className="font-semibold text-base text-foreground mb-2">1. Sócrates Silverio Galicia Fuentes — Universidad Autónoma Chapingo, 1995</h3>
              <p className="text-sm text-muted-foreground mb-2">Artículo: <em>Diversidad floral de diferentes especies de cempoalxóchitl</em>, publicado en la Revista Fitotecnia Mexicana.</p>
              <div className="space-y-2 text-sm text-muted-foreground">
                <p>El investigador realizó una colecta de cabezuelas de <em>Tagetes</em> en 891 tumbas del panteón de San Miguel Xometla, Estado de México, durante noviembre de 1992. El propósito era identificar las diferencias morfológicas presentes en las flores utilizadas tradicionalmente durante las celebraciones funerarias.</p>
                <p>Su importancia científica consiste en reconocer que las flores utilizadas ceremonialmente pueden constituir una fuente de diversidad vegetal susceptible de caracterización, conservación y mejoramiento. El trabajo también posee una dimensión biocultural: los materiales no se investigaron a partir de un catálogo extranjero, sino mediante una práctica tradicional mexicana.</p>
                <p className="text-xs text-purple-700"><strong>Aclaración:</strong> El estudio fue principalmente morfológico, no una secuenciación de ADN. La fecha de publicación original es 1995.</p>
              </div>
              <a href="https://revfitotecnia.mx/index.php/RFM/article/view/1882" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-purple-600 hover:text-purple-800 text-xs mt-2">
                <ExternalLink className="w-3 h-3" /> Consultar investigación original
              </a>
            </div>

            <div className="rounded-xl bg-card border border-border p-4">
              <h3 className="font-semibold text-base text-foreground mb-2">2. Miguel Ángel Serrato Cruz y colaboradores — Los efectos de la domesticación</h3>
              <p className="text-sm text-muted-foreground mb-2">Especialista en genética vegetal de la Universidad Autónoma Chapingo.</p>
              <div className="space-y-2 text-sm text-muted-foreground">
                <p>Su trabajo se ha concentrado en los recursos genéticos del cempoalxóchitl, las relaciones entre especies, el mejoramiento genético y el aprovechamiento de compuestos químicos de <em>Tagetes</em>. En la revista Chapingo Serie Horticultura aparecen trabajos sobre la variación de las inflorescencias, los efectos de domesticación en características florales, el análisis del crecimiento y los genotipos de porte enano.</p>
                <p>Estas investigaciones muestran que la variabilidad necesaria para desarrollar flores ornamentales no es exclusivamente resultado de los programas industriales modernos. También existen diferencias hereditarias en poblaciones mexicanas, tanto silvestres como cultivadas.</p>
              </div>
            </div>
          </div>
        </Section>

        {/* II. Mejoramiento genético convencional */}
        <Section id="mejoramiento-convencional" title="II. Mejoramiento genético convencional: cruzamientos, selección y nuevas características" icon={Dna}>
          <div className="space-y-6">
            <div className="rounded-xl bg-card border border-border p-4">
              <h3 className="font-semibold text-base text-foreground mb-2">3. Serrato Cruz, Miranda Colín, Castillo González y García Velázquez — Chapingo y Colegio de Postgraduados, 2000</h3>
              <p className="text-sm text-muted-foreground mb-3">Estudio: <em>Cruzamiento intraespecífico en el cempoalxóchitl (Tagetes erecta L.)</em></p>
              <p className="text-sm text-muted-foreground mb-3">Los investigadores compararon el comportamiento reproductivo de poblaciones silvestres y cultivadas mediante autopolinización y cruzamientos controlados. Los resultados fueron especialmente reveladores:</p>
              <Table
                headers={['Característica experimental', 'Población silvestre', 'Población cultivada']}
                rows={[
                  ['Producción de semilla (autopolinización)', '17%', '74%'],
                  ['Producción de semilla (cruzamiento intra-poblacional)', '91–95%', '91–95%'],
                  ['Germinación (autopolinización)', '19–31%', '93–96%'],
                  ['Germinación (cruzamiento intra-poblacional)', '0–4%', '100%'],
                ]}
              />
              <p className="text-sm text-muted-foreground mt-3">
                El resultado demuestra que los cambios reproductivos asociados con la domesticación del cempasúchil pueden investigarse experimentalmente y que las poblaciones mexicanas contienen diferencias importantes en su reproducción. Constituye una base científica para seleccionar materiales nacionales y producir nuevas líneas sin depender necesariamente de programas extranjeros.
              </p>
              <a href="https://doi.org/10.35196/rfm.2000.1.69" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-purple-600 hover:text-purple-800 text-xs mt-2">
                <ExternalLink className="w-3 h-3" /> Consultar artículo original de 2000
              </a>
            </div>

            <div className="rounded-xl bg-card border border-border p-4">
              <h3 className="font-semibold text-base text-foreground mb-2">4. Serrato Cruz, Hernández Rodríguez, Savidan y Bárcenas Ortega — Chapingo, CIMMYT y Colegio de Postgraduados, 2000</h3>
              <p className="text-sm text-muted-foreground mb-2">Estudio: <em>Determinación de la ploidía en progenies de Tagetes spp. mediante citómetro de flujo</em></p>
              <div className="space-y-2 text-sm text-muted-foreground">
                <p>Los investigadores analizaron descendientes de cruzamientos entre poblaciones de distintas especies del género <em>Tagetes</em>, incluyendo <em>T. erecta</em>, <em>T. patula</em> y <em>T. tenuifolia</em>. Utilizaron citometría de flujo y encontraron progenies diploides (2x), triploides (3x) y tetraploides (4x).</p>
                <p>El número de cromosomas puede afectar fertilidad, viabilidad y estabilidad de los materiales obtenidos mediante cruzamiento. Determinar su ploidía ayuda a seleccionar líneas reproductivamente viables.</p>
              </div>
              <a href="https://investigacion.ubu.es/documentos/5f825f062999526de6c81e20" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-purple-600 hover:text-purple-800 text-xs mt-2">
                <ExternalLink className="w-3 h-3" /> Consultar investigación publicada en Agrociencia
              </a>
            </div>

            <div className="rounded-xl bg-card border border-border p-4">
              <h3 className="font-semibold text-base text-foreground mb-2">5. Serrato Cruz y Rivera Méndez — Chapingo: desarrollo de plantas de porte bajo</h3>
              <p className="text-sm text-muted-foreground mb-2">Estudio: <em>Densidad y fecha de trasplante para un genotipo de porte bajo de Tagetes erecta L.</em></p>
              <div className="space-y-2 text-sm text-muted-foreground">
                <p>Los investigadores mexicanos ya trabajaban con un genotipo experimental de porte bajo durante 1999. El estudio mostró que la separación de 30 × 30 cm favoreció plantas de menor altura y con un mayor número de inflorescencias por planta. También identificó cambios en el tiempo de floración: ~75 días en junio-julio, 95 días en mayo y 110–120 días en marzo-abril.</p>
                <p>El aspecto compacto y la sincronización floral no dependen exclusivamente del origen comercial de la semilla. También intervienen la genética del material, el fotoperiodo y el manejo agronómico.</p>
                <p className="text-xs text-purple-700"><strong>Para el Observatorio:</strong> México contaba con investigación propia sobre cempasúchil de porte bajo antes de la expansión reciente del mercado de macetas híbridas en Xochimilco.</p>
              </div>
              <a href="https://agris.fao.org/search/ru/records/6a32c24bb9a0a56f302a6f45" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-purple-600 hover:text-purple-800 text-xs mt-2">
                <ExternalLink className="w-3 h-3" /> Consultar ficha científica en FAO AGRIS
              </a>
            </div>
          </div>
        </Section>

        {/* III. Carotenoides */}
        <Section id="carotenoides" title="III. Investigación sobre carotenoides y aprovechamiento industrial" icon={FlaskConical}>
          <div className="space-y-6">
            <div className="rounded-xl bg-card border border-border p-4">
              <h3 className="font-semibold text-base text-foreground mb-2">6. Del Villar Martínez, Serrato Cruz, Solano Navarro y colaboradores — IPN, Chapingo y UNAM, 2007</h3>
              <p className="text-sm text-muted-foreground mb-2">Estudio: <em>Carotenoides en Tagetes erecta L. La modificación genética como alternativa</em></p>
              <div className="space-y-2 text-sm text-muted-foreground">
                <p>Artículo de revisión publicado en la Revista Fitotecnia Mexicana. Entre los investigadores participaron Alma Angélica del Villar Martínez, Miguel Ángel Serrato Cruz, Araceli Solano Navarro, Martha Lucía Arenas Ocampo, José Luis Sánchez Millán y Pablo Emilio Vanegas Espinoza.</p>
                <p>El artículo examinó la posibilidad de incrementar la concentración de carotenoides mediante herramientas de ingeniería genética y el conocimiento de las rutas metabólicas vegetales. Investigadores mexicanos ya proponían estudiar y modificar los procesos responsables de la producción de luteína, pigmento de alto interés industrial.</p>
                <p className="text-xs text-purple-700"><strong>Alcance:</strong> Fue una revisión científica y una propuesta de investigación biotecnológica, no la demostración de una variedad transgénica mexicana.</p>
              </div>
              <a href="https://doi.org/10.35196/rfm.2007.2.109" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-purple-600 hover:text-purple-800 text-xs mt-2">
                <ExternalLink className="w-3 h-3" /> Consultar artículo completo de 2007
              </a>
            </div>

            <div className="rounded-xl bg-card border border-border p-4">
              <h3 className="font-semibold text-base text-foreground mb-2">7. Serrato Cruz, Sánchez Millán, Barajas Pérez y colaboradores — Chapingo, UNAM e IPN, 2008</h3>
              <p className="text-sm text-muted-foreground mb-3">Estudio: <em>Carotenoides y características morfológicas en cabezuelas de muestras mexicanas de Tagetes erecta L.</em></p>
              <p className="text-sm text-muted-foreground mb-3">Los autores estudiaron materiales procedentes de una colección de 400 accesiones. Se evaluaron 62 accesiones morfológicamente y se examinaron muestras de pigmentos mediante espectroscopia Raman. Los resultados mostraron una variación muy amplia:</p>
              <Table
                headers={['Característica', 'Resultados reportados']}
                rows={[
                  ['Diámetro de inflorescencia', '3.8–9.7 cm'],
                  ['Peso fresco de inflorescencia', '2.3–17.2 g'],
                  ['Peso fresco de lígulas', '1.5–13.4 g'],
                  ['Peso fresco de receptáculo', '0.8–5.4 g'],
                  ['Concentración de carotenoides en harina de lígulas', 'Desde 4 g/kg hasta más de 16 g/kg'],
                ]}
              />
              <p className="text-sm text-muted-foreground mt-3">
                El estudio demuestra que el germoplasma mexicano incluye diferencias aprovechables en producción de pigmentos, tamaño de flores y proporción de tejidos florales. <strong className="text-foreground">México no carece de diversidad vegetal para desarrollar cempasúchiles de interés industrial</strong>: posee materiales que han demostrado variabilidad significativa en características comerciales.
              </p>
              <a href="https://doi.org/10.35196/rfm.2008.Especial_3.67" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-purple-600 hover:text-purple-800 text-xs mt-2">
                <ExternalLink className="w-3 h-3" /> Consultar resultados originales de 2008
              </a>
            </div>
          </div>
        </Section>

        {/* IV. Biotecnología */}
        <Section id="biotecnologia" title="IV. Biotecnología mexicana: cultivo de tejidos, ADN y transformación genética" icon={Beaker}>
          <div className="space-y-6">
            <Collapsible title="8. García Chavarría, Del Villar Martínez y colaboradores — IPN, 2007">
              <p className="text-sm text-muted-foreground">
                Trabajo presentado en el XII Congreso Nacional de Biotecnología y Bioingeniería: <em>Sensibilidad del callo de Tagetes erecta a diferentes concentraciones de kanamicina</em>. El estudio utilizó cultivos celulares de cempasúchil para investigar las condiciones de selección necesarias en futuros experimentos de transformación genética. Su alcance fue metodológico.
              </p>
              <a href="https://smbb.mx/congresos%20smbb/morelia07/TRABAJOS/Area_II/Carteles/CII-88.pdf" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-purple-600 hover:text-purple-800 text-xs mt-2">
                <ExternalLink className="w-3 h-3" /> Consultar trabajo presentado en el congreso de 2007
              </a>
            </Collapsible>

            <Collapsible title="9. Fernando Bonilla Badía — Instituto Politécnico Nacional, 2012">
              <p className="text-sm text-muted-foreground">
                Tesis: <em>Análisis de los cambios estructurales de células in vitro de Tagetes erecta L. sometidas a biobalística</em>. Dirigida por Antonio Ruperto Jiménez Aparicio, en el Centro de Desarrollo de Productos Bióticos del IPN, en Yautepec, Morelos. El método de biobalística consiste en introducir material genético en células vegetales mediante micropartículas que transportan ADN. Se obtuvieron evidencias de expresión transitoria de un gen reportero. <strong>La tesis no demostró la regeneración de plantas transgénicas estables.</strong>
              </p>
              <a href="https://repositoriodigital.ipn.mx/bitstream/123456789/16176/1/Tesis%20M%20en%20C%20-FernadoBB.pdf" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-purple-600 hover:text-purple-800 text-xs mt-2">
                <ExternalLink className="w-3 h-3" /> Consultar tesis de Fernando Bonilla Badía
              </a>
            </Collapsible>

            <Collapsible title="10. Alfonso Membrilla Ochoa — Universidad Autónoma de Querétaro, 2013">
              <p className="text-sm text-muted-foreground">
                Tesis: <em>Caracterización molecular de ejemplares del género Tagetes y elaboración de su árbol filogenético</em>. Director: Andrés Cruz Hernández. Se utilizaron marcadores moleculares ITS, RAPD e ISSR. El trabajo reporta dos árboles basados en ITS para 35 individuos y cuatro análisis adicionales. Demuestra la capacidad de los laboratorios mexicanos para documentar relaciones genéticas mediante técnicas de ADN.
              </p>
              <a href="https://ri-ng.uaq.mx/handle/123456789/5318" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-purple-600 hover:text-purple-800 text-xs mt-2">
                <ExternalLink className="w-3 h-3" /> Consultar tesis y resultados moleculares
              </a>
            </Collapsible>

            <Collapsible title="11. Jesús Agustín García Ramírez — Universidad Autónoma de Querétaro, 2013–2014">
              <p className="text-sm text-muted-foreground">
                Tesis: <em>Establecimiento de un sistema de regeneración in vitro de cempaxúchitl (Tagetes erecta) vía organogénesis indirecta</em>. Director: Andrés Cruz Hernández. Se logró regenerar plantas a partir de fragmentos de hojas cultivados en condiciones controladas, con una supervivencia aproximada del 80% de las plántulas regeneradas. Los sistemas de regeneración vegetal son herramientas fundamentales para multiplicar genotipos seleccionados e implementar procedimientos de transformación genética.
              </p>
              <a href="https://ri-ng.uaq.mx/handle/123456789/6555" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-purple-600 hover:text-purple-800 text-xs mt-2">
                <ExternalLink className="w-3 h-3" /> Consultar investigación de regeneración in vitro
              </a>
            </Collapsible>

            <Collapsible title="12. Christian Iván Zapata Maldonado — Universidad Autónoma Chapingo, 2016">
              <p className="text-sm text-muted-foreground">
                Tesis: <em>Composición química y caracterización molecular de algunas especies de Tagetes</em>. Director: Miguel Ángel Serrato Cruz. Vincula el conocimiento genético de <em>Tagetes</em> con la identificación de sustancias vegetales que pueden tener aplicaciones agrícolas e industriales. La existencia y el título están confirmados en el registro universitario.
              </p>
              <a href="https://fitotecnia.posgrado.chapingo.edu.mx/mcba-tesis/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-purple-600 hover:text-purple-800 text-xs mt-2">
                <ExternalLink className="w-3 h-3" /> Consultar registro de tesis de Chapingo
              </a>
            </Collapsible>

            <div className="rounded-xl bg-emerald-50 border-2 border-emerald-300 p-4">
              <h3 className="font-semibold text-base text-foreground mb-2">13. Elidé Avilés Berzunza, Johny Avilez Montalvo, Reyna Gómez Villa y Gregorio Godoy Hernández — CICY, 2023</h3>
              <p className="text-sm text-muted-foreground mb-2">Estudio: <em>Transformation of Tagetes erecta L. with the GUS Reporter Gene Via Agrobacterium tumefaciens</em>. Publicado en el Journal of the Mexican Chemical Society, volumen 67, número 3, de 2023.</p>
              <div className="space-y-2 text-sm text-muted-foreground">
                <p>Esta investigación del Centro de Investigación Científica de Yucatán constituye uno de los avances biotecnológicos mexicanos más importantes identificados. Los investigadores trabajaron con la variedad comercial Marvel Orange y utilizaron <em>Agrobacterium tumefaciens</em> para introducir ADN en tejidos vegetales.</p>
                <p>A diferencia de los trabajos limitados al cultivo de callos y la expresión transitoria, aquí se obtuvo <strong className="text-foreground">evidencia de transformación genética estable</strong> en plántulas regeneradas, confirmada mediante tinción del gen reportero GUS y análisis por PCR del gen marcador NPTII.</p>
              </div>
              <div className="mt-3 bg-white rounded-lg p-3 border border-emerald-200 text-center">
                <p className="text-[10px] uppercase tracking-wider text-emerald-600 font-bold">Resultado científico · CICY</p>
                <p className="text-3xl font-heading font-bold text-emerald-700">40%</p>
                <p className="text-xs text-muted-foreground">Frecuencia de transformación genética reportada bajo las condiciones experimentales del estudio</p>
              </div>
              <p className="text-xs text-purple-700 mt-3"><strong>Aclaración:</strong> Utilizaron una variedad comercial extranjera como material experimental, pero no desarrollaron una variedad mexicana transgénica destinada al mercado ornamental.</p>
              <a href="https://doi.org/10.29356/jmcs.v67i3.2059" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-purple-600 hover:text-purple-800 text-xs mt-2">
                <ExternalLink className="w-3 h-3" /> Leer artículo científico del CICY
              </a>
            </div>
          </div>
        </Section>

        {/* V. Investigaciones recientes */}
        <Section id="investigaciones-recientes" title="V. Investigaciones recientes: genética molecular y diversidad mexicana" icon={Microscope}>
          <div className="space-y-6">
            <div className="rounded-xl bg-card border border-border p-4">
              <h3 className="font-semibold text-base text-foreground mb-2">14. Ramírez Arvizu, García Mateos, Serrato Cruz y colaboradores — Chapingo, Colegio de Postgraduados y U. de Guanajuato, 2025</h3>
              <p className="text-sm text-muted-foreground mb-2">Trabajo: <em>Análisis de relaciones genéticas entre genotipos silvestres y domesticados de Tagetes erecta L. mediante marcadores ISSR</em></p>
              <div className="space-y-2 text-sm text-muted-foreground">
                <p>El trabajo utilizó marcadores ISSR para comparar materiales de cempasúchil silvestre y cultivado procedentes de Oaxaca, Guerrero y el Estado de México. El análisis incluyó 47 individuos y 171 fragmentos ISSR, identificando diferentes agrupaciones genéticas.</p>
                <p>El análisis del ADN puede ayudar a seleccionar materiales genéticamente distintos para bancos de germoplasma, evitando conservar múltiples muestras casi idénticas mientras se pierden linajes diferentes.</p>
                <p className="text-xs text-purple-700"><strong>Nivel de evidencia:</strong> Comunicación en memorias de congreso; no debe equipararse automáticamente con un artículo de revista arbitrada.</p>
              </div>
              <a href="https://cinca.chapingo.mx/wp-content/cinca_2025/memoria_cinca_2025.pdf" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-purple-600 hover:text-purple-800 text-xs mt-2">
                <ExternalLink className="w-3 h-3" /> Consultar memoria científica del congreso 2025
              </a>
            </div>

            <div className="rounded-xl bg-card border border-border p-4">
              <h3 className="font-semibold text-base text-foreground mb-2">15. María Dolores Burgos González y Dulce María Galván Hernández — UAEH, 2025</h3>
              <p className="text-sm text-muted-foreground mb-2">Artículo: <em>¿Qué se sabe sobre la diversidad genética del cempoalxóchitl?</em> Publicado en la revista Herreriana, julio de 2025.</p>
              <div className="space-y-2 text-sm text-muted-foreground">
                <p>Las autoras revisan el conocimiento disponible sobre la variabilidad genética de <em>Tagetes</em> y destacan que todavía existen vacíos importantes en los estudios moleculares del género.</p>
                <p>Una observación merece atención especial: aunque México concentra una gran diversidad de especies y existe una historia bien documentada de domesticación del cempasúchil, algunas evidencias filogenéticas apuntan hacia un posible origen evolutivo sudamericano del género <em>Tagetes</em> en sentido amplio.</p>
                <p className="text-xs text-purple-700">El origen mesoamericano del cempasúchil cultivado no debe confundirse con afirmar que necesariamente todas las especies del género <em>Tagetes</em> evolucionaron originalmente en México.</p>
              </div>
              <a href="https://doi.org/10.29057/h.v7i2.13758" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-purple-600 hover:text-purple-800 text-xs mt-2">
                <ExternalLink className="w-3 h-3" /> Consultar revisión científica de la UAEH
              </a>
            </div>
          </div>
        </Section>

        {/* VI. Conservación */}
        <Section id="conservacion" title="VI. Conservación de germoplasma y variedades registradas en México" icon={Landmark}>
          <div className="space-y-6">
            <div className="rounded-xl bg-card border border-border p-4">
              <h3 className="font-semibold text-base text-foreground mb-2">16. La Red Cempoalxóchitl del SNICS — Iniciada en 2008</h3>
              <div className="space-y-2 text-sm text-muted-foreground">
                <p>El Servicio Nacional de Inspección y Certificación de Semillas (SNICS) informa que la Red Cempoalxóchitl inició actividades en 2008, con el objetivo de promover la investigación, conservación y aprovechamiento sostenible del género. La red reconoce alrededor de veinte especies prioritarias.</p>
                <p>Entre sus antecedentes se encuentra el trabajo de Miguel Ángel Serrato Cruz: <em>El recurso genético cempoalxóchitl (Tagetes spp.) de México: diagnóstico</em>, editado por Chapingo y entidades del sistema nacional de recursos fitogenéticos.</p>
              </div>
              <a href="https://www.gob.mx/cms/uploads/attachment/file/225091/El_recurso_gen_tico_del_cempoalxochitl__tagetes_spp__de_mexico__diagnostico_.pdf" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-purple-600 hover:text-purple-800 text-xs mt-2">
                <ExternalLink className="w-3 h-3" /> Consultar diagnóstico nacional del recurso genético Tagetes
              </a>
            </div>

            <div className="rounded-xl bg-amber-50 border-2 border-amber-300 p-4">
              <h3 className="font-semibold text-base text-foreground mb-2">17. Universidad Autónoma Chapingo — Registros oficiales de variedades mexicanas, 2009–2017</h3>
              <p className="text-sm text-muted-foreground mb-3">Los registros del SNICS y del Diario Oficial de la Federación permiten confirmar que la Universidad Autónoma Chapingo participó en la identificación y protección de variedades mexicanas de <em>Tagetes</em>:</p>
              <Table
                headers={['Variedad', 'Especie registrada', 'Título de obtentor']}
                rows={[
                  ['TECHCE', 'Tagetes erecta', '1627'],
                  ['SCARÚ', 'Tagetes filifolia', '1628'],
                  ['LIMÓN', 'Tagetes lemmonii', '1629'],
                  ['LAGUNA', 'Tagetes lacera', '1630'],
                  ['TURQUESA', 'Tagetes parryi', '1631'],
                  ['MORADA', 'Tagetes foetidissima', '1632'],
                  ['SANI', 'Tagetes micrantha', '1633'],
                  ['SAN PABLO', 'Tagetes lucida', '1634'],
                  ['JOAQUÍN', 'Tagetes lunulata', '1635'],
                ]}
              />
              <p className="text-sm text-muted-foreground mt-3">
                <strong className="text-foreground">Resultado relevante:</strong> La existencia de TECHCE demuestra que México ha desarrollado y registrado derechos sobre una variedad propia de la misma especie que utilizan las principales compañías semilleras internacionales. Esto contradice la idea de que las empresas extranjeras son las únicas capaces de generar obtenciones vegetales comercialmente protegibles.
              </p>
              <p className="text-xs text-purple-700 mt-2">La existencia de un título no demuestra que TECHCE esté ampliamente comercializada o que pueda sustituir directamente a cualquier híbrido extranjero.</p>
              <a href="https://dof.gob.mx/nota_detalle_popup.php?codigo=5476172" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-purple-600 hover:text-purple-800 text-xs mt-2">
                <ExternalLink className="w-3 h-3" /> Consultar los títulos mexicanos otorgados en 2017
              </a>
            </div>
          </div>
        </Section>

        {/* VII. Xochimilco */}
        <Section id="xochimilco" title="VII. Investigaciones actuales en Xochimilco y otras áreas aplicadas" icon={Leaf}>
          <div className="space-y-6">
            <div className="rounded-xl bg-card border border-border p-4">
              <h3 className="font-semibold text-base text-foreground mb-2">18. Gerardo Daniel García Jiménez — UAM-Xochimilco y CORENADR, 2026</h3>
              <p className="text-sm text-muted-foreground mb-2">Reporte: <em>Monitoreo del cultivo de Tagetes erecta y Tagetes patula producidos en invernadero por la CORENADR</em></p>
              <div className="space-y-2 text-sm text-muted-foreground">
                <p>Realizado bajo la asesoría de Miguel Ángel Delgado Reyes y Diana Carolina Franco Vásquez, en la Universidad Autónoma Metropolitana, Unidad Xochimilco. El documento fue incorporado al repositorio universitario el 7 de octubre de 2026.</p>
                <p>Describe actividades de monitoreo agronómico y apoyo a un proyecto de mejoramiento genético de <em>Tagetes erecta</em> y <em>Tagetes patula</em> desarrollado en instalaciones de CORENADR. Documenta actividades institucionales recientes relacionadas con mejoramiento y producción de cempasúchil en la Ciudad de México.</p>
              </div>
              <a href="https://repositorio.xoc.uam.mx/jspui/handle/123456789/55431" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-purple-600 hover:text-purple-800 text-xs mt-2">
                <ExternalLink className="w-3 h-3" /> Consultar reporte completo de UAM-Xochimilco 2026
              </a>
            </div>

            <div className="rounded-xl bg-card border border-border p-4">
              <h3 className="font-semibold text-base text-foreground mb-2">19. Investigación fitopatológica mexicana — 2021</h3>
              <p className="text-sm text-muted-foreground mb-2">Identificación molecular de enfermedades del cempasúchil</p>
              <div className="space-y-2 text-sm text-muted-foreground">
                <p>Un trabajo publicado en la Revista Mexicana de Fitopatología estudió una cepa bacteriana denominada <em>Pseudomonas syringae</em> LF2012, asociada con manchas foliares en cempasúchil. Los investigadores utilizaron análisis bioquímicos, secuencias del ARN ribosomal 16S y técnicas moleculares para caracterizarla.</p>
                <p>Tiene aplicación potencial para el desarrollo de variedades resistentes y estrategias de manejo fitosanitario basadas en la identificación precisa de patógenos.</p>
              </div>
              <a href="https://www.scielo.org.mx/scielo.php?pid=S0185-33092021000300493&script=sci_arttext" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-purple-600 hover:text-purple-800 text-xs mt-2">
                <ExternalLink className="w-3 h-3" /> Consultar artículo sobre enfermedad bacteriana del cempasúchil
              </a>
            </div>
          </div>
        </Section>

        {/* VIII. Científicos e instituciones */}
        <Section id="cientificos" title="VIII. Principales científicos e instituciones de la investigación mexicana" icon={Users}>
          <Table
            headers={['Investigador/a', 'Institución', 'Área documentada']}
            rows={[
              ['Miguel Ángel Serrato Cruz', 'U. Autónoma Chapingo', 'Domesticación, cruzamientos, genética, diversidad y aprovechamiento'],
              ['Salvador Miranda Colín', 'Colegio de Postgraduados', 'Genética y reproducción de poblaciones'],
              ['Fernando Castillo González', 'Colegio de Postgraduados', 'Cruzamientos y genética vegetal'],
              ['Víctor A. González Hernández', 'Colegio de Postgraduados', 'Crecimiento vegetal y domesticación'],
              ['José Luis Sánchez Millán', 'UNAM', 'Carotenoides, variabilidad y aplicaciones industriales'],
              ['Alma Angélica del Villar Martínez', 'IPN', 'Biotecnología y biosíntesis de carotenoides'],
              ['Pablo Emilio Vanegas Espinoza', 'IPN', 'Biología molecular y biotecnología vegetal'],
              ['Antonio Ruperto Jiménez Aparicio', 'IPN', 'Cultivo celular, biobalística y análisis microscópico'],
              ['Andrés Cruz Hernández', 'U. Autónoma de Querétaro', 'Regeneración vegetal y caracterización molecular'],
              ['Gregorio Godoy Hernández', 'CICY', 'Transformación genética estable'],
              ['María Dolores Burgos González', 'UAEH', 'Diversidad genética y manejo tradicional'],
              ['Dulce María Galván Hernández', 'UAEH', 'Etnobiología, genética y conservación vegetal'],
            ]}
          />
          <p className="text-xs text-muted-foreground mt-3">Esta relación no constituye un listado exhaustivo. Identifica a quienes aparecen en fuentes académicas verificadas durante esta revisión.</p>
        </Section>

        {/* IX. Cronología */}
        <Section id="cronologia" title="IX. Cronología general de los avances científicos mexicanos" icon={FileText}>
          <div className="space-y-3">
            {[
              ['1990', 'Estudios de Serrato Cruz sobre mejoramiento tradicional y selección campesina'],
              ['1992–1995', 'Colecta y caracterización de diversidad floral por Galicia Fuentes'],
              ['1998', 'Estudios de crecimiento y domesticación de T. erecta y T. patula'],
              ['1999–2000', 'Evaluación de genotipos de porte bajo, cruzamientos y ploidía'],
              ['2007', 'Investigaciones del IPN sobre cultivo celular y carotenoides'],
              ['2008', 'Caracterización de germoplasma mexicano y Red Cempoalxóchitl'],
              ['2011–2017', 'Solicitudes y títulos de obtentor mexicanos, incluido TECHCE'],
              ['2012', 'Investigación de biobalística del IPN'],
              ['2013–2014', 'Caracterización molecular y regeneración en la UAQ'],
              ['2016', 'Tesis de caracterización química y molecular en Chapingo'],
              ['2023', 'Transformación genética estable en el CICY'],
              ['2025', 'Estudios de relaciones genéticas con marcadores ISSR'],
              ['2026', 'Reporte de monitoreo y mejoramiento en UAM-Xochimilco y CORENADR'],
            ].map(([periodo, hecho], i) => (
              <motion.div key={i} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.03 }} className="flex gap-3">
                <div className="flex-shrink-0 w-3 h-3 rounded-full bg-purple-500 mt-1.5" />
                <div>
                  <span className="text-xs font-bold text-purple-700">{periodo}</span>
                  <p className="text-sm text-muted-foreground">{hecho}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </Section>

        {/* X. Análisis */}
        <Section id="analisis" title="X. Análisis científico: ¿qué ha logrado México y qué falta?" icon={Microscope}>
          <div className="space-y-4 text-sm text-muted-foreground leading-relaxed">
            <p>La evidencia revisada permite establecer que México dispone de conocimientos científicos y antecedentes experimentales en las principales áreas necesarias para desarrollar un programa propio de mejoramiento del cempasúchil.</p>
            <p>Se han documentado materiales silvestres y cultivados con variación morfológica, poblaciones con distintas características reproductivas, genotipos de porte bajo, diferencias en el contenido de carotenoides, métodos de regeneración vegetal y procedimientos de transformación genética estable. También existen registros nacionales de variedades y trabajos recientes de caracterización molecular.</p>
            <p>Sin embargo, la existencia de una investigación experimental no significa necesariamente que sus resultados hayan llegado al mercado. La identificación de una planta prometedora tampoco equivale a desarrollar una variedad comercial estable, producir semillas certificadas o establecer una red de distribución.</p>
            <p>Tampoco sería correcto sostener que la investigación mexicana carece de capacidad tecnológica: los resultados de Chapingo, IPN, UAQ y CICY demuestran lo contrario. El aspecto que necesita mayor investigación es la transferencia de esos conocimientos al sector productivo y la magnitud real del aprovechamiento comercial de las variedades desarrolladas por instituciones mexicanas.</p>
            <p>La investigación mexicana sobre el cempasúchil podría servir no solamente para crear flores comercialmente competitivas, sino también para conservar el patrimonio vegetal asociado con las prácticas agrícolas tradicionales.</p>
          </div>
        </Section>

        {/* Conclusión */}
        <Section id="conclusion" title="Conclusión científica del apartado" icon={BookOpen}>
          <div className="space-y-4 text-sm text-muted-foreground leading-relaxed">
            <p className="text-base font-medium text-foreground">El mejoramiento genético mexicano del cempasúchil</p>
            <p>La revisión de investigaciones realizadas por universidades y centros científicos mexicanos demuestra que existe una trayectoria nacional documentada de estudios sobre domesticación, reproducción, diversidad, mejoramiento y biotecnología del género <em>Tagetes</em>, particularmente de <em>Tagetes erecta</em>.</p>
            <p>Las investigaciones iniciadas durante las últimas décadas del siglo XX identificaron diferencias reproductivas y morfológicas entre poblaciones silvestres y cultivadas. Posteriormente, trabajos de citogenética, cruzamientos y caracterización de germoplasma demostraron la existencia de variabilidad potencialmente aprovechable.</p>
            <p>Los estudios sobre carotenoides realizados por investigadores de Chapingo, UNAM e IPN confirmaron diferencias significativas entre materiales mexicanos. La investigación biotecnológica del IPN, la UAQ y el CICY permitió establecer métodos de cultivo celular, regeneración vegetal y transformación genética.</p>
            <p>Asimismo, los registros de variedades obtenidos por Chapingo confirman que México ha desarrollado obtenciones vegetales propias y ha utilizado instrumentos jurídicos de protección de variedades.</p>
            <p className="font-medium text-foreground">Estos resultados permiten afirmar que la capacidad científica mexicana para investigar y mejorar genéticamente el cempasúchil está demostrada, aunque no puede equipararse automáticamente con una industria nacional consolidada de semillas ornamentales competitivas a escala internacional.</p>
            <p>La diferencia entre capacidad científica y aprovechamiento económico constituye uno de los problemas estratégicos que deben investigarse. El patrimonio genético mexicano no representa únicamente una reserva de características para futuras innovaciones empresariales: también constituye una fuente de información evolutiva, diversidad biológica y conocimientos agrícolas asociados con generaciones de comunidades que han conservado las plantas.</p>
            <p className="font-medium text-foreground">La investigación mexicana demuestra que el cempasúchil no solamente puede conservarse como símbolo cultural: también puede constituir la base de una estrategia nacional de investigación, innovación y soberanía genética.</p>
          </div>
        </Section>

        {/* Fuentes */}
        <Section id="fuentes" title="Fuentes mexicanas prioritarias" icon={BookOpen}>
          <div className="space-y-3">
            {[
              ['Serrato Cruz y colaboradores (2000)', 'Cruzamiento intraespecífico en el cempoalxóchitl', 'https://doi.org/10.35196/rfm.2000.1.69'],
              ['Del Villar Martínez y colaboradores (2007)', 'Carotenoides en Tagetes erecta L. La modificación genética como alternativa', 'https://doi.org/10.35196/rfm.2007.2.109'],
              ['Serrato Cruz y colaboradores (2008)', 'Carotenoides y características morfológicas en cabezuelas de muestras mexicanas', 'https://doi.org/10.35196/rfm.2008.Especial_3.67'],
              ['Avilés Berzunza y colaboradores (2023)', 'Transformation of Tagetes erecta L. with the GUS Reporter Gene', 'https://doi.org/10.29356/jmcs.v67i3.2059'],
              ['Burgos González y Galván Hernández (2025)', '¿Qué se sabe sobre la diversidad genética del cempoalxóchitl?', 'https://doi.org/10.29057/h.v7i2.13758'],
              ['UAM-Xochimilco y CORENADR (2026)', 'Monitoreo del cultivo de Tagetes erecta y Tagetes patula en invernadero', 'https://repositorio.xoc.uam.mx/jspui/handle/123456789/55431'],
            ].map(([autor, titulo, url], i) => (
              <div key={i} className="flex gap-3 text-sm border-b border-border pb-2">
                <span className="font-bold text-purple-700 flex-shrink-0 w-8">{i + 1}</span>
                <div>
                  <p className="text-foreground font-medium">{autor}</p>
                  <p className="text-muted-foreground italic">{titulo}</p>
                  <a href={url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-0.5 text-purple-600 hover:text-purple-800 text-xs mt-1">
                    <ExternalLink className="w-3 h-3" /> Consultar fuente
                  </a>
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* Footer */}
        <footer className="text-center text-xs text-muted-foreground pt-4 border-t border-border">
          <p>Santuario Ajolote · CIMA A.C. — Anexo informativo: Ciencia mexicana del cempasúchil, corte 2026.</p>
          <p className="mt-1">Este apartado queda enfocado exclusivamente en la investigación científica realizada en México, sin mezclarla con los programas de patentes y comercialización de empresas extranjeras.</p>
          <Link to="/observatorio-cempasuchil" className="inline-flex items-center gap-1 text-purple-600 hover:text-purple-800 text-xs mt-3">
            <ArrowLeft className="w-3 h-3" /> Volver al Observatorio Cempasúchil
          </Link>
        </footer>

      </div>
    </div>
  );
}