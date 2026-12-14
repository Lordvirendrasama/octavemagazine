import React, { useMemo, useState } from 'react';
import { MotionConfig, motion } from 'motion/react';

export interface ArtistDirectoryEntry {
  slug: string;
  name: string;
  location: string;
  genres: string[];
  portrait: string;
  atmosphereBg: string;
  tier: 'FEATURED' | 'EMERGING' | 'ESTABLISHED';
  bio: string;
  isDemo: boolean;
}

export default function ArtistsExplorer({ artists }: { artists: ArtistDirectoryEntry[] }) {
  const [tier, setTier] = useState<'ALL' | 'FEATURED' | 'EMERGING' | 'ESTABLISHED'>('ALL');
  const [genre, setGenre] = useState<string>('ALL');
  const [query, setQuery] = useState('');

  const allGenres = useMemo(() => {
    const s = new Set<string>();
    artists.forEach((a) => a.genres.forEach((g) => s.add(g)));
    return ['ALL', ...Array.from(s)];
  }, [artists]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return artists
      .filter((a) => (tier === 'ALL' ? true : a.tier === tier))
      .filter((a) => (genre === 'ALL' ? true : a.genres.includes(genre)))
      .filter((a) =>
        !q
          ? true
          : [a.name, a.location, a.genres.join(' '), a.bio].join(' ').toLowerCase().includes(q),
      );
  }, [artists, tier, genre, query]);

  return (
    <MotionConfig reducedMotion="user">
      <div>
        <div className="mb-8 flex flex-col gap-4 border-y theme-border py-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search musicians by name, city (Kyoto, Lagos, Berlin...), or sound..."
              className="theme-input min-h-[44px] flex-1 border px-4 font-mono text-xs focus:border-[#ef0035] focus:outline-none"
            />
            <div className="flex flex-wrap gap-1.5">
              {(['ALL', 'FEATURED', 'EMERGING', 'ESTABLISHED'] as const).map((t) => {
                const active = tier === t;
                return (
                  <motion.button
                    key={t}
                    type="button"
                    whileTap={{ scale: 0.96 }}
                    onClick={() => setTier(t)}
                    aria-pressed={active}
                    className={`min-h-[40px] cursor-pointer px-3.5 font-mono text-[10px] font-bold tracking-widest transition ${
                      active
                        ? 'border border-[#ef0035] bg-[#ef0035] text-white'
                        : 'border theme-card hover:border-[var(--border-strong)]'
                    }`}
                  >
                    {t}
                  </motion.button>
                );
              })}
            </div>
          </div>

          <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1">
            {allGenres.map((g) => {
              const active = genre === g;
              return (
                <motion.button
                  key={g}
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  onClick={() => setGenre(g)}
                  aria-pressed={active}
                  className={`shrink-0 cursor-pointer rounded-full px-3.5 py-1.5 font-mono text-[10px] font-bold transition ${
                    active
                      ? 'theme-btn-contrast border theme-border-strong'
                      : 'border theme-card hover:border-[var(--border-strong)]'
                  }`}
                >
                  {g.toUpperCase()}
                </motion.button>
              );
            })}
          </div>
        </div>

        <div key={`${tier}-${genre}`} className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((art, i) => (
            <motion.a
              key={art.slug}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28, delay: Math.min(0.18, i * 0.04), ease: [0.16, 1, 0.3, 1] }}
              href={`/artists/${art.slug}`}
              data-morph-card
              className="group relative flex flex-col justify-between overflow-hidden text-white transition"
              style={{ backgroundColor: art.atmosphereBg || '#141414' }}
            >
              <div className="relative overflow-hidden">
                <img
                  src={art.portrait}
                  alt={art.name}
                  className="aspect-[4/3] w-full object-cover transition duration-700 group-hover:scale-[1.04]"
                  loading="eager"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                <div className="absolute top-3 left-3 flex items-center gap-2 font-mono text-[9px] font-bold tracking-widest">
                  <span className="bg-[#ef0035] px-2 py-0.5 text-white">0{i + 1} · {art.tier}</span>
                </div>
              </div>

              <div className="p-5">
                <div className="font-mono text-[10px] tracking-widest text-white/70">{art.location.toUpperCase()}</div>
                <h2 className="font-display-octave mt-1 text-3xl leading-[0.94] text-white group-hover:text-[#ef0035]">
                  {art.name}
                </h2>
                <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-white/75">{art.bio}</p>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/15 pt-3 font-mono text-[10px]">
                  <span className="text-white/65">{art.genres.slice(0, 2).join(' · ')}</span>
                  <span className="font-bold text-[#ef0035]">DOSSIER →</span>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </MotionConfig>
  );
}
