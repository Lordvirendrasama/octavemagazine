import React from 'react';
import { MotionConfig, motion } from 'motion/react';
import type { UnifiedArticle } from '../lib/editorialData';

export function CategoryPill({
  label,
  red = false,
}: {
  label: string;
  red?: boolean;
}) {
  return (
    <span
      className={`inline-block px-2.5 py-0.5 font-mono text-[9px] font-bold tracking-[0.18em] uppercase ${
        red ? 'bg-[#ef0035] text-white' : 'border theme-card'
      }`}
    >
      {label}
    </span>
  );
}

export function PullQuoteBlock({ quote }: { quote: string }) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.blockquote
        initial={{ opacity: 0, x: -14 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className="my-8 border-l-4 border-[#ef0035] bg-[var(--bg-subtle)] px-5 py-5 sm:px-7"
      >
        <p className="font-editorial text-2xl italic leading-snug text-[var(--fg-primary)] sm:text-3xl">
          &ldquo;{quote}&rdquo;
        </p>
      </motion.blockquote>
    </MotionConfig>
  );
}

export function RelatedStoriesStrip({ items }: { items: UnifiedArticle[] }) {
  if (!items.length) return null;
  return (
    <section className="border-t theme-border theme-subtle px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-end justify-between border-b theme-border pb-4">
          <div>
            <div className="font-mono text-[10px] font-bold tracking-[0.2em] text-[#ef0035]">CONTINUE READING</div>
            <h2 className="font-display-octave mt-1 text-3xl sm:text-4xl">RELATED DISPATCHES</h2>
          </div>
          <a href="/discover" className="font-mono text-xs font-bold hover:text-[#ef0035]">
            DISCOVER ALL →
          </a>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
          {items.slice(0, 3).map((item) => (
            <a
              key={item.slug}
              href={item.href}
              data-morph-card
              className="group flex flex-col justify-between border theme-card p-4 transition hover:border-[var(--border-strong)]"
            >
              <div>
                <div className="overflow-hidden bg-black/15">
                  <img
                    src={item.heroImage}
                    alt={item.title}
                    className="aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                    loading="lazy"
                  />
                </div>
                <div className="mt-3 flex items-center justify-between gap-2">
                  <CategoryPill label={item.category} red={item.featured} />
                  <span className="font-mono text-[10px] theme-muted">{item.readTime}</span>
                </div>
                <h3 className="font-display-octave mt-2.5 text-xl leading-[0.98] group-hover:text-[#ef0035]">
                  {item.title}
                </h3>
                <p className="mt-2 line-clamp-2 text-xs leading-relaxed theme-secondary">{item.subheading}</p>
              </div>
              <div className="mt-4 border-t theme-border pt-2.5 font-mono text-[10px] font-bold text-[#ef0035]">
                READ STORY →
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
