'use client';

import { Sparkles } from 'lucide-react';
import { useShopDeck } from './ShopDeckProvider';

export function CustomBuildBanner() {
  const { openCustomBuildModal } = useShopDeck();

  return (
    <section
      id="custom-build"
      className="max-w-7xl mx-auto px-page-margin pb-section pt-gutter-md scroll-mt-20"
    >
      <div className="rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-gutter-xl flex flex-col md:flex-row md:items-center justify-between gap-gutter-lg">
        <div className="flex flex-col gap-gutter-xs">
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-md text-light-on-surface dark:text-dark-on-surface">
            Want a store built for your niche?
          </h2>
          <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
            Custom Shopify builds from $219 · Delivered in 3–7 business days
          </p>
        </div>
        <button
          type="button"
          onClick={() => openCustomBuildModal()}
          className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-full bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container font-label text-label-lg shrink-0 whitespace-nowrap transition-opacity duration-150 hover:opacity-90 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary"
        >
          <Sparkles className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Request a Custom Store</span>
        </button>
      </div>
    </section>
  );
}
