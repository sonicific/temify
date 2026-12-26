'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Layers, Sparkles, Sun, Moon } from 'lucide-react';
import { useShopDeck } from './ShopDeckProvider';

export function SiteHeader() {
  const pathname = usePathname();
  const { isDark, toggleTheme, openCustomBuildModal } = useShopDeck();

  const isBrowseActive = pathname === '/' || pathname.startsWith('/themes/');
  const isHowActive = pathname === '/how-it-works';

  return (
    <header className="sticky top-0 z-30 bg-light-surface/95 dark:bg-dark-surface/95 backdrop-blur-sm border-b border-light-outline-variant dark:border-dark-outline-variant">
      <div className="max-w-7xl mx-auto px-page-margin h-16 flex items-center justify-between gap-gutter-lg">
        <Link
          href="/"
          className="inline-flex items-center gap-gutter-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary rounded-sm whitespace-nowrap shrink-0"
        >
          <Layers
            className="w-7 h-7 text-light-primary-container dark:text-dark-primary-container shrink-0"
            strokeWidth={2.2}
            aria-hidden="true"
          />
          <span className="font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface">
            ShopDeck
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-gutter-xl" aria-label="Primary Navigation">
          <Link
            href="/"
            className={`font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-150 ${
              isBrowseActive
                ? 'text-light-primary dark:text-dark-primary'
                : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface'
            }`}
          >
            Browse Themes
          </Link>
          <Link
            href="/how-it-works"
            className={`font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-150 ${
              isHowActive
                ? 'text-light-primary dark:text-dark-primary'
                : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface'
            }`}
          >
            How It Works
          </Link>
        </nav>

        <div className="flex items-center gap-gutter-sm shrink-0">
          <button
            type="button"
            onClick={() => openCustomBuildModal()}
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-2 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-light-surface-container-highest dark:hover:bg-dark-surface-container-highest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary cursor-pointer"
          >
            <Sparkles
              className="w-4 h-4 text-light-primary dark:text-dark-primary shrink-0"
              aria-hidden="true"
            />
            <span>Request Build</span>
          </button>

          <button
            id="theme-toggle"
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant shrink-0 transition-colors duration-150 hover:bg-light-surface-container-highest dark:hover:bg-dark-surface-container-highest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary cursor-pointer"
          >
            {isDark ? (
              <Sun className="w-4 h-4 text-dark-primary" aria-hidden="true" />
            ) : (
              <Moon className="w-4 h-4 text-light-primary" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
