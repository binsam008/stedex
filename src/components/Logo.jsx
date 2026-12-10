import React from 'react';

/**
 * Official STEDEX Logistics LLP Logo
 * Crisp geometric interlocking "S" mark + STEDEX LOGISTICS LLP wordmark.
 */
export default function Logo({ variant = 'dark', layout = 'horizontal', className = '' }) {
  const markColor = variant === 'light' ? '#FFFFFF' : '#0B285A';
  const accentBar = variant === 'light' ? '#B0D8EB' : '#0B285A';
  const titleColor = variant === 'light' ? 'text-white' : 'text-[#0B285A]';
  const subtitleColor = variant === 'light' ? 'text-[#B0D8EB]' : 'text-[#172B3A]/80';

  const emblem = (
    <svg
      width={layout === 'stacked' ? '48' : '38'}
      height={layout === 'stacked' ? '50' : '40'}
      viewBox="0 0 100 104"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="shrink-0"
    >
      {/* Top interlocking chevron */}
      <path
        d="M 76 8 H 63 L 23 42 L 45 62 H 58 L 36 42 Z"
        fill={markColor}
      />
      {/* Bottom interlocking chevron */}
      <path
        d="M 24 96 H 37 L 77 62 L 55 42 H 42 L 64 62 Z"
        fill={accentBar}
      />
    </svg>
  );

  if (layout === 'stacked') {
    return (
      <span className={`inline-flex flex-col items-center select-none ${className}`}>
        {emblem}
        <span className={`mt-1.5 text-xl font-semibold tracking-[0.22em] leading-none ${titleColor}`}>
          STEDEX
        </span>
        <span className={`mt-1 text-[9px] font-medium tracking-[0.34em] uppercase ${subtitleColor}`}>
          LOGISTICS LLP
        </span>
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      {emblem}
      <span className="flex flex-col leading-none">
        <span className={`text-[19px] font-bold tracking-[0.16em] ${titleColor}`}>
          STEDEX
        </span>
        <span className={`mt-1 text-[9px] font-medium uppercase tracking-[0.26em] ${subtitleColor}`}>
          LOGISTICS LLP
        </span>
      </span>
    </span>
  );
}
