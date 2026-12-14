import React from 'react';

interface Props {
  tone?: 'auto' | 'dark' | 'light' | 'red';
  size?: 'sm' | 'md' | 'lg' | 'hero';
  showTagline?: boolean;
  className?: string;
}

/**
 * Geometric OCTAVE MAGAZINE mark with the signature striped architectural "O".
 * Supports "auto" tone driven by theme CSS custom properties for instant zero-FOUC Light/Dark contrast.
 */
export default function OctaveLogo({
  tone = 'auto',
  size = 'md',
  showTagline = false,
  className = '',
}: Props) {
  const fillColor =
    tone === 'light'
      ? '#FFFFFF'
      : tone === 'dark'
        ? '#09090B'
        : tone === 'red'
          ? '#EF0035'
          : 'var(--fg-primary)';

  const subColor =
    tone === 'light'
      ? 'rgba(255,255,255,0.72)'
      : tone === 'dark'
        ? 'rgba(9,9,11,0.62)'
        : 'var(--fg-muted)';

  const heightCls =
    size === 'hero'
      ? 'h-12 sm:h-16'
      : size === 'lg'
        ? 'h-9 sm:h-11'
        : size === 'sm'
          ? 'h-6'
          : 'h-6 sm:h-8';

  const maskId = `octave-stripe-${tone}-${size}`;

  return (
    <div className={`inline-flex flex-col ${className}`} aria-label="OCTAVE MAGAZINE">
      <div className="inline-flex items-center gap-2 sm:gap-3">
        {/* Signature Striped Architectural "O" Symbol */}
        <svg
          viewBox="0 0 64 64"
          className={`${heightCls} w-auto shrink-0`}
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <mask id={maskId}>
              <rect width="64" height="64" fill="white" />
              <rect x="0" y="9" width="64" height="3.2" fill="black" />
              <rect x="0" y="17.5" width="64" height="3.2" fill="black" />
              <rect x="0" y="26" width="64" height="3.2" fill="black" />
              <rect x="0" y="34.5" width="64" height="3.2" fill="black" />
              <rect x="0" y="43" width="64" height="3.2" fill="black" />
              <rect x="0" y="51.5" width="64" height="3.2" fill="black" />
            </mask>
          </defs>
          <circle
            cx="32"
            cy="32"
            r="26"
            stroke={fillColor}
            strokeWidth="11"
            mask={`url(#${maskId})`}
          />
          <circle cx="32" cy="32" r="5" fill="#EF0035" />
        </svg>

        <div className="flex flex-col justify-center leading-none">
          <span
            className={`font-display-octave tracking-[-0.04em] ${
              size === 'hero'
                ? 'text-3xl sm:text-5xl'
                : size === 'lg'
                  ? 'text-2xl sm:text-3xl'
                  : size === 'sm'
                    ? 'text-lg'
                    : 'text-lg sm:text-2xl'
            }`}
            style={{ color: fillColor }}
          >
            OCTAVE
          </span>
          {showTagline && (
            <span
              className="mt-0.5 font-mono text-[8px] font-bold tracking-[0.26em] uppercase"
              style={{ color: subColor }}
            >
              MUSIC · CULTURE · PEOPLE
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
