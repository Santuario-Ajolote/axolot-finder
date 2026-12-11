import React from 'react';
import { Droplets, Dna, Gavel, Users } from 'lucide-react';

const DESTINOS = [
  {
    icon: Droplets,
    titulo: 'Biofiltros y agua',
    texto: 'Agua tratada de vuelta a los canales.',
  },
  {
    icon: Dna,
    titulo: 'Reproducción y genética',
    texto: 'Laboratorio de líneas históricas.',
  },
  {
    icon: Gavel,
    titulo: 'Denuncias y defensa legal',
    texto: 'Expedientes ante PROFEPA y PAOT.',
  },
  {
    icon: Users,
    titulo: 'Brigadas y monitoreo',
    texto: 'Restauración de chinampas.',
  },
];

export default function TransparenciaDonativo() {
  return (
    <div className="mt-3 rounded-xl border border-accent/40 bg-accent/10 px-3 py-2.5">
      <div className="flex items-baseline justify-between gap-2">
        <h3 className="text-[11px] font-black uppercase tracking-[0.1em] text-foreground">
          ¿A dónde va tu donativo?
        </h3>
        <span className="text-[9px] font-bold uppercase tracking-[0.12em] text-accent-foreground/70">
          Transparencia
        </span>
      </div>

      <div className="mt-2 grid grid-cols-2 gap-x-3 gap-y-2">
        {DESTINOS.map(({ icon: Icon, titulo, texto }) => (
          <div key={titulo} className="flex gap-1.5">
            <Icon className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-accent-foreground" />
            <div>
              <p className="text-[10px] font-bold leading-tight text-foreground">{titulo}</p>
              <p className="text-[10px] leading-tight text-muted-foreground">{texto}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}