import React, { useState } from 'react';

interface ClinicImageProps {
  src: string;
  alt: string;
  title?: string;
  className?: string;
  loading?: 'lazy' | 'eager';
}

export function ClinicImage({
  src,
  alt,
  title,
  className = '',
  loading = 'lazy',
}: ClinicImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#EFE9DF] to-[#E2D9CA] text-[#14202B] p-6 text-center ${className}`}
      >
        <svg
          width="40"
          height="40"
          viewBox="0 0 40 40"
          fill="none"
          aria-hidden="true"
          className="mb-3 text-[#9A6E34]"
        >
          <rect
            x="3"
            y="6"
            width="34"
            height="28"
            rx="4"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <circle cx="14" cy="16" r="3" stroke="currentColor" strokeWidth="1.5" />
          <path
            d="M7 29L16 20L23 26L28 21L33 27"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <p className="font-display text-xl font-semibold text-[#14202B]">
          {title || 'Cabinet El BOURKA'}
        </p>
        <p className="mt-1 text-xs text-[#475569]">Photographie du cabinet à venir</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
