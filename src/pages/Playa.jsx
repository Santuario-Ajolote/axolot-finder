import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { MessageCircle, ArrowRight, ChevronDown, Waves, Users, Recycle, Leaf, ShieldAlert, MapPin, Clock, Mountain, Fish, Camera, Sunrise, Footprints, Home, Recycle as RecycleIcon, Heart } from 'lucide-react';
import SeoHead from '@/components/SEO/SeoHead';
import PlayaMap from '@/components/playa/PlayaMap';
import { useLang } from '@/lib/LanguageContext';
import { PLAYA_IMAGES, PLAYAS, EXPERIENCIAS, ANFITRION, WHATSAPP_PLAYA } from '@/lib/playaContent';

export default function Playa() {
  const { lang } = useLang();
  const isEs = lang === 'es';
  const [expanded, setExpanded] = useState(null);

  const seo = {
    title: isEs
      ? 'Turismo Ecológico Comunitario en Nayarit · Batalla por la Playa | Santuario Ajolote'
      : 'Ecological Community Tourism in Nayarit · Battle for the Beach | Axolotl Sanctuary',
    description: isEs
      ? 'Turismo ecológico comunitario en Punta de Mita y Higuera Blanca, Nayarit. Surf, pesca responsable, senderismo y hospedaje con anfitriones locales que defienden las playas. Economía circular y conservación costera. Reserva por WhatsApp.'
      : 'Ecological community tourism in Punta de Mita and Higuera Blanca, Nayarit. Surf, responsible fishing, hiking and lodging with local hosts who defend the beaches. Circular economy and coastal conservation. Book via WhatsApp.',
    keywords: isEs
      ? 'turismo ecológico comunitario Nayarit, turismo comunitario Punta de Mita, ecoturismo comunitario Nayarit, Batalla por la Playa, Higuera Blanca, conservación costera, economía circular, surf Nayarit, pesca responsable, Cerro del Mono, Playa Las Cocinas, Playa El Anclote, Playa La Lancha, turismo sustentable, defensa de playas, anfitriones locales, turismo de bajo impacto ambiental'
      : 'ecological community tourism Nayarit, community tourism Punta de Mita, ecotourism Nayarit, Battle for the Beach, Higuera Blanca, coastal conservation, circular economy, surf Nayarit, responsible fishing, Cerro del Mono, Las Cocinas Beach, El Anclote Beach, La Lancha Beach, sustainable tourism, beach defense, local hosts, low-impact tourism',
    canonical: 'https://axolotfinder.org/playa',
    alternateCanonical: 'https://axolotfinder.org/en/playa',
    ogType: 'website',
    ogImage: PLAYA_IMAGES.bay,
    lang: isEs ? 'es' : 'en',
    geo: {
      region: 'MX-NAY',
      placename: 'Punta de Mita, Nayarit, México',
      position: '20.7833;-105.5167',
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TouristDestination',
      name: isEs ? 'Batalla por la Playa · Turismo Ecológico Comunitario Nayarit' : 'Battle for the Beach · Ecological Community Tourism Nayarit',
      description: isEs
        ? 'Turismo ecológico comunitario y economía circular para defender las playas de Nayarit. Surf, pesca responsable, senderismo interpretativo y hospedaje comunitario con anfitriones locales que protegen la costa.'
        : 'Ecological community tourism and circular economy to defend the beaches of Nayarit. Surf, responsible fishing, interpretive hiking and community lodging with local hosts who protect the coast.',
      image: PLAYA_IMAGES.bay,
      url: 'https://axolotfinder.org/playa',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Punta de Mita',
        addressRegion: 'Nayarit',
        addressCountry: 'MX',
      },
      geo: { '@type': 'GeoCoordinates', latitude: 20.7833, longitude: -105.5167 },
      provider: { '@type': 'Organization', name: 'Santuario Ajolote · CIMA A.C.' },
      tourType: isEs ? 'Turismo ecológico comunitario' : 'Ecological community tourism',
      keywords: isEs
        ? 'turismo ecológico comunitario, ecoturismo, economía circular, conservación costera, anfitriones locales, Punta de Mita, Higuera Blanca, Nayarit'
        : 'ecological community tourism, ecotourism, circular economy, coastal conservation, local hosts, Punta de Mita, Higuera Blanca, Nayarit',
    },
  };

  const pills = [
    { icon: Waves, label: isEs ? 'Océano vivo' : 'Living ocean' },
    { icon: Users, label: isEs ? 'Comunidad local' : 'Local community' },
    { icon: Recycle, label: isEs ? 'Economía circular' : 'Circular economy' },
    { icon: Leaf, label: isEs ? 'Playa protegida' : 'Protected beach' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50 via-cyan-50 to-emerald-50">
      <SeoHead {...seo} />

      {/* HERO */}
      <section className="relative h-[70vh] min-h-[500px] overflow-hidden">
        <img
          src={PLAYA_IMAGES.bay}
          alt={isEs ? 'Bahía de Punta de Mita, Nayarit' : 'Punta de Mita Bay, Nayarit'}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-cyan-950/90 via-blue-900/50 to-transparent" />

        <div className="absolute top-4 right-4 sm:top-8 sm:right-8 z-20">
          <img
            src={PLAYA_IMAGES.logo}
            alt="Batalla por la Playa"
            className="w-24 h-24 sm:w-36 sm:h-36 rounded-full object-cover border-2 border-white/70 shadow-2xl"
          />
        </div>

        <div className="absolute inset-0 flex flex-col justify-end p-5 sm:p-10 lg:p-14">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/90 text-amber-950 text-[10px] sm:text-xs font-bold uppercase tracking-wider mb-3">
              <ShieldAlert className="w-3.5 h-3.5" />
              {isEs ? 'Punta de Mita · Higuera Blanca · Nayarit' : 'Punta de Mita · Higuera Blanca · Nayarit'}
            </div>
            <h1 className="font-heading text-3xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-3 drop-shadow-2xl">
              {isEs ? 'Batalla por la Playa' : 'Battle for the Beach'}
              <span className="block text-cyan-300 text-lg sm:text-2xl lg:text-3xl mt-1">
                {isEs ? 'Turismo comunitario con quienes defienden la costa' : 'Community tourism with those who defend the coast'}
              </span>
            </h1>
            <p className="text-white/90 text-sm sm:text-lg max-w-2xl leading-relaxed mb-5 drop-shadow">
              {isEs
                ? 'Las playas de Nayarit enfrentan amenazas reales: desarrollo desmedido, contaminación y desplazamiento de las familias que las habitan. Aquí no solo visitas, te sumas a la defensa. Conoce el problema, apoya a quienes protegen este territorio y convierte tu viaje en acción.'
                : 'The beaches of Nayarit face real threats: unchecked development, pollution and displacement of the families who inhabit them. Here you do not just visit, you join the defense. Learn about the problem, support those who protect this territory and turn your trip into action.'}
            </p>
            <div className="flex flex-wrap gap-2 mb-5">
              {pills.map((p, i) => (
                <span key={i} className="inline-flex items-center gap-1.5 text-[10px] sm:text-xs font-semibold text-white bg-white/15 backdrop-blur-sm px-3 py-1.5 rounded-full border border-white/20">
                  <p.icon className="w-3.5 h-3.5" />
                  {p.label}
                </span>
              ))}
            </div>
            <div className="flex flex-wrap gap-3">
              <a href={WHATSAPP_PLAYA} target="_blank" rel="noopener noreferrer">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-green-500 hover:bg-green-400 text-white font-bold text-sm sm:text-base shadow-lg transition-colors"
                >
                  <MessageCircle className="w-5 h-5" />
                  {isEs ? 'Reserva tu aventura' : 'Book your adventure'}
                </motion.button>
              </a>
              <Link to="/playacocinas">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-sm sm:text-base shadow-lg border-2 border-white transition-colors"
                >
                  <ShieldAlert className="w-5 h-5" />
                  {isEs ? 'Conoce la historia de la lucha' : 'Discover the story of the struggle'}
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* INTRO */}
      <section className="py-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-100 text-cyan-800 text-xs font-bold uppercase tracking-widest mb-4"
          >
            <MapPin className="w-3.5 h-3.5" />
            {isEs ? 'Punta de Mita · Nayarit, México' : 'Punta de Mita · Nayarit, Mexico'}
          </motion.div>
          <p className="text-base sm:text-lg text-foreground/80 leading-relaxed">
            {isEs
              ? 'En Punta de Mita y Higuera Blanca, las comunidades costeras conservan una relación profunda con el océano, la pesca, el surf y los paisajes naturales. Batalla por la Playa presenta una propuesta de turismo comunitario que busca generar oportunidades económicas para los habitantes de la región y fortalecer la defensa de sus playas.'
              : 'In Punta de Mita and Higuera Blanca, coastal communities maintain a deep relationship with the ocean, fishing, surfing and natural landscapes. Batalla por la Playa presents a community tourism proposal that seeks to generate economic opportunities for the region\'s inhabitants and strengthen the defense of their beaches.'}
          </p>
          <p className="mt-4 text-sm sm:text-base text-cyan-700 font-semibold">
            {isEs
              ? 'Descubre el Pacífico de la mano de surfistas, pescadores y guías locales.'
              : 'Discover the Pacific alongside surfers, fishermen and local guides.'}
          </p>
        </div>
      </section>

      {/* EXPERIENCIAS */}
      <section className="py-4 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-cyan-50 to-sky-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-4">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-100 text-amber-800 text-sm font-bold uppercase tracking-widest mb-4 shadow-sm">
              ✿ {isEs ? '8 Experiencias' : '8 Experiences'}
            </div>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-3 drop-shadow-sm">
              {isEs ? 'Únete a la aventura' : 'Join the adventure'}
            </h2>
            <p className="text-base sm:text-lg text-foreground/70 font-medium leading-relaxed">
              {isEs ? 'Cada visita fortalece la economía de quienes defienden nuestras playas' : 'Every visit strengthens the economy of those who defend our beaches'}
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {EXPERIENCIAS.map((exp, i) => {
              const isOpen = expanded === exp.id;
              return (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: (i % 3) * 0.08 }}
                  className="rounded-2xl overflow-hidden bg-white border-2 border-cyan-100 shadow-sm hover:shadow-lg hover:border-cyan-300 transition-all"
                >
                  <div className="relative h-32 overflow-hidden">
                    <img src={exp.image} alt={isEs ? exp.nombre_es : exp.nombre_en} className="w-full h-full object-cover" />
                    <div className={`absolute inset-0 bg-gradient-to-t ${exp.color} opacity-25 mix-blend-multiply`} />
                    <div className="absolute inset-0 bg-gradient-to-t from-cyan-950/70 via-black/20 to-transparent" />
                    <div className="absolute top-2 left-2 w-7 h-7 rounded-full bg-gradient-to-br from-cyan-400 to-teal-500 text-white font-bold flex items-center justify-center text-xs shadow">
                      {exp.num}
                    </div>
                    <div className="absolute bottom-1.5 left-2 right-2">
                      <h3 className="font-bold text-white text-xs leading-tight drop-shadow line-clamp-2">
                        {isEs ? exp.nombre_es : exp.nombre_en}
                      </h3>
                    </div>
                  </div>

                  <div className="p-4 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-heading text-base font-bold text-cyan-700">{exp.precio}</span>
                      {exp.detalle_es && (
                        <span className="text-[10px] text-muted-foreground text-right">
                          {isEs ? exp.detalle_es : exp.detalle_en}
                        </span>
                      )}
                    </div>

                    <button
                      onClick={() => setExpanded(isOpen ? null : exp.id)}
                      className="w-full flex items-center justify-center gap-1 text-[11px] text-muted-foreground hover:text-foreground transition-colors py-1"
                    >
                      {isOpen
                        ? (isEs ? 'Ver menos' : 'Show less')
                        : (isEs ? 'Ver detalles' : 'Show details')}
                      <ChevronDown className={`w-3 h-3 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                    </button>

                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        className="space-y-2 pt-1 border-t border-border"
                      >
                        <p className="text-[11px] text-muted-foreground leading-relaxed">
                          {isEs ? exp.desc_es : exp.desc_en}
                        </p>
                        <div className="space-y-0.5">
                          {(isEs ? exp.incluye_es : exp.incluye_en).map((item, idx) => (
                            <div key={idx} className="flex items-start gap-1 text-[10px] text-muted-foreground">
                              <span className="text-cyan-600 mt-0.5">✓</span>
                              <span>{item}</span>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}

                    <a href={WHATSAPP_PLAYA} target="_blank" rel="noopener noreferrer" className="block">
                      <button className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-green-600 hover:bg-green-700 text-white text-xs font-bold transition-colors">
                        <MessageCircle className="w-3.5 h-3.5" />
                        {isEs ? 'Reservar' : 'Book'}
                      </button>
                    </a>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* PLAYAS Y PAISAJES */}
      <section className="py-10 px-4 sm:px-6 lg:px-8 bg-white/60">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-foreground mb-2">
              {isEs ? 'Playas y Paisajes' : 'Beaches & Landscapes'}
            </h2>
            <p className="text-sm text-muted-foreground">
              {isEs ? 'Los escenarios naturales que promovemos' : 'The natural settings we promote'}
            </p>
          </div>
          <div className="grid sm:grid-cols-2 gap-5">
            {PLAYAS.map((playa, i) => (
              <motion.div
                key={playa.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative rounded-2xl overflow-hidden shadow-lg group"
              >
                <div className="relative h-56 sm:h-64">
                  <img
                    src={playa.image}
                    alt={isEs ? playa.nombre_es : playa.nombre_en}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                  <div className="absolute top-3 left-3">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-cyan-500/90 text-white text-[10px] font-bold uppercase tracking-wider">
                      {isEs ? playa.tag_es : playa.tag_en}
                    </span>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <h3 className="font-heading text-lg sm:text-xl font-bold text-white mb-1 drop-shadow">
                      {isEs ? playa.nombre_es : playa.nombre_en}
                    </h3>
                    <p className="text-white/85 text-xs sm:text-sm leading-relaxed line-clamp-3">
                      {isEs ? playa.desc_es : playa.desc_en}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* MAPA INTERACTIVO */}
      <section className="py-10 px-4 sm:px-6 lg:px-8 bg-white/60">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-100 text-cyan-800 text-xs font-bold uppercase tracking-widest mb-2">
              <MapPin className="w-3.5 h-3.5" />
              {isEs ? 'Ubicación' : 'Location'}
            </div>
            <h2 className="font-heading text-xl sm:text-2xl font-bold text-foreground">
              {isEs ? 'Mapa de las playas' : 'Map of the beaches'}
            </h2>
            <p className="text-sm text-muted-foreground mt-1">
              {isEs ? 'Punta de Mita · Higuera Blanca · Nayarit' : 'Punta de Mita · Higuera Blanca · Nayarit'}
            </p>
          </div>
          <PlayaMap lang={lang} />
        </div>
      </section>

      {/* VISITA NAYARIT */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative rounded-3xl overflow-hidden shadow-2xl"
          >
            <img
              src="https://media.base44.com/images/public/6a0001949163ade945a0c48b/9806d40c4_WhatsAppImage2026-10-25at003651.jpeg"
              alt={isEs ? 'Defensores de Playa Las Cocinas' : 'Defenders of Playa Las Cocinas'}
              className="w-full h-[300px] sm:h-[400px] md:h-[460px] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/90 via-emerald-900/50 to-cyan-900/30" />
            <div className="absolute inset-0 flex items-end p-5 sm:p-8">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/90 text-amber-950 text-[10px] sm:text-xs font-bold uppercase tracking-wider mb-3">
                  <RecycleIcon className="w-3.5 h-3.5" />
                  {isEs ? 'Turismo local y circular' : 'Local & circular tourism'}
                </div>
                <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-tight mb-2 drop-shadow-2xl">
                  {isEs ? 'Visita Nayarit de la mano de los defensores de la playa' : 'Visit Nayarit with the beach defenders'}
                </h2>
                <p className="text-white/90 text-sm sm:text-base leading-relaxed max-w-xl">
                  {isEs
                    ? 'Turismo local y circular: cada experiencia fortalece a quienes han defendido históricamente las playas de Punta de Mita y Higuera Blanca.'
                    : 'Local and circular tourism: every experience strengthens those who have historically defended the beaches of Punta de Mita and Higuera Blanca.'}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ECONOMÍA CIRCULAR */}
      <section className="py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl overflow-hidden shadow-xl bg-gradient-to-br from-emerald-600 via-teal-600 to-cyan-700"
          >
            <div className="grid sm:grid-cols-2">
              <div className="relative h-40 sm:h-auto">
                <img src={PLAYA_IMAGES.protest} alt={isEs ? 'La playa no se vende, se defiende' : 'The beach is not for sale, it is defended'} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/20" />
              </div>
              <div className="p-5 sm:p-6 text-white">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/15 backdrop-blur-sm text-[9px] font-bold uppercase tracking-wider mb-3">
                  <RecycleIcon className="w-3 h-3" />
                  {isEs ? 'Economía Circular' : 'Circular Economy'}
                </div>
                <h2 className="font-heading text-lg sm:text-xl font-bold mb-2">
                  {isEs ? 'El motor de la defensa comunitaria' : 'The engine of community defense'}
                </h2>
                <p className="text-white/90 text-xs sm:text-sm leading-relaxed mb-3">
                  {isEs
                    ? 'El turismo comunitario es la economía circular hecha acción: cada experiencia genera ingresos directos para quienes han vivido, trabajado y protegido históricamente la costa.'
                    : 'Community tourism is the circular economy in action: every experience generates direct income for those who have historically lived, worked and protected the coast.'}
                </p>
                <ul className="space-y-1 text-xs">
                  {(isEs
                    ? ['Anfitriones locales', 'Respeto por la biodiversidad', 'Consumo responsable', 'Conservación de espacios naturales']
                    : ['Local hosts', 'Respect for biodiversity', 'Responsible consumption', 'Conservation of natural spaces']
                  ).map((item, idx) => (
                    <li key={idx} className="flex items-center gap-1.5">
                      <Leaf className="w-3 h-3 text-emerald-200 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="py-14 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-cyan-700 via-teal-700 to-emerald-800">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-heading text-2xl sm:text-4xl font-bold text-white mb-3">
              {isEs ? 'El turismo que salva la playa' : 'The tourism that saves the beach'}
            </h2>
            <p className="text-white/90 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed mb-6">
              {isEs
                ? 'Batalla por la Playa nace de la convicción de que el desarrollo turístico debe beneficiar a las comunidades que han vivido, trabajado y protegido históricamente la costa. Turismo comunitario, conservación y defensa del territorio.'
                : 'Batalla por la Playa is born from the conviction that tourism development must benefit the communities that have historically lived, worked and protected the coast. Community tourism, conservation and defense of the territory.'}
            </p>
            <p className="text-cyan-200 text-xs sm:text-sm mb-6">
              {isEs
                ? 'Una iniciativa vinculada con los defensores comunitarios de las playas de Nayarit, con acompañamiento propuesto de Santuario Ajolote – CIMA A.C.'
                : 'An initiative linked with community defenders of the beaches of Nayarit, with proposed accompaniment from Santuario Ajolote – CIMA A.C.'}
            </p>
            <a href={WHATSAPP_PLAYA} target="_blank" rel="noopener noreferrer">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-green-500 hover:bg-green-400 text-white font-bold text-sm sm:text-base shadow-xl transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
                {isEs ? 'Reserva tu próxima aventura' : 'Book your next adventure'}
              </motion.button>
            </a>
            <p className="text-white/70 text-xs mt-4">
              {isEs ? 'Conoce Punta de Mita, explora Higuera Blanca y forma parte de una manera diferente de viajar.' : 'Discover Punta de Mita, explore Higuera Blanca and be part of a different way of traveling.'}
            </p>
          </motion.div>
        </div>
      </section>

      {/* BACK */}
      <section className="py-8 px-4 text-center">
        <Link to="/">
          <span className="inline-flex items-center gap-1.5 text-sm text-cyan-700 hover:text-cyan-900 font-medium">
            <ArrowRight className="w-4 h-4 rotate-180" />
            {isEs ? 'Volver al inicio' : 'Back to home'}
          </span>
        </Link>
      </section>
    </div>
  );
}