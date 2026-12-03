import React from 'react';

interface ClinicLogoProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
}

export function ClinicLogo({ variant = 'light', compact = false }: ClinicLogoProps) {
  const primaryText = variant === 'light' ? 'text-[#FAF8F4]' : 'text-[#14202B]';
  const strokeMain = variant === 'light' ? '#FAF8F4' : '#14202B';
  const accentStroke = '#C99D62';

  return (
    <span className="inline-flex items-center gap-3 whitespace-nowrap shrink-0">
      <svg
        width="34"
        height="34"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="1.5"
          y="1.5"
          width="37"
          height="37"
          rx="10"
          stroke={accentStroke}
          strokeOpacity="0.65"
          strokeWidth="1.2"
        />
        <path
          d="M13.2 15.2C13.2 11.9 16.2 10.2 18.6 11.4C19.5 11.85 20.5 11.85 21.4 11.4C23.8 10.2 26.8 11.9 26.8 15.2C26.8 19.3 24.7 22.6 23.7 27.1C23.3 28.9 22.1 29.2 21.4 27.6L20 24.2L18.6 27.6C17.9 29.2 16.7 28.9 16.3 27.1C15.3 22.6 13.2 19.3 13.2 15.2Z"
          stroke={strokeMain}
          strokeWidth="1.65"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M20 7.5V9.2M11 11.2L12.2 12.2M29 11.2L27.8 12.2"
          stroke={accentStroke}
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </svg>
      <span
        className={`font-display font-semibold tracking-[0.06em] uppercase ${
          compact ? 'text-base' : 'text-lg sm:text-xl'
        } ${primaryText}`}
      >
        CABINET El BOURKA
      </span>
    </span>
  );
}
