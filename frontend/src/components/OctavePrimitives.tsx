import React from 'react';

export function StarIcon({
  size = 12,
  color = 'currentColor',
  className = '',
}: {
  size?: number;
  color?: string;
  className?: string;
}) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color} aria-hidden="true" className={className}>
      <path d="M12 1.5l3.09 6.26 6.91 1-5 4.87 1.18 6.88L12 17.27l-6.18 3.24L7 13.63 2 8.76l6.91-1L12 1.5z" />
    </svg>
  );
}

export function StarCluster({
  color = '#EF0035',
  size = 11,
  className = '',
}: {
  color?: string;
  size?: number;
  className?: string;
}) {
  return (
    <span className={`inline-flex items-center gap-1.5 ${className}`} aria-hidden="true">
      <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: color }} />
      <StarIcon size={size} color={color} />
      <span className="h-1.5 w-1.5 rounded-full opacity-35" style={{ backgroundColor: color }} />
    </span>
  );
}

export function CrosshairCorners({
  color = 'var(--fg-muted)',
  insetClass = 'inset-3 sm:inset-5',
}: {
  color?: string;
  insetClass?: string;
}) {
  const markClass = 'pointer-events-none absolute font-mono text-[11px] font-medium leading-none opacity-55 select-none';
  return (
    <div className={`pointer-events-none absolute ${insetClass} z-20`} style={{ color }} aria-hidden="true">
      <span className={`${markClass} top-0 left-0`}>+</span>
      <span className={`${markClass} top-0 right-0`}>+</span>
      <span className={`${markClass} bottom-0 left-0`}>+</span>
      <span className={`${markClass} bottom-0 right-0`}>+</span>
    </div>
  );
}

export function CornerReticles({
  color = '#EF0035',
  expanded = false,
}: {
  color?: string;
  expanded?: boolean;
}) {
  const offset = expanded ? '-8px' : '-4px';
  const base: React.CSSProperties = {
    borderColor: color,
    transition: 'all 220ms cubic-bezier(0.22, 1, 0.36, 1)',
  };
  return (
    <div className="pointer-events-none absolute inset-0 z-20" aria-hidden="true">
      <span className="absolute h-3 w-3 border-t-[1.5px] border-l-[1.5px]" style={{ ...base, top: offset, left: offset }} />
      <span className="absolute h-3 w-3 border-t-[1.5px] border-r-[1.5px]" style={{ ...base, top: offset, right: offset }} />
      <span className="absolute h-3 w-3 border-b-[1.5px] border-l-[1.5px]" style={{ ...base, bottom: offset, left: offset }} />
      <span className="absolute h-3 w-3 border-b-[1.5px] border-r-[1.5px]" style={{ ...base, bottom: offset, right: offset }} />
    </div>
  );
}

export function ScoreDial({
  score,
  size = 44,
  tone = 'auto',
}: {
  score: number;
  size?: number;
  tone?: 'auto' | 'dark' | 'light';
}) {
  const radius = (size - 6) / 2;
  const circ = 2 * Math.PI * radius;
  const pct = Math.max(0, Math.min(1, score / 10));
  const trackColor =
    tone === 'dark'
      ? 'rgba(9,9,11,0.14)'
      : tone === 'light'
        ? 'rgba(255,255,255,0.22)'
        : 'var(--dial-track)';
  const textColor =
    tone === 'dark' ? '#09090b' : tone === 'light' ? '#ffffff' : 'var(--fg-primary)';

  return (
    <div className="relative inline-flex shrink-0 items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="absolute inset-0 -rotate-90" aria-hidden="true">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={trackColor}
          strokeWidth="2"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#EF0035"
          strokeWidth="2.5"
          strokeDasharray={circ}
          strokeDashoffset={circ * (1 - pct)}
          strokeLinecap="round"
        />
      </svg>
      <span className="relative z-10 font-mono text-[11px] font-bold tracking-tighter" style={{ color: textColor }}>
        {score.toFixed(1)}
      </span>
    </div>
  );
}

export function GPSBadge({
  label = 'WORLD ROOM // ACTIVE',
  lat = `35°39'54"N`,
  lng = `139°42'47"E`,
  thumb = '/images/cover-listening.jpg',
  city = 'AOYAMA HORN PAVILION, TOKYO',
}: {
  label?: string;
  lat?: string;
  lng?: string;
  thumb?: string;
  city?: string;
}) {
  return (
    <div className="inline-flex w-full max-w-md items-center justify-between gap-4 border theme-card p-3.5 sm:w-auto">
      <div className="min-w-0">
        <div className="flex items-center gap-1.5 font-mono text-[9px] font-bold tracking-[0.18em] text-[#ef0035]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#ef0035]" />
          <span>{label}</span>
        </div>
        <div className="font-display-octave mt-1 text-xl leading-none sm:text-2xl">
          {lat} · {lng}
        </div>
        <div className="mt-1 truncate font-mono text-[10px] tracking-wider theme-muted">{city}</div>
      </div>
      <div className="h-14 w-14 shrink-0 overflow-hidden border theme-border">
        <img src={thumb} alt={city} className="h-full w-full object-cover" loading="lazy" />
      </div>
    </div>
  );
}
