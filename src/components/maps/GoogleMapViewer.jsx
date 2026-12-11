import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Emojis Kawaii por tipo
const ICON_EMOJIS = {
  drenaje: '💧',
  contaminacion_agua: '🌊',
  basura: '🗑️',
  ruido: '📢',
  lanchas_motor: '🚤',
  violencia: '⚡',
  tala: '🌲',
  invasion_suelo: '🏠',
  incendio: '🔥',
  descarga_quimica: '🧪',
  pesca_ilegal: '🎣',
  maltrato_animal: '🦁',
  noticia_relevante: '📰',
  otra: '📌',
  sighting: '🦎',
  actor_good: '♻️',
  actor_bad: '⚠️'
};

const ICON_COLORS = {
  drenaje: '#6b7280',
  contaminacion_agua: '#dc2626',
  basura: '#92400e',
  ruido: '#f97316',
  lanchas_motor: '#0891b2',
  violencia: '#7c3aed',
  tala: '#065f46',
  invasion_suelo: '#b45309',
  incendio: '#ea580c',
  descarga_quimica: '#be123c',
  pesca_ilegal: '#0e7490',
  maltrato_animal: '#9f1239',
  noticia_relevante: '#1d4ed8',
  otra: '#374151',
  sighting: '#10b981',
  actor_good: '#3b82f6',
  actor_bad: '#9f1239'
};

export default function GoogleMapViewer({
  center = { lat: 19.285, lng: -99.055 },
  zoom = 13,
  markers = [],
  height = '600px'
}) {
  const containerRef = useRef(null);
  const mapRef = useRef(null);
  const markersRef = useRef([]);

  useEffect(() => {
    if (!containerRef.current) return;

    try {
      // Initialize map
      if (!mapRef.current) {
        mapRef.current = L.map(containerRef.current).setView([center.lat, center.lng], zoom);

        // Add tile layer
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
          attribution: '© OpenStreetMap contributors',
          maxZoom: 19
        }).addTo(mapRef.current);
      }

      // Clear old markers
      markersRef.current.forEach(m => m.remove());
      markersRef.current = [];

      // Add new markers
      markers.forEach(markerData => {
        let iconType = 'otra';
        
        if (markerData.type === 'sighting') {
          iconType = 'sighting';
        } else if (markerData.type === 'report') {
          iconType = markerData.category || 'otra';
        } else if (markerData.type === 'actor') {
          iconType = markerData.color === '#3b82f6' ? 'actor_good' : 'actor_bad';
        }

        const emoji = ICON_EMOJIS[iconType] || '📍';
        const bgColor = ICON_COLORS[iconType] || '#374151';

        // Create simple circle marker with emoji
        const styledIcon = L.divIcon({
          html: `<div style="
            width: 40px;
            height: 40px;
            background-color: ${bgColor};
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 20px;
            border: 2px solid white;
            box-shadow: 0 2px 6px rgba(0,0,0,0.3);
          ">
            ${emoji}
          </div>`,
          iconSize: [40, 40],
          iconAnchor: [20, 40],
          popupAnchor: [0, -40],
          className: 'emoji-marker'
        });

        const marker = L.marker([markerData.lat, markerData.lng], {
          icon: styledIcon,
          title: markerData.title
        }).addTo(mapRef.current);

        if (markerData.content) {
          marker.bindPopup(markerData.content);
        }

        markersRef.current.push(marker);
      });
    } catch (error) {
      console.error('Error initializing map:', error);
    }
  }, [center, zoom, markers]);

  return (
    <div
      ref={containerRef}
      style={{
        width: '100%',
        height,
        borderRadius: '1rem'
      }}
      className="rounded-xl overflow-hidden shadow-lg border border-border"
    />
  );
}