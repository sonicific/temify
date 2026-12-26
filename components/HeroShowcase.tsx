'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { THEMES } from '@/lib/themes';
import { ThemeImage } from './ThemeImage';

const FEATURED_SLUGS = ['crochetaura', 'veloce-brew', 'lumina-skin', 'mobi-vista'];
const AUTO_ADVANCE_MS = 4200;

export function HeroShowcase() {
  const featured = FEATURED_SLUGS.map((slug) => THEMES.find((t) => t.slug === slug)).filter(
    (t): t is (typeof THEMES)[number] => Boolean(t)
  );
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused || featured.length <= 1) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % featured.length);
    }, AUTO_ADVANCE_MS);

    return () => window.clearInterval(timer);
  }, [isPaused, featured.length]);

  const active = featured[activeIndex] || THEMES[0];

  return (
    <div
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      className="relative aspect-video w-full rounded-lg overflow-hidden bg-slate-100 dark:bg-dark-surface-container-lowest shadow-[0_8px_30px_rgba(15,23,42,0.08)] dark:shadow-[0_12px_36px_rgba(0,0,0,0.45)] ring-1 ring-slate-900/5 dark:ring-white/8 flex flex-col"
    >
      {/* Subtle Browser Chrome */}
      <div className="h-8 sm:h-9 px-2.5 sm:px-3.5 bg-white/95 dark:bg-dark-surface-container border-b border-slate-200/70 dark:border-dark-outline-variant flex items-center justify-between gap-2 sm:gap-3 shrink-0">
        <div className="flex items-center gap-1 sm:gap-1.5 shrink-0" aria-hidden="true">
          <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-slate-300 dark:bg-slate-600" />
          <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-slate-300 dark:bg-slate-600" />
          <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-slate-300 dark:bg-slate-600" />
        </div>

        <span className="font-mono text-[10px] sm:text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
          {active.demoDomain}
        </span>

        <Link
          href={`/themes/${active.slug}`}
          className="inline-flex items-center gap-0.5 sm:gap-1 font-label text-[11px] text-light-primary dark:text-dark-primary hover:underline whitespace-nowrap shrink-0"
        >
          <span>Inspect</span>
          <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
        </Link>
      </div>

      {/* Storefront Visual Stage with Smooth Auto-Crossfade */}
      <div className="relative flex-1 overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={active.slug}
            initial={{ opacity: 0.25, scale: 1.02 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0.25 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0"
          >
            <ThemeImage
              src={active.imageUrl}
              alt={`${active.name} Shopify storefront showcase`}
              fallbackTitle={active.name}
              className="w-full h-full object-cover"
            />
          </motion.div>
        </AnimatePresence>

        {/* Measured scrim for crisp bottom overlay */}
        <div
          className="absolute inset-x-0 bottom-0 h-24 sm:h-28 bg-gradient-to-t from-slate-950/85 via-slate-950/40 to-transparent pointer-events-none"
          aria-hidden="true"
        />

        {/* Bottom Info & Interactive Slide Indicators */}
        <div className="absolute inset-x-2.5 bottom-2.5 sm:inset-x-3.5 sm:bottom-3.5 flex items-end justify-between gap-2 sm:gap-3">
          <div className="text-white min-w-0">
            <p className="font-headline text-sm sm:text-title-md leading-tight truncate">
              {active.name}
            </p>
            <p className="font-body text-[11px] sm:text-label-sm text-white/80 font-normal truncate">
              {active.niche} · {active.priceLabel}
            </p>
          </div>

          {/* Desktop/Tablet labeled switcher + compact mobile dots */}
          <div
            role="tablist"
            aria-label="Featured storefront previews"
            className="inline-flex items-center gap-1 p-1 rounded-full bg-slate-950/55 backdrop-blur-md ring-1 ring-white/15 shrink-0"
          >
            {featured.map((item, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={item.slug}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-label={`Preview ${item.name}`}
                  onClick={() => setActiveIndex(idx)}
                  className={`rounded-full font-label text-[11px] whitespace-nowrap transition-all duration-200 cursor-pointer flex items-center justify-center ${
                    isSelected
                      ? 'bg-white text-slate-900 px-2 sm:px-2.5 py-0.5 sm:py-1'
                      : 'text-white/80 hover:text-white px-1.5 sm:px-2 py-0.5 sm:py-1'
                  }`}
                >
                  <span className="hidden sm:inline">{item.name.split(' ')[0]}</span>
                  <span
                    className={`sm:hidden block h-1.5 rounded-full transition-all ${
                      isSelected ? 'w-4 bg-slate-900' : 'w-1.5 bg-white/75'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
