import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import GenerativeFilmCanvas from './GenerativeFilmCanvas';
import { CornerReticles, CrosshairCorners } from './OctavePrimitives';

export interface VideoEntry {
  id: string;
  title: string;
  category: string;
  city: string;
  years: string[];
  durationLabel: string;
  durationSec: number;
  poster: string;
  videoUrl?: string;
  filmMode: 'concert' | 'vinyl' | 'studio' | 'festival';
  caption: string;
  chapters: { time: string; sec: number; label: string }[];
  gear: string[];
}

function formatClock(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `00:${String(m).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
}

export default function VideoStageCarousel({
  videos,
  initialSlug,
}: {
  videos: VideoEntry[];
  initialSlug?: string;
}) {
  const startIdx = initialSlug ? Math.max(0, videos.findIndex((v) => v.id === initialSlug)) : 0;
  const [activeIdx, setActiveIdx] = useState(startIdx);
  const [transitioning, setTransitioning] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const [playing, setPlaying] = useState(true);
  const [elapsed, setElapsed] = useState(37);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const active = videos[activeIdx] || videos[0];

  const step = (dir: -1 | 1) => {
    setTransitioning(true);
    setActiveIdx((prev) => (prev + dir + videos.length) % videos.length);
    setElapsed(37);
    window.setTimeout(() => setTransitioning(false), 260);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && fullscreen) setFullscreen(false);
      else if (e.key === 'ArrowLeft' && !fullscreen) step(-1);
      else if (e.key === 'ArrowRight' && !fullscreen) step(1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [fullscreen, videos.length]);

  useEffect(() => {
    if (!fullscreen || !playing) return;
    const id = window.setInterval(() => {
      setElapsed((s) => (s + 1 >= (active?.durationSec || 240) ? 0 : s + 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, [fullscreen, playing, active]);

  if (!active) return null;

  const prevIdx = (activeIdx - 1 + videos.length) % videos.length;
  const nextIdx = (activeIdx + 1) % videos.length;
  const visibleSlots = [
    { item: videos[prevIdx], role: 'prev' as const },
    { item: active, role: 'active' as const },
    { item: videos[nextIdx], role: 'next' as const },
  ];

  return (
    <section
      id="video-vault"
      aria-label="OCTAVE Studio Film Vault"
      className="theme-subtle relative flex w-full flex-col items-center justify-between overflow-hidden border-y theme-border px-4 py-14 sm:px-6 sm:py-20 lg:px-8"
    >
      <CrosshairCorners insetClass="inset-4 sm:inset-6" />

      <div className="relative z-10 w-full max-w-4xl text-center">
        <div className="font-mono text-[10px] font-bold tracking-[0.2em] text-[#ef0035]">
          STUDIO FILMS &amp; CONTACT SHEETS // 0{activeIdx + 1} OF 0{videos.length}
        </div>
        <h2 className="font-display-octave mt-2 text-4xl sm:text-6xl lg:text-7xl">
          {active.title}
        </h2>
        <div className="mt-1 font-mono text-[11px] font-medium tracking-widest theme-muted">
          {active.city} · {active.category}
        </div>
      </div>

      {/* Contact Sheet Carousel */}
      <div className="relative z-10 my-8 flex w-full max-w-6xl items-center justify-center gap-4">
        <button
          type="button"
          onClick={() => step(-1)}
          aria-label="Previous session film"
          className="hidden h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--surface-paper)] font-mono text-sm font-bold transition hover:border-[var(--ink-primary)] hover:bg-[var(--ink-primary)] hover:text-[var(--surface-paper)] md:inline-flex"
        >
          ←
        </button>

        <div className="grid w-full grid-cols-1 items-center gap-5 md:grid-cols-12">
          {visibleSlots.map(({ item, role }) => {
            const isCenter = role === 'active';
            return (
              <div
                key={`${role}-${item.id}`}
                className={
                  isCenter
                    ? 'relative mx-auto w-full max-w-xl bg-[var(--surface-paper)] p-2.5 shadow-lg md:col-span-6 md:max-w-none'
                    : 'hidden opacity-55 transition duration-300 hover:opacity-85 md:col-span-3 md:block'
                }
              >
                {isCenter && <CornerReticles color="#EF0035" expanded={transitioning} />}

                <motion.button
                  type="button"
                  layoutId={isCenter ? `video-stage-${active.id}` : undefined}
                  onClick={() => (isCenter ? setFullscreen(true) : step(role === 'prev' ? -1 : 1))}
                  className={`group relative block w-full cursor-pointer overflow-hidden rounded-lg text-left transition ${
                    isCenter ? 'aspect-[16/10] border border-[var(--ink-primary)]' : 'aspect-[16/10] border border-[var(--border-subtle)]'
                  }`}
                >
                  <GenerativeFilmCanvas
                    poster={item.poster}
                    videoUrl={item.videoUrl}
                    mode={item.filmMode}
                    playing={isCenter}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/20" />
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                    <span className="rounded-full bg-white px-3.5 py-1 font-mono text-[10px] font-bold tracking-widest text-black shadow-sm transition group-hover:bg-[#ef0035] group-hover:text-white">
                      {isCenter ? 'WATCH FILM ↗' : item.title}
                    </span>
                    <span className="mt-1.5 font-mono text-[11px] font-semibold text-white">
                      {item.durationLabel}
                    </span>
                  </div>
                </motion.button>
              </div>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => step(1)}
          aria-label="Next session film"
          className="hidden h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--surface-paper)] font-mono text-sm font-bold transition hover:border-[var(--ink-primary)] hover:bg-[var(--ink-primary)] hover:text-[var(--surface-paper)] md:inline-flex"
        >
          →
        </button>
      </div>

      {/* Mobile Prev/Next */}
      <div className="relative z-10 mb-5 flex items-center gap-3 md:hidden">
        <button
          type="button"
          onClick={() => step(-1)}
          className="min-h-[42px] cursor-pointer rounded-full border border-[var(--border-subtle)] bg-[var(--surface-paper)] px-4 py-1.5 font-mono text-xs font-bold"
        >
          ← PREV
        </button>
        <button
          type="button"
          onClick={() => step(1)}
          className="min-h-[42px] cursor-pointer rounded-full border border-[var(--border-subtle)] bg-[var(--surface-paper)] px-4 py-1.5 font-mono text-xs font-bold"
        >
          NEXT →
        </button>
      </div>

      {/* Caption & Interactive Gear Strip */}
      <div className="relative z-10 max-w-2xl text-center">
        <p className="text-xs font-medium leading-relaxed text-[var(--ink-muted)] sm:text-sm">
          {active.caption}
        </p>

        <div className="mt-4 flex flex-wrap justify-center gap-1.5">
          {active.gear.slice(0, 3).map((g) => (
            <span key={g} className="rounded-full border border-[var(--border-subtle)] bg-[var(--surface-paper)] px-2.5 py-1 font-mono text-[10px]">
              {g}
            </span>
          ))}
        </div>

        <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <button
            type="button"
            onClick={() => setFullscreen(true)}
            className="min-h-[44px] w-full cursor-pointer bg-[#ef0035] px-6 py-2.5 font-mono text-xs font-bold tracking-wider text-white transition hover:bg-black sm:w-auto"
          >
            EXPAND SESSION SCREENING ↗
          </button>
          <a
            href="/videos"
            className="theme-btn-outline flex min-h-[44px] w-full items-center justify-center border px-6 py-2.5 font-mono text-xs font-bold tracking-wider transition sm:w-auto"
          >
            FULL FILM ARCHIVE →
          </a>
        </div>
      </div>

      {/* Museum Fullscreen Film Mode */}
      <AnimatePresence>
        {fullscreen && (
          <motion.div
            layoutId={`video-stage-${active.id}`}
            initial={{ opacity: 0.9 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.19, 1, 0.22, 1] }}
            className="fixed inset-0 z-[75] flex flex-col justify-between bg-[#09090b] p-5 text-white sm:p-8"
          >
            <div className="absolute inset-0">
              <GenerativeFilmCanvas
                poster={active.poster}
                videoUrl={active.videoUrl}
                mode={active.filmMode}
                playing={playing}
              />
              <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-transparent to-black/85" />
            </div>

            <CrosshairCorners color="#ffffff" insetClass="inset-4 sm:inset-7" />

            <div className="relative z-20 flex items-start justify-between gap-4 pt-2">
              <button
                type="button"
                onClick={() => setFullscreen(false)}
                className="flex min-h-[42px] cursor-pointer items-center justify-center rounded-full border border-white/35 bg-black/50 px-5 font-mono text-[10px] font-bold text-white backdrop-blur-md transition hover:border-white hover:bg-white hover:text-black"
              >
                ESC · BACK
              </button>

              <div className="text-center">
                {active.years.map((yr, idx) => (
                  <div key={yr} className={`font-mono text-xs tracking-widest ${idx === 0 ? 'font-bold text-[#60a5fa]' : 'text-white/55'}`}>
                    {yr}
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setDrawerOpen((d) => !d)}
                className="flex min-h-[42px] cursor-pointer items-center justify-center rounded-full bg-white px-5 font-mono text-[10px] font-bold text-black transition hover:bg-[#0047ff] hover:text-white"
              >
                {drawerOpen ? 'HIDE NOTES' : 'GEAR & CHAPTERS'}
              </button>
            </div>

            <div className="relative z-20 flex flex-col items-center pb-3">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setPlaying((p) => !p)}
                  className="cursor-pointer rounded-full bg-white px-6 py-2 font-mono text-xs font-bold tracking-widest text-black hover:bg-[#0047ff] hover:text-white"
                >
                  {playing ? 'PAUSE' : 'PLAY'} · {formatClock(elapsed)}
                </button>
              </div>
              <p className="mt-3 max-w-lg text-center text-xs leading-relaxed text-white/80">
                {active.caption}
              </p>

              {drawerOpen && (
                <div className="mt-4 grid w-full max-w-2xl grid-cols-1 gap-4 rounded-xl border border-white/20 bg-black/85 p-5 backdrop-blur-xl sm:grid-cols-2">
                  <div>
                    <div className="font-mono text-[10px] font-bold tracking-widest text-[#60a5fa]">TIMELINE CHAPTERS</div>
                    <ul className="mt-2 space-y-1.5 font-mono text-xs">
                      {active.chapters.map((c) => (
                        <li key={c.time}>
                          <button
                            type="button"
                            onClick={() => setElapsed(c.sec)}
                            className="cursor-pointer text-left hover:text-[#60a5fa]"
                          >
                            [{c.time}] {c.label}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <div className="font-mono text-[10px] font-bold tracking-widest text-[#60a5fa]">SIGNAL PATH / GEAR</div>
                    <ul className="mt-2 space-y-1.5 font-mono text-xs text-white/80">
                      {active.gear.map((g) => (
                        <li key={g}>+ {g}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
