import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft, MessageCircle, Flower2, Skull, Clock, MapPin, Check, Calendar, Users, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLang } from '@/lib/LanguageContext';
import SeoHead from '@/components/SEO/SeoHead';
import { DD_IMAGES, DD_TOURS, DD_WHATSAPP } from '@/lib/diaDeMuertosContent';

const PAPEL_COLORS = ['#581c87', '#b45309', '#831843', '#7c2d12'];

function PapelPicado({ flip = false, count = 28 }) {
  return (
    <div className="relative z-10 h-4 flex">
      {[...Array(count)].map((_, i) => (
        <div
          key={i}
          className="flex-1"
          style={{
            clipPath: flip ? 'polygon(50% 0, 0 100%, 100% 100%)' : 'polygon(50% 100%, 0 0, 100% 0)',
            background: PAPEL_COLORS[i % PAPEL_COLORS.length],
          }}
        />
      ))}
    </div>
  );
}

function FloresDecorativas({ count = 16 }) {
  const positions = [
    { top: '3%', left: '2%', size: 42, rot: 15, color: 'text-yellow-400' },
    { top: '8%', left: '95%', size: 36, rot: -10, color: 'text-amber-400' },
    { top: '18%', left: '6%', size: 34, rot: 25, color: 'text-yellow-300' },
    { top: '30%', left: '93%', size: 44, rot: -20, color: 'text-yellow-400' },
    { top: '42%', left: '3%', size: 32, rot: 5, color: 'text-amber-300' },
    { top: '55%', left: '96%', size: 38, rot: 10, color: 'text-yellow-400' },
    { top: '68%', left: '5%', size: 30, rot: -15, color: 'text-yellow-300' },
    { top: '80%', left: '92%', size: 36, rot: 30, color: 'text-amber-400' },
    { top: '10%', left: '48%', size: 28, rot: -5, color: 'text-yellow-400' },
    { top: '50%', left: '50%', size: 26, rot: 20, color: 'text-yellow-300' },
    { top: '25%', left: '45%', size: 24, rot: -25, color: 'text-amber-300' },
    { top: '75%', left: '48%', size: 32, rot: 10, color: 'text-yellow-400' },
    { top: '90%', left: '15%', size: 28, rot: -10, color: 'text-yellow-300' },
    { top: '92%', left: '80%', size: 34, rot: 25, color: 'text-amber-400' },
    { top: '38%', left: '88%', size: 26, rot: -30, color: 'text-yellow-400' },
    { top: '62%', left: '10%', size: 30, rot: 15, color: 'text-yellow-300' },
  ];
  return (
    <div className="pointer-events-none absolute inset-0 opacity-40">
      {positions.slice(0, count).map((p, i) => (
        <Flower2
          key={i}
          className={`absolute ${p.color}`}
          style={{ top: p.top, left: p.left, width: p.size, height: 'auto', transform: `rotate(${p.rot}deg)` }}
        />
      ))}
    </div>
  );
}

export default function DiaDeMuertos() {
  const { lang } = useLang();
  const es = lang !== 'en';

  const canonical = 'https://axolotofinder.base44.app/dia-de-muertos';

  const seo = {
    title: es
      ? 'Día de Muertos en Xochimilco 2026 | Tours en Trajinera con La Catrina — Caja de Luz × Santuario Ajolote'
      : 'Day of the Dead in Xochimilco 2026 | Trajinera Tours with La Catrina — Caja de Luz × Santuario Ajolote',
    description: es
      ? 'Vive el Día de Muertos en Xochimilco 2026: Tour de Leyendas con La Catrina (sábados) y Leyendas + Campos de Cempasúchil (domingos). Tours en trajinera por los canales patrimoniales de la UNESCO. Niños 2x1. Turismo comunitario que financia la conservación del ajolote mexicano (Ambystoma mexicanum), la restauración de humedales y el fortalecimiento de comunidades chinamperas. Caja de Luz × Santuario Ajolote · CIMA A.C.'
      : 'Experience Day of the Dead in Xochimilco 2026: Legends Tour with La Catrina (Saturdays) and Legends + Marigold Fields (Sundays). Trajinera tours through UNESCO heritage canals. Kids 2x1. Community tourism that funds conservation of the Mexican axolotl (Ambystoma mexicanum), wetland restoration and chinampera community support. Caja de Luz × Santuario Ajolote · CIMA A.C.',
    keywords: es
      ? 'Día de Muertos Xochimilco 2026, tours Día de Muertos, trajinera Día de Muertos, Catrina Xochimilco, cempasúchil, campos de cempasúchil, leyendas de Xochimilco, turismo comunitario Xochimilco, ecoturismo Xochimilco, turismo responsable, turismo ecológico, Santuario Ajolote, Caja de Luz, CIMA A.C., conservación del ajolote, ajolote mexicano, Ambystoma mexicanum, rescate de humedales, chinampas, canales de Xochimilco, UNESCO, patrimonio cultural inmaterial, Día de Muertos Ciudad de México, tours culturales México, tradición mexicana, la Catrina, ofrenda Día de Muertos, Xochimilco trajinera tours, turismo sostenible, conservación biológica, humedal Xochimilco'
      : 'Day of the Dead Xochimilco 2026, Day of the Dead tours, trajinera Day of the Dead, Catrina Xochimilco, marigolds, marigold fields, Xochimilco legends, community tourism Xochimilco, ecotourism Xochimilco, responsible tourism, ecological tourism, Santuario Ajolote, Caja de Luz, CIMA A.C., axolotl conservation, Mexican axolotl, Ambystoma mexicanum, wetland restoration, chinampas, Xochimilco canals, UNESCO, intangible cultural heritage, Day of the Dead Mexico City, cultural tours Mexico, Mexican tradition, La Catrina, Day of the Dead ofrenda, Xochimilco trajinera tours, sustainable tourism, biological conservation, Xochimilco wetland',
    canonical,
    alternateCanonical: 'https://axolotofinder.base44.app/en/dia-de-muertos',
    ogImage: DD_IMAGES.catrinaEnTrajinera,
    ogType: 'website',
    lang,
    geo: { region: 'MX-CMX', placename: 'Xochimilco, Ciudad de México, México', position: '19.2671;-99.1750' },
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'TouristAttraction',
          name: es ? 'Día de Muertos en Xochimilco 2026' : 'Day of the Dead in Xochimilco 2026',
          description: es
            ? 'Tours de Día de Muertos en trajinera por los canales de Xochimilco con La Catrina y campos de cempasúchil. Turismo comunitario que conserva al ajolote mexicano. Caja de Luz × Santuario Ajolote.'
            : 'Day of the Dead trajinera tours through the canals of Xochimilco with La Catrina and marigold fields. Community tourism that conserves the Mexican axolotl. Caja de Luz × Santuario Ajolote.',
          image: DD_IMAGES.catrinaEnTrajinera,
          url: canonical,
          touristType: es ? 'Cultural · Ecoturismo · Turismo Comunitario' : 'Cultural · Ecotourism · Community Tourism',
          availableLanguage: ['Spanish', 'English'],
          isAccessibleForFree: false,
          publicAccess: true,
          openingHoursSpecification: {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Saturday', 'Sunday'],
            opens: '17:00',
            closes: '22:00',
          },
          location: {
            '@type': 'Place',
            name: 'Xochimilco',
            address: { '@type': 'PostalAddress', addressLocality: 'Xochimilco', addressRegion: 'Ciudad de México', postalCode: '16000', addressCountry: 'MX' },
            geo: { '@type': 'GeoCoordinates', latitude: 19.2671, longitude: -99.175 },
          },
          provider: {
            '@type': 'Organization',
            name: 'Caja de Luz × Santuario Ajolote',
            url: 'https://axolotofinder.base44.app',
            logo: DD_IMAGES.logoGuardian,
          },
        },
        {
          '@type': 'TouristDestination',
          name: es ? 'Canales de Xochimilco — Día de Muertos' : 'Xochimilco Canals — Day of the Dead',
          description: es
            ? 'Recorridos en trajinera por los canales de Xochimilco, Patrimonio Cultural de la Humanidad por la UNESCO, durante la temporada de Día de Muertos. Con campos de cempasúchil, La Catrina y narración de leyendas mexicanas.'
            : 'Trajinera tours through the canals of Xochimilco, a UNESCO World Heritage Site, during the Day of the Dead season. Featuring marigold fields, La Catrina and Mexican legends storytelling.',
          image: DD_IMAGES.cempasuchilCielo,
          url: canonical,
          geo: { '@type': 'GeoCoordinates', latitude: 19.2671, longitude: -99.175 },
          address: { '@type': 'PostalAddress', addressLocality: 'Xochimilco', addressRegion: 'Ciudad de México', addressCountry: 'MX' },
        },
        {
          '@type': 'Offer',
          name: es ? 'Tour de Leyendas con La Catrina — Sábado' : 'Legends Tour with La Catrina — Saturday',
          description: es
            ? 'Tour de Leyendas con La Catrina en trajinera. Sábados, 2 horarios: 18:00 y 19:30. Niños 2x1. Turismo que conserva al ajolote.'
            : 'Legends Tour with La Catrina on a trajinera. Saturdays, 2 schedules: 6:00 PM and 7:30 PM. Kids 2x1. Tourism that conserves the axolotl.',
          url: canonical,
          priceCurrency: 'MXN',
          availability: 'https://schema.org/InStock',
          validFrom: '2026-10-01',
          validThrough: '2026-11-03',
          itemOffered: { '@type': 'TouristAttraction', name: es ? 'Tour de Leyendas con La Catrina' : 'Legends Tour with La Catrina' },
          seller: { '@type': 'Organization', name: 'Caja de Luz × Santuario Ajolote' },
        },
        {
          '@type': 'Offer',
          name: es ? 'Tour Leyendas + Campos de Cempasúchil — Domingo' : 'Legends + Marigold Fields Tour — Sunday',
          description: es
            ? 'Tour de Leyendas y Campos de Cempasúchil en trajinera. Domingos, 2 horarios: 18:00 y 19:30. Niños 2x1. Turismo que conserva al ajolote.'
            : 'Legends and Marigold Fields Tour on a trajinera. Sundays, 2 schedules: 6:00 PM and 7:30 PM. Kids 2x1. Tourism that conserves the axolotl.',
          url: canonical,
          priceCurrency: 'MXN',
          availability: 'https://schema.org/InStock',
          validFrom: '2026-10-01',
          validThrough: '2026-11-03',
          itemOffered: { '@type': 'TouristAttraction', name: es ? 'Tour Leyendas + Campos de Cempasúchil' : 'Legends + Marigold Fields Tour' },
          seller: { '@type': 'Organization', name: 'Caja de Luz × Santuario Ajolote' },
        },
        {
          '@type': 'FAQPage',
          mainEntity: [
            {
              '@type': 'Question',
              name: es ? '¿Cuándo se celebran los tours de Día de Muertos en Xochimilco?' : 'When are the Day of the Dead tours in Xochimilco held?',
              acceptedAnswer: { '@type': 'Answer', text: es ? 'Los tours se realizan los sábados y domingos durante la temporada de Día de Muertos 2026, con dos horarios: 18:00 y 19:30 horas.' : 'Tours are held on Saturdays and Sundays during the 2026 Day of the Dead season, with two schedules: 6:00 PM and 7:30 PM.' },
            },
            {
              '@type': 'Question',
              name: es ? '¿Los niños tienen descuento en los tours de Día de Muertos?' : 'Do children get a discount on Day of the Dead tours?',
              acceptedAnswer: { '@type': 'Answer', text: es ? 'Sí, los niños tienen promoción 2x1 en todos los tours grupales de Día de Muertos en Xochimilco.' : 'Yes, children get a 2x1 promotion on all group Day of the Dead tours in Xochimilco.' },
            },
            {
              '@type': 'Question',
              name: es ? '¿Cómo ayudo a conservar al ajolote al reservar un tour?' : 'How do I help conserve the axolotl by booking a tour?',
              acceptedAnswer: { '@type': 'Answer', text: es ? 'Cada recorrido con Caja de Luz y Santuario Ajolote contribuye a restaurar los humedales de Xochimilco, conservar al ajolote mexicano (Ambystoma mexicanum) y fortalecer a las comunidades chinamperas.' : 'Every tour with Caja de Luz and Santuario Ajolote contributes to restoring the Xochimilco wetlands, conserving the Mexican axolotl (Ambystoma mexicanum) and strengthening chinampera communities.' },
            },
            {
              '@type': 'Question',
              name: es ? '¿Dónde es el punto de encuentro de los tours?' : 'Where is the meeting point for the tours?',
              acceptedAnswer: { '@type': 'Answer', text: es ? 'El punto de encuentro varía según el tour: Nuevo Belén (Cuemanco) para el Tour de Leyendas y La Candelaria (Xochimilco) para el Tour de Leyendas + Campos de Cempasúchil.' : 'The meeting point varies by tour: Nuevo Belén (Cuemanco) for the Legends Tour and La Candelaria (Xochimilco) for the Legends + Marigold Fields Tour.' },
            },
          ],
        },
        {
          '@type': 'Event',
          name: es ? 'Día de Muertos en Xochimilco 2026 — Tours en Trajinera' : 'Day of the Dead in Xochimilco 2026 — Trajinera Tours',
          description: es
            ? 'Celebración de Día de Muertos en los canales de Xochimilco con tours en trajinera, La Catrina y campos de cempasúchil. Turismo comunitario que conserva al ajolote.'
            : 'Day of the Dead celebration in the canals of Xochimilco with trajinera tours, La Catrina and marigold fields. Community tourism that conserves the axolotl.',
          image: DD_IMAGES.catrinaEnTrajinera,
          url: canonical,
          startDate: '2026-10-17',
          endDate: '2026-11-02',
          eventStatus: 'https://schema.org/EventScheduled',
          eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
          location: {
            '@type': 'Place',
            name: 'Xochimilco',
            address: { '@type': 'PostalAddress', addressLocality: 'Xochimilco', addressRegion: 'Ciudad de México', addressCountry: 'MX' },
            geo: { '@type': 'GeoCoordinates', latitude: 19.2671, longitude: -99.175 },
          },
          organizer: { '@type': 'Organization', name: 'Caja de Luz × Santuario Ajolote', url: 'https://axolotofinder.base44.app' },
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: es ? 'Inicio' : 'Home', item: 'https://axolotofinder.base44.app' },
            { '@type': 'ListItem', position: 2, name: es ? 'Turismo Responsable' : 'Responsible Tourism', item: 'https://axolotofinder.base44.app/turismo-responsable' },
            { '@type': 'ListItem', position: 3, name: 'Día de Muertos', item: canonical },
          ],
        },
      ],
    },
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 via-amber-50 to-rose-50">
      <SeoHead {...seo} ogImage={DD_IMAGES.catrinaEnTrajinera} />

      {/* Back button */}
      <div className="sticky top-16 z-40 backdrop-blur-lg bg-purple-50/90 border-b border-purple-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
          <Link to="/turismo-responsable">
            <Button variant="ghost" size="sm" className="gap-2 text-purple-700 hover:text-purple-900 hover:bg-purple-100">
              <ArrowLeft className="w-4 h-4" />
              {es ? 'Volver' : 'Back'}
            </Button>
          </Link>
          <h1 className="font-heading text-lg font-bold text-purple-800">Día de Muertos</h1>
          <div className="w-16" />
        </div>
      </div>

      {/* Hero rediseñado — morado/amarillo con cempasúchil */}
      <section className="relative overflow-hidden bg-gradient-to-br from-purple-900 via-violet-800 to-amber-700">
        <PapelPicado />

        <div className="relative">
          {/* Imagen de fondo */}
          <div className="absolute inset-0">
            <img src={DD_IMAGES.catrinaEnTrajinera} alt="La Catrina en trajinera en Xochimilco" className="w-full h-full object-cover object-center opacity-40" />
            <div className="absolute inset-0 bg-gradient-to-r from-purple-950/90 via-purple-900/60 to-amber-800/40" />
          </div>

          <FloresDecorativas count={14} />

          <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
            <div className="flex flex-col lg:flex-row items-center gap-4 sm:gap-8">
              {/* Imagen Catrina */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex-shrink-0 w-44 h-64 sm:w-60 sm:h-80 lg:w-72 lg:h-96 rounded-2xl overflow-hidden border-4 border-yellow-300 shadow-2xl"
              >
                <img src={DD_IMAGES.catrinaAlasMonarca} alt="La Catrina con alas de mariposa monarca en Xochimilco Día de Muertos" className="w-full h-full object-cover object-top" />
              </motion.div>

              {/* Texto */}
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex-1 text-center lg:text-left">
                <div className="inline-flex items-center gap-2 bg-yellow-300 text-purple-900 rounded-full px-4 py-1.5 mb-4 shadow-lg">
                  <Sparkles className="w-4 h-4" />
                  <span className="text-xs sm:text-sm font-extrabold uppercase tracking-wide">¡Niños 2x1!</span>
                </div>

                <h1 className="font-heading text-3xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight drop-shadow-xl">
                  Día de Muertos
                  <span className="block text-yellow-300 mt-2">en Xochimilco</span>
                </h1>
                <p className="mt-3 sm:mt-4 text-base sm:text-lg text-yellow-100 font-medium">
                  {es ? 'Vive la tradición. Conoce Xochimilco. Ayuda a salvar al ajolote.' : 'Experience the tradition. Discover Xochimilco. Help save the axolotl.'}
                </p>
                <p className="mt-3 text-sm text-purple-100/80 leading-relaxed max-w-xl">
                  {es
                    ? <>Durante la temporada de Día de Muertos, <span className="text-yellow-300 font-semibold">Caja de Luz</span> y <span className="text-yellow-300 font-semibold">Santuario Ajolote</span> unen tradición, cultura, naturaleza y conservación. Cada recorrido contribuye a restaurar humedales, conservar al ajolote mexicano y fortalecer a las comunidades chinamperas.</>
                    : <>During Day of the Dead season, <span className="text-yellow-300 font-semibold">Caja de Luz</span> and <span className="text-yellow-300 font-semibold">Santuario Ajolote</span> unite tradition, culture, nature and conservation. Every tour contributes to restoring wetlands, conserving the Mexican axolotl and strengthening chinampera communities.</>}
                </p>

                <div className="mt-5 sm:mt-6 flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
                  <a href={DD_WHATSAPP} target="_blank" rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 bg-green-500 hover:bg-green-400 text-white font-bold px-6 sm:px-8 py-3.5 sm:py-4 rounded-2xl shadow-lg transition-all hover:scale-105 text-sm sm:text-base">
                    <MessageCircle className="w-5 h-5" />
                    {es ? 'Reserva por WhatsApp' : 'Book via WhatsApp'}
                  </a>
                  <a href="#tours" className="inline-flex items-center justify-center gap-2 bg-yellow-400 hover:bg-yellow-300 text-purple-900 font-bold px-6 sm:px-8 py-3.5 sm:py-4 rounded-2xl shadow-lg transition-all hover:scale-105 text-sm sm:text-base">
                    <Skull className="w-5 h-5" />
                    {es ? 'Ver tours' : 'See tours'}
                  </a>
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        <PapelPicado flip />
      </section>

      {/* Tours */}
      <section id="tours" className="py-10 sm:py-16 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto space-y-8 sm:space-y-10">
          {DD_TOURS.map((tour, i) => (
            <motion.div key={tour.id} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}
              className="bg-white rounded-3xl overflow-hidden shadow-2xl border-4 border-purple-300">
              {/* Papel picado superior */}
              <PapelPicado count={28} />

              {/* Encabezado */}
              <div className={`bg-gradient-to-r ${tour.color} px-5 sm:px-8 py-4 flex items-center gap-3`}>
                <span className="text-3xl">{tour.icono}</span>
                <div>
                  <span className="block text-xs font-bold text-yellow-200 uppercase tracking-wider">{tour.dia}</span>
                  <h2 className="font-heading text-lg sm:text-2xl font-bold text-white leading-tight">{tour.nombre}</h2>
                </div>
              </div>

              <div className="p-5 sm:p-8 relative">
                {/* Flores decorativas en esquinas */}
                <Flower2 className="absolute top-2 right-2 w-6 h-6 text-yellow-400 opacity-40" />
                <Flower2 className="absolute bottom-2 left-2 w-6 h-6 text-purple-400 opacity-40" />

                <p className="text-sm text-purple-700 font-medium italic mb-3">{tour.tagline}</p>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-5">{tour.desc}</p>

                {/* Incluye */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mb-6">
                  {tour.incluye.map((inc, idx) => (
                    <div key={idx} className="flex items-start gap-1.5 text-xs text-gray-600">
                      <Check className="w-3.5 h-3.5 text-purple-500 flex-shrink-0 mt-0.5" />
                      <span>{inc}</span>
                    </div>
                  ))}
                </div>

                {/* Datos clave */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 mb-6">
                  <div className="bg-purple-50 rounded-xl p-4 border border-purple-200">
                    <div className="flex items-center gap-1.5 text-purple-600 text-xs font-bold mb-1"><Clock className="w-3.5 h-3.5" /> {es ? 'Duración' : 'Duration'}</div>
                    <p className="text-gray-800 font-bold">{tour.duracion}</p>
                  </div>
                  <div className="bg-amber-50 rounded-xl p-4 border border-amber-200">
                    <div className="flex items-center gap-1.5 text-amber-600 text-xs font-bold mb-1"><span className="text-base">💰</span> {es ? 'Precio' : 'Price'}</div>
                    <p className="text-gray-800 font-bold">{tour.precio}</p>
                    <p className="text-xs text-amber-600 font-semibold">{es ? 'tours grupales · niños 2x1' : 'group tours · kids 2x1'}</p>
                  </div>
                  <div className="bg-rose-50 rounded-xl p-4 border border-rose-200">
                    <div className="flex items-center gap-1.5 text-rose-600 text-xs font-bold mb-1"><MapPin className="w-3.5 h-3.5" /> {es ? 'Punto de encuentro' : 'Meeting point'}</div>
                    <p className="text-gray-800 font-bold text-sm">{tour.punto_encuentro}</p>
                  </div>
                </div>

                {/* Horarios */}
                <div className="mb-6">
                  <div className="flex items-center gap-1.5 text-purple-600 text-xs font-bold mb-2"><Clock className="w-3.5 h-3.5" /> {es ? 'Horarios' : 'Schedule'}</div>
                  <div className="flex flex-wrap gap-2">
                    {tour.horarios.map((h, idx) => (
                      <span key={idx} className="inline-flex items-center gap-1 bg-purple-100 text-purple-700 rounded-full px-4 py-1.5 text-sm font-medium">🕙 {h}</span>
                    ))}
                  </div>
                </div>

                {/* Fechas */}
                <div className="mb-6">
                  <div className="flex items-center gap-1.5 text-amber-600 text-xs font-bold mb-2"><Calendar className="w-3.5 h-3.5" /> {es ? 'Fechas disponibles' : 'Available dates'}</div>
                  <div className="flex flex-wrap gap-2">
                    {tour.fechas.map((f, idx) => (
                      <span key={idx} className="inline-flex items-center gap-1 bg-amber-50 border border-amber-200 text-gray-700 rounded-lg px-3 py-1.5 text-xs">{f}</span>
                    ))}
                  </div>
                </div>

                {/* Tour privado */}
                <div className="bg-gradient-to-r from-purple-900 to-amber-800 rounded-2xl p-4 sm:p-5 mb-6 relative overflow-hidden">
                  <Flower2 className="absolute top-2 right-3 w-8 h-8 text-yellow-300 opacity-20" />
                  <Flower2 className="absolute bottom-2 left-3 w-6 h-6 text-yellow-300 opacity-20" />
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 relative z-10">
                    <div>
                      <div className="flex items-center gap-2 mb-1"><Users className="w-4 h-4 text-yellow-300" /><span className="text-sm font-bold text-white">{es ? 'Recorrido privado' : 'Private tour'}</span></div>
                      <p className="text-2xl font-bold text-yellow-300">{tour.privado_precio}</p>
                      <p className="text-xs text-purple-200/70">{tour.privado_detalle}</p>
                    </div>
                    <a href={DD_WHATSAPP} target="_blank" rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 bg-green-500 hover:bg-green-400 text-white text-sm font-bold px-6 py-3 rounded-xl shadow-md transition-all hover:scale-105 whitespace-nowrap">
                      <MessageCircle className="w-4 h-4" /> {es ? 'Reservar' : 'Book'}
                    </a>
                  </div>
                  {tour.privado_extra && <p className="mt-3 text-xs text-purple-200/60 italic border-t border-purple-700/30 pt-3 relative z-10">☠️ {tour.privado_extra}</p>}
                </div>

                {/* CTA grupal */}
                <a href={DD_WHATSAPP} target="_blank" rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 bg-green-500 hover:bg-green-400 text-white font-bold px-6 py-4 rounded-2xl shadow-lg transition-all hover:scale-[1.02] text-base">
                  <MessageCircle className="w-5 h-5" /> {es ? 'Reservar tour grupal' : 'Book group tour'}
                </a>
              </div>

              {/* Papel picado inferior */}
              <PapelPicado flip count={28} />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Turismo que conserva */}
      <section className="py-10 sm:py-12 px-4 sm:px-6 bg-gradient-to-r from-purple-900 to-amber-800 relative overflow-hidden">
        <PapelPicado />
        <FloresDecorativas count={8} />
        <div className="max-w-3xl mx-auto text-center relative z-10 pt-4">
          <Flower2 className="w-8 h-8 sm:w-10 sm:h-10 text-yellow-300 mx-auto mb-3 sm:mb-4" />
          <h2 className="font-heading text-xl sm:text-2xl lg:text-3xl font-bold text-white mb-3 sm:mb-4">{es ? 'Turismo que ayuda a conservar' : 'Tourism that helps conserve'}</h2>
          <p className="text-purple-100/80 leading-relaxed mb-3">
            {es
              ? <>Tu visita también forma parte del rescate del ajolote. Al elegir una experiencia con <span className="text-yellow-300 font-semibold">Caja de Luz</span> y <span className="text-yellow-300 font-semibold">Santuario Ajolote</span>, contribuyes a conservar al ajolote mexicano, los humedales de Xochimilco y las comunidades chinamperas.</>
              : <>Your visit is also part of the axolotl's rescue. By choosing an experience with <span className="text-yellow-300 font-semibold">Caja de Luz</span> and <span className="text-yellow-300 font-semibold">Santuario Ajolote</span>, you help conserve the Mexican axolotl, the Xochimilco wetlands and chinampera communities.</>}
          </p>
          <p className="text-yellow-200 font-medium italic">
            {es ? 'Ven a conocer Xochimilco, escucha sus historias, camina entre cempasúchiles y ayúdanos a conservar el hogar del ajolote.' : 'Come discover Xochimilco, hear its stories, walk among marigolds and help us conserve the axolotl\'s home.'}
          </p>
          {/* Logo */}
          <img src={DD_IMAGES.logoGuardian} alt="Guardian del Ajolote — Santuario Ajolote CIMA A.C." className="w-24 h-24 mx-auto mt-6 rounded-full" />
          <p className="mt-3 text-sm text-purple-300/70 font-medium">Caja de Luz × Santuario Ajolote — {es ? 'Tradición que florece. Naturaleza que se conserva.' : 'Tradition that blooms. Nature that is conserved.'} 🦎</p>
        </div>
        <PapelPicado flip />
      </section>



      {/* CTA final */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 bg-gradient-to-r from-amber-400 via-orange-500 to-purple-700 relative overflow-hidden">
        <PapelPicado />
        <FloresDecorativas count={8} />
        <div className="max-w-3xl mx-auto text-center relative z-10 pt-4">
          <Flower2 className="w-8 h-8 sm:w-10 sm:h-10 text-white mx-auto mb-3 sm:mb-4" />
          <h2 className="font-heading text-xl sm:text-3xl lg:text-4xl font-bold text-white mb-3 sm:mb-4">{es ? '¿Listo para vivir el Día de Muertos en Xochimilco?' : 'Ready to experience Day of the Dead in Xochimilco?'}</h2>
          <p className="text-white/90 mb-6 sm:mb-7 max-w-xl mx-auto text-sm sm:text-base">{es ? 'Cupos limitados para la temporada 2026. Reserva tu lugar en la trajinera y vive una tradición milenaria.' : 'Limited spots for the 2026 season. Reserve your place on the trajinera and experience a millenary tradition.'}</p>
          <a href={DD_WHATSAPP} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-500 text-white font-bold px-6 sm:px-8 py-3.5 sm:py-4 rounded-2xl shadow-xl text-base sm:text-lg transition-all hover:scale-105">
            <MessageCircle className="w-5 h-5 sm:w-6 sm:h-6" /> {es ? 'Reservar por WhatsApp' : 'Book via WhatsApp'}
          </a>
        </div>
        <PapelPicado flip />
      </section>
    </div>
  );
}