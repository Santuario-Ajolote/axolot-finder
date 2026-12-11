import React from 'react';
import EditorialFigure from '@/components/entrevistas/EditorialFigure';

function InlineText({ text }) {
  return text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g).map((part, index) => {
    if (part.startsWith('**') && part.endsWith('**')) return <strong key={index}>{part.slice(2, -2)}</strong>;
    if (part.startsWith('*') && part.endsWith('*')) return <em key={index}>{part.slice(1, -1)}</em>;
    return <React.Fragment key={index}>{part}</React.Fragment>;
  });
}

export default function AnswerBlock({ n, paras, label, size, figures = [] }) {
  return (
    <section className="border-t border-border pt-6">
      <div className="mb-5 flex items-baseline gap-3">
        <span className="font-heading text-[2.6rem] font-bold leading-none tabular-nums text-primary/85 sm:text-[3.1rem]">
          {n}
        </span>
        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">{label}</span>
      </div>

      <div className="space-y-4" style={{ fontSize: `${size}px`, lineHeight: 1.72 }}>
        {paras.map((p, i) => (
          <React.Fragment key={i}>
          <p
            className={
              i === 0
                ? 'text-foreground first-letter:float-left first-letter:mr-2 first-letter:mt-1 first-letter:font-heading first-letter:text-[3.4rem] first-letter:font-bold first-letter:leading-[0.8] first-letter:text-primary'
                : 'text-foreground'
            }
          >
            <InlineText text={p} />
          </p>
          {figures.filter(f => f.after === i && f.images.length > 0).map(f => (
            <EditorialFigure key={f.n} n={f.n} images={f.images} caption={f.caption} />
          ))}
          </React.Fragment>
        ))}
      </div>
    </section>
  );
}