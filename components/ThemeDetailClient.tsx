'use client';

import { useState } from 'react';
import {
  Laptop,
  Smartphone,
  ShoppingCart,
  Package,
  Gauge,
  ShoppingBag,
  Eye,
  CheckCircle2,
} from 'lucide-react';
import type { ThemeItem } from '@/lib/themes';
import { useShopDeck } from './ShopDeckProvider';
import { ThemeImage } from './ThemeImage';
import { ThemeBadge } from './ThemeBadge';

const HIGHLIGHT_ICONS = {
  cart: ShoppingCart,
  products: Package,
  speed: Gauge,
} as const;

export function ThemeDetailClient({ theme }: { theme: ThemeItem }) {
  const { openReserveModal, openLiveDemoModal } = useShopDeck();
  const [device, setDevice] = useState<'desktop' | 'mobile'>('desktop');

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 items-start">
      {/* Left Column: Visual Preview & Highlights */}
      <div className="lg:col-span-7 flex flex-col gap-4 sm:gap-6">
        <div className="rounded-xl bg-light-surface-container dark:bg-dark-surface-container shadow-[var(--shadow-panel)] ring-1 ring-slate-900/[0.04] dark:shadow-none dark:ring-0 dark:border dark:border-dark-outline-variant p-3 sm:p-4 flex flex-col gap-3 sm:gap-4">
          <div className="flex items-center justify-between gap-gutter-md px-gutter-xs">
            <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
              {theme.demoDomain}
            </span>
            <div
              role="group"
              aria-label="Preview device"
              className="inline-flex items-center p-1 rounded-full bg-slate-100 dark:bg-dark-surface-container-low dark:border dark:border-dark-outline-variant shrink-0"
            >
              <button
                id="preview-desktop-btn"
                type="button"
                onClick={() => setDevice('desktop')}
                aria-pressed={device === 'desktop'}
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-label text-label-sm whitespace-nowrap transition-colors duration-150 cursor-pointer ${
                  device === 'desktop'
                    ? 'bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container'
                    : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface'
                }`}
              >
                <Laptop className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Desktop</span>
              </button>
              <button
                id="preview-mobile-btn"
                type="button"
                onClick={() => setDevice('mobile')}
                aria-pressed={device === 'mobile'}
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-label text-label-sm whitespace-nowrap transition-colors duration-150 cursor-pointer ${
                  device === 'mobile'
                    ? 'bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container'
                    : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface'
                }`}
              >
                <Smartphone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Mobile</span>
              </button>
            </div>
          </div>

          <div
            id="preview-frame"
            className={`${
              device === 'mobile' ? 'aspect-[9/16] w-72 max-w-full' : 'aspect-video w-full'
            } rounded-lg overflow-hidden ring-1 ring-slate-900/[0.06] dark:ring-0 dark:border dark:border-dark-outline-variant bg-slate-100 dark:bg-dark-surface-container-lowest mx-auto transition-all duration-200`}
          >
            <ThemeImage
              src={theme.imageUrl}
              alt={`${theme.name} Shopify storefront full preview`}
              fallbackTitle={theme.name}
            />
          </div>
        </div>

        {/* Key Storefront Highlights */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md">
          {theme.highlights.map((item) => {
            const Icon = HIGHLIGHT_ICONS[item.icon];
            return (
              <article
                key={item.title}
                className="rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-low shadow-[var(--shadow-card)] ring-1 ring-slate-900/[0.04] dark:shadow-none dark:ring-0 dark:border dark:border-dark-outline-variant p-gutter-md flex flex-col gap-gutter-xs"
              >
                <Icon
                  className="w-5 h-5 text-light-primary dark:text-dark-primary"
                  aria-hidden="true"
                />
                <h3 className="font-headline text-title-md text-light-on-surface dark:text-dark-on-surface">
                  {item.title}
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {item.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>

      {/* Right Column: Purchase & Specs Card */}
      <aside className="lg:col-span-5 rounded-xl bg-light-surface-container dark:bg-dark-surface-container shadow-[var(--shadow-panel)] ring-1 ring-slate-900/[0.04] dark:shadow-none dark:ring-0 dark:border dark:border-dark-outline-variant p-5 sm:p-8 flex flex-col gap-5 sm:gap-6 lg:sticky lg:top-24">
        <div className="flex flex-col gap-gutter-sm">
          <div className="flex items-center justify-between gap-gutter-sm">
            <span className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {theme.niche}
            </span>
            <ThemeBadge label={theme.badgeLabel} variant={theme.badgeVariant} />
          </div>
          <h1 className="font-display text-headline-lg-mobile lg:text-headline-lg text-light-on-surface dark:text-dark-on-surface">
            {theme.name}
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
            {theme.fullDescription}
          </p>
        </div>

        <div className="flex items-center justify-between py-gutter-md border-y border-slate-100 dark:border-dark-outline-variant/80">
          <div className="flex flex-col">
            <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              One-Time Transfer
            </span>
            <span className="font-headline text-headline-lg text-light-primary dark:text-dark-primary tabular-nums">
              {theme.priceLabel}
            </span>
          </div>
          <div className="flex flex-col items-end">
            <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Delivery
            </span>
            <span className="font-mono text-mono-sm text-light-on-surface dark:text-dark-on-surface tabular-nums">
              {theme.deliveryLabel}
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-gutter-sm">
          <button
            type="button"
            onClick={() => openReserveModal(theme)}
            className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-full bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container shadow-[0_6px_18px_-4px_rgba(234,88,12,0.4)] dark:shadow-none font-label text-label-lg whitespace-nowrap transition-opacity duration-150 hover:opacity-90 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary"
          >
            <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Buy &amp; Transfer Store — {theme.priceLabel}</span>
          </button>
          <button
            type="button"
            onClick={() => openLiveDemoModal(theme)}
            className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface dark:border dark:border-dark-outline-variant font-label text-label-lg whitespace-nowrap transition-colors duration-150 hover:bg-light-surface-container-highest dark:hover:bg-dark-surface-container-highest dark:hover:border-dark-outline cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary"
          >
            <Eye className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Open Live Demo</span>
          </button>
        </div>

        <div className="flex flex-col gap-gutter-sm pt-gutter-sm">
          <h2 className="font-headline text-title-md text-light-on-surface dark:text-dark-on-surface">
            What&apos;s Included
          </h2>
          <ul className="flex flex-col gap-gutter-sm">
            {theme.included.map((line) => (
              <li
                key={line}
                className="flex items-center gap-gutter-sm font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant"
              >
                <CheckCircle2 className="w-4 h-4 text-emerald-500 dark:text-emerald-400 shrink-0" aria-hidden="true" />
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </div>
      </aside>
    </div>
  );
}
