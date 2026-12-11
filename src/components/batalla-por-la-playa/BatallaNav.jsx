import React, { useState, useEffect } from 'react';
import { Languages } from 'lucide-react';
import { SECTIONS } from '@/lib/batallaPlayaContent';

export default function BatallaNav({ lang, onToggleLang }) {
  const [active, setActive] = useState('');

  useEffect(() => {
    const handler = () => {
      let current = '';
      for (const s of SECTIONS) {
        const el = document.getElementById(s.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 120) current = s.id;
        }
      }
      setActive(current);
    };
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="sticky top-0 z-40 bg-white/90 backdrop-blur-lg border-b border-emerald-100 shadow-sm no-print">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center gap-2 py-2 overflow-x-auto scrollbar-hide">
          {SECTIONS.map(s => (
            <button
              key={s.id}
              onClick={() => scrollTo(s.id)}
              className={`text-xs font-semibold whitespace-nowrap px-3 py-1.5 rounded-full transition-colors ${active === s.id ? 'bg-emerald-600 text-white' : 'text-emerald-700 hover:bg-emerald-50'}`}
            >
              {lang === 'es' ? s.label.es : s.label.en}
            </button>
          ))}
          <button onClick={onToggleLang} className="ml-auto inline-flex items-center gap-1 text-xs font-semibold text-gray-600 hover:text-emerald-700 px-2 py-1.5 flex-shrink-0">
            <Languages className="w-3.5 h-3.5" /> {lang === 'es' ? 'EN' : 'ES'}
          </button>
        </div>
      </div>
    </div>
  );
}