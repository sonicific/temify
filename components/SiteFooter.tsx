import Link from 'next/link';

export function SiteFooter() {
  return (
    <footer className="border-t border-slate-200/70 dark:border-dark-outline-variant bg-white dark:bg-dark-surface-container-lowest">
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 py-5 sm:py-6 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4">
        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-gutter-md">
          <span className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            ShopDeck · Shopify Themes &amp; Prebuilt Stores
          </span>
          <span className="hidden sm:inline text-light-outline-variant dark:text-dark-outline-variant" aria-hidden="true">
            |
          </span>
          <nav className="flex items-center gap-gutter-md text-body-md" aria-label="Footer navigation">
            <Link
              href="/how-it-works"
              className="text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors"
            >
              How It Works
            </Link>
            <Link
              href="/sitemap.xml"
              className="text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors"
            >
              Sitemap
            </Link>
            <Link
              href="/llms.txt"
              className="text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors"
            >
              llms.txt
            </Link>
          </nav>
        </div>
        <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
          OS 2.0 Compatible · 24h Partner Transfer
        </span>
      </div>
    </footer>
  );
}
