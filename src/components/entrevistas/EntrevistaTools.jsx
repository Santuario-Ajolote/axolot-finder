import React, { useState } from 'react';
import { Link2, Check, BookOpen, Type, Minus, Plus, Share2 } from 'lucide-react';
import { LANGS } from '@/lib/entrevistaBastida';

const SIZES = [17, 19, 21];

export default function EntrevistaTools({
  ui, lang, onLang, shareUrl, shareTitle, reading, onReading, size, onSize,
}) {
  const [copied, setCopied] = useState(false);

  const open = (url) => window.open(url, '_blank', 'noopener,noreferrer');
  const enc = encodeURIComponent;

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
    } catch {
      const el = document.createElement('textarea');
      el.value = shareUrl;
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  };

  const bump = (dir) => {
    const i = SIZES.indexOf(size);
    const next = SIZES[Math.min(SIZES.length - 1, Math.max(0, i + dir))];
    onSize(next);
  };

  const chip = 'inline-flex items-center gap-1.5 border border-border bg-card px-2.5 py-1.5 text-[11px] font-semibold text-foreground transition-colors hover:border-primary hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary';

  return (
    <div className="sticky top-16 z-30 -mx-4 border-y border-border bg-background/95 px-4 py-2.5 backdrop-blur sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <div className="flex items-center gap-1.5">
          <span className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-[0.12em] text-muted-foreground">
            <Share2 className="h-3.5 w-3.5" aria-hidden="true" /> {ui.share}
          </span>
          <button type="button" className={chip} onClick={() => open(`https://wa.me/?text=${enc(`${shareTitle} ${shareUrl}`)}`)}>
            WhatsApp
          </button>
          <button type="button" className={chip} onClick={() => open(`https://www.facebook.com/sharer/sharer.php?u=${enc(shareUrl)}`)}>
            Facebook
          </button>
          <button type="button" className={chip} onClick={() => open(`https://twitter.com/intent/tweet?url=${enc(shareUrl)}&text=${enc(shareTitle)}`)}>
            X
          </button>
          <button type="button" className={chip} onClick={() => open(`https://www.linkedin.com/sharing/share-offsite/?url=${enc(shareUrl)}`)}>
            LinkedIn
          </button>
          <button type="button" className={chip} onClick={copyLink}>
            {copied ? <Check className="h-3.5 w-3.5 text-primary" aria-hidden="true" /> : <Link2 className="h-3.5 w-3.5" aria-hidden="true" />}
            {copied ? ui.copied : ui.copy}
          </button>
        </div>

        <div className="ml-auto flex flex-wrap items-center gap-1.5">
          <div className="flex items-center gap-1" role="group" aria-label={ui.textSize}>
            <Type className="h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
            <button type="button" className={chip} onClick={() => bump(-1)} aria-label={ui.smaller} disabled={size === SIZES[0]}>
              <Minus className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <button type="button" className={chip} onClick={() => bump(1)} aria-label={ui.larger} disabled={size === SIZES[SIZES.length - 1]}>
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <button
            type="button"
            onClick={onReading}
            aria-pressed={reading}
            className={`inline-flex items-center gap-1.5 border px-2.5 py-1.5 text-[11px] font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${reading ? 'border-primary bg-primary text-primary-foreground' : 'border-border bg-card text-foreground hover:border-primary hover:text-primary'}`}
          >
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            {reading ? ui.readingOff : ui.reading}
          </button>

          <div className="flex items-center gap-0.5 border border-border bg-card px-1 py-0.5" role="group" aria-label={ui.langLabel}>
            {LANGS.map((l) => (
              <button
                key={l.code}
                type="button"
                onClick={() => onLang(l.code)}
                aria-pressed={lang === l.code}
                title={l.label}
                className={`px-1.5 py-1 text-[10px] font-bold tracking-[0.06em] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${lang === l.code ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground'}`}
              >
                {l.short}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}