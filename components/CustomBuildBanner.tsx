'use client';

import { Sparkles } from 'lucide-react';
import { useShopDeck } from './ShopDeckProvider';

export function CustomBuildBanner() {
  const { openCustomBuildModal } = useShopDeck();

  return (
    <section
      id="custom-build"
      className="max-w-7xl mx-auto px-3.5 sm:px-6 pb-8 sm:pb-section pt-2 sm:pt-4 scroll-mt-20"
    >
      <div className="rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container-low shadow-[var(--shadow-panel)] ring-1 ring-slate-900/[0.04] dark:shadow-none dark:ring-0 dark:border dark:border-dark-outline-variant p-5 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4 sm:gap-6">
        <div className="flex flex-col gap-1">
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-md text-light-on-surface dark:text-dark-on-surface">
            Want a store built for your niche?
          </h2>
          <p className="font-body text-body-md sm:text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
            Custom Shopify builds from $219 · Delivered in 3–7 business days
          </p>
        </div>
        <button
          type="button"
          onClick={() => openCustomBuildModal()}
          className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-4 py-2.5 sm:px-6 sm:py-3 rounded-full bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container shadow-[0_6px_18px_-4px_rgba(234,88,12,0.4)] dark:shadow-none font-label text-[13px] sm:text-label-lg shrink-0 whitespace-nowrap transition-opacity duration-150 hover:opacity-90 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary"
        >
          <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" aria-hidden="true" />
          <span>Request a Custom Store</span>
        </button>
      </div>
    </section>
  );
}
