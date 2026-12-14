import React, { useEffect, useRef, useState } from 'react';
import {
  MotionConfig,
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
} from 'motion/react';
import { SITE_CONFIG } from '../config/site';

/**
 * Simple, steady, single-direction horizontal frequency ribbon.
 * Always glides smoothly in one direction with zero scroll-direction reversals.
 */
export function KineticMarquee({
  phrases = [
    'OCTAVE MAGAZINE',
    'MUSIC. CULTURE. PEOPLE.',
    'LONDON',
    'TOKYO',
    'BERLIN',
    'LAGOS',
    'SÃO PAULO',
    'NEW YORK',
    'QUARTER-INCH & CLUB DISPATCHES',
  ],
  theme = 'auto',
}: {
  phrases?: string[];
  theme?: 'auto' | 'dark' | 'red' | 'light';
}) {
  const shouldReduceMotion = useReducedMotion();
  const baseX = useMotionValue(0);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [halfWidth, setHalfWidth] = useState(0);
  const [enabled, setEnabled] = useState(true);
  const [livePhrases, setLivePhrases] = useState<string[]>(phrases);

  useEffect(() => {
    let active = true;
    fetch(`${SITE_CONFIG.backendUrl}/api/public/site-config`, { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data) return;
        if (typeof data.marqueeEnabled === 'boolean') {
          setEnabled(data.marqueeEnabled);
        }
        if (Array.isArray(data.marqueeItems) && data.marqueeItems.length > 0) {
          setLivePhrases(data.marqueeItems.map((item: unknown) => String(item).trim()).filter(Boolean));
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const measure = () => {
      if (trackRef.current) {
        setHalfWidth(trackRef.current.scrollWidth / 2);
      }
    };
    const raf = requestAnimationFrame(measure);
    window.addEventListener('resize', measure, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', measure);
    };
  }, [livePhrases, enabled]);

  if (!enabled) return null;

  useAnimationFrame((_, delta) => {
    if (shouldReduceMotion || !halfWidth) return;
    const step = -42 * (delta / 1000);
    let next = baseX.get() + step;
    if (next <= -halfWidth) {
      next += halfWidth;
    }
    baseX.set(next);
  });

  const palette =
    theme === 'red'
      ? 'border-y border-black bg-[#ef0035] text-white'
      : theme === 'light'
        ? 'border-y border-black/15 bg-white text-black'
        : theme === 'dark'
          ? 'border-y border-white/15 bg-black text-white'
          : 'border-y theme-border theme-band';

  const dotColor = theme === 'red' ? 'bg-black' : 'bg-[#ef0035]';

  const repeatCount = Math.max(2, Math.ceil(12 / Math.max(1, livePhrases.length)));
  const baseSet = Array.from({ length: repeatCount }, () => livePhrases).flat();
  const items = [...baseSet, ...baseSet];

  return (
    <MotionConfig reducedMotion="user">
      <div
        aria-hidden="true"
        className={`relative overflow-hidden py-3 select-none ${palette}`}
      >
        <motion.div
          ref={trackRef}
          style={{ x: shouldReduceMotion ? 0 : baseX }}
          className="flex w-max items-center gap-6 whitespace-nowrap will-change-transform"
        >
          {items.map((phrase, idx) => (
            <span key={`${phrase}-${idx}`} className="inline-flex items-center gap-6">
              <span className="font-display-octave text-xs tracking-[0.22em] sm:text-sm">
                {phrase}
              </span>
              <span className={`inline-block h-1.5 w-1.5 rotate-45 ${dotColor}`} />
            </span>
          ))}
        </motion.div>
      </div>
    </MotionConfig>
  );
}

export interface ChapterItem {
  id: string;
  code: string;
  label: string;
}

/**
 * Inline sticky editorial chapter bar (sits in document flow beneath the marquee,
 * docking cleanly at the top edge when reading without ever overlapping article text).
 */
export function ChapterIndexRail({ chapters }: { chapters: ChapterItem[] }) {
  const [activeId, setActiveId] = useState(chapters[0]?.id || 'cover');

  useEffect(() => {
    if (!chapters.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -50% 0px', threshold: [0.05, 0.25, 0.5] },
    );

    chapters.forEach((ch) => {
      const el = document.getElementById(ch.id);
      if (el) io.observe(el);
    });

    return () => io.disconnect();
  }, [chapters]);

  const jumpTo = (id: string) => {
    setActiveId(id);
    if (id === 'cover') {
      window.dispatchEvent(new CustomEvent('octave-programmatic-scroll', { detail: { hideHeader: false } }));
      window.scrollTo({ top: 0, behavior: 'smooth' });
      window.history.replaceState(null, '', '/');
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      window.dispatchEvent(new CustomEvent('octave-programmatic-scroll', { detail: { hideHeader: true } }));
      const bar = document.querySelector('nav[aria-label="Issue chapter index"]');
      const barHeight = bar ? bar.getBoundingClientRect().height : 38;
      const top = el.getBoundingClientRect().top + window.scrollY - barHeight;
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
      window.history.replaceState(null, '', `/#${id}`);
    }
  };

  if (!chapters.length) return null;

  return (
    <MotionConfig reducedMotion="user">
      <nav
        aria-label="Issue chapter index"
        className="sticky top-0 z-30 hidden border-b theme-border backdrop-blur-md sm:block"
        style={{ backgroundColor: 'var(--header-bg)', color: 'var(--fg-primary)' }}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2 sm:px-6 lg:px-8">
          <span className="shrink-0 font-mono text-[9px] font-bold tracking-[0.22em] theme-muted">
            ISSUE INDEX
          </span>
          <div className="no-scrollbar flex items-center gap-1 overflow-x-auto">
            {chapters.map((ch) => {
              const isActive = ch.id === activeId;
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => jumpTo(ch.id)}
                  className={`relative shrink-0 cursor-pointer px-2.5 py-1 font-mono text-[10px] font-bold tracking-wider transition ${
                    isActive ? 'text-white' : 'theme-muted hover:text-[var(--fg-primary)]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="chapter-bar-pill"
                      className="absolute inset-0 bg-[#ef0035]"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">
                    <span className={isActive ? 'text-white/80' : 'text-[#ef0035]'}>{ch.code}</span>{' '}
                    {ch.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </nav>
    </MotionConfig>
  );
}
