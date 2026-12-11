import React from 'react';

const baseProps = {
  viewBox: '0 0 48 48',
  fill: 'none',
  xmlns: 'http://www.w3.org/2000/svg',
  'aria-hidden': true,
};

const stroke = {
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
};

/* 1. Introducción — Flor de cempasúchil abierta */
export function FlorCempasuchil(props) {
  return (
    <svg {...baseProps} {...props}>
      <g {...stroke}>
        <circle cx="24" cy="24" r="4" />
        {[0, 60, 120, 180, 240, 300].map((deg) => (
          <path
            key={deg}
            d="M24 24 Q30 16 24 8 Q18 16 24 24"
            transform={`rotate(${deg} 24 24)`}
          />
        ))}
        <path d="M24 28 L24 44" />
        <path d="M24 36 Q20 34 18 38" />
        <path d="M24 40 Q28 38 30 42" />
      </g>
    </svg>
  );
}

/* 2. Biopiratería — Calaverita con flor en la frente */
export function CalaveritaFlor(props) {
  return (
    <svg {...baseProps} {...props}>
      <g {...stroke}>
        <path d="M24 6 Q14 6 14 18 Q14 26 16 30 Q14 34 18 36 Q22 38 24 38 Q26 38 30 36 Q34 34 32 30 Q34 26 34 18 Q34 6 24 6 Z" />
        <circle cx="20" cy="20" r="2.5" fill="currentColor" />
        <circle cx="28" cy="20" r="2.5" fill="currentColor" />
        <path d="M24 26 L22 30 L26 30 Z" />
        <path d="M20 34 Q24 32 28 34" />
        <g transform="translate(24 12)">
          <circle r="1.5" />
          <path d="M0 0 L2 -3 M0 0 L-2 -3 M0 0 L3 0 M0 0 L-3 0 M0 0 L2 3 M0 0 L-2 3" />
        </g>
      </g>
    </svg>
  );
}

/* 3. Patentes — Documento con sello floral */
export function DocumentoFloral(props) {
  return (
    <svg {...baseProps} {...props}>
      <g {...stroke}>
        <path d="M12 6 L30 6 L36 12 L36 42 L12 42 Z" />
        <path d="M30 6 L30 12 L36 12" />
        <line x1="16" y1="20" x2="32" y2="20" />
        <line x1="16" y1="26" x2="32" y2="26" />
        <line x1="16" y1="32" x2="26" y2="32" />
        <g transform="translate(30 36)">
          <circle r="4" />
          <path d="M0 -4 Q3 -1 0 0 Q-3 -1 0 -4" />
          <path d="M0 4 Q3 1 0 0 Q-3 1 0 4" />
          <path d="M-4 0 Q-1 -3 0 0 Q-1 3 -4 0" />
          <path d="M4 0 Q1 -3 0 0 Q1 3 4 0" />
        </g>
      </g>
    </svg>
  );
}

/* 4. Empresas — Edificio con flor en el techo */
export function EdificioFloral(props) {
  return (
    <svg {...baseProps} {...props}>
      <g {...stroke}>
        <rect x="12" y="18" width="10" height="24" />
        <rect x="26" y="22" width="10" height="20" />
        <rect x="15" y="24" width="4" height="4" />
        <rect x="15" y="32" width="4" height="4" />
        <rect x="29" y="28" width="4" height="4" />
        <g transform="translate(24 14)">
          <circle r="2" />
          <path d="M0 -2 Q2 -4 0 -6 Q-2 -4 0 -2" />
          <path d="M0 2 Q2 4 0 6 Q-2 4 0 2" />
          <path d="M-2 0 Q-4 2 -6 0 Q-4 -2 -2 0" />
          <path d="M2 0 Q4 2 6 0 Q4 -2 2 0" />
        </g>
      </g>
    </svg>
  );
}

/* 5. Insumos y Kits — Frasco con flor */
export function FrascoFloral(props) {
  return (
    <svg {...baseProps} {...props}>
      <g {...stroke}>
        <path d="M16 12 L32 12 L32 16 L34 16 L34 42 L14 42 L14 16 L16 16 Z" />
        <line x1="14" y1="22" x2="34" y2="22" />
        <g transform="translate(24 32)">
          <circle r="2" />
          <path d="M0 -2 Q2 -3 0 -4 Q-2 -3 0 -2" />
          <path d="M0 2 Q2 3 0 4 Q-2 3 0 2" />
          <path d="M-2 0 Q-3 2 -4 0 Q-3 -2 -2 0" />
          <path d="M2 0 Q3 2 4 0 Q3 -2 2 0" />
        </g>
      </g>
    </svg>
  );
}

/* 6. Producción 2026 — Sol con pétalos de cempasúchil */
export function SolCempasuchil(props) {
  return (
    <svg {...baseProps} {...props}>
      <g {...stroke}>
        <circle cx="24" cy="24" r="6" />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
          <path
            key={deg}
            d="M24 24 Q28 20 30 16 Q26 18 24 14"
            transform={`rotate(${deg} 24 24)`}
          />
        ))}
      </g>
    </svg>
  );
}

/* 7. Toxicología — Calaverita con gota tóxica y flor */
export function CalaveritaToxica(props) {
  return (
    <svg {...baseProps} {...props}>
      <g {...stroke}>
        <path d="M24 8 Q16 8 16 18 Q16 24 18 28 Q16 32 20 34 Q24 36 24 36 Q24 36 28 34 Q32 32 30 28 Q32 24 32 18 Q32 8 24 8 Z" />
        <circle cx="21" cy="20" r="2" fill="currentColor" />
        <circle cx="27" cy="20" r="2" fill="currentColor" />
        <path d="M22 28 L24 30 L26 28" />
        <path d="M24 36 L24 42" />
        <path d="M24 42 Q26 44 28 43" />
        <g transform="translate(24 12)">
          <circle r="1.5" />
          <path d="M0 -1.5 L1 -3 L0 -2.5 L-1 -3 Z" />
        </g>
      </g>
    </svg>
  );
}

/* 8. Ecotoxicología — Hoja con calaverita */
export function HojaCalaverita(props) {
  return (
    <svg {...baseProps} {...props}>
      <g {...stroke}>
        <path d="M10 38 Q10 10 38 10 Q38 38 10 38 Z" />
        <path d="M10 38 Q24 24 38 10" />
        <g transform="translate(24 24)">
          <ellipse rx="4" ry="5" />
          <circle cx="-1.5" cy="-1" r="0.8" fill="currentColor" />
          <circle cx="1.5" cy="-1" r="0.8" fill="currentColor" />
          <path d="M-1 2 L0 3 L1 2" />
        </g>
      </g>
    </svg>
  );
}

/* 9. Investigación Económica — Moneda con flor */
export function MonedaFloral(props) {
  return (
    <svg {...baseProps} {...props}>
      <g {...stroke}>
        <circle cx="24" cy="24" r="16" />
        <circle cx="24" cy="24" r="12" />
        <g transform="translate(24 24)">
          <circle r="3" />
          <path d="M0 -3 Q2 -5 0 -7 Q-2 -5 0 -3" />
          <path d="M0 3 Q2 5 0 7 Q-2 5 0 3" />
          <path d="M-3 0 Q-5 -2 -7 0 Q-5 2 -3 0" />
          <path d="M3 0 Q5 -2 7 0 Q5 2 3 0" />
        </g>
      </g>
    </svg>
  );
}

/* 10. Conclusión General — Ramo de flores con calaverita */
export function RamoCalaverita(props) {
  return (
    <svg {...baseProps} {...props}>
      <g {...stroke}>
        <path d="M24 42 L24 28" />
        <path d="M24 36 Q20 34 18 38" />
        <path d="M24 38 Q28 36 30 40" />
        <g transform="translate(24 20)">
          <circle r="3" />
          <path d="M0 -3 Q3 -5 0 -7 Q-3 -5 0 -3" />
          <path d="M0 3 Q3 5 0 7 Q-3 5 0 3" />
          <path d="M-3 0 Q-5 -3 -7 0 Q-5 3 -3 0" />
          <path d="M3 0 Q5 -3 7 0 Q5 3 3 0" />
        </g>
        <g transform="translate(16 22) scale(0.6)">
          <ellipse rx="3" ry="4" />
          <circle cx="-1" cy="-1" r="0.8" fill="currentColor" />
          <circle cx="1" cy="-1" r="0.8" fill="currentColor" />
        </g>
        <g transform="translate(32 22) scale(0.6)">
          <ellipse rx="3" ry="4" />
          <circle cx="-1" cy="-1" r="0.8" fill="currentColor" />
          <circle cx="1" cy="-1" r="0.8" fill="currentColor" />
        </g>
      </g>
    </svg>
  );
}

/* 11. Bibliografía — Libro abierto con flor */
export function LibroFloral(props) {
  return (
    <svg {...baseProps} {...props}>
      <g {...stroke}>
        <path d="M6 12 L24 16 L24 40 L6 36 Z" />
        <path d="M42 12 L24 16 L24 40 L42 36 Z" />
        <line x1="10" y1="20" x2="20" y2="22" />
        <line x1="10" y1="26" x2="20" y2="28" />
        <line x1="28" y1="22" x2="38" y2="20" />
        <line x1="28" y1="28" x2="38" y2="26" />
        <g transform="translate(24 8)">
          <circle r="2" />
          <path d="M0 -2 Q2 -3 0 -4 Q-2 -3 0 -2" />
          <path d="M-2 0 Q-3 -2 -4 0 Q-3 2 -2 0" />
          <path d="M2 0 Q3 -2 4 0 Q3 2 2 0" />
        </g>
      </g>
    </svg>
  );
}