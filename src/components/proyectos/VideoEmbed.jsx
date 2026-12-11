import React from 'react';

export default function VideoEmbed({ videoId, title, subtitle }) {
  return (
    <div className="w-full">
      {(title || subtitle) && (
        <div className="text-center mb-4">
          {title && (
            <h3 className="font-heading text-lg sm:text-xl font-bold text-foreground mb-1">{title}</h3>
          )}
          {subtitle && (
            <p className="text-sm text-muted-foreground">{subtitle}</p>
          )}
        </div>
      )}
      <div className="relative w-full rounded-2xl overflow-hidden shadow-xl bg-black" style={{ paddingBottom: '56.25%' }}>
        <iframe
          className="absolute inset-0 w-full h-full"
          src={`https://www.youtube-nocookie.com/embed/${videoId}?rel=0&modestbranding=1`}
          title={title || 'YouTube video'}
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />
      </div>
    </div>
  );
}