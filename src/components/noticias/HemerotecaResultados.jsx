import React from 'react';
import { ChevronDown, Newspaper } from 'lucide-react';
import NoticiaCard from '@/components/noticias/NoticiaCard';

// Archivo continuo: cada día es una franja y sus notas van en filas compactas
export default function HemerotecaResultados({ grupos, onOpen, restantes, lote = 12, onVerMas }) {
  if (!grupos.length) {
    return (
      <div className="border border-dashed border-border py-14 text-center">
        <Newspaper className="mx-auto h-7 w-7 text-muted-foreground" />
        <p className="mt-2 font-heading text-lg font-bold text-foreground">Sin notas en este criterio</p>
        <p className="mt-1 text-sm text-muted-foreground">Cambia el mes o busca otro término en la hemeroteca.</p>
      </div>
    );
  }

  return (
    <div>
      <div className="border-t-2 border-foreground/80">
        {grupos.map((grupo) => (
          <section key={grupo.key}>
            <div className="flex items-center gap-2 border-b border-foreground/25 bg-muted/60 px-2 py-1">
              <h3 className="font-heading text-[11px] font-black uppercase tracking-[0.14em] text-foreground">
                {grupo.label}
              </h3>
              <span className="h-px flex-1 bg-border" />
              <span className="text-[9px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
                {grupo.notas.length} {grupo.notas.length === 1 ? 'nota' : 'notas'}
              </span>
            </div>
            <div className="grid gap-x-6 sm:grid-cols-2">
              {grupo.notas.map((doc) => (
                <NoticiaCard key={doc.id} doc={doc} onOpen={onOpen} />
              ))}
            </div>
          </section>
        ))}
      </div>

      {restantes > 0 && (
        <div className="flex justify-center pt-4">
          <button
            onClick={onVerMas}
            className="inline-flex items-center gap-2 border border-border px-4 py-2 text-[11px] font-bold uppercase tracking-wider text-foreground transition hover:bg-muted"
          >
            Ver {Math.min(lote, restantes)} notas anteriores ({restantes} en el archivo)
            <ChevronDown className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
}