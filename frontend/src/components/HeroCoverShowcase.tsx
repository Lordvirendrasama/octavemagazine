import React, { useRef, useState } from 'react';
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useScroll,
  useTransform,
} from 'motion/react';
import type { UnifiedArticle } from '../lib/editorialData';
import { useOctaveTheme } from '../lib/themeStore';

export default function HeroCoverShowcase({ items }: { items: UnifiedArticle[] }) {
  const [theme] = useOctaveTheme();
  const [idx, setIdx] = useState(0);
  const sectionRef = useRef<HTMLElement | null>(null);
  const slides = items.slice(0, 4);
  const active = slides[idx] || slides[0];

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0px', '64px']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.1, 1.22]);
  const coverY = useTransform(scrollYProgress, [0, 1], ['0px', '-30px']);
  const spineY = useTransform(scrollYProgress, [0, 1], ['0px', '24px']);

  if (!active) return null;

  const isLight = theme === 'light';

  const stepSlide = (delta: number) => {
    setIdx((prev) => (prev + delta + slides.length) % slides.length);
  };

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="cover"
        ref={sectionRef}
        className={`relative overflow-hidden border-b theme-border transition-colors duration-500 ${
          isLight ? 'bg-white text-[#09090b]' : 'bg-[#09090b] text-white'
        }`}
        style={{ backgroundColor: isLight ? '#ffffff' : active.atmosphereBg || '#09090b' }}
      >
        {/* Multi-Plane Ambient Full-Color Backdrop */}
        <motion.div
          style={{ y: bgY, scale: bgScale }}
          className={`pointer-events-none absolute inset-0 will-change-transform ${
            isLight ? 'opacity-10' : 'opacity-25'
          }`}
        >
          <img
            src={active.heroImage}
            alt=""
            className="h-full w-full object-cover blur-3xl"
          />
        </motion.div>
        <div
          className={`pointer-events-none absolute inset-0 ${
            isLight
              ? 'bg-gradient-to-t from-white via-white/75 to-white/85'
              : 'bg-gradient-to-t from-black via-black/45 to-black/65'
          }`}
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 pt-8 pb-12 sm:px-6 sm:pt-10 sm:pb-16 lg:px-8">
          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left Typographic Magazine Cover Masthead Copy */}
            <div className="order-2 min-w-0 lg:order-1 lg:col-span-7">
              <AnimatePresence initial={false} mode="wait">
                <motion.div
                  key={active.slug}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="flex flex-wrap items-center gap-2.5 font-mono text-[10px] font-bold tracking-[0.2em]">
                    <span className="bg-[#ef0035] px-2.5 py-1 text-white">
                      {active.category}
                    </span>
                    <span
                      className={`border px-2.5 py-1 ${
                        isLight
                          ? 'border-black/25 bg-white/80 text-black/85'
                          : 'border-white/30 text-white/90'
                      }`}
                    >
                      ISSUE 0{active.issueNumber || 2}
                    </span>
                    {active.isDemo && (
                      <span
                        className={`border px-2 py-1 ${
                          isLight ? 'border-black/15 text-black/60' : 'border-white/20 text-white/60'
                        }`}
                      >
                        SPECIMEN EDITION
                      </span>
                    )}
                  </div>

                  <h1
                    className={`font-display-octave mt-5 text-[clamp(1.75rem,3.9vw,3.6rem)] leading-[0.95] ${
                      isLight ? 'text-[#09090b]' : 'text-white'
                    }`}
                  >
                    {active.title}
                  </h1>

                  <p
                    className={`mt-4 max-w-xl font-editorial text-lg leading-snug sm:text-2xl ${
                      isLight ? 'text-zinc-700' : 'text-white/85'
                    }`}
                  >
                    {active.subheading}
                  </p>

                  <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                    <a
                      href={active.href}
                      className={`flex min-h-[48px] items-center justify-center bg-[#ef0035] px-7 font-mono text-xs font-bold tracking-[0.16em] text-white transition ${
                        isLight ? 'hover:bg-black hover:text-white' : 'hover:bg-white hover:text-black'
                      }`}
                    >
                      READ COVER STORY →
                    </a>
                    <a
                      href="/discover"
                      className={`flex min-h-[48px] items-center justify-center border px-7 font-mono text-xs font-bold tracking-[0.16em] backdrop-blur-sm transition ${
                        isLight
                          ? 'border-black/30 bg-white text-black hover:border-black hover:bg-black hover:text-white'
                          : 'border-white/35 bg-black/35 text-white hover:border-white hover:bg-white hover:text-black'
                      }`}
                    >
                      EXPLORE DISCOVER
                    </a>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Cover Deck Controls with Spring Indicator */}
              <div
                className={`mt-8 grid grid-cols-2 gap-2 border-t pt-4 sm:grid-cols-4 ${
                  isLight ? 'border-black/15' : 'border-white/15'
                }`}
              >
                {slides.map((slide, sIdx) => {
                  const isActive = sIdx === idx;
                  return (
                    <button
                      key={slide.slug}
                      type="button"
                      onClick={() => setIdx(sIdx)}
                      className={`relative cursor-pointer border-l-2 py-1 pl-3 text-left transition ${
                        isActive
                          ? isLight
                            ? 'border-transparent text-black'
                            : 'border-transparent text-white'
                          : isLight
                            ? 'border-black/15 text-black/55 hover:border-black/45 hover:text-black'
                            : 'border-white/15 text-white/55 hover:border-white/45 hover:text-white/85'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="hero-deck-rail"
                          className="absolute top-0 bottom-0 -left-[2px] w-[2px] bg-[#ef0035]"
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        />
                      )}
                      <div className="font-mono text-[9px] font-bold tracking-widest text-[#ef0035]">
                        0{sIdx + 1} · {slide.category}
                      </div>
                      <div className="mt-0.5 truncate font-sans text-xs font-semibold">{slide.title}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Full-Bleed Parallax + Touch-Swipeable Cover Frame */}
            <motion.div style={{ y: coverY }} className="order-1 min-w-0 lg:order-2 lg:col-span-5 will-change-transform">
              <div className="relative flex items-end gap-3">
                {/* Counter-gliding Vertical Magazine Index Spine */}
                <motion.div
                  style={{ y: spineY }}
                  className={`vertical-label hidden shrink-0 font-mono text-[10px] font-bold tracking-[0.26em] sm:block will-change-transform ${
                    isLight ? 'text-black/45' : 'text-white/55'
                  }`}
                >
                  OCTAVE // COVER SERIES · 0{idx + 1}
                </motion.div>

                <motion.div
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.18}
                  onDragEnd={(_, info) => {
                    if (info.offset.x < -45 || info.velocity.x < -300) {
                      stepSlide(1);
                    } else if (info.offset.x > 45 || info.velocity.x > 300) {
                      stepSlide(-1);
                    }
                  }}
                  className="w-full touch-pan-y cursor-grab active:cursor-grabbing"
                >
                  <a
                    href={active.href}
                    data-morph-card
                    className={`group relative block w-full overflow-hidden border bg-black shadow-2xl ${
                      isLight ? 'border-black/20' : 'border-white/25'
                    }`}
                  >
                    <AnimatePresence initial={false} mode="wait">
                      <motion.img
                        key={active.heroImage}
                        src={active.heroImage}
                        alt={active.title}
                        initial={{ opacity: 0.55, scale: 1.04 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0.55 }}
                        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                        draggable={false}
                        className="aspect-[3/4] max-h-[540px] w-full object-cover transition duration-700 group-hover:scale-[1.03]"
                      />
                    </AnimatePresence>
                    <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between p-3 sm:hidden">
                      <span className="bg-black/75 px-2 py-0.5 font-mono text-[9px] font-bold tracking-widest text-white backdrop-blur-sm">
                        SWIPE ⇄ 0{idx + 1}/0{slides.length}
                      </span>
                    </div>
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent p-4">
                      <div className="flex items-center justify-between font-mono text-[10px] text-white/90">
                        <span>BY {active.author.toUpperCase()}</span>
                        <span>{active.readTime}</span>
                      </div>
                    </div>
                  </a>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
