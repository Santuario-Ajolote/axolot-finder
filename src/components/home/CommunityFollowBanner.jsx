import React from 'react';
import { motion } from 'framer-motion';
import { Instagram, Youtube, Linkedin, Users } from 'lucide-react';

const TikTokIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.76a4.85 4.85 0 0 1-1.01-.07z"/>
  </svg>
);

const SOCIALS = [
  {
    name: 'Instagram',
    url: 'https://www.instagram.com/santuarioajolote',
    Icon: Instagram,
    gradient: 'from-fuchsia-500 via-pink-500 to-amber-400',
    handle: '@santuarioajolote',
  },
  {
    name: 'TikTok',
    url: 'https://www.tiktok.com/@santuarioajolote',
    Icon: TikTokIcon,
    gradient: 'from-cyan-400 via-slate-800 to-rose-500',
    handle: '@santuarioajolote',
  },
  {
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/in/santuarioajolote/',
    Icon: Linkedin,
    gradient: 'from-sky-600 to-blue-800',
    handle: 'santuarioajolote',
  },
  {
    name: 'YouTube',
    url: 'https://www.youtube.com/@santuarioajolote',
    Icon: Youtube,
    gradient: 'from-red-500 to-red-700',
    handle: '@santuarioajolote',
  },
];

export default function CommunityFollowBanner() {
  return (
    <section className="px-4 py-6 sm:px-6 lg:px-8">
      <div className="relative mx-auto max-w-5xl overflow-hidden rounded-2xl bg-gradient-to-r from-emerald-900 via-teal-800 to-emerald-950">
        <div className="absolute -top-12 -right-8 w-48 h-48 bg-amber-400/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-10 -left-8 w-56 h-56 bg-emerald-400/15 rounded-full blur-3xl" />

        <div className="relative px-4 py-6 sm:px-8 sm:py-8">
        <div className="flex flex-col sm:flex-row items-center gap-5 sm:gap-8">
          {/* Copy */}
          <motion.div
            initial={{ opacity: 0, x: -15 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center sm:text-left sm:flex-1"
          >
            <h2 className="font-heading text-xl sm:text-2xl font-bold text-white leading-tight">
              Síguenos · +200,000 seguidores
            </h2>
            <p className="mt-1.5 text-emerald-100/85 text-xs sm:text-sm leading-snug max-w-md mx-auto sm:mx-0">
              Conoce la crónica de la catástrofe del humedal, alertas de contaminación y avistamientos día a día.
            </p>
          </motion.div>

          {/* Socials */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="flex items-center gap-2.5 sm:gap-3"
          >
            {SOCIALS.map((social, i) => {
              const Icon = social.Icon;
              return (
                <motion.a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.12, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  title={`${social.name} · ${social.handle}`}
                  className={`group relative p-2.5 sm:p-3 rounded-full bg-gradient-to-br ${social.gradient} shadow-lg`}
                >
                  <Icon className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                </motion.a>
              );
            })}
          </motion.div>
        </div>
        </div>
      </div>
    </section>
  );
}