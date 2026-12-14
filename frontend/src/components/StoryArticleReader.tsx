import React, { useEffect, useRef, useState } from 'react';
import { MotionConfig, motion, useScroll, useSpring, useTransform } from 'motion/react';
import { isInCrate, toggleCrateItem } from '../lib/crateStore';
import { PullQuoteBlock, RelatedStoriesStrip } from './EditorialCards';
import type { UnifiedArticle } from '../lib/editorialData';

interface Props {
  article: UnifiedArticle;
  related?: UnifiedArticle[];
  galleryImages?: string[];
  children?: React.ReactNode;
}

export default function StoryArticleReader({
  article,
  related = [],
  galleryImages = [],
  children,
}: Props) {
  const [inCrate, setInCrate] = useState(false);
  const [copied, setCopied] = useState(false);
  const headerRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30, restDelta: 0.001 });
  const { scrollYProgress: headerProgress } = useScroll({
    target: headerRef,
    offset: ['start start', 'end start'],
  });
  const bgY = useTransform(headerProgress, [0, 1], ['0px', '42px']);
  const photoY = useTransform(headerProgress, [0, 1], ['0px', '-20px']);

  useEffect(() => {
    setInCrate(isInCrate(`story-${article.slug}`));
  }, [article.slug]);

  const shareArticle = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title: article.title, text: article.subheading, url });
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
        {/* Live 60fps GPU Reading Progress Bar */}
        <motion.div
          style={{ scaleX }}
          className="fixed top-0 right-0 left-0 z-[70] h-[3px] origin-left bg-[#ef0035]"
        />

        {/* Natural-Color Adaptive Story Header Environment with Depth Parallax */}
        <header
          ref={headerRef}
          className="relative overflow-hidden text-white"
          style={{ backgroundColor: article.atmosphereBg || '#111111' }}
        >
          <motion.div style={{ y: bgY }} className="pointer-events-none absolute inset-0 opacity-25 will-change-transform">
            <img src={article.heroImage} alt="" className="h-full w-full scale-115 object-cover blur-3xl" />
          </motion.div>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/45 to-black/60" />

          <div className="relative z-10 mx-auto max-w-6xl px-4 pt-8 pb-12 sm:px-6 sm:pt-12 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/15 pb-4 font-mono text-[10px]">
            <div className="flex flex-wrap items-center gap-2.5">
              <a href="/discover" className="font-bold text-white/80 hover:text-[#ef0035]">
                ← DISCOVER
              </a>
              <span className="bg-[#ef0035] px-2.5 py-0.5 font-bold tracking-widest text-white">
                {article.category}
              </span>
              {article.subCategory && <span className="opacity-75">{article.subCategory}</span>}
              {article.isDemo && (
                <span className="border border-white/30 px-2 py-0.5 text-white/75">
                  DEMO EDITORIAL SPECIMEN
                </span>
              )}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={shareArticle}
                className="min-h-[34px] cursor-pointer border border-white/30 px-3 font-bold tracking-wider text-white hover:border-[#ef0035] hover:bg-[#ef0035]"
              >
                {copied ? 'LINK COPIED ✓' : 'SHARE ↗'}
              </button>
              <button
                type="button"
                onClick={() =>
                  setInCrate(
                    toggleCrateItem({
                      id: `story-${article.slug}`,
                      type: 'review',
                      title: article.title,
                      subtitle: `${article.category} · ${article.author}`,
                      cover: article.heroImage,
                      href: article.href,
                    }),
                  )
                }
                className={`min-h-[34px] cursor-pointer px-3 font-bold tracking-wider transition ${
                  inCrate ? 'bg-[#ef0035] text-white' : 'bg-white text-black hover:bg-[#ef0035] hover:text-white'
                }`}
              >
                {inCrate ? 'SAVED ✓' : '+ CRATE'}
              </button>
            </div>
          </div>

          <div className="mt-8 grid items-end gap-8 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-7">
              <h1 className="font-display-octave text-[clamp(1.8rem,3.8vw,3.45rem)] leading-[0.95]">
                {article.title}
              </h1>
              <p className="mt-4 max-w-2xl font-editorial text-xl leading-snug text-white/85 sm:text-2xl">
                {article.subheading}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-white/15 pt-4 font-mono text-[11px] text-white/75">
                <span>BY <strong className="text-white">{article.author.toUpperCase()}</strong></span>
                <span>·</span>
                <span>{article.publishDate}</span>
                <span>·</span>
                <span>{article.readTime}</span>
              </div>
            </div>

            <motion.div style={{ y: photoY }} className="lg:col-span-5 will-change-transform">
              <div className="overflow-hidden border border-white/25 bg-black">
                <img
                  src={article.heroImage}
                  alt={article.title}
                  className="morph-target-hero aspect-[4/3] w-full object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </header>

      {/* Theme-Adaptive Longform Reading Canvas */}
      <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="editorial-essay space-y-6 font-serif text-lg leading-[1.82] sm:text-[1.2rem]">
          {children}
        </div>

        {article.pullQuote && <PullQuoteBlock quote={article.pullQuote} />}

        {article.artistSlug && (
          <div className="my-8 flex flex-wrap items-center justify-between gap-4 border theme-card-elevated p-5">
            <div>
              <div className="font-mono text-[10px] font-bold tracking-widest text-[#ef0035]">FEATURED ARTIST DOSSIER</div>
              <div className="font-display-octave mt-1 text-2xl">EXPLORE ARTIST PROFILE</div>
            </div>
            <a
              href={`/artists/${article.artistSlug}`}
              className="theme-btn-contrast min-h-[42px] inline-flex items-center px-5 font-mono text-xs font-bold tracking-wider transition"
            >
              VIEW PROFILE →
            </a>
          </div>
        )}

        {galleryImages.length > 0 && (
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {galleryImages.map((img, i) => (
              <motion.div
                key={img + i}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="overflow-hidden border theme-border bg-black/10"
              >
                <img src={img} alt={`${article.title} plate ${i + 1}`} className="aspect-[4/3] w-full object-cover" loading="lazy" />
              </motion.div>
            ))}
          </div>
        )}
      </article>

      <RelatedStoriesStrip items={related} />
    </div>
    </MotionConfig>
  );
}
