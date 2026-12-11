import React, { useEffect, useState } from 'react';
import { CircleMarker, Popup } from 'react-leaflet';
import { AlertTriangle, Wind, Leaf } from 'lucide-react';
import { motion } from 'framer-motion';

const AQI_COLORS = {
  1: '#00E400', // Green
  2: '#FFFF00', // Yellow
  3: '#FF7E00', // Orange
  4: '#FF0000', // Red
  5: '#8F3F97'  // Purple
};

const AQI_LABELS = {
  1: 'Excelente',
  2: 'Bueno',
  3: 'Moderado',
  4: 'Pobre',
  5: 'Muy Pobre'
};

export default function EnvironmentalLayers({ center, showAirQuality, showAlerts }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!showAirQuality && !showAlerts) return;
    
    const fetchData = async () => {
      setLoading(true);
      try {
        const response = await fetch('/api/functions/getEnvironmentalData', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            latitude: center[0],
            longitude: center[1]
          })
        });
        const envData = await response.json();
        setData(envData);
      } catch (error) {
        console.error('Error fetching environmental data:', error);
      }
      setLoading(false);
    };

    fetchData();
    const interval = setInterval(fetchData, 600000); // Actualizar cada 10 min
    return () => clearInterval(interval);
  }, [center, showAirQuality, showAlerts]);

  if (!data) return null;

  return (
    <>
      {/* Capa de Calidad del Aire */}
      {showAirQuality && data.air_quality?.list?.[0] && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <CircleMarker
            center={[center[0] - 0.02, center[1]]}
            radius={20}
            fillColor={AQI_COLORS[data.air_quality.list[0].main.aqi]}
            color={AQI_COLORS[data.air_quality.list[0].main.aqi]}
            weight={2}
            opacity={0.8}
            fillOpacity={0.6}
          >
            <Popup>
              <div className="text-xs space-y-1 w-48">
                <div className="font-bold flex items-center gap-1">
                  <Wind className="w-3 h-3" /> Calidad del Aire
                </div>
                <p className="text-sm">
                  <span className="font-semibold">{AQI_LABELS[data.air_quality.list[0].main.aqi]}</span>
                  {' '}(AQI {data.air_quality.list[0].main.aqi})
                </p>
                <div className="text-xs space-y-0.5">
                  <p>PM2.5: {data.air_quality.list[0].components.pm2_5?.toFixed(1) || 'N/A'} µg/m³</p>
                  <p>PM10: {data.air_quality.list[0].components.pm10?.toFixed(1) || 'N/A'} µg/m³</p>
                  <p>O3: {data.air_quality.list[0].components.o3?.toFixed(1) || 'N/A'} µg/m³</p>
                  <p>NO2: {data.air_quality.list[0].components.no2?.toFixed(1) || 'N/A'} µg/m³</p>
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  {new Date(data.air_quality.list[0].dt * 1000).toLocaleString('es-MX')}
                </p>
              </div>
            </Popup>
          </CircleMarker>
        </motion.div>
      )}

      {/* Alertas Críticas */}
      {showAlerts && data.alerts?.length > 0 && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          {data.alerts.map((alert, i) => (
            <CircleMarker
              key={i}
              center={[center[0] + 0.02, center[1] + (i * 0.01)]}
              radius={15}
              fillColor="#FF0000"
              color="#8B0000"
              weight={3}
              opacity={0.9}
              fillOpacity={0.7}
              dashArray="5, 5"
            >
              <Popup>
                <div className="text-xs space-y-1 flex items-center gap-1">
                  <AlertTriangle className="w-4 h-4 text-red-600" />
                  <span className="font-bold">Alerta Ambiental</span>
                </div>
                <p className="text-xs text-red-700 mt-1">
                  {alert.type === 'high_aqi' && 'Calidad del aire muy pobre'}
                  {alert.type === 'pm25_high' && 'Partículas PM2.5 elevadas'}
                  {alert.type === 'no2_high' && 'Dióxido de nitrógeno elevado'}
                </p>
              </Popup>
            </CircleMarker>
          ))}
        </motion.div>
      )}

      {/* Índice de Vegetación */}
      {showAirQuality && data.vegetation && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <CircleMarker
            center={[center[0], center[1] - 0.02]}
            radius={12}
            fillColor={data.vegetation.health === 'excellent' ? '#228B22' : '#FFD700'}
            color={data.vegetation.health === 'excellent' ? '#1a6b1a' : '#DAA520'}
            weight={2}
            opacity={0.7}
            fillOpacity={0.5}
          >
            <Popup>
              <div className="text-xs space-y-1 w-40">
                <div className="font-bold flex items-center gap-1">
                  <Leaf className="w-3 h-3" /> Índice de Vegetación
                </div>
                <p>NDVI: {data.vegetation.ndvi?.toFixed(2) || 'N/A'}</p>
                <p className="text-xs text-muted-foreground">
                  Salud: {data.vegetation.health === 'excellent' ? 'Excelente 🟢' : 'Moderada 🟡'}
                </p>
              </div>
            </Popup>
          </CircleMarker>
        </motion.div>
      )}
    </>
  );
}