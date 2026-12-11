import React, { useState } from 'react';
import { MapContainer, TileLayer, Rectangle, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Leaf, MapPin, Grid3x3 } from 'lucide-react';

// Coordenadas reales: San Gregorio Atlapulco, Xochimilco
const CHINAMPA_CENTER = [19.2757, -99.0133];
const GRID_SIZE = 0.0001; // Approximately 11 meters in degrees

export default function ChinampaMapViewer({ project, parcels, onSelectParcel }) {
  const [hoveredParcel, setHoveredParcel] = useState(null);

  // Calculate grid for parcels (3x3 meters each)
  const generateParcelGrids = () => {
    const grids = [];
    const gridCols = Math.ceil(Math.sqrt(project.total_parcels));
    
    for (let i = 0; i < project.total_parcels; i++) {
      const row = Math.floor(i / gridCols);
      const col = i % gridCols;
      
      const north = CHINAMPA_CENTER[0] + (row * GRID_SIZE);
      const west = CHINAMPA_CENTER[1] - (col * GRID_SIZE);
      const south = north - GRID_SIZE;
      const east = west + GRID_SIZE;
      
      grids.push({
        id: i,
        bounds: [[south, west], [north, east]],
        center: [(north + south) / 2, (west + east) / 2]
      });
    }
    
    return grids;
  };

  const gridPositions = generateParcelGrids();

  const getParcelColor = (gridId) => {
    const parcel = parcels.find(p => parseInt(p.parcel_id?.split('-')[1]) === gridId);
    if (!parcel) return '#10b981';
    if (parcel.status === 'owned') return '#1e40af';
    return '#f59e0b';
  };

  const getParcelData = (gridId) => {
    const parcel = parcels.find(p => parseInt(p.parcel_id?.split('-')[1]) === gridId);
    return parcel;
  };

  return (
    <Card className="border-primary/20">
      <CardHeader className="bg-primary/5">
        <CardTitle className="flex items-center gap-2">
          <MapPin className="w-5 h-5 text-primary" />
          Mapa Interactivo de Chinampas
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-6">
        <div className="space-y-4">
          {/* Legend */}
          <div className="flex gap-6 p-4 bg-secondary/20 rounded-lg">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-sm bg-emerald-500"></div>
              <span className="text-sm text-muted-foreground">Disponibles</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-sm bg-blue-600"></div>
              <span className="text-sm text-muted-foreground">Vendidas</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-sm bg-amber-500"></div>
              <span className="text-sm text-muted-foreground">Reservadas</span>
            </div>
          </div>

          {/* Map Container */}
          <div className="relative w-full h-96 rounded-lg overflow-hidden border border-border/50">
            <MapContainer 
              center={CHINAMPA_CENTER} 
              zoom={18} 
              style={{ width: '100%', height: '100%' }}
              className="rounded-lg"
            >
              <TileLayer
                attribution='&copy; OpenStreetMap contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              
              {/* Render parcels */}
              {gridPositions.map((grid) => {
                const parcelData = getParcelData(grid.id);
                const color = getParcelColor(grid.id);
                
                return (
                  <Rectangle
                    key={grid.id}
                    bounds={grid.bounds}
                    pathOptions={{
                      color: color,
                      weight: 2,
                      opacity: hoveredParcel === grid.id ? 1 : 0.7,
                      fillOpacity: hoveredParcel === grid.id ? 0.6 : 0.4
                    }}
                    eventHandlers={{
                      click: () => onSelectParcel(parcelData || { parcel_id: `CHINAMPA-${grid.id}` }),
                      mouseover: () => setHoveredParcel(grid.id),
                      mouseout: () => setHoveredParcel(null)
                    }}
                  >
                    <Popup>
                      <div className="text-sm">
                        <p className="font-semibold">Parcela #{grid.id + 1}</p>
                        <p className="text-xs text-muted-foreground">9 m²</p>
                        {parcelData && (
                          <>
                            <p className="text-xs mt-2">
                              <strong>Estado:</strong> {parcelData.status === 'owned' ? 'Vendida' : 'Disponible'}
                            </p>
                            {parcelData.current_price && (
                              <p className="text-xs">
                                <strong>Precio:</strong> {parcelData.current_price} 🫧
                              </p>
                            )}
                          </>
                        )}
                      </div>
                    </Popup>
                  </Rectangle>
                );
              })}
            </MapContainer>
          </div>

          {/* Grid Info */}
          <div className="grid grid-cols-2 gap-4 p-4 bg-secondary/20 rounded-lg">
            <div>
              <div className="flex items-center gap-2 text-sm mb-2">
                <Grid3x3 className="w-4 h-4 text-primary" />
                <span className="font-semibold">Configuración del Grid</span>
              </div>
              <div className="text-xs text-muted-foreground space-y-1">
                <p>Tamaño por parcela: 3m × 3m</p>
                <p>Superficie: 9 m²</p>
                <p>Total de parcelas: {project.total_parcels}</p>
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2 text-sm mb-2">
                <Leaf className="w-4 h-4 text-emerald-600" />
                <span className="font-semibold">Ubicación</span>
              </div>
              <div className="text-xs text-muted-foreground space-y-1">
                <p>Xochimilco, Ciudad de México</p>
                <p>ANP Xochimilco</p>
                <p>Lat: {CHINAMPA_CENTER[0].toFixed(4)}°</p>
                <p>Lon: {CHINAMPA_CENTER[1].toFixed(4)}°</p>
              </div>
            </div>
          </div>

          {/* Integration Note */}
          <div className="p-4 bg-accent/10 border border-accent/20 rounded-lg">
            <p className="text-sm text-muted-foreground">
              <strong>Nota:</strong> El mapa interactivo es independiente del mapa de sightings general. 
              Cada parcela es un activo digital transferible vinculado a coordenadas reales de conservación.
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}