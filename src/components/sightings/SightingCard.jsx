import React from 'react';
import { Badge } from "@/components/ui/badge";
import { MapPin, Calendar, Ruler } from 'lucide-react';

const statusMap = {
  pending: { label: 'Pendiente', className: 'bg-accent/10 text-accent-foreground' },
  verified: { label: 'Verificado', className: 'bg-primary/10 text-primary' },
  rejected: { label: 'Rechazado', className: 'bg-destructive/10 text-destructive' },
};

const morphMap = {
  wild_type: 'Silvestre', leucistic: 'Leucístico', albino: 'Albino',
  melanoid: 'Melanoide', golden: 'Dorado', copper: 'Cobre', chimera: 'Quimera', other: 'Otro'
};

export default function SightingCard({ sighting }) {
  const st = statusMap[sighting.status] || statusMap.pending;

  return (
    <div className="bg-card rounded-2xl border border-border/50 overflow-hidden hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 group">
      {sighting.photo_url ? (
        <div className="h-44 overflow-hidden">
          <img
            src={sighting.photo_url}
            alt={sighting.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </div>
      ) : (
        <div className="h-44 bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center">
          <MapPin className="w-10 h-10 text-primary/30" />
        </div>
      )}
      <div className="p-5">
        <div className="flex items-start justify-between mb-2">
          <h3 className="font-heading font-semibold line-clamp-1">{sighting.title}</h3>
          <Badge variant="secondary" className={st.className}>{st.label}</Badge>
        </div>
        {sighting.description && (
          <p className="text-sm text-muted-foreground line-clamp-2 mb-3">{sighting.description}</p>
        )}
        <div className="flex flex-wrap gap-3 text-xs text-muted-foreground">
          {sighting.location_name && (
            <span className="flex items-center gap-1">
              <MapPin className="w-3 h-3" /> {sighting.location_name}
            </span>
          )}
          {sighting.date_observed && (
            <span className="flex items-center gap-1">
              <Calendar className="w-3 h-3" /> {sighting.date_observed}
            </span>
          )}
          {sighting.size_cm && (
            <span className="flex items-center gap-1">
              <Ruler className="w-3 h-3" /> {sighting.size_cm} cm
            </span>
          )}
        </div>
        <div className="flex flex-wrap gap-1.5 mt-3">
          {sighting.color_morph && (
            <Badge variant="outline" className="text-xs">{morphMap[sighting.color_morph] || sighting.color_morph}</Badge>
          )}
          {sighting.habitat_type && (
            <Badge variant="outline" className="text-xs capitalize">{sighting.habitat_type}</Badge>
          )}
          {sighting.specimen_count > 1 && (
            <Badge variant="outline" className="text-xs">{sighting.specimen_count} especímenes</Badge>
          )}
        </div>
      </div>
    </div>
  );
}