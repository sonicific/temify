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
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
      {/* Left Column: Visual Preview & Highlights */}
      <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
        <div className="rounded-xl bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant p-gutter-md flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between gap-gutter-md px-gutter-xs">
            <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
              {theme.demoDomain}
            </span>
            <div
              role="group"
              aria-label="Preview device"
              className="inline-flex items-center p-1 rounded-full bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant shrink-0"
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
            } rounded-lg overflow-hidden border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest mx-auto transition-all duration-200`}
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
                className="rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-gutter-md flex flex-col gap-gutter-xs"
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
      <aside className="lg:col-span-5 rounded-xl bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant p-gutter-xl flex flex-col gap-gutter-lg lg:sticky lg:top-24">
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

        <div className="flex items-center justify-between py-gutter-md border-y border-light-outline-variant dark:border-dark-outline-variant">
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
            className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-full bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container font-label text-label-lg whitespace-nowrap transition-opacity duration-150 hover:opacity-90 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary"
          >
            <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Buy &amp; Transfer Store — {theme.priceLabel}</span>
          </button>
          <button
            type="button"
            onClick={() => openLiveDemoModal(theme)}
            className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant font-label text-label-lg whitespace-nowrap transition-colors duration-150 hover:bg-light-surface-container-highest dark:hover:bg-dark-surface-container-highest cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary"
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
                <CheckCircle2 className="w-4 h-4 text-success shrink-0" aria-hidden="true" />
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </div>
      </aside>
    </div>
  );
}
