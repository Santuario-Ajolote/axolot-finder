import React, { useMemo } from 'react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

const etiqueta = (iso) =>
  new Date(`${iso}T12:00:00`).toLocaleDateString('es-MX', { day: '2-digit', month: 'short' });

// Serie de 4 meses: porcentaje del humedal con agua y con vegetación
export default function SateliteSerie({ serie }) {
  const datos = useMemo(
    () =>
      (serie || []).map((p) => ({
        etiqueta: etiqueta(p.desde),
        agua: p.agua_pct,
        vegetacion: p.vegetacion_pct,
      })),
    [serie]
  );

  const ultimo = serie?.[serie.length - 1];
  const primero = serie?.[0];
  const delta = ultimo && primero ? Math.round((ultimo.agua_pct - primero.agua_pct) * 10) / 10 : null;

  if (datos.length < 2) {
    return (
      <p className="px-3 py-4 text-[11px] text-muted-foreground">
        Todavía no hay suficientes observaciones sin nubes para trazar la serie.
      </p>
    );
  }

  return (
    <div className="px-2 pb-1 pt-2">
      <div className="mb-1 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5 px-1">
        <p className="text-[9px] font-black uppercase tracking-[0.14em] text-foreground/70">
          Agua y vegetación del humedal · últimos 4 meses
        </p>
        {delta !== null && (
          <p className="text-[10px] font-semibold text-muted-foreground">
            Agua {delta > 0 ? '+' : ''}
            {delta} pts en el periodo
          </p>
        )}
      </div>

      <div className="h-[170px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={datos} margin={{ top: 4, right: 6, left: -18, bottom: 0 }}>
            <CartesianGrid strokeDasharray="2 3" stroke="hsl(var(--border))" vertical={false} />
            <XAxis dataKey="etiqueta" tick={{ fontSize: 9 }} interval="preserveStartEnd" stroke="hsl(var(--muted-foreground))" />
            <YAxis tick={{ fontSize: 9 }} unit="%" domain={[0, 100]} stroke="hsl(var(--muted-foreground))" />
            <Tooltip
              contentStyle={{ fontSize: 11, borderRadius: 6, border: '1px solid hsl(var(--border))' }}
              formatter={(v, n) => [`${v}%`, n === 'agua' ? 'Agua' : 'Vegetación']}
            />
            <Area type="monotone" dataKey="agua" stroke="#0d61ad" fill="#0d61ad" fillOpacity={0.18} strokeWidth={2} />
            <Area type="monotone" dataKey="vegetacion" stroke="#176a29" fill="#176a29" fillOpacity={0.14} strokeWidth={2} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}