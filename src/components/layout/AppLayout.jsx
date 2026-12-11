import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from './Navbar';
import AndroidBackBridge from '@/components/mobile/AndroidBackBridge';
import { useLang } from '@/lib/LanguageContext';
import { t } from '@/lib/i18n';
import { Sprout, MessageCircle, Mail, Globe, Instagram, Youtube, Linkedin, Search } from 'lucide-react';

const TikTokIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.76a4.85 4.85 0 0 1-1.01-.07z"/>
  </svg>
);

const SOCIAL_LINKS = [
  { name: 'Instagram', url: 'https://www.instagram.com/santuarioajolote', Icon: Instagram },
  { name: 'TikTok', url: 'https://www.tiktok.com/@santuarioajolote', Icon: TikTokIcon },
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/santuarioajolote/', Icon: Linkedin },
  { name: 'YouTube', url: 'https://www.youtube.com/@santuarioajolote', Icon: Youtube },
];

const WHATSAPP_PHONE = '5215555031691';
const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_PHONE}`;
const CONTACT_EMAIL = 'santuario.ajolotario.mkt@gmail.com';
const CIMA_URL = 'https://www.cimaac.org';
const GOOGLE_PROFILE_URL = 'https://share.google/6stCKEkc6zIcKh7US';

export default function AppLayout() {
  const { lang } = useLang();
  const location = useLocation();
  return (
    <div
      className="min-h-screen bg-background flex flex-col"
      style={{
        paddingLeft: 'env(safe-area-inset-left)',
        paddingRight: 'env(safe-area-inset-right)',
      }}
    >
      <AndroidBackBridge />
      <Navbar />
      <main className="flex-1">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>
      <footer className="border-t border-border/40 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] px-6 flex flex-col sm:flex-row justify-center items-center gap-2 flex-wrap">
        <p className="text-xs text-muted-foreground">{t(lang, 'footer_copy')}</p>
        <span className="hidden sm:inline text-xs text-muted-foreground">·</span>
        <Link to="/about" className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600 hover:text-emerald-700 transition-colors">
          {lang === 'es' ? 'Sobre Nosotros' : 'About'}
        </Link>
        <span className="hidden sm:inline text-xs text-muted-foreground">·</span>
        <Link to="/contacto" className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600 hover:text-emerald-700 transition-colors">
          {lang === 'es' ? 'Contacto' : 'Contact'}
        </Link>
        <span className="hidden sm:inline text-xs text-muted-foreground">·</span>
        <Link to="/voluntariado" className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600 hover:text-emerald-700 transition-colors">
          <Sprout className="w-3 h-3" />
          {lang === 'es' ? 'Voluntariado Ecológico' : 'Ecological Volunteering'}
        </Link>
        <span className="hidden sm:inline text-xs text-muted-foreground">·</span>
        <a
          href={WHATSAPP_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600 hover:text-emerald-700 transition-colors"
        >
          <MessageCircle className="w-3 h-3" />
          {lang === 'es' ? 'WhatsApp' : 'WhatsApp'}
        </a>
        <span className="hidden sm:inline text-xs text-muted-foreground">·</span>
        <a
          href={`mailto:${CONTACT_EMAIL}`}
          className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600 hover:text-emerald-700 transition-colors"
        >
          <Mail className="w-3 h-3" />
          {CONTACT_EMAIL}
        </a>
        <span className="hidden sm:inline text-xs text-muted-foreground">·</span>
        <a
          href={CIMA_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600 hover:text-emerald-700 transition-colors"
        >
          <Globe className="w-3 h-3" />
          www.cimaac.org
        </a>
        <span className="hidden sm:inline text-xs text-muted-foreground">·</span>
        <a
          href={GOOGLE_PROFILE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600 hover:text-emerald-700 transition-colors"
        >
          <Search className="w-3 h-3" />
          Google
        </a>
        <span className="hidden sm:inline text-xs text-muted-foreground">·</span>
        <span className="hidden sm:inline text-xs text-muted-foreground">·</span>
        <Link to="/migracion-seo" className="inline-flex items-center gap-1 text-xs text-muted-foreground/60 hover:text-emerald-600 transition-colors">
          SEO
        </Link>
        <span className="hidden sm:inline text-xs text-muted-foreground">·</span>
        <div className="flex items-center gap-1.5">
          {SOCIAL_LINKS.map(({ name, url, Icon }) => (
            <a
              key={name}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={name}
              className="inline-flex items-center justify-center w-6 h-6 rounded-md bg-muted hover:bg-emerald-600 hover:text-white text-muted-foreground transition-colors"
            >
              <Icon className="w-3 h-3" />
            </a>
          ))}
        </div>
      </footer>
    </div>
  );
}