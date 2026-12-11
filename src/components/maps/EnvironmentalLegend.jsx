import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Wind, AlertTriangle, Leaf } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const AQI_COLORS = [
  { aqi: 1, label: 'Excelente', color: '#00E400', desc: 'AQI 0-50' },
  { aqi: 2, label: 'Bueno', color: '#FFFF00', desc: 'AQI 51-100', textColor: 'text-black' },
  { aqi: 3, label: 'Moderado', color: '#FF7E00', desc: 'AQI 101-150' },
  { aqi: 4, label: 'Pobre', color: '#FF0000', desc: 'AQI 151-200' },
  { aqi: 5, label: 'Muy Pobre', color: '#8F3F97', desc: 'AQI 201+' }
];

export default function EnvironmentalLegend() {
  return (
    <Card className="bg-white/95 border-2 border-primary/20 shadow-lg rounded-xl">
      <CardContent className="p-4 space-y-3">
        {/* Calidad del Aire */}
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Wind className="w-4 h-4 text-blue-600" />
            <p className="text-xs font-bold uppercase tracking-wide">Calidad del Aire (AQI)</p>
          </div>
          <div className="space-y-1">
            {AQI_COLORS.map((item) => (
              <div key={item.aqi} className="flex items-center gap-2">
                <div
                  className="w-4 h-4 rounded-full border border-gray-300"
                  style={{ backgroundColor: item.color }}
                />
                <span className={`text-xs font-medium ${item.textColor || 'text-gray-700'}`}>
                  {item.label} {item.desc}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Alertas */}
        <div className="border-t border-gray-200 pt-2">
          <div className="flex items-center gap-2 mb-2">
            <AlertTriangle className="w-4 h-4 text-red-600" />
            <p className="text-xs font-bold uppercase tracking-wide">Alertas</p>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full border-2 border-dashed border-red-600" style={{ backgroundColor: '#FF0000' }} />
            <span className="text-xs text-gray-700">Alerta crítica activa</span>
          </div>
        </div>

        {/* Vegetación */}
        <div className="border-t border-gray-200 pt-2">
          <div className="flex items-center gap-2 mb-2">
            <Leaf className="w-4 h-4 text-green-600" />
            <p className="text-xs font-bold uppercase tracking-wide">Vegetación (NDVI)</p>
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full" style={{ backgroundColor: '#228B22' }} />
              <span className="text-xs text-gray-700">Excelente (0.5+)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full" style={{ backgroundColor: '#FFD700' }} />
              <span className="text-xs text-gray-700">Moderada (0.3-0.5)</span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-gray-200 pt-2 text-xs text-muted-foreground">
          <p>Datos actualizados cada 10 minutos</p>
          <p className="text-[10px] mt-1">OpenWeatherMap • WAQI • NASA MODIS</p>
        </div>
      </CardContent>
    </Card>
  );
}