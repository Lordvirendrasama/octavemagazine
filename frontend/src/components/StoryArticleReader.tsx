import React, { useRef, useState } from 'react';
import { MotionConfig, motion, useScroll, useSpring, useTransform } from 'motion/react';
import { PullQuoteBlock, RelatedStoriesStrip } from './EditorialCards';
import NewsletterSignup from './NewsletterSignup';
import { getSpotifyEmbedUrl } from '../config/site';
import type { UnifiedArticle } from '../lib/editorialData';

const SIDEBAR_CATEGORIES = [
  { label: 'MUSIC', href: '/music' },
  { label: 'ARTISTS', href: '/artists' },
  { label: 'CULTURE', href: '/culture' },
  { label: 'REVIEWS', href: '/reviews' },
  { label: 'INTERVIEWS', href: '/interviews' },
  { label: 'PLAYLISTS', href: '/playlists' },
  { label: 'THE ISSUE', href: '/issues' },
  { label: 'TOP 10', href: '/top-10' },
  { label: 'VIDEOS', href: '/videos' },
];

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

      {/* Theme-Adaptive Longform Reading Canvas + Sticky Essentials Sidebar */}
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Main Editorial Column */}
          <article className="min-w-0 lg:col-span-8">
            <div className="editorial-essay font-serif text-lg leading-[1.82] sm:text-[1.18rem]">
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

          {/* Sticky Editorial Sidebar: Suggested Articles, Newsletter & Sections */}
          <aside className="min-w-0 lg:col-span-4">
            <div className="space-y-6 lg:sticky lg:top-24">
              {/* 01 // Suggested Articles */}
              {related.length > 0 && (
                <div className="border theme-card p-5">
                  <div className="border-b theme-border pb-3 font-mono text-[10px] font-bold tracking-[0.2em] text-[#ef0035]">
                    SUGGESTED ARTICLES
                  </div>
                  <div className="mt-2 divide-y divide-[var(--border-subtle)]">
                    {related.map((rel) => (
                      <a
                        key={rel.slug}
                        href={rel.href}
                        className="group flex items-start gap-3 py-3.5 transition"
                      >
                        <img
                          src={rel.heroImage}
                          alt={rel.title}
                          className="h-16 w-20 shrink-0 object-cover border theme-border"
                          loading="lazy"
                        />
                        <div className="min-w-0">
                          <div className="font-mono text-[9px] font-bold tracking-widest text-[#ef0035]">
                            {rel.category}
                          </div>
                          <div className="font-display-octave mt-0.5 line-clamp-2 text-base leading-tight group-hover:text-[#ef0035]">
                            {rel.title}
                          </div>
                          <div className="mt-1 font-mono text-[10px] theme-muted">{rel.readTime}</div>
                        </div>
                      </a>
                    ))}
                  </div>
                </div>
              )}

              {/* 02 // Subscribe to Newsletter */}
              <div className="border theme-card p-5">
                <div className="font-mono text-[10px] font-bold tracking-[0.2em] text-[#ef0035]">
                  STAY IN FREQUENCY
                </div>
                <h3 className="font-display-octave mt-1 text-2xl leading-none">
                  SUBSCRIBE TO OCTAVE
                </h3>
                <p className="mt-2 mb-4 text-xs leading-relaxed theme-secondary">
                  Weekly dispatches, artist portraits, album critiques, and edition drops straight to your inbox.
                </p>
                <NewsletterSignup compact={true} />
              </div>

              {/* 03 // Explore Sections */}
              <div className="border theme-card p-5">
                <div className="border-b theme-border pb-3 font-mono text-[10px] font-bold tracking-[0.2em] text-[#ef0035]">
                  EXPLORE SECTIONS
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {SIDEBAR_CATEGORIES.map((cat) => (
                    <a
                      key={cat.href}
                      href={cat.href}
                      className={`border px-3 py-1.5 font-mono text-[10px] font-bold tracking-wider transition hover:border-[#ef0035] hover:bg-[#ef0035] hover:text-white ${
                        article.category === cat.label
                          ? 'border-[#ef0035] bg-[#ef0035] text-white'
                          : 'theme-border theme-secondary'
                      }`}
                    >
                      {cat.label}
                    </a>
                  ))}
                </div>
              </div>

              {/* 04 // Spotify Embed (when attached) */}
              {article.spotifyUrl && getSpotifyEmbedUrl(article.spotifyUrl) && (
                <div className="border theme-card p-5">
                  <div className="mb-3 font-mono text-[10px] font-bold tracking-[0.2em] text-[#ef0035]">
                    LISTEN ON SPOTIFY
                  </div>
                  <div className="overflow-hidden rounded-[12px] bg-black">
                    <iframe
                      src={getSpotifyEmbedUrl(article.spotifyUrl)!}
                      width="100%"
                      height="152"
                      allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                      loading="lazy"
                      className="block w-full border-0"
                      title={`${article.title} Spotify player`}
                    />
                  </div>
                </div>
              )}
            </div>
          </aside>
        </div>
      </div>

      <RelatedStoriesStrip items={related} />
    </div>
    </MotionConfig>
  );
}
