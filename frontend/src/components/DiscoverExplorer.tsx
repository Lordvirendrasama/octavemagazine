import React, { useMemo, useState } from 'react';
import { MotionConfig, motion } from 'motion/react';
import type { UnifiedArticle } from '../lib/editorialData';

export default function DiscoverExplorer({ items }: { items: UnifiedArticle[] }) {
  const [cat, setCat] = useState<string>('ALL');
  const [query, setQuery] = useState('');
  const [onlyTrending, setOnlyTrending] = useState(false);

  const categories = ['ALL', 'MUSIC', 'INTERVIEW', 'REVIEW', 'CULTURE', 'NEWS', 'FEATURE'];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items
      .filter((i) => {
        if (cat === 'ALL') return true;
        if (cat === 'MUSIC') return i.kind === 'review' || i.category === 'MUSIC' || i.category === 'NEWS';
        return i.category === cat;
      })
      .filter((i) => (onlyTrending ? i.trending : true))
      .filter((i) =>
        !q
          ? true
          : [i.title, i.subheading, i.artist || '', i.category, i.subCategory || '', i.genre || '', i.author]
              .join(' ')
              .toLowerCase()
              .includes(q),
      );
  }, [items, cat, query, onlyTrending]);

  return (
    <MotionConfig reducedMotion="user">
      <div>
        {/* Search + Category Filter Ribbon */}
        <div className="mb-8 flex flex-col gap-4 border-y theme-border py-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search artists, interviews, gear features, fashion, film, reviews..."
              className="theme-input min-h-[46px] flex-1 border px-4 font-mono text-xs focus:border-[#ef0035] focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setOnlyTrending((v) => !v)}
              className={`min-h-[46px] shrink-0 cursor-pointer border px-5 font-mono text-[11px] font-bold tracking-wider transition ${
                onlyTrending
                  ? 'border-[#ef0035] bg-[#ef0035] text-white'
                  : 'theme-btn-contrast theme-border'
              }`}
            >
              {onlyTrending ? '★ TRENDING ONLY' : 'TRENDING STORIES'}
            </button>
          </div>

          <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1">
            {categories.map((c) => {
              const active = cat === c;
              return (
                <motion.button
                  key={c}
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  onClick={() => setCat(c)}
                  aria-pressed={active}
                  className={`min-h-[38px] shrink-0 cursor-pointer rounded-full px-4 font-mono text-[10px] font-bold tracking-widest transition ${
                    active
                      ? 'border border-[#ef0035] bg-[#ef0035] text-white shadow-sm'
                      : 'border theme-card hover:border-[var(--border-strong)]'
                  }`}
                >
                  {c}
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Balanced Row-Aligned Editorial Mosaic */}
        <div key={`${cat}-${onlyTrending}`} className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-12">
          {filtered.map((item, idx) => {
            const isLeadPair = idx < 2;
            return (
              <motion.a
                key={item.href + item.slug}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.28, delay: Math.min(0.18, idx * 0.03), ease: [0.16, 1, 0.3, 1] }}
                href={item.href}
                data-morph-card
                className={`group relative flex flex-col justify-between overflow-hidden border theme-card transition hover:border-[var(--border-strong)] ${
                  isLeadPair ? 'sm:col-span-1 lg:col-span-6' : 'sm:col-span-1 lg:col-span-3'
                }`}
              >
                <div>
                  <div className="relative overflow-hidden bg-black/15">
                    <img
                      src={item.heroImage}
                      alt={item.title}
                      className={`${isLeadPair ? 'aspect-[16/10]' : 'aspect-[4/3]'} w-full object-cover transition duration-500 group-hover:scale-[1.04]`}
                      loading="eager"
                    />
                    <span className="absolute top-3 left-3 bg-[#ef0035] px-2.5 py-0.5 font-mono text-[9px] font-bold tracking-widest text-white">
                      {item.category}
                    </span>
                  </div>

                  <div className="p-4">
                    <div className="flex items-center justify-between font-mono text-[10px] theme-muted">
                      <span>{item.subCategory || item.genre || 'FEATURE'}</span>
                      {item.score && <span className="font-bold text-[#ef0035]">{item.score.toFixed(1)}/10</span>}
                    </div>
                    <h2 className={`font-display-octave mt-1.5 leading-[0.95] group-hover:text-[#ef0035] ${isLeadPair ? 'text-2xl sm:text-3xl' : 'text-xl'}`}>
                      {item.title}
                    </h2>
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed theme-secondary">{item.subheading}</p>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t theme-border px-4 py-2.5 font-mono text-[10px] theme-muted">
                  <span>{item.artist || item.author}</span>
                  <span>{item.readTime}</span>
                </div>
              </motion.a>
            );
          })}
        </div>

        {filtered.length === 0 && (
          <div className="border theme-border p-12 text-center font-mono text-xs theme-muted">
            No stories match that filter yet. Clear search to view the full OCTAVE edition.
          </div>
        )}
      </div>
    </MotionConfig>
  );
}
