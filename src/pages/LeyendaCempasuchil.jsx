import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Sun, Bird, Flower2 } from 'lucide-react';
import { motion } from 'framer-motion';
import SeoHead from '@/components/SEO/SeoHead';
import { Button } from '@/components/ui/button';

const IMG_HUITZILIN = 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/3d67795b3_generated_image.png';
const IMG_TRANSFORM = 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/de9b39b36_generated_image.png';
const IMG_COLIBRI = 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/97717f372_generated_image.png';

const CAPITULOS = [
  {
    icon: Sun,
    titulo: 'Dos jóvenes enamorados',
    img: IMG_HUITZILIN,
    parrafos: [
      'Cuenta la leyenda que hace mucho tiempo, en un pueblo del antiguo México, vivían dos niños que se conocieron desde su nacimiento. La niña se llamaba Xóchitl, que significa flor, y el niño se llamaba Huitzilin, que significa colibrí.',
      'Desde pequeños crecieron juntos, jugando entre los campos de flores. Con el paso de los años, su amistad se transformó en un amor profundo y puro. Todas las tardes subían juntos a la cima de una colina para llevarle flores a Tonatiuh, el dios del Sol, y pedirle que bendijera su amor.',
    ],
  },
  {
    icon: Sun,
    titulo: 'La guerra y la despedida',
    img: null,
    parrafos: [
      'Un día, la guerra llegó al pueblo. Huitzilin fue llamado a defender a su gente. Antes de partir, prometió a Xóchitl que regresaría y subieron juntos por última vez a la colina para pedir a Tonatiuh que lo protegiera en la batalla.',
      'Pasaron las lunas y las noticias llegaron: Huitzilin había caído en la guerra. Xóchitl, devastada por la pérdida de su amado, subió una vez más a la montaña, pero esta vez con un único propósito: rogarle a Tonatiuh que la uniera con Huitzilin en la eternidad.',
    ],
  },
  {
    icon: Sun,
    titulo: 'El milagro de Tonatiuh',
    img: IMG_TRANSFORM,
    parrafos: [
      'Tonatiuh, conmovido por el amor tan puro de Xóchitl, decidió concederle su deseo. No podía devolverle la vida a Huitzilin, pero podía transformar a la joven en algo eterno: la convirtió en una flor de veinte pétalos, brillante y dorada como el mismo sol.',
      'La flor surgió donde antes había estado Xóchitl, desplegando pétalos color naranja intenso y un aroma que inundaba el aire. Era la primera vez que el mundo veía un cempasúchil, la flor de veinte pétalos.',
    ],
  },
  {
    icon: Bird,
    titulo: 'El colibrí y la flor',
    img: IMG_COLIBRI,
    parrafos: [
      'Pero Tonatiuh no olvidó a Huitzilin. Convirtió al guerrero en un colibrí, pequeño y veloz, para que pudiera volar hasta la flor y reunirse con su amada por siempre.',
      'Cuando el colibrí se acercó a la flor de cempasúchil, sus pétalos se abrieron con alegría. Desde entonces, cada vez que un colibrí se posa en una flor de cempasúchil, se dice que Huitzilin visita a Xóchitl.',
      'Por eso, en el Día de Muertos, los caminos de pétalos de cempasúchil guían a las almas de vuelta a casa: la flor del sol y el colibrí del guerrero, unidos para siempre.',
    ],
  },
];

export default function LeyendaCempasuchil() {
  const seo = {
    title: 'Leyenda de Xóchitl y Huitzilin — La flor de cempasúchil',
    description: 'La leyenda mexica del origen del cempasúchil: el amor de Xóchitl y Huitzilin, el dios Tonatiuh y la transformación en flor de veinte pétalos y colibrí.',
    keywords: 'leyenda cempasúchil, Xóchitl y Huitzilin, leyenda mexica, flor de veinte pétalos, Tonatiuh, colibrí, Día de Muertos',
    canonical: 'https://axolotfinder.org/leyenda-cempasuchil',
    ogType: 'article',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: 'Leyenda de Xóchitl y Huitzilin — La flor de cempasúchil',
      description: 'La leyenda mexica del origen del cempasúchil.',
      author: { '@type': 'Organization', name: 'Santuario Ajolote' },
      publisher: { '@type': 'Organization', name: 'Santuario Ajolote' },
    },
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 via-orange-50 to-amber-100">
      <SeoHead {...seo} />

      {/* Hero */}
      <section className="relative overflow-hidden pt-12 pb-8 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-200 text-amber-900 text-xs font-bold uppercase tracking-widest mb-4">
            <Flower2 className="w-4 h-4" /> Leyenda Mexica
          </span>
          <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-amber-950 mb-3 leading-tight">
            Xóchitl y Huitzilin
          </h1>
          <p className="text-lg text-amber-900/70 italic mb-2">
            La flor de veinte pétalos
          </p>
          <p className="text-sm text-amber-800/60 max-w-xl mx-auto">
            Una de las narraciones más difundidas del origen del cempasúchil, recogida por materiales divulgativos del INAH y de la Secretaría de Agricultura.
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
                    <div className="rounded-xl overflow-hidden border-2 border-amber-300/50 shadow-md bg-amber-50">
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
                    <span className="flex items-center justify-center w-8 h-8 rounded-full bg-amber-600 text-white">
                      <Icon className="w-4 h-4" />
                    </span>
                    <span className="text-xs font-bold uppercase tracking-wider text-amber-700">
                      Capítulo {idx + 1}
                    </span>
                  </div>
                  <h2 className="font-heading text-xl sm:text-2xl font-bold text-amber-950 mb-3">
                    {cap.titulo}
                  </h2>
                  <div className="space-y-3 text-sm sm:text-base text-amber-900/80 leading-relaxed">
                    {cap.parrafos.map((p, i) => <p key={i}>{p}</p>)}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Nota documental */}
      <section className="px-4 pb-12">
        <div className="max-w-3xl mx-auto rounded-xl border border-amber-300/50 bg-white/60 p-5">
          <h3 className="font-semibold text-sm text-amber-900 mb-1">Nota documental</h3>
          <p className="text-xs text-amber-800/70 leading-relaxed">
            Esta leyenda se presenta como relato legendario popular. No se identificó un manuscrito prehispánico que establezca esta versión palabra por palabra; su difusión proviene de materiales divulgativos del INAH y de la Secretaría de Agricultura.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 pb-16 text-center">
        <Link to="/observatorio-cempasuchil">
          <Button variant="outline" className="gap-2 border-amber-400 text-amber-800 hover:bg-amber-100">
            <ArrowLeft className="w-4 h-4" />
            Volver al Observatorio del Cempasúchil
          </Button>
        </Link>
      </section>
    </div>
  );
}