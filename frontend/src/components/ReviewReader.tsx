import React, { useEffect, useRef, useState } from 'react';
import { MotionConfig, motion, useScroll, useSpring, useTransform } from 'motion/react';
import { isInCrate, toggleCrateItem } from '../lib/crateStore';
import { ScoreDial } from './OctavePrimitives';
import { PullQuoteBlock } from './EditorialCards';

interface KeyMoment {
  cue: string;
  time: string;
  description: string;
}

interface TrackItem {
  no: string;
  title: string;
  duration: string;
  highlight?: boolean;
}

interface Props {
  id: string;
  title: string;
  artist: string;
  label: string;
  city?: string;
  format?: string;
  releaseDate: string;
  score: number;
  essential: boolean;
  genre: string;
  ragaMood: string;
  bpm: number;
  cover: string;
  author: string;
  readTime: string;
  excerpt: string;
  spotifyUrl?: string;
  atmosphereBg?: string;
  isDemo?: boolean;
  keyMoments: KeyMoment[];
  splitVerdict?: {
    proCritic: string;
    proTake: string;
    counterCritic: string;
    counterTake: string;
  };
  tracklist: TrackItem[];
  children?: React.ReactNode;
}

export default function ReviewReader({
  id,
  title,
  artist,
  label,
  city,
  format = 'ALBUM',
  releaseDate,
  score,
  essential,
  genre,
  ragaMood,
  bpm,
  cover,
  author,
  readTime,
  excerpt,
  spotifyUrl,
  atmosphereBg = '#141414',
  isDemo = true,
  keyMoments,
  splitVerdict,
  tracklist,
  children,
}: Props) {
  const [deepRead, setDeepRead] = useState(false);
  const [inCrate, setInCrate] = useState(false);
  const [copied, setCopied] = useState(false);
  const heroRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30, restDelta: 0.001 });
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const bgY = useTransform(heroScroll, [0, 1], ['0px', '38px']);
  const coverY = useTransform(heroScroll, [0, 1], ['0px', '-18px']);

  useEffect(() => {
    setInCrate(isInCrate(`review-${id}`));
  }, [id]);

  const share = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title: `${artist} — ${title}`, text: excerpt, url });
        return;
      } catch {}
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  return (
    <MotionConfig reducedMotion="user">
    <div className="theme-page">
      {/* Live 60fps GPU Scroll Reading Bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 right-0 left-0 z-[70] h-[3px] origin-left bg-[#ef0035]"
      />

      {/* Sub-Toolbar */}
      <div className="border-b theme-border theme-page px-4 py-3 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <a href="/reviews" className="font-mono text-xs font-bold text-[#ef0035] hover:underline">
              ← REVIEWS
            </a>
            <span className="font-mono text-[10px] theme-muted">{format} · {readTime}</span>
            {isDemo && (
              <span className="border theme-border px-2 py-0.5 font-mono text-[9px] font-bold theme-muted">
                SPECIMEN REVIEW
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {spotifyUrl && (
              <a
                href={spotifyUrl}
                target="_blank"
                rel="noreferrer"
                className="theme-btn-contrast min-h-[36px] inline-flex items-center px-3.5 py-1.5 font-mono text-[10px] font-bold transition"
              >
                SPOTIFY ↗
              </a>
            )}
            <button
              type="button"
              onClick={share}
              className="min-h-[36px] cursor-pointer border theme-card px-3 py-1.5 font-mono text-[10px] font-bold hover:border-[var(--border-strong)]"
            >
              {copied ? 'COPIED ✓' : 'SHARE ↗'}
            </button>
            <button
              type="button"
              onClick={() =>
                setInCrate(
                  toggleCrateItem({
                    id: `review-${id}`,
                    type: 'review',
                    title: `${artist} — ${title}`,
                    subtitle: `${score.toFixed(1)}/10 · ${ragaMood}`,
                    cover,
                    href: `/reviews/${id}`,
                    spotifyUrl,
                  }),
                )
              }
              className={`min-h-[36px] cursor-pointer border px-3.5 py-1.5 font-mono text-[10px] font-bold transition ${
                inCrate ? 'border-[#ef0035] bg-[#ef0035] text-white' : 'theme-card hover:border-[var(--border-strong)]'
              }`}
            >
              {inCrate ? 'IN CRATE ✓' : '+ CRATE'}
            </button>
            <button
              type="button"
              onClick={() => setDeepRead((d) => !d)}
              className="min-h-[36px] cursor-pointer border theme-border-strong theme-btn-outline px-3.5 py-1.5 font-mono text-[10px] font-bold transition"
            >
              {deepRead ? 'FULL VIEW' : 'DEEP READ'}
            </button>
          </div>
        </div>
      </div>

      {/* Photographic Cover Environment with Depth Parallax */}
      {!deepRead && (
        <header
          ref={heroRef}
          className="relative overflow-hidden text-white"
          style={{ backgroundColor: atmosphereBg }}
        >
          <motion.div style={{ y: bgY }} className="pointer-events-none absolute inset-0 opacity-25 will-change-transform">
            <img src={cover} alt="" className="h-full w-full scale-115 object-cover blur-3xl" />
          </motion.div>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/50 to-black/60" />

          <div className="relative z-10 mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
            <div className="grid items-center gap-8 md:grid-cols-12">
              <motion.div style={{ y: coverY }} className="md:col-span-5 will-change-transform">
                <div className="overflow-hidden border border-white/25 bg-black p-1.5">
                  <img
                    src={cover}
                    alt={`${artist} - ${title}`}
                    className="morph-target-hero aspect-[4/3] w-full object-cover"
                  />
                </div>
              </motion.div>

              <div className="min-w-0 md:col-span-7">
                <div className="flex flex-wrap items-center gap-3">
                  <div className="rounded-full bg-white p-1">
                    <ScoreDial score={score} size={48} tone="dark" />
                  </div>
                  {essential && (
                    <span className="bg-[#ef0035] px-3 py-1 font-mono text-[10px] font-bold tracking-widest text-white">
                      ★ OCTAVE ESSENTIAL
                    </span>
                  )}
                  <span className="font-mono text-[11px] font-bold text-white/80">
                    {genre.toUpperCase()}
                  </span>
                </div>

                <h1 className="font-display-octave mt-4 text-[clamp(1.95rem,4.3vw,3.9rem)] leading-[0.94]">{title}</h1>
                <div className="mt-2 font-mono text-sm font-bold text-[#ef0035] sm:text-base">{artist}</div>
                <p className="mt-4 max-w-2xl font-editorial text-lg leading-relaxed text-white/85 sm:text-xl">{excerpt}</p>

                <div className="mt-6 grid grid-cols-2 gap-4 border-t border-white/15 pt-4 font-mono text-[11px] sm:grid-cols-4">
                  <div>
                    <div className="text-white/55">CRITIC</div>
                    <div className="font-bold">{author}</div>
                  </div>
                  <div>
                    <div className="text-white/55">ORIGIN / LABEL</div>
                    <div className="font-bold">{city || label}</div>
                  </div>
                  <div>
                    <div className="text-white/55">RELEASED</div>
                    <div className="font-bold">{releaseDate}</div>
                  </div>
                  <div>
                    <div className="text-white/55">TEMPO</div>
                    <div className="font-bold">{bpm} BPM</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </header>
      )}

      {/* Longform Essay Body */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className={deepRead ? 'mx-auto max-w-[64ch]' : 'grid gap-10 lg:grid-cols-12'}>
          <article
            className={`editorial-essay ${
              deepRead
                ? 'font-serif text-lg leading-[1.85] sm:text-xl'
                : 'lg:col-span-7 font-serif text-base leading-[1.82] sm:text-lg'
            } space-y-5`}
          >
            {deepRead && (
              <header className="mb-8 border-b theme-border pb-6 font-sans">
                <div className="font-mono text-xs font-bold text-[#ef0035]">
                  {artist} · {score.toFixed(1)}/10 · BY {author}
                </div>
                <h1 className="font-display-octave mt-2 text-4xl sm:text-5xl">{title}</h1>
              </header>
            )}
            {children}

            {splitVerdict && <PullQuoteBlock quote={splitVerdict.proTake} />}
          </article>

          {!deepRead && (
            <aside className="space-y-6 lg:col-span-5">
              {keyMoments.length > 0 && (
                <div className="border theme-subtle theme-border p-5 sm:p-6">
                  <div className="font-mono text-[10px] font-bold tracking-[0.2em] text-[#ef0035]">
                    SIGNAL TIMESTAMPS // LISTEN FOR
                  </div>
                  <div className="mt-4 space-y-3">
                    {keyMoments.map((km) => (
                      <div key={km.time} className="border theme-card p-3.5">
                        <div className="font-mono text-[10px] font-bold text-[#ef0035]">{km.time}</div>
                        <div className="mt-1 text-xs font-bold uppercase tracking-wide">{km.cue}</div>
                        <p className="mt-1 text-xs leading-relaxed theme-secondary">{km.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {splitVerdict && (
                <div className="border-2 theme-border-strong theme-card p-5 sm:p-6">
                  <div className="font-mono text-[10px] font-bold tracking-[0.18em] text-[#ef0035]">
                    TWO CRITICS // SPLIT TAKE
                  </div>
                  <div className="mt-4 grid gap-4 sm:grid-cols-2">
                    <div className="border-t theme-border pt-3">
                      <div className="font-mono text-[10px] font-bold">01 · {splitVerdict.proCritic.toUpperCase()}</div>
                      <p className="mt-1.5 text-xs leading-relaxed theme-secondary">{splitVerdict.proTake}</p>
                    </div>
                    <div className="border-t theme-border pt-3">
                      <div className="font-mono text-[10px] font-bold">02 · {splitVerdict.counterCritic.toUpperCase()}</div>
                      <p className="mt-1.5 text-xs leading-relaxed theme-secondary">{splitVerdict.counterTake}</p>
                    </div>
                  </div>
                </div>
              )}

              {tracklist.length > 0 && (
                <div className="border theme-card p-5 sm:p-6">
                  <div className="font-mono text-[10px] font-bold tracking-[0.2em] theme-muted">TRACKLIST</div>
                  <div className="mt-3 divide-y divide-[var(--border-subtle)]">
                    {tracklist.map((tr) => (
                      <div key={tr.no} className="flex items-center justify-between py-2.5 text-xs">
                        <div className="flex items-center gap-2.5">
                          <span className="font-mono font-bold theme-muted">{tr.no}</span>
                          <span className="font-semibold">
                            {tr.title} {tr.highlight ? <span className="text-[#ef0035]">★</span> : ''}
                          </span>
                        </div>
                        <span className="font-mono text-[11px] theme-muted">{tr.duration}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </aside>
          )}
        </div>
      </section>
    </div>
    </MotionConfig>
  );
}
