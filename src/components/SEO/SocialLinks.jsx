import { Instagram, Youtube, Linkedin, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';

const TikTokIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.76a4.85 4.85 0 0 1-1.01-.07z"/>
  </svg>
);

const socialLinks = [
  {
    name: 'Instagram',
    handle: '@santuarioajolote',
    url: 'https://www.instagram.com/santuarioajolote',
    icon: Instagram,
    color: 'from-pink-500 to-rose-500',
    bg: 'bg-gradient-to-br from-pink-500 to-purple-600',
    text: 'Síguenos en Instagram'
  },
  {
    name: 'TikTok',
    handle: '@santuarioajolote',
    url: 'https://www.tiktok.com/@santuarioajolote',
    icon: TikTokIcon,
    color: 'from-black to-gray-800',
    bg: 'bg-black',
    text: 'Síguenos en TikTok'
  },
  {
    name: 'LinkedIn',
    handle: 'santuarioajolote',
    url: 'https://www.linkedin.com/in/santuarioajolote/',
    icon: Linkedin,
    color: 'from-blue-600 to-blue-700',
    bg: 'bg-blue-700',
    text: 'Síguenos en LinkedIn'
  },
  {
    name: 'YouTube',
    handle: '@santuarioajolote',
    url: 'https://www.youtube.com/@santuarioajolote',
    icon: Youtube,
    color: 'from-red-600 to-red-700',
    bg: 'bg-red-600',
    text: 'Síguenos en YouTube'
  }
];

export default function SocialLinks({ variant = 'row', className = '' }) {
  if (variant === 'footer') {
    return (
      <div className={`flex items-center gap-4 ${className}`}>
        {socialLinks.map(social => {
          const Icon = social.icon;
          return (
            <a
              key={social.name}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group"
              title={`${social.text} - ${social.handle}`}
              aria-label={social.text}
            >
              <div className={`p-2 rounded-lg bg-gradient-to-br ${social.color} text-white opacity-80 group-hover:opacity-100 transition-opacity`}>
                <Icon className="w-5 h-5" />
              </div>
            </a>
          );
        })}
      </div>
    );
  }

  return (
    <div className={`space-y-3 ${className}`}>
      {socialLinks.map(social => {
        const Icon = social.icon;
        return (
          <a
            key={social.name}
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
            className="block"
          >
            <Button 
              variant="outline" 
              className={`w-full gap-2 bg-gradient-to-r ${social.color} text-white border-0 hover:opacity-90`}
            >
              <Icon className="w-4 h-4" />
              {social.text}
              <ExternalLink className="w-3 h-3 ml-auto" />
            </Button>
          </a>
        );
      })}
    </div>
  );
}