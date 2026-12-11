import React from 'react';

// Cursivas para el título de obra marcado con *asteriscos* en el pie.
function Emphasis({ text }) {
  return text
    .split(/(\*[^*]+\*)/g)
    .map((part, i) =>
      part.startsWith('*') && part.endsWith('*') ? (
        <em key={i}>{part.slice(1, -1)}</em>
      ) : (
        <React.Fragment key={i}>{part}</React.Fragment>
      )
    );
}

export default function EditorialFigure({ n, images, caption }) {
  if (!images || images.length === 0) return null;

  const prefix = `Figura ${n}.`;
  const body = caption.startsWith(prefix) ? caption.slice(prefix.length).trim() : caption;
  const multiple = images.length > 1;

  return (
    <figure className="my-9">
      <div className={multiple ? 'grid gap-2 sm:grid-cols-2' : ''}>
        {images.map((img) => (
          <img
            key={img.url}
            src={img.url}
            alt={img.alt}
            loading="lazy"
            decoding="async"
            className="h-auto w-full bg-muted object-contain"
          />
        ))}
      </div>
      <figcaption
        lang="es"
        className="mt-3 border-b border-border pb-3 text-[11.5px] leading-relaxed text-muted-foreground"
      >
        <span className="font-bold uppercase tracking-[0.08em] text-foreground/80">{prefix}</span>{' '}
        <Emphasis text={body} />
      </figcaption>
    </figure>
  );
}