import React, { useId } from 'react';

// Nochebuena (flor de Nochebuena) — sustituto navideño del cempasúchil
export const Nochebuena = ({ className }) => (
  <svg viewBox="0 0 48 48" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    {[0, 60, 120, 180, 240, 300].map((angle) => (
      <ellipse
        key={angle}
        cx="24"
        cy="24"
        rx="7"
        ry="15"
        fill="#B91C1C"
        opacity="0.95"
        transform={`rotate(${angle} 24 24)`}
      />
    ))}
    {[30, 90, 150, 210, 270, 330].map((angle) => (
      <ellipse
        key={`inner-${angle}`}
        cx="24"
        cy="24"
        rx="5"
        ry="10"
        fill="#DC2626"
        opacity="0.9"
        transform={`rotate(${angle} 24 24)`}
      />
    ))}
    {[15, 75, 135, 195, 255, 315].map((angle) => (
      <ellipse
        key={`leaf-${angle}`}
        cx="24"
        cy="24"
        rx="3.5"
        ry="13"
        fill="#065F46"
        opacity="0.55"
        transform={`rotate(${angle} 24 24)`}
      />
    ))}
    <circle cx="24" cy="24" r="5" fill="#FACC15" />
    <circle cx="24" cy="24" r="2.5" fill="#F59E0B" />
  </svg>
);

// Greca prehispánica (greca escalonada) — franja decorativa
export const Greca = ({ className = '', color = '#FACC15' }) => {
  const id = useId().replace(/:/g, '');
  return (
    <svg
      className={className}
      viewBox="0 0 240 16"
      preserveAspectRatio="none"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <pattern id={`greca-${id}`} width="24" height="16" patternUnits="userSpaceOnUse">
          <path
            d="M0 13 H5 V3 H14 V13 H18 V9 H24"
            fill="none"
            stroke={color}
            strokeWidth="2"
            strokeLinejoin="miter"
          />
        </pattern>
      </defs>
      <rect width="240" height="16" fill={`url(#greca-${id})`} />
    </svg>
  );
};