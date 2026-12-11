import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Mail, MessageCircle, MapPin, Send, Instagram, Youtube, Linkedin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useLang } from '@/lib/LanguageContext';
import SeoHead from '@/components/SEO/SeoHead';

const CONTACT_EMAIL = 'santuario.ajolotario.mkt@gmail.com';
const WHATSAPP_LINK = 'https://wa.me/5215555031691';
const OG_IMAGE = 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/7c2ee6c6f_Logotipopositivo2.png';

const SOCIAL_LINKS = [
  { name: 'Instagram', url: 'https://www.instagram.com/santuarioajolote', Icon: Instagram },
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/santuarioajolote/', Icon: Linkedin },
  { name: 'YouTube', url: 'https://www.youtube.com/@santuarioajolote', Icon: Youtube },
];

export default function Contact() {
  const { lang } = useLang();
  const es = lang !== 'en';
  const canonical = 'https://axolotofinder.base44.app/contacto';
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Contacto — ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name}\n${form.email}`);
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  const seo = {
    title: es
      ? 'Contacto — Santuario Ajolote · Axolot Finder | Conservación del Ajolote'
      : 'Contact — Santuario Ajolote · Axolot Finder | Axolotl Conservation',
    description: es
      ? 'Contacta a Santuario Ajolote · Axolot Finder. Escríbenos sobre conservación del ajolote, turismo responsable, voluntariado, reportes ambientales o alianzas. Atendemos desde Xochimilco, Ciudad de México.'
      : 'Contact Santuario Ajolote · Axolot Finder. Write to us about axolotl conservation, responsible tourism, volunteering, environmental reports or partnerships. We respond from Xochimilco, Mexico City.',
    keywords: es
      ? 'contacto Santuario Ajolote, contacto Axolot Finder, conservación ajolote contacto, voluntariado Xochimilco, turismo responsable contacto, denuncia ambiental, CIMA A.C. contacto'
      : 'contact Santuario Ajolote, contact Axolot Finder, axolotl conservation contact, Xochimilco volunteering, responsible tourism contact, environmental report, CIMA A.C. contact',
    canonical,
    alternateCanonical: 'https://axolotofinder.base44.app/en/contact',
    ogImage: OG_IMAGE,
    ogType: 'website',
    lang,
    geo: { region: 'MX-CMX', placename: 'Xochimilco, Ciudad de México, México', position: '19.2671;-99.1750' },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'ContactPage',
      name: es ? 'Contacto — Santuario Ajolote' : 'Contact — Santuario Ajolote',
      description: es
        ? 'Contacta a Santuario Ajolote para conservación del ajolote, turismo responsable, voluntariado, reportes ambientales o alianzas.'
        : 'Contact Santuario Ajolote for axolotl conservation, responsible tourism, volunteering, environmental reports or partnerships.',
      url: canonical,
      mainEntity: {
        '@type': 'Organization',
        name: 'Santuario Ajolote · CIMA A.C.',
        email: CONTACT_EMAIL,
        url: 'https://axolotofinder.base44.app',
        logo: OG_IMAGE,
        contactPoint: {
          '@type': 'ContactPoint',
          contactType: 'Conservation',
          email: CONTACT_EMAIL,
          availableLanguage: ['Spanish', 'English'],
        },
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Xochimilco',
          addressRegion: 'Ciudad de México',
          addressCountry: 'MX',
        },
      },
    },
  };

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
          <h1 className="font-heading text-lg font-bold text-primary">{es ? 'Contacto' : 'Contact'}</h1>
          <div className="w-20" />
        </div>
      </div>

      <section className="py-10 sm:py-16 px-4 sm:px-6">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="font-heading text-3xl sm:text-4xl font-bold text-primary mb-3">
              {es ? 'Contáctanos' : 'Get in Touch'}
            </h1>
            <p className="text-base text-muted-foreground max-w-xl mx-auto">
              {es
                ? '¿Quieres apoyar la conservación del ajolote, reportar una incidencia ambiental, reservar un tour o formar una alianza? Escríbenos.'
                : 'Want to support axolotl conservation, report an environmental incident, book a tour or form a partnership? Write to us.'}
            </p>
          </div>

          {/* Métodos de contacto directo */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
            <a href={`mailto:${CONTACT_EMAIL}`} className="flex flex-col items-center gap-2 bg-card rounded-xl p-4 border border-border hover:border-primary/40 transition-colors text-center">
              <Mail className="w-6 h-6 text-primary" />
              <span className="text-xs font-semibold text-foreground">{es ? 'Correo' : 'Email'}</span>
              <span className="text-xs text-muted-foreground break-all">{CONTACT_EMAIL}</span>
            </a>
            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-2 bg-card rounded-xl p-4 border border-border hover:border-primary/40 transition-colors text-center">
              <MessageCircle className="w-6 h-6 text-green-600" />
              <span className="text-xs font-semibold text-foreground">WhatsApp</span>
              <span className="text-xs text-muted-foreground">+52 55 5503 1691</span>
            </a>
            <div className="flex flex-col items-center gap-2 bg-card rounded-xl p-4 border border-border text-center">
              <MapPin className="w-6 h-6 text-primary" />
              <span className="text-xs font-semibold text-foreground">{es ? 'Ubicación' : 'Location'}</span>
              <span className="text-xs text-muted-foreground">{es ? 'Xochimilco, CDMX' : 'Xochimilco, CDMX'}</span>
            </div>
          </div>

          {/* Formulario */}
          {submitted ? (
            <div className="bg-card rounded-2xl p-8 border border-border text-center">
              <Send className="w-10 h-10 text-primary mx-auto mb-3" />
              <h2 className="font-heading text-xl font-bold text-foreground mb-2">
                {es ? '¡Mensaje enviado!' : 'Message sent!'}
              </h2>
              <p className="text-sm text-muted-foreground mb-4">
                {es
                  ? 'Tu cliente de correo se ha abierto con el mensaje. Te responderemos a la brevedad.'
                  : 'Your email client has opened with the message. We will respond shortly.'}
              </p>
              <Button onClick={() => setSubmitted(false)} variant="outline">
                {es ? 'Enviar otro mensaje' : 'Send another message'}
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="bg-card rounded-2xl p-6 border border-border space-y-4">
              <div>
                <Label htmlFor="name">{es ? 'Nombre' : 'Name'}</Label>
                <Input id="name" type="text" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder={es ? 'Tu nombre completo' : 'Your full name'} />
              </div>
              <div>
                <Label htmlFor="email">{es ? 'Correo electrónico' : 'Email'}</Label>
                <Input id="email" type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="tucorreo@ejemplo.com" />
              </div>
              <div>
                <Label htmlFor="message">{es ? 'Mensaje' : 'Message'}</Label>
                <Textarea id="message" required rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder={es ? 'Cuéntanos en qué podemos ayudarte...' : 'Tell us how we can help...'} />
              </div>
              <Button type="submit" className="w-full gap-2">
                <Send className="w-4 h-4" />
                {es ? 'Enviar mensaje' : 'Send message'}
              </Button>
            </form>
          )}

          {/* Redes sociales */}
          <div className="mt-8 flex items-center justify-center gap-3">
            {SOCIAL_LINKS.map(({ name, url, Icon }) => (
              <a key={name} href={url} target="_blank" rel="noopener noreferrer" aria-label={name}
                className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-muted hover:bg-primary hover:text-primary-foreground text-muted-foreground transition-colors">
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}