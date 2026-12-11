import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Newspaper, FileText, Sprout, Globe, DollarSign, AlertTriangle } from 'lucide-react';
import { motion } from 'framer-motion';
import SeoHead from '@/components/SEO/SeoHead';
import { Button } from '@/components/ui/button';

const IMG_BURPEE = 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/f7adf2976_generated_image.png';
const IMG_VONK = 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/e538cf12e_generated_image.png';
const IMG_MONTAGE = 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/ee3bd8e7a_generated_image.png';

const CAPITULOS = [
  {
    icon: Sprout,
    titulo: 'La flor que ya no era sagrada',
    img: null,
    parrafos: [
      'Cuando David Burpee y Alice Vonk nacieron, el cempasúchil llevaba siglos siendo una flor mexicana. Lo que ellos hicieron no fue descubrirla ni traerla: fue convertirla en producto. La diferencia entre una cosa y la otra es el núcleo de esta historia.',
      'El cempoalxóchitl había sido domesticado, seleccionado y cargado de significado ritual por pueblos mesoamericanos mucho antes de que existiera un mercado de semillas. Para cuando los europeos lo bautizaron como "African marigold" y "French marigold", la planta ya tenía dueño cultural: nadie le había preguntado a esos pueblos si podían llevarse sus semillas.',
    ],
  },
  {
    icon: DollarSign,
    titulo: 'David Burpee: el catálogo que convirtió la flor en negocio',
    img: IMG_BURPEE,
    parrafos: [
      'David Burpee heredó en 1915 la empresa W. Atlee Burpee & Co., fundada por su padre en 1876. Bajo su dirección, la casa se convirtió en el mayor negocio de semillas por catálogo de Estados Unidos. El marigold fue uno de sus productos estrella: el cempasúchil mexicano, rebautizado y empaquetado, se vendía por centavos a jardineros norteamericanos que nunca sabían de dónde venía realmente la planta.',
      'Burpee no inventó el mejoramiento del cempasúchil. Lo que hizo fue industrializar su comercialización: cruzamientos experimentales, selección de colores, catálogos masivos, distribución nacional. La flor sagrada mesoamericana se convirtió en artículo de jardín, y el beneficio económico quedó del lado de quien tenía la imprenta y el sistema de envío, no del lado de quien había conservado la planta durante milenios.',
      'Eso es apropiación económica: hacer un negocio con un producto cultural sin reconocer, consentir ni compensar a la comunidad de origen. No exige robo físico de una semilla concreta. Basta con tomar un germoplasma domesticado por otros y convertirlo en mercancía propia.',
    ],
  },
  {
    icon: Globe,
    titulo: 'Alice Vonk: la ciencia que blindó la apropiación',
    img: IMG_VONK,
    parrafos: [
      'Alice Vonk fue una de las botánicas que en el siglo XX sometió al cempasúchil a la lógica del laboratorio. Su trabajo sobre genética de Tagetes, pigmentos y patrones de herencia contribuyó a la base de conocimiento que las semilleras industriales usarían después para registrar variedades, proteger líneas parentales y, eventualmente, patentar híbridos.',
      'La ciencia de Vonk no fue maliciosa en su intención. Pero operó dentro de un sistema que trataba las plantas como recursos genéricos disponibles para quien tuviera el capital y la tecnología para procesarlas. Mientras los chinamperos de Xochimilco guardaban semillas temporada tras temporada, los laboratorios europeos y norteamericanos describían, cruzaban y protegían legalmente las mismas plantas, ahora bajo nombres comerciales.',
      'El resultado es una asimetría documentada: las comunidades que conservaron el cempasúchil no recibieron regalías por las variedades que se vendieron en el extranjero, y hoy muchas tienen que comprar semilla comercial de su propia flor ancestral para competir en un mercado que exige uniformidad.',
    ],
  },
  {
    icon: AlertTriangle,
    titulo: 'Extractivismo europeo: el patrón que se repite',
    img: IMG_MONTAGE,
    parrafos: [
      'La historia de Burpee y Vonk no es una excepción. Es el patrón. El extractivismo europeo sobre el cempasúchil sigue la misma lógica que el del cacao, el tomate, el chile, el vainilla y docenas de plantas americanas: domesticación indígena, extracción colonial, mejora industrial en el extranjero, registro legal de variedades y retorno como producto comercial bajo condiciones que no benefician a los originarios.',
      'La diferencia entre "extracción colonial de germoplasma" y "robo de una semilla determinada" importa. La primera está probada por la historia botánica: los europeos colectaron Tagetes erecta desde el siglo XVI, la UNAM lo confirma, y la Universidad de Oxford documenta su circulación europea desde 1542. La segunda exigiría identificar fecha, recolector, comunidad y autorización, y para la mayoría de los casos no existe esa cadena documental.',
      'Pero lo que sí existe es la consecuencia económica: hoy, en 2026, las semillas híbridas de cempasúchil que se venden en México pueden venir de líneas parentales registradas en Estados Unidos, Japón o Países Bajos. El producto cultural regresó transformado en producto industrial, y la comunidad que lo conservó ya no es la dueña de lo que planta.',
    ],
  },
];

export default function FitomejoradoresNarrativa() {
  const seo = {
    title: 'David Burpee y Alice Vonk — Extractivismo europeo y apropiación del cempasúchil',
    description: 'Reportaje sobre el extractivismo europeo y la apropiación económica del cempasúchil mexicano: de la flor sagrada mesoamericana a la industria global de semillas, contado a través de David Burpee y Alice Vonk.',
    keywords: 'extractivismo europeo, apropiación económica, David Burpee, Alice Vonk, cempasúchil, biopiratería, Tagetes erecta, semillas híbridas, fitomejoramiento',
    canonical: 'https://axolotfinder.org/fitomejoradores',
    ogType: 'article',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: 'David Burpee y Alice Vonk — Extractivismo europeo y apropiación del cempasúchil',
      description: 'Reportaje sobre el extractivismo europeo y la apropiación económica del cempasúchil mexicano.',
      author: { '@type': 'Organization', name: 'Santuario Ajolote' },
      publisher: { '@type': 'Organization', name: 'Santuario Ajolote' },
    },
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 via-violet-50 to-indigo-50">
      <SeoHead {...seo} />

      {/* Hero */}
      <section className="relative overflow-hidden pt-12 pb-8 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-200 text-purple-900 text-xs font-bold uppercase tracking-widest mb-4">
            <Newspaper className="w-4 h-4" /> Reportaje
          </span>
          <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-purple-950 mb-3 leading-tight">
            David Burpee y Alice Vonk
          </h1>
          <p className="text-lg text-purple-900/70 italic mb-2">
            Extractivismo europeo y apropiación económica del cempasúchil
          </p>
        </div>
      </section>

      {/* Capítulos */}
      <section className="px-4 pb-12">
        <div className="max-w-3xl mx-auto space-y-10">
          {CAPITULOS.map((cap, idx) => {
            const Icon = cap.icon;
            const reverse = idx % 2 === 1;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className={`flex flex-col ${reverse ? 'sm:flex-row-reverse' : 'sm:flex-row'} gap-6 items-center`}
              >
                {cap.img && (
                  <div className="w-full sm:w-2/5 flex-shrink-0">
                    <div className="rounded-xl overflow-hidden border-2 border-purple-300/50 shadow-md bg-purple-50">
                      <img
                        src={cap.img}
                        alt={`Ilustración: ${cap.titulo}`}
                        className="w-full h-48 sm:h-56 object-cover"
                      />
                    </div>
                  </div>
                )}
                <div className={`flex-1 ${!cap.img ? 'w-full' : ''}`}>
                  <div className="flex items-center gap-2 mb-3">
                    <span className="flex items-center justify-center w-8 h-8 rounded-full bg-purple-700 text-white">
                      <Icon className="w-4 h-4" />
                    </span>
                    <span className="text-xs font-bold uppercase tracking-wider text-purple-700">
                      Capítulo {idx + 1}
                    </span>
                  </div>
                  <h2 className="font-heading text-xl sm:text-2xl font-bold text-purple-950 mb-3">
                    {cap.titulo}
                  </h2>
                  <div className="space-y-3 text-sm sm:text-base text-purple-900/80 leading-relaxed">
                    {cap.parrafos.map((p, i) => <p key={i}>{p}</p>)}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 pb-16 text-center">
        <Link to="/observatorio-cempasuchil">
          <Button variant="outline" className="gap-2 border-purple-400 text-purple-800 hover:bg-purple-100">
            <ArrowLeft className="w-4 h-4" />
            Volver al Observatorio del Cempasúchil
          </Button>
        </Link>
      </section>
    </div>
  );
}