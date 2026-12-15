import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from 'motion/react';
import OctaveLogo from './OctaveLogo';
import { SITE_CONFIG } from '../config/site';
import { useOctaveTheme } from '../lib/themeStore';

export interface SearchItem {
  title: string;
  subtitle: string;
  category: string;
  href: string;
}

const MOBILE_EDITORIAL_NAV = [
  { label: 'MUSIC', href: '/music', num: '01' },
  { label: 'ARTISTS', href: '/artists', num: '02' },
  { label: 'CULTURE', href: '/culture', num: '03' },
  { label: 'REVIEWS', href: '/reviews', num: '04' },
  { label: 'INTERVIEWS', href: '/interviews', num: '05' },
  { label: 'PLAYLISTS', href: '/playlists', num: '06' },
  { label: 'THE ISSUE', href: '/issues', num: '07' },
  { label: 'ABOUT', href: '/about', num: '08' },
];

function SunIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );
}

export default function TopNav({
  searchItems = [],
}: {
  searchItems?: SearchItem[];
  darkHeader?: boolean;
}) {
  const [theme, setTheme, toggleTheme] = useOctaveTheme();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [crateCount, setCrateCount] = useState(0);
  const [currentPath, setCurrentPath] = useState('/');
  const [activeAnchor, setActiveAnchor] = useState<string>('');
  const [headerHidden, setHeaderHidden] = useState(false);
  const [scrolledDeep, setScrolledDeep] = useState(false);
  const [readPercent, setReadPercent] = useState(0);
  const lastScrollY = useRef(0);
  const lockHeaderUntilRef = useRef(0);
  const headerRef = useRef<HTMLElement | null>(null);

  const { scrollY, scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  useMotionValueEvent(scrollYProgress, 'change', (p) => {
    setReadPercent(Math.min(100, Math.max(0, Math.round(p * 100))));
  });

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const prev = lastScrollY.current;
    lastScrollY.current = latest;
    setScrolledDeep(latest > 220);

    if (Date.now() < lockHeaderUntilRef.current) {
      return;
    }

    if (drawerOpen) {
      setHeaderHidden(false);
      return;
    }
    if (latest < 84) {
      setHeaderHidden(false);
      return;
    }
    if (latest > prev + 8) {
      setHeaderHidden(true);
    } else if (latest < prev - 6) {
      setHeaderHidden(false);
    }
  });

  useEffect(() => {
    let sectionObserver: IntersectionObserver | null = null;

    const attachAnchorSpy = () => {
      if (sectionObserver) {
        sectionObserver.disconnect();
        sectionObserver = null;
      }
      const path = window.location.pathname || '/';
      if (path !== '/' && path !== '/index.html') {
        setActiveAnchor('');
        return;
      }
      const ids = ['latest', 'discover', 'selects'];
      sectionObserver = new IntersectionObserver(
        (entries) => {
          const visible = entries
            .filter((e) => e.isIntersecting)
            .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
          if (visible[0]?.target?.id) {
            setActiveAnchor(visible[0].target.id);
          }
        },
        { rootMargin: '-25% 0px -45% 0px', threshold: [0.05, 0.25, 0.5] },
      );
      ids.forEach((id) => {
        const el = document.getElementById(id);
        if (el) sectionObserver!.observe(el);
      });
    };

    const syncRouteState = () => {
      const path = window.location.pathname || '/';
      setCurrentPath(path);
      setHeaderHidden(false);
      lastScrollY.current = window.scrollY || 0;
      const hash = window.location.hash ? window.location.hash.replace('#', '') : '';
      if ((path === '/' || path === '/index.html') && ['latest', 'discover', 'selects'].includes(hash)) {
        setActiveAnchor(hash);
      }
      attachAnchorSpy();
    };

    const onProgrammaticScroll = (ev: Event) => {
      const detail = (ev as CustomEvent<{ hideHeader?: boolean }>).detail;
      lockHeaderUntilRef.current = Date.now() + 900;
      if (typeof detail?.hideHeader === 'boolean') {
        setHeaderHidden(detail.hideHeader);
      }
    };

    const readCrate = () => {
      try {
        const items = JSON.parse(localStorage.getItem('raga-crate') || '[]');
        setCrateCount(Array.isArray(items) ? items.length : 0);
      } catch {
        setCrateCount(0);
      }
    };

    syncRouteState();
    readCrate();
    window.addEventListener('raga-crate-updated', readCrate);
    window.addEventListener('octave-programmatic-scroll', onProgrammaticScroll);
    document.addEventListener('astro:page-load', syncRouteState);

    const onKey = (e: KeyboardEvent) => {
      if (
        (e.key === '/' || ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k')) &&
        !(e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement)
      ) {
        e.preventDefault();
        setDrawerOpen((v) => !v);
      }
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      if (sectionObserver) sectionObserver.disconnect();
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('raga-crate-updated', readCrate);
      window.removeEventListener('octave-programmatic-scroll', onProgrammaticScroll);
      document.removeEventListener('astro:page-load', syncRouteState);
    };
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return searchItems.slice(0, 6);
    return searchItems
      .filter(
        (i) =>
          i.title.toLowerCase().includes(q) ||
          i.subtitle.toLowerCase().includes(q) ||
          i.category.toLowerCase().includes(q),
      )
      .slice(0, 10);
  }, [query, searchItems]);

  const isDark = theme === 'dark';

  const isLongformRoute =
    currentPath.startsWith('/story/') || currentPath.startsWith('/reviews/');

  const dockTabs = [
    { label: 'MUSIC', anchorId: 'latest', href: '/#latest', active: activeAnchor === 'latest' },
    { label: 'DISCOVER', anchorId: 'discover', href: '/#discover', active: activeAnchor === 'discover' },
    { label: 'SELECTS', anchorId: 'selects', href: '/#selects', active: activeAnchor === 'selects' },
  ];

  const handleDockAnchorClick = (e: React.MouseEvent<HTMLAnchorElement>, anchorId: string) => {
    const el = document.getElementById(anchorId);
    if ((currentPath === '/' || currentPath === '/index.html') && el) {
      e.preventDefault();
      lockHeaderUntilRef.current = Date.now() + 950;
      setHeaderHidden(false);
      const headerHeight = headerRef.current ? headerRef.current.getBoundingClientRect().height : 64;
      const targetTop = el.getBoundingClientRect().top + window.scrollY - headerHeight;
      window.scrollTo({ top: Math.max(0, targetTop), behavior: 'smooth' });
      setActiveAnchor(anchorId);
      window.history.replaceState(null, '', `/#${anchorId}`);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <MotionConfig reducedMotion="user">
      {/* Top Desktop + Mobile Header with Smart Theme & Scroll Reveal */}
      <motion.header
        ref={headerRef}
        animate={{ y: headerHidden ? '-100%' : '0%' }}
        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
        className="sticky top-0 z-50 border-b theme-border backdrop-blur-xl transition-colors"
        style={{ backgroundColor: 'var(--header-bg)', color: 'var(--fg-primary)' }}
      >
        <div className="hidden border-b theme-border px-4 py-1.5 sm:block sm:px-6 lg:px-8">
          <div className="mx-auto flex max-w-7xl items-center justify-between font-mono text-[10px] tracking-[0.2em]">
            <span className="flex items-center gap-2">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#ef0035]" />
              <span>{SITE_CONFIG.positioning}</span>
            </span>
            <span className="theme-muted">{SITE_CONFIG.location.toUpperCase()}</span>
          </div>
        </div>

        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-4 sm:gap-4 sm:px-6 lg:px-8">
          <a href="/" className="shrink-0">
            <OctaveLogo tone={isDark ? 'light' : 'dark'} size="md" />
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-5 font-mono text-[11px] font-bold tracking-[0.12em] lg:flex"
          >
            {[
              { label: 'MUSIC', href: '/music' },
              { label: 'ARTISTS', href: '/artists' },
              { label: 'CULTURE', href: '/culture' },
              { label: 'REVIEWS', href: '/reviews' },
              { label: 'INTERVIEWS', href: '/interviews' },
              { label: 'PLAYLISTS', href: '/playlists' },
              { label: 'THE ISSUE', href: '/issues' },
            ].map((navItem) => {
              const isActive = currentPath.startsWith(navItem.href);
              return (
                <a
                  key={navItem.href}
                  href={navItem.href}
                  className={`relative py-1 transition hover:text-[#ef0035] ${
                    isActive ? 'text-[#ef0035]' : ''
                  }`}
                >
                  {navItem.label}
                  {isActive && (
                    <motion.span
                      layoutId="desktop-nav-underline"
                      className="absolute right-0 -bottom-0.5 left-0 h-[2px] bg-[#ef0035]"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href="/discover"
              className={`hidden font-mono text-[11px] font-bold tracking-wider transition hover:text-[#ef0035] sm:inline-block ${
                currentPath.startsWith('/discover') ? 'text-[#ef0035]' : ''
              }`}
            >
              DISCOVER
            </a>
            <a
              href="/crate"
              className={`hidden font-mono text-[11px] font-bold tracking-wider transition hover:text-[#ef0035] xl:inline-block ${
                currentPath.startsWith('/crate') ? 'text-[#ef0035]' : ''
              }`}
            >
              CRATE{crateCount > 0 ? ` [${crateCount}]` : ''}
            </a>

            {/* Instant Light / Dark Mode Switcher (Always high contrast idle & hover) */}
            <button
              type="button"
              onClick={toggleTheme}
              data-theme-toggle
              aria-label={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              className={`inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-full border px-2.5 py-1.5 font-mono text-[10px] font-bold tracking-wider transition sm:px-3.5 ${
                isDark
                  ? 'border-white/30 bg-white/10 text-white hover:border-[#ef0035] hover:bg-[#ef0035] hover:text-white'
                  : 'border-black/25 bg-black/5 text-[#09090b] hover:border-[#ef0035] hover:bg-[#ef0035] hover:text-white'
              }`}
            >
              {isDark ? <SunIcon /> : <MoonIcon />}
              <span className="hidden xs:inline sm:inline">{isDark ? 'LIGHT' : 'DARK'}</span>
            </button>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open Search and Full Index Menu"
              className={`inline-flex min-h-[38px] cursor-pointer items-center gap-2 rounded-full border px-3 py-1.5 font-mono text-[10px] font-bold tracking-[0.14em] transition sm:px-4 ${
                isDark
                  ? 'border-white bg-white text-[#09090b] hover:border-[#ef0035] hover:bg-[#ef0035] hover:text-white'
                  : 'border-black bg-[#09090b] text-white hover:border-[#ef0035] hover:bg-[#ef0035] hover:text-white'
              }`}
            >
              <span className="sm:hidden">MENU</span>
              <span className="hidden sm:inline">SEARCH · MENU</span>
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#ef0035]" />
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Reader Return-to-Top Contextual Chip */}
      <AnimatePresence>
        {scrolledDeep && isLongformRoute && !drawerOpen && (
          <motion.button
            type="button"
            onClick={scrollToTop}
            initial={{ opacity: 0, y: 12, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.92 }}
            transition={{ duration: 0.22 }}
            aria-label="Scroll back to top"
            className="fixed right-3 bottom-20 z-40 flex min-h-[34px] cursor-pointer items-center gap-2 rounded-full border theme-border bg-[var(--bg-surface)] px-3.5 font-mono text-[10px] font-bold tracking-wider text-[var(--fg-primary)] shadow-lg backdrop-blur-md sm:hidden"
          >
            <span className="text-[#ef0035]">{readPercent}%</span>
            <span>TOP ↑</span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Mobile One-Handed Bottom Thumb Dock */}
      <nav
        aria-label="Mobile quick dock"
        className={`fixed right-3 bottom-3 left-3 z-40 overflow-hidden rounded-full border px-2.5 py-2 shadow-2xl backdrop-blur-xl sm:hidden ${
          isDark
            ? 'border-white/20 bg-[#09090b]/95 text-white'
            : 'border-black/15 bg-white/95 text-[#09090b]'
        }`}
      >
        <motion.span
          aria-hidden="true"
          style={{ scaleX: smoothProgress }}
          className="pointer-events-none absolute top-0 right-4 left-4 h-[2px] origin-left bg-[#ef0035]"
        />

        <div className="flex items-center justify-between gap-1">
          {dockTabs.map((tab) => (
            <a
              key={tab.href}
              href={tab.href}
              onClick={(e) => handleDockAnchorClick(e, tab.anchorId)}
              className="relative flex min-h-[40px] items-center px-3 font-mono text-[10px] font-bold tracking-wider"
            >
              {tab.active && (
                <motion.span
                  layoutId="mobile-dock-active"
                  className={`absolute inset-0 rounded-full ${isDark ? 'bg-white/15' : 'bg-black/8'}`}
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                />
              )}
              <span
                className={`relative z-10 ${
                  tab.active ? 'text-[#ef0035]' : isDark ? 'text-white' : 'text-[#09090b]'
                }`}
              >
                {tab.label}
              </span>
            </a>
          ))}
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className="flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-full bg-[#ef0035] px-4 font-mono text-[10px] font-bold tracking-wider text-white transition active:scale-95"
          >
            MENU +
          </button>
        </div>
      </nav>

      {/* Editorial Navigation + Swipe-to-Dismiss Mobile Sheet + Theme Switcher */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className={`fixed inset-0 z-[90] overflow-x-hidden overflow-y-auto ${
              isDark ? 'bg-[#09090b] text-white' : 'bg-white text-[#09090b]'
            }`}
          >
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_75%_25%,rgba(239,0,53,0.22),transparent_58%)]" />
            <div className="relative z-10 mx-auto flex min-h-full w-full min-w-0 max-w-6xl flex-col justify-between overflow-x-clip px-4 py-4 sm:px-8 sm:py-10">
              <div className="w-full min-w-0">
                <motion.div
                  drag="y"
                  dragConstraints={{ top: 0, bottom: 0 }}
                  dragElastic={{ top: 0, bottom: 0.45 }}
                  onDragEnd={(_, info) => {
                    if (info.offset.y > 75 || info.velocity.y > 420) {
                      setDrawerOpen(false);
                    }
                  }}
                  className="touch-pan-x pb-2"
                >
                  <div className={`mx-auto mb-3 h-1 w-10 rounded-full sm:hidden ${isDark ? 'bg-white/25' : 'bg-black/20'}`} />
                  <div className={`flex items-center justify-between border-b pb-5 ${isDark ? 'border-white/15' : 'border-black/15'}`}>
                    <OctaveLogo tone={isDark ? 'light' : 'dark'} size="md" showTagline={true} />
                    <button
                      type="button"
                      onClick={() => setDrawerOpen(false)}
                      className={`min-h-[42px] cursor-pointer rounded-full border px-5 font-mono text-[11px] font-bold tracking-widest transition hover:border-[#ef0035] hover:bg-[#ef0035] hover:text-white ${
                        isDark ? 'border-white/35 text-white' : 'border-black/35 text-[#09090b]'
                      }`}
                    >
                      CLOSE ×
                    </button>
                  </div>
                </motion.div>

                {/* Edition Theme Control Row inside Drawer */}
                <div className={`mt-4 flex flex-wrap items-center justify-between gap-3 border-b pb-4 ${isDark ? 'border-white/15' : 'border-black/15'}`}>
                  <span className={`font-mono text-[10px] font-bold tracking-[0.2em] ${isDark ? 'text-white/60' : 'text-black/60'}`}>
                    EDITION THEME
                  </span>
                  <div
                    className={`inline-flex rounded-full border p-1 ${
                      isDark ? 'border-white/20 bg-white/5' : 'border-black/15 bg-black/5'
                    }`}
                  >
                    {(['light', 'dark'] as const).map((opt) => {
                      const active = theme === opt;
                      return (
                        <button
                          key={opt}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setTheme(opt)}
                          className={`inline-flex min-h-[32px] cursor-pointer items-center gap-1.5 rounded-full px-3.5 font-mono text-[10px] font-bold tracking-widest uppercase transition ${
                            active
                              ? 'bg-[#ef0035] text-white shadow-sm'
                              : isDark
                                ? 'text-white/75 hover:text-white'
                                : 'text-black/75 hover:text-black'
                          }`}
                        >
                          {opt === 'light' ? <SunIcon /> : <MoonIcon />}
                          <span>{opt}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Live Search Input */}
                <div className="mt-4">
                  <input
                    type="search"
                    autoFocus
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search OCTAVE stories, artists, reviews, studio films, issues..."
                    className={`min-h-[50px] w-full rounded-none border-b-2 bg-transparent px-1 py-3 font-display-octave text-xl focus:border-[#ef0035] focus:outline-none sm:text-2xl ${
                      isDark
                        ? 'border-white/25 text-white placeholder-white/40'
                        : 'border-black/25 text-[#09090b] placeholder-black/40'
                    }`}
                  />
                </div>

                {/* Main Split: Editorial Menu vs Search Results */}
                <div className="mt-8 grid w-full min-w-0 grid-cols-1 gap-10 lg:grid-cols-12">
                  <div className="min-w-0 lg:col-span-6">
                    <div className="font-mono text-[10px] font-bold tracking-[0.22em] text-[#ef0035]">
                      SECTIONS // EDITORIAL INDEX
                    </div>
                    <div
                      className={`mt-3 divide-y border-y ${
                        isDark ? 'divide-white/10 border-white/15' : 'divide-black/10 border-black/15'
                      }`}
                    >
                      {MOBILE_EDITORIAL_NAV.map((item, i) => (
                        <motion.a
                          key={item.href}
                          href={item.href}
                          initial={{ opacity: 0, x: -12 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: Math.min(0.24, i * 0.025), ease: [0.16, 1, 0.3, 1] }}
                          onClick={() => setDrawerOpen(false)}
                          className="group flex min-h-[52px] items-center justify-between py-2.5"
                        >
                          <div className="flex items-baseline gap-4">
                            <span className={`font-mono text-xs group-hover:text-[#ef0035] ${isDark ? 'text-white/45' : 'text-black/45'}`}>
                              {item.num}
                            </span>
                            <span
                              className={`font-display-octave text-3xl tracking-tight group-hover:translate-x-1.5 group-hover:text-[#ef0035] sm:text-4xl ${
                                isDark ? 'text-white' : 'text-[#09090b]'
                              }`}
                            >
                              {item.label}
                            </span>
                          </div>
                          <span className={`font-mono text-xs ${isDark ? 'text-white/45 group-hover:text-white' : 'text-black/45 group-hover:text-black'}`}>→</span>
                        </motion.a>
                      ))}
                    </div>

                    <div className="mt-5 flex flex-wrap gap-2.5">
                      {[
                        { label: 'DISCOVER HUB', href: '/discover' },
                        { label: `SAVED CRATE (${crateCount})`, href: '/crate' },
                        { label: 'TOP 10 CHARTS', href: '/top-10' },
                        { label: 'STUDIO FILMS', href: '/videos' },
                        { label: 'CONTACT & PITCH', href: '/contact' },
                      ].map((u) => (
                        <a
                          key={u.href}
                          href={u.href}
                          onClick={() => setDrawerOpen(false)}
                          className={`min-h-[38px] inline-flex items-center rounded-full border px-4 py-1.5 font-mono text-[10px] font-bold tracking-wider transition hover:border-[#ef0035] hover:bg-[#ef0035] hover:text-white ${
                            isDark ? 'border-white/25 text-white' : 'border-black/20 text-[#09090b]'
                          }`}
                        >
                          {u.label}
                        </a>
                      ))}
                    </div>
                  </div>

                  {/* Live Search Hits */}
                  <div className="min-w-0 lg:col-span-6">
                    <div className={`font-mono text-[10px] font-bold tracking-[0.22em] ${isDark ? 'text-white/60' : 'text-black/60'}`}>
                      {query ? `MATCHES (${filtered.length})` : 'FEATURED ARCHIVE ENTRIES'}
                    </div>
                    <div className="mt-3 space-y-2">
                      {filtered.map((item) => (
                        <a
                          key={item.href + item.title}
                          href={item.href}
                          onClick={() => setDrawerOpen(false)}
                          className={`flex w-full min-w-0 items-center justify-between gap-3 border px-3.5 py-3 transition hover:border-[#ef0035] sm:px-4 ${
                            isDark ? 'border-white/15 bg-[#141418] text-white' : 'border-black/15 bg-[#f4f4f6] text-[#09090b]'
                          }`}
                        >
                          <div className="min-w-0 flex-1">
                            <span className="font-mono text-[9px] font-bold tracking-[0.16em] text-[#ef0035]">
                              {item.category}
                            </span>
                            <div className={`mt-0.5 line-clamp-2 break-words text-sm leading-snug font-bold ${isDark ? 'text-white' : 'text-[#09090b]'}`}>
                              {item.title}
                            </div>
                            <div className={`mt-0.5 truncate font-mono text-[11px] ${isDark ? 'text-white/60' : 'text-black/60'}`}>
                              {item.subtitle}
                            </div>
                          </div>
                          <span className="shrink-0 font-mono text-xs text-[#ef0035]">→</span>
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className={`mt-10 flex flex-wrap items-center justify-between gap-4 border-t pt-5 font-mono text-[10px] ${isDark ? 'border-white/15 text-white/55' : 'border-black/15 text-black/55'}`}>
                <span>{SITE_CONFIG.brandName} · {SITE_CONFIG.positioning}</span>
                <span>{SITE_CONFIG.email}</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
