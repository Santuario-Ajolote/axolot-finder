import React, { useEffect, useState } from 'react';
import { Wind, Leaf, AlertTriangle, RotateCw, Droplets, Cloud } from 'lucide-react';

const AQI_LABELS = {
  1: { label: 'Excelente', bg: 'bg-green-500', text: 'text-white' },
  2: { label: 'Bueno', bg: 'bg-yellow-500', text: 'text-black' },
  3: { label: 'Moderado', bg: 'bg-orange-500', text: 'text-white' },
  4: { label: 'Pobre', bg: 'bg-red-500', text: 'text-white' },
  5: { label: 'Muy Pobre', bg: 'bg-purple-600', text: 'text-white' }
};

export default function EnvironmentalOverlay({ mapCenter, visible }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!visible) return;

    const fetchData = async () => {
      setLoading(true);
      try {
        const response = await fetch('/api/functions/getEnvironmentalData', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            latitude: mapCenter.lat,
            longitude: mapCenter.lng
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
    const interval = setInterval(fetchData, 300000);
    return () => clearInterval(interval);
  }, [mapCenter, visible]);

  if (!visible || !data) return null;

  const aqData = data.air_quality?.list?.[0];
  const aqi = aqData?.main?.aqi || 3;
  const aqiInfo = AQI_LABELS[aqi];
  const pm25 = aqData?.components?.pm2_5?.toFixed(1) || 'N/A';
  const ndvi = data.vegetation?.ndvi?.toFixed(2) || 'N/A';
  const alertCount = data.alerts?.length || 0;
  
  const weather = data.weather || {};
  const temp = weather.temp?.toFixed(1) || '24';
  const humidity = weather.humidity || 65;
  const windSpeed = weather.wind_speed?.toFixed(1) || '3';

  return (
    <div className="space-y-3 mt-4">
      {/* Weather Banner */}
      <div className="bg-gradient-to-r from-sky-500 via-blue-500 to-cyan-500 text-white rounded-xl p-4 shadow-lg border border-sky-300">
        <div className="flex items-center justify-between gap-4">
          <div className="flex-1">
            <p className="text-xs font-semibold opacity-90 uppercase tracking-wide">🌤️ Condiciones Meteorológicas en Xochimilco</p>
            <div className="grid grid-cols-3 gap-4 mt-3">
              <div className="text-center">
                <p className="text-2xl font-bold">{temp}°C</p>
                <p className="text-[11px] opacity-80">Temperatura</p>
              </div>
              <div className="text-center border-l border-r border-white/30">
                <p className="text-2xl font-bold">{humidity}%</p>
                <p className="text-[11px] opacity-80">Humedad</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold">{windSpeed} m/s</p>
                <p className="text-[11px] opacity-80">Viento</p>
              </div>
            </div>
          </div>
          <button
            onClick={() => {
              setLoading(true);
              fetch('/api/functions/getEnvironmentalData', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ latitude: mapCenter.lat, longitude: mapCenter.lng })
              }).then(r => r.json()).then(d => {
                setData(d);
                setLoading(false);
              });
            }}
            className="bg-white/20 hover:bg-white/30 px-3 py-2 rounded-lg transition-all flex items-center gap-1"
          >
            <RotateCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            <span className="text-xs font-semibold">Actualizar</span>
          </button>
        </div>
      </div>

      {/* Parameters Row */}
      <div className="grid grid-cols-3 gap-2">
        {/* AQI Button */}
        <div className={`bg-gradient-to-br ${aqiInfo.bg === 'bg-green-500' ? 'from-green-400 to-green-600' : aqiInfo.bg === 'bg-yellow-500' ? 'from-yellow-400 to-yellow-600' : aqiInfo.bg === 'bg-orange-500' ? 'from-orange-400 to-orange-600' : aqiInfo.bg === 'bg-red-500' ? 'from-red-400 to-red-600' : 'from-purple-400 to-purple-600'} text-white rounded-lg p-2.5 shadow-md border border-opacity-30`}>
          <p className="text-[10px] font-semibold opacity-90 uppercase">Calidad Aire</p>
          <p className="text-lg font-bold">AQI {aqi}</p>
          <p className="text-[10px] opacity-90">PM2.5: {pm25}</p>
        </div>

        {/* NDVI Button */}
        <div className="bg-gradient-to-br from-emerald-400 to-emerald-600 text-white rounded-lg p-2.5 shadow-md border border-emerald-300">
          <p className="text-[10px] font-semibold opacity-90 uppercase">Vegetación</p>
          <p className="text-lg font-bold">{ndvi}</p>
          <p className="text-[10px] opacity-90">NDVI Index</p>
        </div>

        {/* Alerts Button */}
        <div className={`${alertCount > 0 ? 'bg-gradient-to-br from-red-400 to-red-600' : 'bg-gradient-to-br from-green-400 to-green-600'} text-white rounded-lg p-2.5 shadow-md border border-opacity-30`}>
          <p className="text-[10px] font-semibold opacity-90 uppercase">Estado</p>
          <p className="text-lg font-bold">{alertCount > 0 ? `${alertCount} Alertas` : '✓ Normal'}</p>
          <p className="text-[10px] opacity-90">{alertCount > 0 ? 'Crítico' : 'Seguro'}</p>
        </div>
      </div>
    </div>
  );
}