import React from 'react';
import { PLAYAS } from '@/lib/playaContent';

export default function PlayaMap({ lang = 'es' }) {
  // Center on Punta de Mita area where all beaches are located
  const centerLat = 20.7833;
  const centerLng = -105.5167;
  const zoom = 13;

  // Build Google Maps embed URL centered on Punta de Mita area
  const embedUrl = `https://maps.google.com/maps?q=${centerLat},${centerLng}&z=${zoom}&output=embed`;

  return (
    <div className="rounded-2xl overflow-hidden shadow-lg border-2 border-cyan-200">
      <iframe
        src={embedUrl}
        width="100%"
        height="400"
        style={{ border: 0 }}
        loading="lazy"
        allowFullScreen
        referrerPolicy="no-referrer-when-downgrade"
        title="Mapa de playas · Punta de Mita, Nayarit"
      />
    </div>
  );
}