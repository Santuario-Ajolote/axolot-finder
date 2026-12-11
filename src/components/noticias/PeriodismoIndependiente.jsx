import React from 'react';
import { Link } from 'react-router-dom';
import { Ban, ShieldCheck, ArrowRight } from 'lucide-react';
import DonationButton from '@/components/donations/DonationButton';

const COMPROMISOS = [
  'No cobramos por publicar ni por dejar de publicar.',
  'No aceptamos publicidad pagada, notas patrocinadas ni canjes.',
  'Ninguna autoridad ni empresa revisa nuestros titulares antes de salir.',
  'Cuando nos equivocamos, corregimos a la vista de todos.',
];

// Aviso editorial al pie de la hemeroteca: periodismo sin publicidad pagada
export default function PeriodismoIndependiente() {
  return (
    <section className="border-2 border-foreground/70 bg-card">
      <div className="flex items-center gap-2 border-b-2 border-foreground/70 bg-red-600 px-4 py-2 sm:px-6">
        <Ban className="h-3.5 w-3.5 text-white" />
        <span className="text-[10px] font-black uppercase tracking-[0.22em] text-white">
          Aviso de la redacción
        </span>
      </div>

      <div className="px-4 py-6 sm:px-8 sm:py-8">
        <h2 className="max-w-3xl font-heading text-2xl font-black uppercase leading-[0.96] tracking-tight text-foreground sm:text-4xl">
          Este periódico no se compra
        </h2>

        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-foreground/80 sm:text-[15px]">
          La Voz del Humedal no vive de publicidad pagada. No hay patrocinador al que haya que cuidarle el nombre ni
          anunciante que pueda pedir que una nota no salga. Esa libertad tiene un costo y lo pagan lectores: la
          investigación, el fotógrafo que amanece en el canal y la verificación de cada dato salen del trabajo del
          equipo editorial y de las aportaciones de la gente.
        </p>

        <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
          {COMPROMISOS.map((texto) => (
            <li key={texto} className="flex gap-2 text-xs leading-relaxed text-foreground/80 sm:text-[13px]">
              <ShieldCheck className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
              <span>{texto}</span>
            </li>
          ))}
        </ul>

        <div className="mt-6 border-t border-border pt-5">
          <p className="text-sm font-bold text-foreground">Sostenga usted la denuncia</p>
          <p className="mt-1 max-w-xl text-xs leading-relaxed text-muted-foreground">
            Una suscripción o una aportación voluntaria al equipo editorial es lo que permite seguir publicando lo
            que otros callan. No condiciona la línea editorial: nadie compra titulares aquí.
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-2.5">
            <DonationButton
              label="Apoyar al equipo editorial"
              title="Aportación al equipo editorial"
            />
            <Link
              to="/contacto"
              className="inline-flex items-center gap-1.5 border border-border px-4 py-2 text-xs font-bold uppercase tracking-wider text-foreground transition hover:bg-muted"
            >
              Quiero suscribirme <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <p className="mt-4 font-heading text-[11px] font-bold uppercase tracking-[0.18em] text-muted-foreground">
            La redacción · La Voz del Humedal
          </p>
        </div>
      </div>
    </section>
  );
}