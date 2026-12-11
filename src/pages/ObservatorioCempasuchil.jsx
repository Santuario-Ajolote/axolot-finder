import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowLeft, ExternalLink, Flower2, AlertTriangle, Scale, FlaskConical, Leaf, Users, DollarSign, Sprout, BookOpen, Microscope, ChevronDown, ChevronUp, FileText, Download, Skull, TrendingUp, BarChart3 } from 'lucide-react';
import SeoHead from '@/components/SEO/SeoHead';
import { getPageSeo } from '@/lib/seoConfig';
import CempasuchilInfographicMap from '@/components/cempasuchil/CempasuchilInfographicMap';
import CandlestickChart from '@/components/cempasuchil/CandlestickChart';
import CempasuchilImageDivider from '@/components/cempasuchil/CempasuchilImageDivider';
import DiaDeMuertosDivider from '@/components/cempasuchil/DiaDeMuertosDivider';
import ToxicologiaEcotoxicologia from '@/components/cempasuchil/ToxicologiaEcotoxicologia';
import InvestigacionEconomica from '@/components/cempasuchil/InvestigacionEconomica';
import ConclusionGeneralCempasuchil from '@/components/cempasuchil/ConclusionGeneralCempasuchil';
import LeyendaBanner from '@/components/cempasuchil/LeyendaBanner';
import NarrativaCirculacion from '@/components/cempasuchil/NarrativaCirculacion';
import FitomejoradoresBanner from '@/components/cempasuchil/FitomejoradoresBanner';
import {
  META, SEMAFORO, HISTORIA_PRECONQUISTA, LEYENDA,
  EXPEDIENTE_BIOPIRATERIA, TABLA_PATENTES, MECANISMOS_PROTECCION,
  FITOMEJORADORES, CALENDARIO_AGRONOMICO, INSUMOS_UAM, TABLA_VEGETATIVA_UAM,
  TABLA_FLORACION_UAM, KIT_GUBERNAMENTAL, PRECIOS_COMERCIALES, ECONOMIA_MACETA,
  PRODUCCION_2026, ANP_DATA, PROGRAMAS, EXPEDIENTE_QUIMICO,
  ANTECEDENTES_CONTAMINACION, RIESGOS_ECOLOGICOS, HIPOTESIS_CAUSAL,
  PROTAGONISTAS, EMPRESAS, BIBLIOGRAFIA, IMPACTOS,
} from '@/lib/cempasuchilContent';
import {
  PRECIOS_CANDLESTICK, PRODUCCION_ANUAL_CANDLESTICK, COSTOS_INSUMOS_CANDLESTICK,
  PRODUCCION_DELEGACION, RESIDUOS_PLAGUICIDAS, SEMILLAS_MERCADO,
  CEMPASUCHIL_IMAGES, GALERIA_IMAGENES,
} from '@/lib/cempasuchilStats';

const iconMap = { Leaf, Users, DollarSign, Sprout };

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

export default function ObservatorioCempasuchil() {
  const { i18n } = useTranslation();
  const [activeNav, setActiveNav] = useState('resumen');

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setActiveNav(id);
  };

  const seo = getPageSeo('observatorioCempasuchil', i18n.language || 'es');

  // Enriquecer schema con campos académicos específicos
  if (seo.schema) {
    const scholarlyNode = seo.schema['@graph']?.find(n => n['@type'] === 'ScholarlyArticle');
    if (scholarlyNode) {
      scholarlyNode.headline = seo.title;
      scholarlyNode.datePublished = '2026-10-22';
      scholarlyNode.dateModified = '2026-10-25';
      scholarlyNode.inLanguage = i18n.language === 'en' ? 'en-US' : 'es-MX';
      scholarlyNode.author = { '@type': 'Organization', name: 'Santuario Ajolote · CIMA A.C.' };
      scholarlyNode.about = [
        { '@type': 'Thing', name: 'Cempasúchil' },
        { '@type': 'Thing', name: 'Biopiratería' },
        { '@type': 'Thing', name: 'Toxicología Ambiental' },
        { '@type': 'Thing', name: 'Ecotoxicología' },
        { '@type': 'Place', name: 'Xochimilco', address: { '@type': 'PostalAddress', addressLocality: 'Ciudad de México', addressCountry: 'MX' } },
      ];
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <SeoHead {...seo} />

      {/* Breadcrumb */}
      <div className="bg-purple-900 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-2 flex items-center gap-2 text-xs">
          <Link to="/" className="hover:text-amber-300">Inicio</Link>
          <span>›</span>
          <Link to="/science" className="hover:text-amber-300">Observatorio</Link>
          <span>›</span>
          <span className="text-amber-300">Cempasúchil: Biopiratería</span>
        </div>
      </div>

      {/* Hero infográfico estilo mapa visual */}
      <CempasuchilInfographicMap onNavigate={scrollTo} />

      {/* Nota editorial */}
      <div className="bg-purple-50 border-l-4 border-purple-500 mx-4 sm:mx-6 mt-6 rounded-r-lg">
        <div className="max-w-6xl mx-auto px-4 py-3">
          <p className="text-xs text-purple-900 leading-relaxed">
            <strong>Nota editorial:</strong> {META.notaEditorial}
          </p>
          <p className="text-xs text-purple-800 mt-2">
            <strong>Ámbito prioritario:</strong> {META.ambito}
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-12">

        {/* RESUMEN */}
        <Section id="resumen" title="Introducción" icon={BookOpen}>
          <div className="space-y-4 text-sm text-muted-foreground leading-relaxed">
            <p className="text-base sm:text-lg font-medium text-foreground leading-relaxed">
              Cada noviembre, Xochimilco se cubre de naranja. El cempasúchil florece para el Día de Muertos, pero detrás de la flor sagrada hay una historia de apropiación genética, dependencia económica y un humedal que se muere.
            </p>

            <p>
              Este reportaje sigue el rastro del cempasúchil desde los códices prehispánicos hasta los laboratorios de mejoramiento en Japón, Estados Unidos e Israel. Documenta la <strong className="text-foreground">recolección colonial de Tagetes erecta</strong>, el fitomejoramiento extranjero que produjo variedades comerciales, una <strong className="text-foreground">patente estadounidense sobre un híbrido de la especie</strong> y el empleo actual de semilla F1 en las chinampas de Xochimilco. No permite afirmar, sin documentación complementaria, que cada semilla se robó, que toda variedad esté patentada o que la venta actual sea ilícita.
            </p>

            <p>
              El cempasúchil no llegó a México desde China, África o Europa. <strong className="text-foreground">Tiene origen mesoamericano</strong> y su uso ritual fue registrado en el siglo XVI. Lo que hoy circula entre continentes son variedades mejoradas, semillas híbridas F1, tecnologías de cultivo y cadenas comerciales que capturan más valor que el chinampero que siembra la tierra.
            </p>

            <p>
              La investigación rastrea el dinero detrás de la flor: una semillera japonesa que invierte en una empresa israelí, un conglomerado controlado desde China que integra genética ornamental y agroquímicos de origen israelí, una empresa privada de Iowa que patentó una línea de cempasúchil por su contenido de luteína. Seis empresas, dos circuitos de capital y una pregunta incómoda: <em>¿quién se queda con el dinero del cempasúchil mexicano?</em>
            </p>

            <p>
              El punto ambiental más relevante no es sostener sin pruebas que el cempasúchil contamina los canales, sino que la intensificación de la agricultura junto al agua puede movilizar nutrientes y residuos de productos fitosanitarios. Estudios de la UNAM confirmaron antecedentes regionales de plaguicidas organoclorados en el humedal, y experimentos directos con <em>Ambystoma mexicanum</em> demostraron alteraciones en desarrollo, supervivencia y morfología bajo exposición controlada a ciertos organofosforados. El ajolote, especie endémica en peligro crítico de extinción, es el centinela de ese deterioro.
            </p>

            <p>
              Lo que sigue es un mapa de la investigación: historia, biopiratería, patentes, empresas, insumos, producción, toxicología humana, ecotoxicología del ajolote, investigación económica y conclusión general. Cada sección distingue lo documentado de la hipótesis, y la ética editorial exige la misma presunción de inocencia que la justicia: la carga de la prueba.
            </p>
          </div>
        </Section>

        {/* HISTORIA */}
        <Section id="historia" title="Historia: de la planta sagrada a la industria de la flor" icon={Flower2}>
          <div className="space-y-6">
            <div>
              <h3 className="font-semibold text-base text-foreground mb-2">{HISTORIA_PRECONQUISTA.titulo}</h3>
              <div className="space-y-2 text-sm text-muted-foreground">
                {HISTORIA_PRECONQUISTA.parrafos.map((p, i) => <p key={i}>{p}</p>)}
              </div>
            </div>

            <LeyendaBanner />

            <NarrativaCirculacion />
          </div>
        </Section>

        {/* BIOPIRATERÍA */}
        <FitomejoradoresBanner />
        <Section id="biopirateria" title="Expediente Central: Biopiratería y Apropiación del Patrimonio Genético" icon={Scale}>
          <article className="rounded-xl border border-purple-200 bg-white shadow-sm overflow-hidden">
            {/* Cabecera de expediente */}
            <div className="border-b-2 border-purple-300 bg-purple-50 px-4 sm:px-6 py-3 flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-purple-700">
                <FileText className="w-3 h-3" /> Expediente documental
              </span>
              <span className="text-[10px] font-mono text-purple-500">CASO: BIOPIRATERÍA · TAGETES ERECTA</span>
            </div>

            <div className="px-4 sm:px-6 py-5 sm:py-6 space-y-6 text-sm sm:text-[15px] text-muted-foreground leading-relaxed">
              {EXPEDIENTE_BIOPIRATERIA.secciones.map((sec, i) => (
                <div key={i} className="space-y-3">
                  <h3 className="font-heading text-lg sm:text-xl font-bold text-foreground flex items-baseline gap-2">
                    <span className="text-purple-600 font-mono text-base">{sec.id}.</span>
                    <span>{sec.titulo}</span>
                  </h3>
                  <div className="space-y-3">
                    {sec.parrafos.map((p, j) => (
                      <p key={j} className={j === 0 && i === 0 ? 'first-letter:font-heading first-letter:text-4xl first-letter:font-bold first-letter:text-purple-700 first-letter:mr-1.5 first-letter:float-left first-letter:leading-[0.8] first-letter:mt-1' : ''}>
                        {p}
                      </p>
                    ))}
                  </div>
                </div>
              ))}

              {/* Pull quote */}
              <blockquote className="border-l-4 border-amber-400 bg-amber-50/60 px-4 py-3 my-2">
                <p className="font-heading text-base sm:text-lg font-semibold text-purple-900 italic leading-snug">
                  "El origen americano se disimuló bajo denominaciones como «African marigold» y «French marigold»."
                </p>
              </blockquote>

              {/* Caja editorial */}
              <div className="rounded-lg border border-emerald-300 bg-emerald-50 px-4 py-4">
                <div className="flex items-center gap-1.5 mb-2">
                  <Scale className="w-3.5 h-3.5 text-emerald-700" />
                  <h4 className="font-heading text-sm font-bold text-emerald-900 uppercase tracking-wide">Nota de método · Carga de la prueba</h4>
                </div>
                <p className="text-sm text-emerald-900 leading-relaxed">
                  <strong className="font-semibold">¿Qué se necesitaría para sostener jurídicamente biopiratería?</strong> La discusión puede estudiar origen biocultural, consentimiento, acuerdos de acceso y participación justa en beneficios, derechos del agricultor, titulares de patentes y trazabilidad de las líneas parentales. El Protocolo de Nagoya entró en vigor en 2014 y no convierte de forma automática en ilegales todas las colectas coloniales. Una patente sobre una variedad nueva tampoco prueba por sí sola una extracción originaria ilegal.
                </p>
              </div>
            </div>
          </article>
        </Section>

        {/* PATENTES */}
        <Section id="patentes" title="Patentes y Mecanismos de Protección" icon={Scale}>
          <div className="space-y-6">
            <div>
              <h3 className="font-semibold text-base text-foreground mb-3">Expedientes industriales concretos</h3>
              <Table
                headers={['Expediente', 'Solicitante', 'Inventor', 'Rasgos reivindicados', 'Vigencia', 'Qué demuestra']}
                rows={TABLA_PATENTES.map(p => [p.expediente, p.solicitante, p.inventor, p.rasgos, p.vigencia, p.demuestra])}
              />
            </div>

            <div>
              <h3 className="font-semibold text-base text-foreground mb-3">Patente, título de obtentor y control de parentales: qué significan y qué no</h3>
              <Table
                headers={['Mecanismo', 'Qué significa', 'Qué NO demuestra']}
                rows={MECANISMOS_PROTECCION.map(m => [m.mecanismo, m.significa, m.noDemuestra])}
              />
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
              <p className="text-sm text-blue-900">
                <strong>SNICS (2017):</strong> 18 variedades de Tagetes protegidas mediante título de obtentor y 30 inscritas en el Catálogo Nacional. Son cifras históricas, no inventario certificado de 2026.
              </p>
            </div>
          </div>
        </Section>

        {/* FITOMEJORAMIENTO */}
        <Section id="fitomejoramiento" title="Fitomejoramiento: de la vara alta a la maceta compacta" icon={Flower2}>
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground">
              Flor de corte y flor de maceta no constituyen necesariamente dos especies distintas. La selección de plantas de porte bajo, ramificadas y con floración homogénea ofrece macetas comercialmente uniformes; las variedades altas son más apropiadas para tallo largo, ramos y manojos. Un híbrido F1 proviene de un cruzamiento controlado de parentales seleccionados; no debe describirse automáticamente como transgénico.
            </p>

            <Table
              headers={['Agente / país', 'Contribución documentada', 'Implicación para México']}
              rows={FITOMEJORADORES.map(f => [f.agente, f.contribucion, f.implicacion])}
            />

            <div className="rounded-xl bg-card border border-border p-4">
              <h4 className="font-semibold text-sm text-foreground mb-2">¿Por qué un agricultor puede tener que comprar la semilla año tras año?</h4>
              <p className="text-sm text-muted-foreground">
                En los híbridos comerciales F1, las semillas obtenidas de esas mismas plantas, cuando son fértiles, pueden producir una generación F2 segregante, con alturas, colores y tiempos de floración distintos. La dependencia de recompra puede deberse a la pérdida de uniformidad comercial y a que las empresas conservan las líneas parentales. No es correcto decir que todas las plantas F1 "no se pueden reproducir".
              </p>
            </div>

          </div>
        </Section>

        {/* PROTAGONISTAS */}
        <CempasuchilImageDivider
          image={CEMPASUCHIL_IMAGES.jonMondry}
          title="John Mondry"
          subtitle="Científico pionero de los híbridos F1 y la esterilidad masculina en Tagetes. Su trabajo permitió el cruzamiento controlado a escala comercial."
        />
        <Section id="protagonistas" title="Protagonistas: Perfiles Históricos y Científicos" icon={Users}>
          <div className="space-y-3">
            {PROTAGONISTAS.map((p, i) => (
              <Collapsible key={i} title={`${p.nombre} (${p.periodo}) — ${p.rol}`}>
                <p className="text-sm text-muted-foreground">{p.contribucion}</p>
              </Collapsible>
            ))}
          </div>
        </Section>

        {/* EMPRESAS */}
        <div className="grid sm:grid-cols-2 gap-4 mb-6">
          <CempasuchilImageDivider
            image={CEMPASUCHIL_IMAGES.sakataCompany}
            title="Sakata Seed Corporation"
            subtitle="Variedad comercial de Tagetes erecta para flor de corte. Segmentación internacional del mismo recurso biológico americano."
          />
          <CempasuchilImageDivider
            image={CEMPASUCHIL_IMAGES.panamericanSeeds}
            title="PanAmerican Seed"
            subtitle="Serie Marvel II, híbrido F1 de T. erecta: porte 41-46 cm, flores de 8-9 cm. Vínculo comercial directo con líneas reportadas en México."
          />
        </div>
        <Section id="empresas" title="Empresas: del Vivero Familiar a las Redes Globales" icon={Scale}>
          <div className="space-y-3">
            {EMPRESAS.map((e, i) => (
              <div key={i} className="rounded-xl bg-card border border-border p-4">
                <div className="flex items-center gap-2 mb-2">
                  <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-purple-100 text-purple-700">{e.pais}</span>
                  <h3 className="font-semibold text-sm text-foreground">{e.nombre}</h3>
                </div>
                <p className="text-sm text-muted-foreground">{e.descripcion}</p>
              </div>
            ))}
          </div>
        </Section>

        {/* INSUMOS Y KITS */}
        <CempasuchilImageDivider
          image={CEMPASUCHIL_IMAGES.fumigacionSinEquipo}
          title="Fumigación sin equipo de protección"
          subtitle="La aplicación de productos fitosanitarios sin EPI adecuado representa un riesgo de exposición directa para los productores y de dispersión hacia los canales del humedal."
        />
        <Section id="insumos" title="Insumos, Kits Fitosanitarios y Precios" icon={FlaskConical}>
          <div className="space-y-6">
            {/* Calendario agronómico */}
            <div>
              <h3 className="font-semibold text-base text-foreground mb-3">Calendario agronómico y presión ambiental plausible</h3>
              <Table
                headers={['Etapa', 'Operaciones observables', 'Presión ambiental plausible']}
                rows={CALENDARIO_AGRONOMICO.map(c => [c.etapa, c.operaciones, c.presionAmbiental])}
              />
            </div>

            {/* Insumos UAM */}
            <CempasuchilImageDivider
              image={CEMPASUCHIL_IMAGES.riegoFertilizacion}
              title="Riego y fertilización del cempasúchil"
              subtitle="La aplicación manual de soluciones nutritivas es una práctica cotidiana en los viveros de Xochimilco durante la temporada de cultivo."
            />
            <div>
              <h3 className="font-semibold text-base text-foreground mb-2">{INSUMOS_UAM.titulo}</h3>
              <div className="bg-purple-50 border-l-4 border-purple-500 p-3 rounded-r-lg mb-3">
                <p className="text-xs text-purple-900"><strong>NOTA DE MÉTODO:</strong> {INSUMOS_UAM.nota}</p>
              </div>
              <Table
                headers={['Etapa del ciclo', 'Sustancia / insumo documentado', 'Cómo y cuándo se aplicó']}
                rows={INSUMOS_UAM.etapas.map(e => [e.etapa, e.sustancia, e.aplicacion])}
              />
            </div>

            {/* Tablas de cantidades */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <h4 className="font-semibold text-sm text-foreground mb-2">Etapa vegetativa — UAM (g/1100 L)</h4>
                <Table headers={['Ingrediente', 'Masa']} rows={TABLA_VEGETATIVA_UAM.map(r => [r.ingrediente, r.masa])} />
              </div>
              <div>
                <h4 className="font-semibold text-sm text-foreground mb-2">Fase floral — UAM (g/1000 L)</h4>
                <Table headers={['Ingrediente', 'Masa']} rows={TABLA_FLORACION_UAM.map(r => [r.ingrediente, r.masa])} />
              </div>
            </div>

            {/* Kit gubernamental */}
            <div>
              <h3 className="font-semibold text-base text-foreground mb-2">{KIT_GUBERNAMENTAL.titulo}</h3>
              <p className="text-sm text-muted-foreground mb-2">{KIT_GUBERNAMENTAL.intro}</p>
              <Table
                headers={['Componente reportado', 'Función agronómica común', 'Dato faltante para cuantificar riesgo']}
                rows={KIT_GUBERNAMENTAL.componentes.map(c => [c.componente, c.funcion, c.datoFaltante])}
              />
              <div className="mt-3 bg-red-50 border-l-4 border-red-500 p-3 rounded-r-lg">
                <p className="text-xs text-red-900"><strong>Advertencia de compatibilidad:</strong> {KIT_GUBERNAMENTAL.advertencia}</p>
              </div>
            </div>

            {/* Precios comerciales */}
            <div>
              <h3 className="font-semibold text-base text-foreground mb-3">Precios comerciales de referencia (NO evidencia de uso local)</h3>
              <Table
                headers={['Categoría / ejemplo', 'Unidad y precio', 'Lectura correcta']}
                rows={PRECIOS_COMERCIALES.map(p => [p.categoria, p.unidad, p.lectura])}
              />
            </div>
          </div>
        </Section>

        {/* PRODUCCIÓN 2026 */}
        <CempasuchilImageDivider
          image={CEMPASUCHIL_IMAGES.produccionViveros}
          title="Producción en viveros de San Luis"
          subtitle="Interior de invernadero con miles de macetas dispuestas en hileras simétricas. La intensificación productiva coincide con el pico estacional de Día de Muertos."
        />
        <Section id="produccion" title="Producción 2026, Superficie Protegida y Dinero Público" icon={FileText}>
          <div className="space-y-4">
            <Table
              headers={['Indicador', 'Dato reportado', 'Cautela']}
              rows={PRODUCCION_2026.map(p => [p.indicador, p.dato, p.cautela])}
            />

            <div>
              <h3 className="font-semibold text-base text-foreground mb-2">{ANP_DATA.titulo}</h3>
              <div className="space-y-2 text-sm text-muted-foreground">
                {ANP_DATA.parrafos.map((p, i) => <p key={i}>{p}</p>)}
              </div>
            </div>

            <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4">
              <h4 className="font-semibold text-sm text-emerald-900 mb-1">{PROGRAMAS.titulo}</h4>
              <p className="text-sm text-emerald-800">{PROGRAMAS.texto}</p>
            </div>
          </div>
        </Section>

        {/* Anexos de Toxicología y Ecotoxicología */}
        <div className="space-y-10">
          <ToxicologiaEcotoxicologia />
        </div>

        {/* Investigación Económica Internacional */}
        <InvestigacionEconomica />

        {/* CONCLUSIÓN GENERAL */}
        <ConclusionGeneralCempasuchil />

        {/* BIBLIOGRAFÍA */}
        <Section id="bibliografia" title="Bibliografía y Fuentes Consultables" icon={BookOpen}>
          <p className="text-xs text-muted-foreground mb-4">
            Fuentes abiertas consultadas al 22 de octubre de 2026. Las entradas muestran descripción y URL verificable; algunos registros de patentes pueden actualizar su estado jurídico.
          </p>
          <div className="space-y-2">
            {BIBLIOGRAFIA.map((b, i) => (
              <div key={i} className="flex gap-3 text-sm border-b border-border pb-2">
                <span className="font-bold text-purple-700 flex-shrink-0 w-8">{b.id}</span>
                <div>
                  <span className="text-muted-foreground">{b.ref}</span>
                  {b.url && (
                    <a href={b.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-0.5 text-purple-600 hover:text-purple-800 ml-1 text-xs">
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* Footer */}
        <footer className="text-center text-xs text-muted-foreground pt-4 border-t border-border">
          <p>Santuario Ajolote · CIMA A.C. — Investigación documental, corte 25 de octubre de 2026.</p>
          <p className="mt-1">Prohibida la atribución individual de contaminación sin evidencia analítica y derecho de respuesta.</p>
        </footer>

      </div>
    </div>
  );
}