import React from 'react';
import { Video } from 'lucide-react';
import { VIDEO_URL, VIDEO_CAPTION } from '@/lib/legalContent';

// Video vertical de la denuncia, con su pie de foto
export default function LegalVideo({ isEs }) {
  return (
    <section className="mt-12">
      <div className="flex items-center gap-2">
        <Video className="h-4 w-4 text-red-700" />
        <h2 className="font-heading text-2xl font-black sm:text-3xl">
          {isEs ? 'Video de la denuncia' : 'Complaint video'}
        </h2>
      </div>

      <div className="mt-4 grid gap-5 sm:grid-cols-[minmax(0,300px)_1fr] sm:items-start">
        <figure className="mx-auto w-full max-w-[300px]">
          <div className="overflow-hidden rounded-2xl border-2 border-foreground/80 bg-black shadow-md">
            {VIDEO_URL ? (
              <video
                src={VIDEO_URL}
                controls
                playsInline
                preload="metadata"
                className="aspect-[9/16] w-full object-cover"
              />
            ) : (
              <div className="flex aspect-[9/16] flex-col items-center justify-center gap-2 bg-gradient-to-br from-red-950 to-slate-900 px-4 text-center text-white/80">
                <Video className="h-10 w-10 text-red-300" />
                <p className="font-heading text-lg font-bold">{isEs ? 'Aquí irá el video' : 'Video goes here'}</p>
              </div>
            )}
          </div>
          <figcaption className="mt-2 border-l-2 border-red-700 pl-2 text-[11px] leading-snug text-muted-foreground">
            <strong className="font-bold text-foreground">
              {isEs ? 'Evidencia audiovisual.' : 'Audiovisual evidence.'}
            </strong>{' '}
            {isEs ? VIDEO_CAPTION.es : VIDEO_CAPTION.en}
            <span className="mt-1 block font-semibold uppercase tracking-wider text-[10px]">
              {isEs ? 'Video: CIMA A.C. · Santuario Ajolote' : 'Video: CIMA A.C. · Axolotl Sanctuary'}
            </span>
          </figcaption>
        </figure>

        <div className="space-y-3 text-sm leading-relaxed text-foreground/85">
          <p>
            {isEs
              ? 'La grabación se realizó en campo, con teléfono en vertical, para documentar el funcionamiento del embarcadero y del estacionamiento sobre lo que fue superficie de chinampa. El material forma parte del expediente de evidencia y se puede citar indicando el folio PROFEPA.'
              : 'The recording was made in the field, vertically on a phone, to document the pier and parking lot operating over what used to be chinampa farmland. The material is part of the evidence file and may be cited under the PROFEPA folio.'}
          </p>
          <p className="rounded-xl border border-border bg-muted/40 p-3 text-[12px] text-muted-foreground">
            {isEs
              ? 'Los hechos se documentan con fines de denuncia y verificación por autoridad; la publicación no prejuzga responsabilidades, que corresponde determinar a la autoridad competente.'
              : 'These facts are documented for reporting and authority verification; publication does not presume liability, which only the competent authority may determine.'}
          </p>
        </div>
      </div>
    </section>
  );
}