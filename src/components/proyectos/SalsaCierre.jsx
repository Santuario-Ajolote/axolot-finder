import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { SALSA_FIRMA } from '@/lib/salsaChicuaroteProyecto';

export default function SalsaCierre() {
  return (
    <div className="max-w-3xl mx-auto">
      <div className="rounded-2xl border border-border bg-secondary/40 p-5 text-center space-y-1.5">
        <p className="font-heading text-sm font-bold text-foreground">{SALSA_FIRMA.proyecto}</p>
        <p className="text-xs text-muted-foreground">{SALSA_FIRMA.org}</p>
        <p className="text-xs text-muted-foreground">{SALSA_FIRMA.equipo}</p>
        <p className="text-xs text-muted-foreground">{SALSA_FIRMA.elaboracion}</p>
        <p className="text-xs text-muted-foreground pt-1">{SALSA_FIRMA.lugar}</p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-3">
          {SALSA_FIRMA.links.map((l) => (
            <Link
              key={l.url}
              to={l.url}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-red-700 hover:text-red-900"
            >
              {l.label}
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}