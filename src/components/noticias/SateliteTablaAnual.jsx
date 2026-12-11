import React from 'react';

const aniosDe = (series) => [...new Set(series.flat().filter(Boolean).map((f) => f.anio))].sort();
const indexar = (serie) => Object.fromEntries((serie || []).map((f) => [f.anio, f]));
const maximo = (serie, clave) => Math.max(1, ...(serie || []).map((f) => f[clave] || 0));

// Celda con el valor y una barra proporcional al máximo de su columna
function Celda({ valor, techo, color }) {
  if (typeof valor !== 'number') {
    return <td className="px-1 py-1 text-center text-[10px] text-muted-foreground">—</td>;
  }
  const ancho = Math.max(4, Math.min(100, (valor / techo) * 100));
  return (
    <td className="px-1 py-1">
      <div className="flex items-center gap-1">
        <span className="w-6 text-right text-[10px] font-bold tabular-nums text-foreground">{valor}</span>
        <span className="h-1.5 flex-1 rounded-full bg-secondary">
          <span className={`block h-1.5 rounded-full ${color}`} style={{ width: `${ancho}%` }} />
        </span>
      </div>
    </td>
  );
}

// Tabla comparativa año por año de las tres misiones
export default function SateliteTablaAnual({ s2 = [], s1 = [], landsat = [] }) {
  const anios = aniosDe([s2, s1, landsat]);
  const m2 = indexar(s2);
  const m1 = indexar(s1);
  const ml = indexar(landsat);
  const techo = {
    aguaS2: maximo(s2, 'agua'),
    vegS2: maximo(s2, 'veg'),
    aguaS1: maximo(s1, 'agua'),
    aguaLs: maximo(landsat, 'agua'),
  };

  return (
    <div className="border-t border-border">
      <div className="flex flex-wrap items-center justify-between gap-1 bg-slate-900 px-2.5 py-1 text-white">
        <p className="text-[9px] font-black uppercase leading-none tracking-[0.14em]">Tabla por año</p>
        <span className="text-[9px] font-semibold text-white/60">
          {anios[0]} – {anios[anios.length - 1]} · promedio anual del polígono
        </span>
      </div>

      <div className="overflow-x-auto px-1.5 py-1.5">
        <table className="w-full min-w-[420px] border-collapse">
          <thead>
            <tr className="text-[8px] uppercase tracking-wide text-muted-foreground">
              <th className="px-1 pb-0.5 text-left font-bold">Año</th>
              <th className="px-1 pb-0.5 text-center font-black text-sky-800" colSpan={2}>
                Sentinel-2
              </th>
              <th className="px-1 pb-0.5 text-center font-black text-slate-700">Sentinel-1</th>
              <th className="px-1 pb-0.5 text-center font-black text-emerald-800">Landsat</th>
            </tr>
            <tr className="text-[8px] uppercase tracking-wide text-muted-foreground">
              <th className="px-1 pb-1 text-left font-semibold"> </th>
              <th className="px-1 pb-1 text-center font-semibold">Agua %</th>
              <th className="px-1 pb-1 text-center font-semibold">Veg %</th>
              <th className="px-1 pb-1 text-center font-semibold">Agua %</th>
              <th className="px-1 pb-1 text-center font-semibold">Agua %</th>
            </tr>
          </thead>
          <tbody>
            {anios.map((anio) => {
              const ultima = anio === anios[anios.length - 1];
              return (
                <tr key={anio} className={`border-t border-border ${ultima ? 'bg-amber-50' : ''}`}>
                  <td className="px-1 py-1 text-[10px] font-black tabular-nums text-foreground">{anio}</td>
                  <Celda valor={m2[anio]?.agua} techo={techo.aguaS2} color="bg-sky-700" />
                  <Celda valor={m2[anio]?.veg} techo={techo.vegS2} color="bg-emerald-600" />
                  <Celda valor={m1[anio]?.agua} techo={techo.aguaS1} color="bg-slate-600" />
                  <Celda valor={ml[anio]?.agua} techo={techo.aguaLs} color="bg-teal-700" />
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="border-t border-border px-2.5 py-2">
        <p className="text-[9px] font-black uppercase tracking-wide text-foreground/70">Cómo leer la tabla</p>
        <p className="mt-0.5 text-[10px] leading-snug text-muted-foreground">
          Cada fila es el promedio del año completo dentro del polígono de 6 × 6 km. <span className="font-bold text-foreground">Agua</span> es
          la fracción de superficie líquida (NDWI en óptico, retrodispersión en radar) y <span className="font-bold text-foreground">Veg</span> la
          fracción con vegetación densa (NDVI mayor a 0.4). Las barras se comparan dentro de su propia columna.
        </p>
        <p className="mt-1 text-[9px] leading-snug text-muted-foreground">
          El radar da cifras más altas porque también cuenta suelo encharcado y humedad bajo el cultivo: sirve para leer tendencia, no para
          comparar contra el óptico. Landsat solo tiene filas desde 2016 y su vegetación es la más ruidosa por nubes.
        </p>
      </div>
    </div>
  );
}