import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Sprout, FlaskConical, MapPin, Users, Globe, Heart, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLang } from '@/lib/LanguageContext';
import SeoHead from '@/components/SEO/SeoHead';

const OG_IMAGE = 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/7c2ee6c6f_Logotipopositivo2.png';

export default function About() {
  const { lang } = useLang();
  const es = lang !== 'en';
  const canonical = 'https://axolotofinder.base44.app/about';

  const seo = {
    title: es
      ? 'Sobre Nosotros — Santuario Ajolote · Axolot Finder | Conservación del Ajolote en Xochimilco'
      : 'About Us — Santuario Ajolote · Axolot Finder | Axolotl Conservation in Xochimilco',
    description: es
      ? 'Santuario Ajolote · Axolot Finder es una plataforma de conservación que une ciencia, tecnología y comunidad para rescatar al ajolote mexicano (Ambystoma mexicanum) y restaurar los humedales de Xochimilco. Conoce nuestra misión, visión y equipo.'
      : 'Santuario Ajolote · Axolot Finder is a conservation platform uniting science, technology and community to rescue the Mexican axolotl (Ambystoma mexicanum) and restore the Xochimilco wetlands. Learn about our mission, vision and team.',
    keywords: es
      ? 'Santuario Ajolote, Axolot Finder, conservación del ajolote, Ambystoma mexicanum, Xochimilco, rescate ecológico, CIMA A.C., ciencia ciudadana, turismo comunitario, humedales, chinampas, biodiversidad'
      : 'Santuario Ajolote, Axolot Finder, axolotl conservation, Ambystoma mexicanum, Xochimilco, ecological rescue, CIMA A.C., citizen science, community tourism, wetlands, chinampas, biodiversity',
    canonical,
    alternateCanonical: 'https://axolotofinder.base44.app/en/about',
    ogImage: OG_IMAGE,
    ogType: 'website',
    lang,
    geo: { region: 'MX-CMX', placename: 'Xochimilco, Ciudad de México, México', position: '19.2671;-99.1750' },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'AboutPage',
      name: es ? 'Sobre Nosotros — Santuario Ajolote' : 'About Us — Santuario Ajolote',
      description: es
        ? 'Plataforma de conservación que une ciencia, tecnología y comunidad para rescatar al ajolote mexicano y restaurar los humedales de Xochimilco.'
        : 'Conservation platform uniting science, technology and community to rescue the Mexican axolotl and restore the Xochimilco wetlands.',
      url: canonical,
      mainEntity: {
        '@type': 'Organization',
        name: 'Santuario Ajolote · CIMA A.C.',
        url: 'https://axolotofinder.base44.app',
        logo: OG_IMAGE,
        foundingLocation: 'Xochimilco, Ciudad de México, México',
        areaServed: 'MX',
        knowsAbout: ['Conservación del ajolote', 'Restauración de humedales', 'Ciencia ciudadana', 'Turismo comunitario'],
      },
    },
  };

  const values = [
    { icon: FlaskConical, title: es ? 'Ciencia y Tecnología' : 'Science & Technology', text: es ? 'Integramos datos genéticos, monitoreo ambiental y herramientas tecnológicas para la conservación basada en evidencia.' : 'We integrate genetic data, environmental monitoring and technology tools for evidence-based conservation.' },
    { icon: Users, title: es ? 'Comunidad' : 'Community', text: es ? 'Trabajamos con chinamperos, cooperativas y ciudadanos científicos para fortalecer el tejido social de Xochimilco.' : 'We work with chinamperos, cooperatives and citizen scientists to strengthen the social fabric of Xochimilco.' },
    { icon: Sprout, title: es ? 'Restauración Ecológica' : 'Ecological Restoration', text: es ? 'Restauramos humedales, instalamos biofiltros y recuperamos chinampas para devolverle al ajolote su hogar.' : 'We restore wetlands, install biofilters and recover chinampas to give the axolotl its home back.' },
    { icon: Globe, title: es ? 'Turismo Responsable' : 'Responsible Tourism', text: es ? 'Promovemos turismo comunitario que financia la conservación y beneficia directamente a las familias de Xochimilco.' : 'We promote community tourism that funds conservation and directly benefits Xochimilco families.' },
  ];

  return (
    <div className="min-h-screen bg-background">
      <SeoHead {...seo} />

      <div className="sticky top-16 z-40 backdrop-blur-lg bg-background/90 border-b border-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
          <Link to="/">
            <Button variant="ghost" size="sm" className="gap-2 text-primary hover:text-primary">
              <ArrowLeft className="w-4 h-4" />
              {es ? 'Volver al inicio' : 'Back to home'}
            </Button>
          </Link>
          <h1 className="font-heading text-lg font-bold text-primary">{es ? 'Sobre Nosotros' : 'About Us'}</h1>
          <div className="w-20" />
        </div>
      </div>

      <section className="py-10 sm:py-16 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <img src={OG_IMAGE} alt="Santuario Ajolote · Axolot Finder" className="w-24 h-24 mx-auto mb-4 rounded-full" />
            <h1 className="font-heading text-3xl sm:text-4xl font-bold text-primary mb-3">
              {es ? 'Sobre Santuario Ajolote · Axolot Finder' : 'About Santuario Ajolote · Axolot Finder'}
            </h1>
            <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
              {es
                ? 'Unimos ciencia, tecnología y comunidad para rescatar al ajolote mexicano y restaurar su hábitat en Xochimilco.'
                : 'We unite science, technology and community to rescue the Mexican axolotl and restore its habitat in Xochimilco.'}
            </p>
          </div>

          <div className="prose prose-lg max-w-none space-y-5 text-foreground">
            <p className="text-base sm:text-lg leading-relaxed">
              {es
                ? 'Santuario Ajolote · Axolot Finder es una plataforma integral de conservación dedicada al rescate del ajolote mexicano (Ambystoma mexicanum), especie endémica de México en peligro crítico de extinción. Nuestra misión es proteger la biodiversidad de los humedales de Xochimilco, patrimonio cultural y natural de la humanidad reconocido por la UNESCO, mediante la combinación de ciencia ciudadana, investigación genética, monitoreo ambiental y turismo comunitario responsable.'
                : 'Santuario Ajolote · Axolot Finder is a comprehensive conservation platform dedicated to the rescue of the Mexican axolotl (Ambystoma mexicanum), an endemic species of Mexico in critical danger of extinction. Our mission is to protect the biodiversity of the Xochimilco wetlands, a cultural and natural heritage of humanity recognized by UNESCO, through the combination of citizen science, genetic research, environmental monitoring and responsible community tourism.'}
            </p>
            <p className="text-base leading-relaxed">
              {es
                ? 'La plataforma está diseñada para múltiples audiencias: ciudadanos que desean reportar avistamientos o denuncias ambientales, investigadores y académicos que contribuyen con publicaciones científicas, voluntarios y brigadistas que participan en tareas de restauración presencial, chinamperos y cooperativas que trabajan en la recuperación de las chinampas, y turistas responsables que buscan experiencias auténticas que apoyen la conservación. Cada usuario, desde el ciudadano hasta el científico, encuentra herramientas para contribuir al rescate del ajolote y su ecosistema.'
                : 'The platform is designed for multiple audiences: citizens who want to report sightings or environmental complaints, researchers and academics who contribute scientific publications, volunteers and brigade members who participate in on-site restoration tasks, chinamperos and cooperatives working on chinampa recovery, and responsible tourists seeking authentic experiences that support conservation. Every user, from citizen to scientist, finds tools to contribute to the rescue of the axolotl and its ecosystem.'}
            </p>
            <p className="text-base leading-relaxed">
              {es
                ? 'Santuario Ajolote es construido y operado por la Comunidad Independiente de Manejo Ambiental (CIMA A.C.), una organización de la sociedad civil con base en Xochimilco. Trabajamos en alianza con universidades, instituciones gubernamentales como SEMARNAT, CONAGUA y PROFEPA, organismos internacionales como la UNESCO y la Convención Ramsar, y sobre todo con las comunidades chinamperas que han cuidado estos humedales por más de mil años. Nuestro enfoque combina el conocimiento ancestral con la tecnología moderna para garantizar que el ajolote mexicano y su hábitat tengan un futuro.'
                : 'Santuario Ajolote is built and operated by the Comunidad Independiente de Manejo Ambiental (CIMA A.C.), a civil society organization based in Xochimilco. We work in alliance with universities, government institutions such as SEMARNAT, CONAGUA and PROFEPA, international organizations such as UNESCO and the Ramsar Convention, and above all with the chinampera communities that have cared for these wetlands for over a thousand years. Our approach combines ancestral knowledge with modern technology to ensure that the Mexican axolotl and its habitat have a future.'}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-10">
            {values.map(({ icon: Icon, title, text }) => (
              <div key={title} className="bg-card rounded-xl p-5 border border-border">
                <Icon className="w-6 h-6 text-primary mb-2" />
                <h3 className="font-semibold text-foreground mb-1">{title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{text}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center bg-card rounded-2xl p-6 border border-border">
            <MapPin className="w-6 h-6 text-primary mx-auto mb-2" />
            <p className="text-sm text-muted-foreground mb-4">
              {es ? 'Xochimilco, Ciudad de México, México' : 'Xochimilco, Mexico City, Mexico'}
            </p>
            <Link to="/contacto">
              <Button className="gap-2">
                <Mail className="w-4 h-4" />
                {es ? 'Contáctanos' : 'Contact us'}
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}