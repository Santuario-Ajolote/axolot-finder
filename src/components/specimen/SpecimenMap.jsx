import React, { useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { MapContainer, TileLayer, Marker, Popup, Circle } from 'react-leaflet';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, FolderOpen } from 'lucide-react';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix Leaflet default markers
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Custom icons
const sightingIcon = new L.Icon({
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

// Project marker uses a green-tinted div icon
function createProjectIcon() {
  return L.divIcon({
    html: `<div style="width:18px;height:18px;border-radius:50%;background:hsl(174,72%,18%);border:3px solid white;box-shadow:0 2px 6px rgba(0,0,0,0.3)"></div>`,
    className: '',
    iconSize: [18, 18],
    iconAnchor: [9, 9],
    popupAnchor: [0, -12],
  });
}

const projectStatusLabels = {
  planning: 'Planificación', active: 'Activo', paused: 'Pausado', completed: 'Completado'
};
const projectStatusColors = {
  planning: 'bg-blue-100 text-blue-800',
  active: 'bg-primary/10 text-primary',
  paused: 'bg-accent/10 text-accent-foreground',
  completed: 'bg-emerald-100 text-emerald-800',
};

// Haversine distance in km
function distanceKm(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

// Well-known coordinates for Mexican conservation regions (fallback for projects without coords)
const REGION_COORDS = {
  xochimilco: [19.263, -99.102],
  chalco: [19.262, -98.893],
  nacional: [19.43, -99.13],
  mexico: [19.43, -99.13],
  cdmx: [19.43, -99.13],
  internacional: [19.0, -99.0],
};

function guessProjectCoords(project) {
  if (!project.region) return null;
  const r = project.region.toLowerCase();
  for (const [key, coords] of Object.entries(REGION_COORDS)) {
    if (r.includes(key)) return coords;
  }
  return null;
}

export default function SpecimenMap({ specimenId, locationFacility }) {
  const { data: sightings = [] } = useQuery({
    queryKey: ['sightings'],
    queryFn: () => base44.entities.Sighting.list('-created_date', 200),
  });

  const { data: projects = [] } = useQuery({
    queryKey: ['projects'],
    queryFn: () => base44.entities.ConservationProject.list('-created_date', 50),
  });

  // Sightings that mention this specimen's facility or location
  const specimenSightings = useMemo(() => {
    return sightings.filter(s => {
      if (!s.latitude || !s.longitude) return false;
      if (!locationFacility) return false;
      const loc = locationFacility.toLowerCase();
      const sLoc = (s.location_name || '').toLowerCase();
      return loc.split(' ').some(w => w.length > 3 && sLoc.includes(w)) || sLoc.split(' ').some(w => w.length > 3 && loc.includes(w));
    });
  }, [sightings, locationFacility]);

  // All verified sightings as context markers
  const allValid = useMemo(() => sightings.filter(s => s.latitude && s.longitude), [sightings]);

  // Annotated projects with coordinates
  const projectsWithCoords = useMemo(() =>
    projects
      .map(p => ({ ...p, _coords: guessProjectCoords(p) }))
      .filter(p => p._coords),
    [projects]
  );

  // Nearby projects (within 100 km of any specimen sighting, or all if no sightings matched)
  const nearbyProjects = useMemo(() => {
    if (specimenSightings.length === 0) return projectsWithCoords;
    return projectsWithCoords.filter(p =>
      specimenSightings.some(s => distanceKm(s.latitude, s.longitude, p._coords[0], p._coords[1]) < 100)
    );
  }, [projectsWithCoords, specimenSightings]);

  // Map center: prefer specimen sightings, else Xochimilco
  const center = useMemo(() => {
    if (specimenSightings.length > 0) return [specimenSightings[0].latitude, specimenSightings[0].longitude];
    if (allValid.length > 0) return [allValid[0].latitude, allValid[0].longitude];
    return [19.263, -99.102];
  }, [specimenSightings, allValid]);

  const projectIcon = useMemo(() => createProjectIcon(), []);

  const hasSightings = specimenSightings.length > 0;

  return (
    <Card className="rounded-2xl border-border/50">
      <CardHeader className="pb-3">
        <CardTitle className="font-heading text-lg flex items-center gap-2">
          <MapPin className="w-5 h-5 text-primary" /> Mapa de Avistamientos y Proyectos
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="rounded-xl overflow-hidden border border-border/50" style={{ height: 320 }}>
          <MapContainer center={center} zoom={11} style={{ height: '100%', width: '100%' }} scrollWheelZoom={false}>
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            {/* All sightings (dimmed context) */}
            {allValid.filter(s => !specimenSightings.find(ss => ss.id === s.id)).map(s => (
              <Marker key={s.id} position={[s.latitude, s.longitude]} opacity={0.35}>
                <Popup>
                  <div className="min-w-[160px]">
                    <p className="font-semibold text-xs mb-0.5">{s.title}</p>
                    <p className="text-xs text-gray-500">{s.location_name}</p>
                  </div>
                </Popup>
              </Marker>
            ))}

            {/* Specimen-specific sightings (highlighted) */}
            {specimenSightings.map(s => (
              <React.Fragment key={s.id}>
                <Circle
                  center={[s.latitude, s.longitude]}
                  radius={600}
                  pathOptions={{ color: 'hsl(174,72%,18%)', fillColor: 'hsl(174,72%,18%)', fillOpacity: 0.15, weight: 2 }}
                />
                <Marker position={[s.latitude, s.longitude]} icon={sightingIcon}>
                  <Popup>
                    <div className="min-w-[180px]">
                      <p className="font-semibold text-sm mb-1">{s.title}</p>
                      {s.photo_url && <img src={s.photo_url} alt={s.title} className="w-full h-20 object-cover rounded mb-2" />}
                      <p className="text-xs text-gray-600">{s.location_name}</p>
                      <p className="text-xs text-gray-500">{s.date_observed}</p>
                    </div>
                  </Popup>
                </Marker>
              </React.Fragment>
            ))}

            {/* Project markers */}
            {nearbyProjects.map(p => (
              <Marker key={p.id} position={p._coords} icon={projectIcon}>
                <Popup>
                  <div className="min-w-[180px]">
                    <p className="font-semibold text-sm mb-1">{p.name}</p>
                    {p.region && <p className="text-xs text-gray-500 mb-1">{p.region}</p>}
                    <span className={`text-xs px-1.5 py-0.5 rounded font-medium ${projectStatusColors[p.status] || ''}`}>
                      {projectStatusLabels[p.status] || p.status}
                    </span>
                  </div>
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap gap-4 text-xs text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded-full bg-blue-500/60" /> Avistamientos del espécimen ({specimenSightings.length})
          </span>
          <span className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded-full bg-primary" /> Proyectos cercanos ({nearbyProjects.length})
          </span>
          <span className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded-full bg-gray-300" /> Otros avistamientos ({allValid.length - specimenSightings.length})
          </span>
        </div>

        {!hasSightings && (
          <p className="text-xs text-muted-foreground bg-secondary/50 rounded-lg px-3 py-2">
            No se encontraron avistamientos vinculados a la instalación de este espécimen. Se muestran todos los avistamientos registrados y proyectos activos.
          </p>
        )}
      </CardContent>
    </Card>
  );
}