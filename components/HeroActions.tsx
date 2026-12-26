'use client';

import { ArrowRight, PencilRuler } from 'lucide-react';
import { useShopDeck } from './ShopDeckProvider';

export function HeroActions() {
  const { openCustomBuildModal } = useShopDeck();

  return (
    <div className="flex flex-wrap items-center gap-gutter-md">
      <a
        href="#themes"
        className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-full bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container font-label text-label-lg whitespace-nowrap shrink-0 transition-opacity duration-150 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary"
      >
        <span>Browse Themes</span>
        <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
      </a>
      <button
        type="button"
        onClick={() => openCustomBuildModal()}
        className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-light-surface-container-highest dark:hover:bg-dark-surface-container-highest cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary"
      >
        <PencilRuler
          className="w-4 h-4 text-light-primary dark:text-dark-primary shrink-0"
          aria-hidden="true"
        />
        <span>Request Custom Build</span>
      </button>
    </div>
  );
}
