import React, { useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { useOctaveTheme } from '../lib/themeStore';

export interface PlaylistItem {
  id: string;
  title: string;
  curator: string;
  curatorRole: string;
  genreTag: string;
  description: string;
  coverImage: string;
  atmosphereBg: string;
  spotifyUrl?: string;
  bandcampUrl?: string;
  featured: boolean;
  isDemo: boolean;
  tracks: { title: string; artist: string; duration: string }[];
}

export default function PlaylistShowcase({
  playlists,
  compact = false,
}: {
  playlists: PlaylistItem[];
  compact?: boolean;
}) {
  const [theme] = useOctaveTheme();
  const [selectedIdx, setSelectedIdx] = useState(0);
  const active = playlists[selectedIdx] || playlists[0];

  if (!active) return null;

  const isLight = theme === 'light';

  return (
    <MotionConfig reducedMotion="user">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Playlist Stack Selector with Contrast-Safe Spring Highlight */}
        <div className="space-y-3 lg:col-span-5">
          {playlists.map((pl, i) => {
            const isSelected = i === selectedIdx;
            return (
              <button
                key={pl.id}
                type="button"
                onClick={() => setSelectedIdx(i)}
                className={`group relative flex w-full cursor-pointer items-center gap-4 overflow-hidden border p-3.5 text-left transition ${
                  isSelected
                    ? 'theme-btn-contrast border-[#ef0035] shadow-lg'
                    : 'theme-card hover:border-[var(--border-strong)]'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="playlist-active-rail"
                    className="absolute top-0 bottom-0 left-0 w-1 bg-[#ef0035]"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  />
                )}
                <div className="relative h-16 w-16 shrink-0 overflow-hidden bg-black">
                  <img
                    src={pl.coverImage}
                    alt={pl.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  {isSelected && (
                    <span className="absolute right-1 bottom-1 flex items-end gap-[2px] bg-black/80 px-1 py-0.5">
                      <span className="eq-bar inline-block h-2.5 w-[2px] bg-[#ef0035]" />
                      <span className="eq-bar inline-block h-2.5 w-[2px] bg-[#ef0035]" style={{ animationDelay: '0.2s' }} />
                      <span className="eq-bar inline-block h-2.5 w-[2px] bg-[#ef0035]" style={{ animationDelay: '0.4s' }} />
                    </span>
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="font-mono text-[9px] font-bold tracking-[0.18em] text-[#ef0035]">
                    {pl.genreTag} {pl.isDemo ? '· DEMO' : ''}
                  </div>
                  <div className="font-display-octave mt-0.5 truncate text-lg leading-tight">{pl.title}</div>
                  <div className={`mt-0.5 font-mono text-[10px] ${isSelected ? 'opacity-75' : 'theme-muted'}`}>
                    Curated by {pl.curator}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Curated Playlist Frame */}
        <div
          className={`relative overflow-hidden border p-5 transition-colors duration-500 sm:p-7 lg:col-span-7 ${
            isLight
              ? 'theme-card shadow-sm'
              : 'border-white/20 text-white'
          }`}
          style={!isLight ? { backgroundColor: active.atmosphereBg || '#141418' } : undefined}
        >
          {isLight && (
            <div
              className="pointer-events-none absolute top-0 right-0 left-0 h-1"
              style={{ backgroundColor: active.atmosphereBg || '#ef0035' }}
            />
          )}

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="flex flex-col gap-5 sm:flex-row sm:items-end">
                <div className="group relative aspect-square w-28 shrink-0 overflow-hidden border theme-border bg-black sm:w-36">
                  <img
                    src={active.coverImage}
                    alt={active.title}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                </div>
                <div>
                  <div className="font-mono text-[10px] font-bold tracking-[0.2em] text-[#ef0035]">
                    OCTAVE SELECTS // {active.genreTag}
                  </div>
                  <h3 className="font-display-octave mt-1 text-2xl leading-[0.95] sm:text-4xl">{active.title}</h3>
                  <p className={`mt-2 text-xs leading-relaxed ${isLight ? 'theme-secondary' : 'text-white/80'}`}>
                    {active.description}
                  </p>
                  <div className={`mt-3 font-mono text-[10px] ${isLight ? 'theme-muted' : 'text-white/65'}`}>
                    CURATOR: <strong className={isLight ? 'text-[var(--fg-primary)]' : 'text-white'}>{active.curator.toUpperCase()}</strong> — {active.curatorRole}
                  </div>
                </div>
              </div>

              {/* Tracklist Table */}
              <div className={`mt-6 divide-y border-t ${isLight ? 'divide-black/10 border-black/15' : 'divide-white/15 border-white/15'}`}>
                {active.tracks.slice(0, compact ? 3 : 10).map((t, idx) => (
                  <motion.div
                    key={t.title + idx}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.04, duration: 0.25 }}
                    className="flex items-center justify-between gap-3 py-3 text-xs"
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-[11px] font-bold text-[#ef0035]">0{idx + 1}</span>
                      <div>
                        <div className="font-bold">{t.title}</div>
                        <div className={`font-mono text-[10px] ${isLight ? 'theme-muted' : 'text-white/65'}`}>{t.artist}</div>
                      </div>
                    </div>
                    <span className={`font-mono text-[11px] ${isLight ? 'theme-muted' : 'text-white/65'}`}>{t.duration}</span>
                  </motion.div>
                ))}
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-3 pt-2">
                {active.spotifyUrl && (
                  <a
                    href={active.spotifyUrl}
                    target="_blank"
                    rel="noreferrer"
                    className={`min-h-[40px] inline-flex items-center bg-[#ef0035] px-5 font-mono text-[10px] font-bold tracking-widest text-white transition ${
                      isLight ? 'hover:bg-black hover:text-white' : 'hover:bg-white hover:text-black'
                    }`}
                  >
                    LISTEN ON SPOTIFY ↗
                  </a>
                )}
                {active.bandcampUrl && (
                  <a
                    href={active.bandcampUrl}
                    target="_blank"
                    rel="noreferrer"
                    className={`min-h-[40px] inline-flex items-center border px-5 font-mono text-[10px] font-bold tracking-widest transition ${
                      isLight
                        ? 'border-black/25 text-black hover:border-black hover:bg-black hover:text-white'
                        : 'border-white/30 text-white hover:border-white hover:bg-white hover:text-black'
                    }`}
                  >
                    SUPPORT ON BANDCAMP ↗
                  </a>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </MotionConfig>
  );
}
