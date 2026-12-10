import React from 'react';
import { IMAGES } from '../data/images';

/**
 * Renders either photographic service imagery or a bespoke STEDEX fleet
 * corridor architectural SVG visual when imageKey === 'freightFleet'.
 */
export default function ServiceVisual({ imageKey, alt, className = 'aspect-[16/11] w-full rounded-2xl object-cover' }) {
  if (imageKey === 'freightFleet') {
    return (
      <div
        role="img"
        aria-label={alt}
        className="relative aspect-[16/11] w-full overflow-hidden rounded-2xl bg-gradient-to-br from-white via-[#F2F8FC] to-[#B0D8EB]/55 flex items-center justify-center p-6"
      >
        {/* Subtle Grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-45"
          style={{
            backgroundImage: 'radial-gradient(#B0D8EB 1.2px, transparent 1.2px)',
            backgroundSize: '22px 22px',
          }}
        />

        <svg
          viewBox="0 0 560 360"
          className="relative z-10 w-full h-full"
          fill="none"
          aria-hidden="true"
        >
          {/* Modern Distribution Terminal Canopy */}
          <rect x="34" y="54" width="492" height="118" rx="14" fill="#FFFFFF" stroke="#B0D8EB" strokeWidth="2.5" />
          <path d="M34 90 H526" stroke="#F2F8FC" strokeWidth="3" />
          <rect x="64" y="66" width="120" height="12" rx="6" fill="#172B3A" />
          <rect x="196" y="66" width="54" height="12" rx="6" fill="#FF641C" />

          {/* Dock Bays */}
          {[76, 186, 296, 406].map((x) => (
            <g key={x}>
              <rect x={x} y="106" width="76" height="66" rx="6" fill="#F2F8FC" stroke="#B0D8EB" strokeWidth="1.8" />
              <line x1={x + 12} y1="122" x2={x + 64} y2="122" stroke="#B0D8EB" strokeWidth="2" />
              <line x1={x + 12} y1="136" x2={x + 64} y2="136" stroke="#B0D8EB" strokeWidth="2" />
            </g>
          ))}

          {/* Highway Apron & Route Lines */}
          <path
            d="M 18 292 C 150 292, 210 232, 330 242 C 425 250, 480 218, 544 214"
            stroke="#B0D8EB"
            strokeWidth="14"
            strokeLinecap="round"
          />
          <path
            d="M 18 292 C 150 292, 210 232, 330 242 C 425 250, 480 218, 544 214"
            stroke="#FF641C"
            strokeWidth="3"
            strokeDasharray="10 10"
            strokeLinecap="round"
            className="animate-route-dash"
          />

          {/* Fleet Truck 1 (Front Left) */}
          <g transform="translate(82, 198)">
            <ellipse cx="64" cy="64" rx="56" ry="7" fill="#172B3A" fillOpacity="0.12" />
            <rect x="4" y="10" width="84" height="46" rx="6" fill="#FFFFFF" stroke="#172B3A" strokeWidth="2.4" />
            <rect x="6" y="42" width="80" height="12" rx="2" fill="#B0D8EB" />
            <rect x="14" y="20" width="40" height="6" rx="3" fill="#FF641C" />
            <path d="M88 20 H112 C119 20 125 26 127 34 L131 48 V56 H88 V20 Z" fill="#FFFFFF" stroke="#172B3A" strokeWidth="2.4" />
            <path d="M94 26 H110 C114 26 118 30 119 36 H94 V26 Z" fill="#B0D8EB" />
            <circle cx="24" cy="59" r="8" fill="#172B3A" />
            <circle cx="24" cy="59" r="3.2" fill="#FFFFFF" />
            <circle cx="109" cy="59" r="8" fill="#172B3A" />
            <circle cx="109" cy="59" r="3.2" fill="#FFFFFF" />
          </g>

          {/* Fleet Truck 2 (Right Corridor) */}
          <g transform="translate(310, 174) scale(0.86)">
            <ellipse cx="64" cy="64" rx="56" ry="7" fill="#172B3A" fillOpacity="0.12" />
            <rect x="4" y="10" width="84" height="46" rx="6" fill="#FFFFFF" stroke="#172B3A" strokeWidth="2.4" />
            <rect x="6" y="42" width="80" height="12" rx="2" fill="#B0D8EB" />
            <rect x="14" y="20" width="40" height="6" rx="3" fill="#FF641C" />
            <path d="M88 20 H112 C119 20 125 26 127 34 L131 48 V56 H88 V20 Z" fill="#FFFFFF" stroke="#172B3A" strokeWidth="2.4" />
            <path d="M94 26 H110 C114 26 118 30 119 36 H94 V26 Z" fill="#B0D8EB" />
            <circle cx="24" cy="59" r="8" fill="#172B3A" />
            <circle cx="24" cy="59" r="3.2" fill="#FFFFFF" />
            <circle cx="109" cy="59" r="8" fill="#172B3A" />
            <circle cx="109" cy="59" r="3.2" fill="#FFFFFF" />
          </g>

          {/* Corridor Pins */}
          <circle cx="116" cy="285" r="8" fill="#FFFFFF" stroke="#FF641C" strokeWidth="3" />
          <circle cx="330" cy="242" r="8" fill="#FFFFFF" stroke="#FF641C" strokeWidth="3" />
          <circle cx="495" cy="222" r="8" fill="#FF641C" />
        </svg>
      </div>
    );
  }

  const src = IMAGES[imageKey] || IMAGES.heroTruck;
  return <img src={src} alt={alt} loading="lazy" className={className} />;
}
