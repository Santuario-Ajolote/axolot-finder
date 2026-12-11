import React, { useState } from 'react';
import { TrendingUp, TrendingDown, BarChart3 } from 'lucide-react';

export default function CandlestickChart({ data, title, color = '#ea580c', height = 280 }) {
  const [hovered, setHovered] = useState(null);

  if (!data || data.length === 0) return null;

  const padding = { top: 30, right: 20, bottom: 50, left: 50 };
  const chartWidth = 720;
  const chartHeight = height;
  const innerWidth = chartWidth - padding.left - padding.right;
  const innerHeight = chartHeight - padding.top - padding.bottom;

  const allValues = data.flatMap(d => [d.high, d.low]);
  const minVal = Math.min(...allValues) * 0.9;
  const maxVal = Math.max(...allValues) * 1.1;
  const valRange = maxVal - minVal;

  const candleWidth = innerWidth / data.length;
  const candleBodyWidth = Math.max(6, candleWidth * 0.5);

  const scaleY = (val) => padding.top + innerHeight - ((val - minVal) / valRange) * innerHeight;
  const scaleX = (i) => padding.left + i * candleWidth + candleWidth / 2;

  // Y-axis ticks
  const yTicks = 5;
  const tickValues = Array.from({ length: yTicks + 1 }, (_, i) => minVal + (valRange * i) / yTicks);

  return (
    <div className="rounded-xl border border-border bg-card overflow-hidden shadow-sm">
      <div className="flex items-center gap-2 px-4 py-3 bg-gradient-to-r from-orange-50 to-amber-50 border-b border-orange-200">
        <BarChart3 className="w-4 h-4 text-orange-600" />
        <h4 className="font-semibold text-sm text-orange-900">{title}</h4>
      </div>
      <div className="p-2 overflow-x-auto">
        <svg viewBox={`0 0 ${chartWidth} ${chartHeight}`} className="w-full" style={{ minWidth: 480 }}>
          {/* Grid lines */}
          {tickValues.map((tv, i) => (
            <g key={i}>
              <line
                x1={padding.left} x2={chartWidth - padding.right}
                y1={scaleY(tv)} y2={scaleY(tv)}
                stroke="#e5e7eb" strokeWidth={1} strokeDasharray="4 4"
              />
              <text
                x={padding.left - 8} y={scaleY(tv) + 4}
                textAnchor="end" fontSize={10} fill="#9ca3af"
              >
                {tv >= 1000 ? `${(tv / 1000).toFixed(1)}k` : tv.toFixed(0)}
              </text>
            </g>
          ))}

          {/* X-axis labels */}
          {data.map((d, i) => (
            <text
              key={i}
              x={scaleX(i)} y={chartHeight - padding.bottom + 18}
              textAnchor="middle" fontSize={9} fill="#6b7280"
            >
              {d.semana}
            </text>
          ))}

          {/* Candles */}
          {data.map((d, i) => {
            const isUp = d.close >= d.open;
            const candleColor = isUp ? '#16a34a' : '#dc2626';
            const bodyTop = scaleY(Math.max(d.open, d.close));
            const bodyBottom = scaleY(Math.min(d.open, d.close));
            const bodyHeight = Math.max(2, bodyBottom - bodyTop);
            const x = scaleX(i);
            const isHovered = hovered === i;

            return (
              <g
                key={i}
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
                style={{ cursor: 'pointer' }}
              >
                {/* Wick (high-low line) */}
                <line
                  x1={x} x2={x}
                  y1={scaleY(d.high)} y2={scaleY(d.low)}
                  stroke={candleColor} strokeWidth={1.5}
                />
                {/* Body */}
                <rect
                  x={x - candleBodyWidth / 2}
                  y={bodyTop}
                  width={candleBodyWidth}
                  height={bodyHeight}
                  fill={candleColor}
                  opacity={isHovered ? 1 : 0.85}
                  rx={1}
                />
                {/* Volumen bar */}
                <rect
                  x={x - candleBodyWidth / 2}
                  y={chartHeight - padding.bottom - (d.volumen / Math.max(...data.map(d => d.volumen))) * 25}
                  width={candleBodyWidth}
                  height={(d.volumen / Math.max(...data.map(d => d.volumen))) * 25}
                  fill={color}
                  opacity={0.25}
                  rx={1}
                />
              </g>
            );
          })}

          {/* Tooltip */}
          {hovered !== null && (
            <g>
              <rect
                x={scaleX(hovered) - 60} y={padding.top - 5}
                width={120} height={62}
                fill="white" stroke="#e5e7eb" rx={6}
                opacity={0.95}
              />
              <text x={scaleX(hovered) - 52} y={padding.top + 10} fontSize={9} fontWeight="bold" fill="#374151">
                {data[hovered].semana}
              </text>
              <text x={scaleX(hovered) - 52} y={padding.top + 22} fontSize={8} fill="#16a34a">
                ↑ {data[hovered].high}
              </text>
              <text x={scaleX(hovered) - 52} y={padding.top + 34} fontSize={8} fill="#dc2626">
                ↓ {data[hovered].low}
              </text>
              <text x={scaleX(hovered) - 52} y={padding.top + 46} fontSize={8} fill="#374151">
                C: {data[hovered].close} · Vol: {data[hovered].volumen >= 1000 ? `${(data[hovered].volumen / 1000).toFixed(0)}k` : data[hovered].volumen}
              </text>
            </g>
          )}
        </svg>
      </div>
      <div className="flex items-center gap-4 px-4 py-2 border-t border-orange-100 text-[10px] text-muted-foreground">
        <span className="flex items-center gap-1"><span className="w-3 h-3 bg-green-600 rounded-sm inline-block"></span> Subida</span>
        <span className="flex items-center gap-1"><span className="w-3 h-3 bg-red-600 rounded-sm inline-block"></span> Bajada</span>
        <span className="flex items-center gap-1"><TrendingUp className="w-3 h-3" /> Vol: volumen</span>
      </div>
    </div>
  );
}