import React, { useMemo, useState } from 'react';
import { MotionConfig, motion } from 'motion/react';
import { ScoreDial } from './OctavePrimitives';

export interface ReviewCardData {
  id: string;
  title: string;
  artist: string;
  label: string;
  city?: string;
  releaseDate: string;
  score: number;
  essential: boolean;
  format?: string;
  genre: string;
  ragaMood: string;
  prahar: string;
  bpm: number;
  cover: string;
  author: string;
  readTime: string;
  excerpt: string;
  isDemo?: boolean;
}

export default function ReviewsDirectory({ reviews }: { reviews: ReviewCardData[] }) {
  const [formatFilter, setFormatFilter] = useState<string>('ALL');
  const [onlyEssential, setOnlyEssential] = useState(false);
  const [sortBy, setSortBy] = useState<'score' | 'date'>('score');
  const [viewMode, setViewMode] = useState<'grid' | 'index'>('grid');
  const [search, setSearch] = useState('');

  const items = useMemo(() => {
    const q = search.trim().toLowerCase();
    return reviews
      .filter((r) => (formatFilter === 'ALL' ? true : (r.format || 'ALBUM').toUpperCase() === formatFilter))
      .filter((r) => (onlyEssential ? r.essential : true))
      .filter((r) =>
        !q
          ? true
          : [r.title, r.artist, r.genre, r.city || '', r.ragaMood, r.label].some((f) =>
              f.toLowerCase().includes(q),
            ),
      )
      .sort((a, b) => (sortBy === 'score' ? b.score - a.score : b.releaseDate.localeCompare(a.releaseDate)));
  }, [reviews, formatFilter, onlyEssential, sortBy, search]);

  return (
    <MotionConfig reducedMotion="user">
      <div>
        <div className="mb-8 flex flex-col gap-4 border-y theme-border py-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-1.5">
              {['ALL', 'ALBUM', 'EP', 'SINGLE', 'LIVE'].map((f) => {
                const active = formatFilter === f;
                return (
                  <motion.button
                    key={f}
                    type="button"
                    whileTap={{ scale: 0.96 }}
                    onClick={() => setFormatFilter(f)}
                    aria-pressed={active}
                    className={`min-h-[38px] cursor-pointer rounded-full px-4 py-1 font-mono text-[10px] font-bold uppercase tracking-widest transition ${
                      active
                        ? 'border border-[#ef0035] bg-[#ef0035] text-white shadow-sm'
                        : 'border theme-card hover:border-[var(--border-strong)]'
                    }`}
                  >
                    {f === 'ALL' ? 'ALL RELEASES' : f}
                  </motion.button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setOnlyEssential((v) => !v)}
                className={`min-h-[38px] cursor-pointer rounded-full px-3.5 py-1 font-mono text-[10px] font-bold transition ${
                  onlyEssential
                    ? 'theme-btn-contrast'
                    : 'border theme-card hover:border-[#ef0035]'
                }`}
              >
                ★ ESSENTIAL ({reviews.filter((r) => r.essential).length})
              </button>
              <button
                type="button"
                onClick={() => setSortBy((s) => (s === 'score' ? 'date' : 'score'))}
                className="min-h-[38px] cursor-pointer rounded-full border theme-card px-3.5 py-1 font-mono text-[10px] font-bold hover:border-[var(--border-strong)]"
              >
                SORT: {sortBy === 'score' ? 'TOP RATED' : 'NEWEST'}
              </button>
              <button
                type="button"
                onClick={() => setViewMode((v) => (v === 'grid' ? 'index' : 'grid'))}
                className="min-h-[38px] cursor-pointer rounded-full border theme-border-strong theme-btn-outline px-3.5 py-1 font-mono text-[10px] font-bold transition"
              >
                VIEW: {viewMode === 'grid' ? 'INDEX TABLE' : 'EDITORIAL CARDS'}
              </button>
            </div>
          </div>

          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search reviewed albums, artists, labels, cities, or instruments..."
            className="theme-input min-h-[42px] w-full border px-4 py-2 font-mono text-xs focus:border-[#ef0035] focus:outline-none"
          />
        </div>

        {items.length === 0 ? (
          <div className="border theme-border p-12 text-center font-mono text-xs theme-muted">
            No reviews match that filter yet. Select &ldquo;ALL RELEASES&rdquo; to browse the full catalog.
          </div>
        ) : viewMode === 'index' ? (
          <div className="divide-y divide-[var(--border-subtle)] border-b theme-border">
            {items.map((rev, idx) => (
              <a
                key={rev.id}
                href={`/reviews/${rev.id}`}
                data-morph-card
                className="group grid grid-cols-1 items-center gap-3 py-4 transition hover:bg-[var(--bg-subtle)] sm:grid-cols-12 sm:px-3"
              >
                <div className="font-mono text-xs theme-muted sm:col-span-1">
                  {String(idx + 1).padStart(2, '0')}
                </div>
                <div className="flex items-center gap-3 sm:col-span-5">
                  <img src={rev.cover} alt={rev.title} className="h-12 w-12 shrink-0 object-cover" />
                  <div className="min-w-0">
                    <div className="font-display-octave truncate text-xl leading-none group-hover:text-[#ef0035]">{rev.title}</div>
                    <div className="font-mono text-xs theme-muted">{rev.artist}</div>
                  </div>
                </div>
                <div className="font-mono text-[11px] theme-muted sm:col-span-3">
                  {rev.city || rev.label} · {rev.genre}
                </div>
                <div className="font-mono text-[11px] theme-muted sm:col-span-2">{rev.format || 'ALBUM'} · {rev.bpm} BPM</div>
                <div className="flex items-center justify-end sm:col-span-1">
                  <ScoreDial score={rev.score} size={40} />
                </div>
              </a>
            ))}
          </div>
        ) : (
          <div key={`${formatFilter}-${onlyEssential}-${sortBy}`} className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {items.map((rev, idx) => (
              <motion.article
                key={rev.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.28, delay: Math.min(0.18, idx * 0.04), ease: [0.16, 1, 0.3, 1] }}
                className="group flex flex-col justify-between border theme-card p-5 transition hover:border-[var(--border-strong)]"
              >
                <div>
                  <a
                    href={`/reviews/${rev.id}`}
                    data-morph-card
                    className="block overflow-hidden border theme-border bg-black/15"
                  >
                    <img
                      src={rev.cover}
                      alt={`${rev.artist} - ${rev.title}`}
                      className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                    />
                  </a>

                  <div className="mt-4 flex items-center justify-between gap-2">
                    <span className={`px-2.5 py-0.5 font-mono text-[9px] font-bold tracking-widest ${
                      rev.essential ? 'bg-[#ef0035] text-white' : 'border theme-border bg-[var(--bg-subtle)] theme-secondary'
                    }`}>
                      {rev.essential ? '★ OCTAVE ESSENTIAL' : (rev.format || 'ALBUM')}
                    </span>
                    <ScoreDial score={rev.score} size={42} />
                  </div>

                  <a href={`/reviews/${rev.id}`}>
                    <h2 className="font-display-octave mt-3 text-2xl leading-[0.95] group-hover:text-[#ef0035]">{rev.title}</h2>
                  </a>
                  <div className="mt-1 font-mono text-xs font-bold theme-secondary">
                    {rev.artist} · {rev.city || rev.label}
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed theme-muted">{rev.excerpt}</p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t theme-border pt-3">
                  <span className="truncate font-mono text-[10px] theme-muted">{rev.genre}</span>
                  <a href={`/reviews/${rev.id}`} className="shrink-0 font-mono text-[11px] font-bold text-[#ef0035] hover:underline">
                    READ →
                  </a>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </div>
    </MotionConfig>
  );
}
