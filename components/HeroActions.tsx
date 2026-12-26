'use client';

import { ArrowRight, PencilRuler } from 'lucide-react';
import { useShopDeck } from './ShopDeckProvider';

export function HeroActions() {
  const { openCustomBuildModal } = useShopDeck();

  return (
    <div className="flex flex-wrap items-center gap-2.5 sm:gap-4">
      <a
        href="#themes"
        className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-4 py-2.5 sm:px-6 sm:py-3 rounded-full bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container shadow-[0_6px_18px_-4px_rgba(234,88,12,0.4)] dark:shadow-none font-label text-[13px] sm:text-label-lg whitespace-nowrap shrink-0 transition-opacity duration-150 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary"
      >
        <span>Browse Themes</span>
        <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" aria-hidden="true" />
      </a>
      <button
        type="button"
        onClick={() => openCustomBuildModal()}
        className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-4 py-2.5 sm:px-6 sm:py-3 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface ring-1 ring-slate-200/80 dark:ring-0 dark:border dark:border-dark-outline-variant font-label text-[13px] sm:text-label-lg whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-light-surface-container-highest dark:hover:bg-dark-surface-container-highest dark:hover:border-dark-outline cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary"
      >
        <PencilRuler
          className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-light-primary dark:text-dark-primary shrink-0"
          aria-hidden="true"
        />
        <span>Request Custom Build</span>
      </button>
    </div>
  );
}
