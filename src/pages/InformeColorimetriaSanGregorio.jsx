import React from 'react';
import { motion } from 'framer-motion';
import { FlaskConical, MapPin, Target, Microscope, Droplets, Waves, CloudRain, Leaf, AlertTriangle } from 'lucide-react';
import SeoHead from '@/components/SEO/SeoHead';
import InformeHero from '@/components/informe-colorimetria/InformeHero';
import InformeIndex from '@/components/informe-colorimetria/InformeIndex';
import { TablaEventos, TablaResumenDiferencias, TablaParametrosColorimetricos, TablaElectroquimicos } from '@/components/informe-colorimetria/MonitoringTables';
import { TrendChart, DiferenciaBarChart, ConductividadTDSChart } from '@/components/informe-colorimetria/TrendCharts';
import { ColorimetricComparison } from '@/components/informe-colorimetria/ColorimetricBars';
import { ConclusionCientifica, AlertaEcologica, SolicitudGobierno, BibliografiaSection, CoordsPanel } from '@/components/informe-colorimetria/Conclusiones';
import InformeDescargables from '@/components/informe-colorimetria/InformeDescargables';
import { PARAMETROS_COLORIMETRICOS, INFORME_META } from '@/lib/informeColorimetriaContent';

export default function InformeColorimetriaSanGregorio() {
  const nitrato = PARAMETROS_COLORIMETRICOS.find(p => p.key === 'nitrato');
  const cloroTotal = PARAMETROS_COLORIMETRICOS.find(p => p.key === 'cloro_total');
  const conductividad = PARAMETROS_COLORIMETRICOS.find(p => p.key === 'alcalinidad'); // placeholder

  const seo = {
    title: 'Informe Técnico de Tamizaje Colorimétrico — San Gregorio Atlapulco 2024-2026 | Santuario Ajolote',
    description: 'Informe técnico-científico de calidad del agua y presión de contaminantes en el sistema lacustre de San Gregorio Atlapulco, Xochimilco. 18 registros, 9 eventos pareados exterior/interior de biofiltros BF-SG-01. Ciudad ciencia · Santuario Ajolote · CIMA A.C.',
    keywords: 'informe colorimétrico, tamizaje agua Xochimilco, San Gregorio Atlapulco, biofiltros, calidad del agua, contaminación ajolote, Ambystoma mexicanum, conductividad, TDS, nitratos, cloro total, ciencia ciudadana, monitoreo ambiental, CIMA A.C., SEDEMA, ANP Xochimilco, metales pesados, cromo VI, biofiltro BF-SG-01',
    canonical: 'https://axolotofinder.base44.app/informe-colorimetria-san-gregorio',
    ogImage: 'https://images.unsplash.com/photo-1559825481-12a05cc00344?w=1200&h=630&fit=crop',
    ogType: 'article',
    lang: 'es',
    geo: { region: 'MX-CMX', placename: 'San Gregorio Atlapulco, Xochimilco, Ciudad de México', position: '19.263258;-99.055735' },
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'ScholarlyArticle',
          name: 'Informe Técnico-Científico de Tamizaje — San Gregorio Atlapulco 2024-2026',
          description: 'Evaluación preliminar de la calidad del agua y presión de contaminantes en el sistema lacustre de San Gregorio Atlapulco, Xochimilco.',
          author: { '@type': 'Organization', name: 'Santuario Ajolote · CIMA A.C.', url: 'https://axolotofinder.base44.app' },
          datePublished: '2024-09-12',
          dateModified: '2026-10-01',
          about: [
            { '@type': 'Thing', name: 'Ambystoma mexicanum' },
            { '@type': 'Place', name: 'San Gregorio Atlapulco, Xochimilco', geo: { '@type': 'GeoCoordinates', latitude: 19.263258, longitude: -99.055735 } },
          ],
          keywords: ['water quality', 'biofiltration', 'citizen science', 'axolotl conservation', 'Xochimilco'],
        },
        {
          '@type': 'Dataset',
          name: 'Tamizaje Colorimétrico San Gregorio Atlapulco 2024-2026',
          description: '18 registros colorimétricos y electroquímicos de 9 eventos pareados exterior/interior del sistema de biofiltros BF-SG-01.',
          creator: { '@type': 'Organization', name: 'Santuario Ajolote · CIMA A.C.' },
          datePublished: '2026-10-01',
          spatialCoverage: { '@type': 'Place', name: 'San Gregorio Atlapulco, Xochimilco, CDMX' },
          license: 'https://creativecommons.org/licenses/by-sa/4.0/',
          isAccessibleForFree: true,
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://axolotofinder.base44.app' },
            { '@type': 'ListItem', position: 2, name: 'Acciones 2026', item: 'https://axolotofinder.base44.app/acciones-2026' },
            { '@type': 'ListItem', position: 3, name: 'Informe Colorimétrico', item: 'https://axolotofinder.base44.app/informe-colorimetria-san-gregorio' },
          ],
        },
      ],
    },
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50/30 to-white">
      <SeoHead {...seo} />
      <InformeHero />
      <InformeIndex />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-12">

        {/* 1. Resumen ejecutivo */}
        <Section id="resumen" num={1} title="Resumen ejecutivo" icon={FlaskConical}>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">
            Durante septiembre de 2024 a septiembre de 2026 se realizó un tamizaje físico-químico de agua en dos puntos
            asociados a un sistema de biofiltración en San Gregorio Atlapulco, Xochimilco: un <strong>punto exterior</strong>,
            localizado aguas arriba del sistema de biofiltros, y un <strong>punto interior</strong>, localizado dentro del
            sistema de tratamiento.
          </p>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">
            Se analizaron 16 parámetros mediante tiras colorimétricas, además de pH, ORP, conductividad, salinidad y TDS
            mediante medición electroquímica. La base final contiene 18 registros: nueve eventos pareados exterior/interior.
          </p>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">
            Los resultados muestran un patrón consistente: el agua exterior presenta de manera recurrente una mayor carga de
            diversos indicadores respecto al agua interior del biofiltro. El cloro total fue mayor en el exterior en 9 de 9
            eventos; los nitratos en 8 de 9; la conductividad y el TDS en los 9 eventos.
          </p>
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mt-4">
            <p className="text-xs text-amber-800 leading-relaxed">
              <strong>Nota:</strong> Los resultados deben considerarse tamizaje y no diagnóstico químico definitivo. Las tiras
              colorimétricas no permiten establecer concentraciones analíticas precisas ni identificar el origen de los
              contaminantes. Tampoco permiten demostrar causalidad ecológica directa.
            </p>
          </div>
        </Section>

        {/* 2. Antecedentes */}
        <Section id="antecedentes" num={2} title="Antecedentes" icon={Leaf}>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">
            El ajolote mexicano (<em>Ambystoma mexicanum</em>) es una especie microendémica cuya distribución silvestre
            quedó restringida al sistema lacustre de Xochimilco. Su hábitat remanente se encuentra fragmentado dentro de un
            sistema hidrológico sometido simultáneamente a agricultura, urbanización, infraestructura hidráulica y turismo.
          </p>
          <p className="text-sm text-gray-700 leading-relaxed">
            Una revisión de parámetros de calidad de agua asociados al ajolote reporta para hábitats nativos valores de pH de
            aproximadamente 7.05–8.84, nitrato de 0.1–14.2 mg/L, nitrito de 0.1–1.6 mg/L, dureza total de 140–312 mg/L y
            TDS alrededor de 316 mg/L.
          </p>
        </Section>

        {/* 3. Objetivo */}
        <Section id="objetivo" num={3} title="Objetivo" icon={Target}>
          <ol className="space-y-2 text-sm text-gray-700 list-decimal pl-5">
            <li>Caracterizar preliminarmente la calidad físico-química del agua en dos puntos de San Gregorio Atlapulco.</li>
            <li>Comparar el agua exterior e interior de un sistema de biofiltración.</li>
            <li>Identificar patrones persistentes de presencia de indicadores químicos.</li>
            <li>Evaluar si existe evidencia compatible con una carga contaminante recurrente.</li>
            <li>Formular hipótesis sobre posibles vías de entrada de contaminantes.</li>
            <li>Identificar las limitaciones del tamizaje.</li>
            <li>Proponer un programa de monitoreo ambiental de mayor resolución para el sistema lacustre de Xochimilco.</li>
          </ol>
        </Section>

        {/* 4. Diseño del muestreo */}
        <Section id="muestreo" num={4} title="Diseño del muestreo" icon={MapPin}>
          <TablaEventos />
          <div className="mt-4">
            <CoordsPanel />
          </div>
        </Section>

        {/* 5. Parámetros analizados */}
        <Section id="parametros" num={5} title="Parámetros analizados" icon={Microscope}>
          <div className="space-y-4">
            <TablaParametrosColorimetricos />
            <TablaElectroquimicos />
          </div>
        </Section>

        {/* 6. Resultados principales */}
        <Section id="resultados" num={6} title="Resultados principales" icon={Waves}>
          <p className="text-sm text-gray-700 leading-relaxed mb-4">
            El patrón más consistente del estudio es la diferencia entre el agua exterior y el agua interior. Este resultado
            no depende de una sola fecha: el patrón se repite a lo largo de dos años y nueve eventos de muestreo.
          </p>
          <TablaResumenDiferencias />
          <div className="mt-4">
            <DiferenciaBarChart />
          </div>
        </Section>

        {/* 7. Nitratos y nitritos */}
        <Section id="nitratos" num={7} title="Nitratos y nitritos" icon={Droplets}>
          <p className="text-sm text-gray-700 leading-relaxed mb-4">
            En el exterior se encontraron valores colorimétricos de nitrato de 250 → 250 → 100 → 250 → 100 → 250 → 100 → 100 → 100,
            mientras que en el interior se observaron 100 → 25 → 25 → 25 → 50 → 25 → 100 → 10 → 10. En 8 de los 9 eventos, la
            categoría exterior fue superior a la interior.
          </p>
          <TrendChart param={nitrato} color="#d97706" />
        </Section>

        {/* 8. Cloro total y libre */}
        <Section id="cloro" num={8} title="Cloro total y cloro libre" icon={Droplets}>
          <p className="text-sm text-gray-700 leading-relaxed mb-4">
            El cloro total presentó un patrón especialmente uniforme: exterior &gt; interior en los 9 eventos. En varios eventos
            el exterior alcanzó la categoría de 10 mg/L, mientras que el interior presentó valores cercanos a cero.
          </p>
          <TrendChart param={cloroTotal} color="#16a34a" />
        </Section>

        {/* 9. Conductividad y TDS */}
        <Section id="conductividad" num={9} title="Conductividad y sólidos disueltos" icon={Waves}>
          <p className="text-sm text-gray-700 leading-relaxed mb-4">
            La conductividad fue superior en el exterior durante los nueve eventos (530–580 µS/cm vs 400–500 µS/cm). Los TDS
            también fueron consistentemente superiores en el exterior (1,230–1,310 ppm vs 500–750 ppm).
          </p>
          <ConductividadTDSChart />
        </Section>

        {/* 10. Dureza */}
        <Section id="dureza" num={10} title="La dureza: un hallazgo particular" icon={Microscope}>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">
            La dureza apareció como 425 mg/L en prácticamente todos los registros, tanto exteriores como interiores. Esto no
            significa que el agua tenga exactamente 425 mg/L: significa que la tira se encontró constantemente en su categoría máxima.
          </p>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-blue-50 rounded-xl p-4 border border-blue-100">
              <h4 className="text-sm font-bold text-blue-700 mb-1">Hipótesis A — Alta mineralización real</h4>
              <p className="text-xs text-gray-600">El sistema de Xochimilco puede presentar una carga importante de calcio, magnesio y otros minerales disueltos.</p>
            </div>
            <div className="bg-purple-50 rounded-xl p-4 border border-purple-100">
              <h4 className="text-sm font-bold text-purple-700 mb-1">Hipótesis B — Saturación del método</h4>
              <p className="text-xs text-gray-600">El agua puede encontrarse por encima del límite superior de resolución de la tira, apareciendo como la misma categoría máxima.</p>
            </div>
          </div>
          <p className="text-xs text-muted-foreground mt-3">
            La dureza debe confirmarse mediante titulación EDTA y determinación independiente de Ca y Mg antes de afirmar que constituye un agente de toxicidad.
          </p>
        </Section>

        {/* 11. Conjunto */}
        <Section id="conjunto" num={11} title="¿Qué nos dicen en conjunto los resultados?" icon={FlaskConical}>
          <p className="text-sm text-gray-700 leading-relaxed mb-4">
            El aspecto más importante del estudio no es un parámetro aislado. Es la coincidencia espacial y temporal de
            múltiples señales. En el exterior se observan recurrentemente mayores valores de nitratos, nitritos, cloro total,
            cloro libre, ácido cianúrico, cromo VI, conductividad, TDS y ORP. Al ingresar al sistema de biofiltración, varios
            de estos indicadores disminuyen.
          </p>
          <ColorimetricComparison
            parametros={PARAMETROS_COLORIMETRICOS.slice(3, 7)}
            eventoIdx={0}
            titulo="Comparación colorimétrica — Evento 1 (12 sep 2024)"
          />
        </Section>

        {/* 12. Contaminación continua */}
        <Section id="contaminacion" num={12} title="¿Podemos hablar de contaminación continua?" icon={AlertTriangle}>
          <p className="text-sm text-gray-700 leading-relaxed">
            Con rigor científico, proponemos utilizar el término <strong>presión contaminante persistente</strong> o
            <strong> carga contaminante recurrente</strong>. Esto constituye una señal mucho más fuerte que un único
            resultado aislado.
          </p>
        </Section>

        {/* 13. Sobrecarga del humedal */}
        <Section id="sobrecarga" num={13} title="Hipótesis de sobrecarga del humedal" icon={Waves}>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">
            El sistema lacustre de San Gregorio puede estar sometido a una carga externa de nutrientes, sales y otros
            compuestos químicos que se incorpora recurrentemente y que supera parcialmente la capacidad natural de
            amortiguamiento del humedal.
          </p>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">Para demostrarla necesitamos medir:</p>
          <div className="flex flex-wrap gap-2">
            {['Caudal', 'Concentración', 'Carga = conc. × caudal', 'Frecuencia de entrada', 'Tiempo de residencia', 'Precipitación', 'Nivel del agua', 'Entradas y salidas'].map((s) => (
              <span key={s} className="text-xs bg-emerald-50 text-emerald-700 rounded-full px-3 py-1 border border-emerald-200">{s}</span>
            ))}
          </div>
        </Section>

        {/* 14. Factor lluvia */}
        <Section id="lluvia" num={14} title="El factor lluvia" icon={CloudRain}>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">
            La hipótesis de que la contaminación puede aumentar durante los periodos lluviosos tiene fundamento para ser
            investigada. Un estudio sobre la calidad del agua de Xochimilco encontró variación estacional de contaminantes y
            reportó concentraciones mayores durante la época lluviosa.
          </p>
          <div className="grid md:grid-cols-3 gap-3">
            <div className="bg-cyan-50 rounded-xl p-3 border border-cyan-100">
              <h4 className="text-xs font-bold text-cyan-700 mb-1">14.1 Arrastre superficial</h4>
              <p className="text-[11px] text-gray-600">Fertilizantes, sedimentos, materia orgánica, residuos, productos fitosanitarios.</p>
            </div>
            <div className="bg-blue-50 rounded-xl p-3 border border-blue-100">
              <h4 className="text-xs font-bold text-blue-700 mb-1">14.2 Descargas pluviales</h4>
              <p className="text-[11px] text-gray-600">Infraestructura que transporta escurrimientos como vía de entrada directa al sistema.</p>
            </div>
            <div className="bg-teal-50 rounded-xl p-3 border border-teal-100">
              <h4 className="text-xs font-bold text-teal-700 mb-1">14.3 Resuspensión</h4>
              <p className="text-[11px] text-gray-600">El incremento del nivel y movimiento del agua puede movilizar contaminantes en sedimentos acumulados.</p>
            </div>
          </div>
        </Section>

        {/* 16. Relación con el ajolote */}
        <Section id="ajolote" num={16} title="Relación con el ajolote mexicano" icon={Leaf}>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">
            Una meta-análisis experimental encontró efectos negativos globales sobre la supervivencia y masa de anfibios y un
            incremento importante en la frecuencia de anomalías. Esto es particularmente relevante para <em>Ambystoma mexicanum</em>,
            cuya supervivencia depende directamente de un sistema acuático pequeño, fragmentado y altamente modificado.
          </p>
          <div className="bg-emerald-900 text-white rounded-xl p-4 text-xs leading-relaxed">
            <p className="font-bold mb-2">Cadena causal ecológicamente plausible:</p>
            <p>actividad urbana/agropecuaria → entrada de contaminantes → acumulación en agua y sedimentos → exposición crónica del organismo → estrés fisiológico y alteración de supervivencia/reproducción → reducción de la capacidad de recuperación poblacional</p>
          </div>
        </Section>

        {/* 17. Conclusión científica */}
        <ConclusionCientifica />

        {/* 18. Alerta ecológica */}
        <AlertaEcologica />

        {/* 19. Solicitud al gobierno */}
        <SolicitudGobierno />

        {/* 23. Conclusión para publicación */}
        <Section id="publicacion" num={23} title="Conclusión para publicación" icon={FlaskConical}>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">
            El presente estudio constituye un tamizaje físico-químico preliminar del agua en San Gregorio Atlapulco, Xochimilco,
            realizado entre septiembre de 2024 y septiembre de 2026. Los resultados muestran un patrón recurrente de mayor
            carga de diversos indicadores físico-químicos en el punto exterior respecto al interior de un sistema de biofiltración.
          </p>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">
            La persistencia de estas diferencias durante nueve eventos de muestreo pareados es compatible con una presión
            contaminante recurrente sobre el sistema.
          </p>
          <div className="bg-emerald-50 border-l-4 border-emerald-500 rounded-r-xl p-4">
            <p className="text-sm font-bold text-emerald-800">
              El ajolote no puede conservarse únicamente mediante reproducción en cautiverio. La conservación de
              <em> Ambystoma mexicanum</em> requiere conservar las condiciones ecológicas del sistema que todavía constituye
              su hábitat natural.
            </p>
          </div>
        </Section>

        {/* Bibliografía */}
        <BibliografiaSection />

        {/* Documentos descargables */}
        <InformeDescargables />

        {/* Footer del informe */}
        <div className="border-t border-emerald-100 pt-6 text-center">
          <p className="text-xs text-muted-foreground">
            {INFORME_META.titulo} · {INFORME_META.periodo} · {INFORME_META.zona}
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            Santuario Ajolote · CIMA A.C. · Ciudad Ciencia · Documento para divulgación científica y solicitud de monitoreo ambiental institucional
          </p>
        </div>
      </div>
    </div>
  );
}

function Section({ id, num, title, icon: Icon, children }) {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="scroll-mt-32"
    >
      <div className="flex items-center gap-2 mb-4">
        <div className="w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center flex-shrink-0">
          <Icon className="w-4 h-4 text-emerald-600" />
        </div>
        <h2 className="font-heading text-lg sm:text-xl lg:text-2xl font-bold text-emerald-900">
          {num}. {title}
        </h2>
      </div>
      <div className="pl-10">{children}</div>
    </motion.section>
  );
}