'use client';

import { Sparkles } from 'lucide-react';
import { useShopDeck } from './ShopDeckProvider';

export function HowItWorksCustomCta() {
  const { openCustomBuildModal } = useShopDeck();

  return (
    <button
      type="button"
      onClick={() => openCustomBuildModal()}
      className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-full bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container font-label text-label-lg whitespace-nowrap transition-opacity duration-150 hover:opacity-90 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary"
    >
      <Sparkles className="w-4 h-4 shrink-0" aria-hidden="true" />
      <span>Request Custom Build</span>
    </button>
  );
}
