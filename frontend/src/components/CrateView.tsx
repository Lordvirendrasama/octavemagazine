import React, { useEffect, useState } from 'react';
import { getCrate, toggleCrateItem, type CrateEntry } from '../lib/crateStore';
import { SITE_CONFIG } from '../config/site';

export default function CrateView() {
  const [items, setItems] = useState<CrateEntry[]>([]);

  const sync = () => setItems(getCrate());

  useEffect(() => {
    sync();
    window.addEventListener('raga-crate-updated', sync);
    return () => window.removeEventListener('raga-crate-updated', sync);
  }, []);

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b theme-border pb-5">
        <div className="font-mono text-xs font-bold">
          {items.length} SAVED {items.length === 1 ? 'ITEM' : 'ITEMS'} IN YOUR CRATE
        </div>
        <a
          href="/playlists"
          className="theme-btn-contrast px-4 py-2 font-mono text-[10px] font-bold transition"
        >
          OCTAVE SELECTS ↗
        </a>
      </div>

      {items.length === 0 ? (
        <div className="border border-dashed theme-border bg-[var(--bg-subtle)] p-8 text-center sm:p-12">
          <div className="font-display-octave text-3xl sm:text-4xl">YOUR READING CRATE IS EMPTY</div>
          <p className="mx-auto mt-2 max-w-md font-mono text-xs theme-muted">
            Save stories, album reviews, Top 10 tracks, or live listening events across {SITE_CONFIG.brandName}.
          </p>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <a href="/discover" className="min-h-[42px] inline-flex items-center justify-center bg-[#ef0035] px-6 py-2 font-mono text-xs font-bold text-white hover:opacity-90">
              EXPLORE DISCOVER
            </a>
            <a href="/reviews" className="min-h-[42px] inline-flex items-center justify-center border theme-border-strong theme-btn-outline px-6 py-2 font-mono text-xs font-bold">
              BROWSE REVIEWS
            </a>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <article key={item.id} className="flex flex-col justify-between border theme-card p-5">
              <div className="flex items-start gap-4">
                <img src={item.cover} alt={item.title} className="h-20 w-20 shrink-0 object-cover" />
                <div className="min-w-0 flex-1">
                  <span className="bg-[#ef0035] px-2 py-0.5 font-mono text-[9px] font-bold uppercase text-white">
                    {item.type}
                  </span>
                  <a href={item.href}>
                    <h3 className="font-display-octave mt-1 truncate text-xl hover:text-[#ef0035]">{item.title}</h3>
                  </a>
                  <p className="truncate font-mono text-[11px] theme-muted">{item.subtitle}</p>
                </div>
              </div>
              <div className="mt-4 flex items-center justify-between border-t theme-border pt-3">
                <a href={item.href} className="font-mono text-[10px] font-bold text-[#ef0035] hover:underline">
                  OPEN →
                </a>
                <button
                  type="button"
                  onClick={() => toggleCrateItem(item)}
                  className="cursor-pointer font-mono text-[10px] font-semibold theme-muted hover:text-[#ef0035]"
                >
                  REMOVE ×
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
