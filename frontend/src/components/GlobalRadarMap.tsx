import React, { useState } from 'react';

interface HubNode {
  city: string;
  country: string;
  coords: string;
  room: string;
  x: number;
  y: number;
  active?: boolean;
}

const WORLD_HUBS: HubNode[] = [
  { city: 'London', country: 'UK', coords: `51°28'N · 0°04'W`, room: 'Peckham Sound Hall', x: 38, y: 27, active: true },
  { city: 'Berlin', country: 'DE', coords: `52°30'N · 13°25'E`, room: 'Kreuzberg Studio 04', x: 56, y: 24, active: true },
  { city: 'New York', country: 'US', coords: `40°42'N · 74°00'W`, room: 'Bushwick Tape Exchange', x: 20, y: 37 },
  { city: 'Lagos', country: 'NG', coords: `6°31'N · 3°22'E`, room: 'Surulere Voltage Room', x: 48, y: 58 },
  { city: 'São Paulo', country: 'BR', coords: `23°33'S · 46°38'W`, room: 'Paulista Loft 12', x: 31, y: 74 },
  { city: 'Mumbai', country: 'IN', coords: `19°04'N · 72°52'E`, room: 'Lower Parel Analog Lab', x: 69, y: 49 },
  { city: 'Tokyo', country: 'JP', coords: `35°39'N · 139°42'E`, room: 'Aoyama Horn Pavilion', x: 86, y: 38, active: true },
];

export default function GlobalRadarMap() {
  const [selected, setSelected] = useState<HubNode>(WORLD_HUBS[6]);

  return (
    <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-paper)] p-5 sm:p-6">
      <div className="flex flex-col justify-between gap-3 border-b border-[var(--border-subtle)] pb-4 sm:flex-row sm:items-center">
        <div>
          <div className="font-mono text-[10px] font-bold tracking-[0.18em] text-[#ef0035]">
            WORLD LISTENING NETWORK · INTERACTIVE MAP
          </div>
          <div className="font-editorial mt-1 text-2xl sm:text-3xl">
            {selected.city}, {selected.country} — {selected.room}
          </div>
        </div>
        <div className="rounded-full border border-[var(--border-subtle)] bg-[var(--surface-card)] px-3.5 py-1.5 font-mono text-[11px] font-semibold">
          {selected.coords}
        </div>
      </div>

      {/* Crisp Swiss Coordinate Grid Plot */}
      <div className="relative mt-4 aspect-[21/9] min-h-[180px] w-full overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-card)]">
        {/* Subtle latitude / longitude gridlines */}
        <svg viewBox="0 0 100 45" className="h-full w-full" aria-hidden="true">
          {[15, 30].map((y) => (
            <line key={y} x1="0" y1={y} x2="100" y2={y} stroke="var(--border-subtle)" strokeWidth="0.2" strokeDasharray="1 1" />
          ))}
          {[20, 40, 60, 80].map((x) => (
            <line key={x} x1={x} y1="0" x2={x} y2="45" stroke="var(--border-subtle)" strokeWidth="0.2" strokeDasharray="1 1" />
          ))}
          {/* Subtle connection arcs between global rooms */}
          <path
            d="M 26 16 Q 48 6 87 17"
            fill="none"
            stroke="#EF0035"
            strokeOpacity="0.32"
            strokeWidth="0.35"
            strokeDasharray="1 1"
          />
          <path
            d="M 34 33 Q 50 18 69 21"
            fill="none"
            stroke="#EF0035"
            strokeOpacity="0.28"
            strokeWidth="0.35"
            strokeDasharray="1 1"
          />
        </svg>

        {WORLD_HUBS.map((hub) => {
          const isSelected = selected.city === hub.city;
          return (
            <button
              key={hub.city}
              type="button"
              onClick={() => setSelected(hub)}
              aria-label={`Select listening room in ${hub.city}`}
              style={{ left: `${hub.x}%`, top: `${hub.y}%` }}
              className="group absolute z-10 -translate-x-1/2 -translate-y-1/2 cursor-pointer p-1.5 focus:outline-none"
            >
              <span className="pointer-events-none relative flex items-center gap-1.5">
                {hub.active && (
                  <span className="pointer-events-none absolute -inset-1.5 animate-ping rounded-full bg-[#ef0035]/35" />
                )}
                <span
                  className={`pointer-events-none relative h-3 w-3 rounded-full border transition ${
                    isSelected
                      ? 'scale-125 border-black bg-[#ef0035]'
                      : hub.active
                        ? 'border-white bg-[#ef0035]'
                        : 'border-black bg-white group-hover:bg-[#ef0035]'
                  }`}
                />
                <span
                  className={`pointer-events-none hidden rounded border px-1.5 py-0.5 font-mono text-[9px] font-bold sm:inline-block ${
                    isSelected
                      ? 'border-[var(--ink-primary)] bg-[var(--ink-primary)] text-[var(--surface-paper)]'
                      : 'border-[var(--border-subtle)] bg-[var(--surface-paper)]/95 text-[var(--ink-primary)]'
                  }`}
                >
                  {hub.city.toUpperCase()}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      {/* Mobile City Quick Selector Pills */}
      <div className="mt-3 flex flex-wrap gap-1.5">
        {WORLD_HUBS.map((hub) => (
          <button
            key={hub.city}
            type="button"
            onClick={() => setSelected(hub)}
            className={`cursor-pointer border px-3 py-1 font-mono text-[10px] font-semibold transition ${
              selected.city === hub.city
                ? 'border-[#ef0035] bg-[#ef0035] text-white'
                : 'theme-card hover:border-[var(--border-strong)]'
            }`}
          >
            {hub.city}
          </button>
        ))}
      </div>
    </div>
  );
}
