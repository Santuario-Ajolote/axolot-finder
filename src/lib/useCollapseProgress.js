import { useState, useEffect } from 'react';

// Fecha de colapso proyectada (usada en todos los relojes del sitio)
const COLLAPSE_START = new Date('2019-01-01').getTime();
const COLLAPSE_END   = new Date('2027-11-01').getTime();

/**
 * Hook compartido — devuelve el progreso del colapso ecológico en tiempo real.
 * Se actualiza cada segundo y es la fuente única de verdad para todos los textos
 * secundarios, banners y secciones de ciencia del sitio.
 */
export function useCollapseProgress() {
  const [collapse, setCollapse] = useState(() => calcProgress());

  function calcProgress() {
    return Math.min(100, Math.max(0,
      ((Date.now() - COLLAPSE_START) / (COLLAPSE_END - COLLAPSE_START)) * 100
    ));
  }

  useEffect(() => {
    const id = setInterval(() => setCollapse(calcProgress()), 1000);
    return () => clearInterval(id);
  }, []);

  return {
    collapse,           // número 0–100
    collapseStr: collapse.toFixed(1) + '%',  // "88.2%"
    collapseRounded: Math.round(collapse),   // 88
  };
}