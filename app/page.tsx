import type { Metadata } from 'next';
import { BadgeCheck, Zap, Star, Palette, Rocket } from 'lucide-react';
import { HERO_SHOWCASE_IMAGE, THEMES } from '@/lib/themes';
import { getSiteUrl, SITE_DESCRIPTION } from '@/lib/seo';
import { ThemeImage } from '@/components/ThemeImage';
import { HeroActions } from '@/components/HeroActions';
import { MarketplaceCatalog } from '@/components/MarketplaceCatalog';
import { CustomBuildBanner } from '@/components/CustomBuildBanner';

export const metadata: Metadata = {
  title: 'ShopDeck — Launch-Ready Shopify Themes & Prebuilt Stores',
  description: SITE_DESCRIPTION,
  alternates: {
    canonical: '/',
  },
};

export default function HomePage() {
  const siteUrl = getSiteUrl();

  const itemListJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'ShopDeck Prebuilt Shopify OS 2.0 Themes',
    description: SITE_DESCRIPTION,
    numberOfItems: THEMES.length,
    itemListElement: THEMES.map((theme, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      url: `${siteUrl}/themes/${theme.slug}`,
      item: {
        '@type': 'Product',
        name: `${theme.name} — Shopify OS 2.0 Theme`,
        description: theme.shortDescription,
        image: theme.imageUrl,
        category: theme.niche,
        brand: { '@type': 'Brand', name: 'ShopDeck' },
        offers: {
          '@type': 'Offer',
          price: theme.price,
          priceCurrency: 'USD',
          availability: 'https://schema.org/InStock',
          url: `${siteUrl}/themes/${theme.slug}`,
        },
        aggregateRating: {
          '@type': 'AggregateRating',
          ratingValue: theme.ratingValue,
          reviewCount: theme.reviewCount,
        },
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
      />

      {/* Hero Showcase */}
      <section className="max-w-7xl mx-auto px-page-margin pt-section pb-gutter-xl">
        <div className="rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-gutter-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
              <div className="flex flex-col gap-gutter-md">
                <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-surface dark:text-dark-on-surface text-balance">
                  Shopify Themes &amp; Stores for Sale
                </h1>
                <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty max-w-prose">
                  Browse prebuilt Shopify OS 2.0 storefronts by niche—complete with curated products, mobile checkout styling, and 24-hour transfer—or request a custom build.
                </p>
              </div>

              <HeroActions />

              <div className="grid grid-cols-3 gap-gutter-md pt-gutter-md border-t border-light-outline-variant dark:border-dark-outline-variant">
                <div className="flex flex-col gap-gutter-xs">
                  <div className="flex items-center gap-gutter-xs">
                    <BadgeCheck
                      className="w-4 h-4 text-light-primary dark:text-dark-primary shrink-0"
                      aria-hidden="true"
                    />
                    <span className="font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface tabular-nums">
                      40+
                    </span>
                  </div>
                  <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    Niche Themes
                  </span>
                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <div className="flex items-center gap-gutter-xs">
                    <Zap
                      className="w-4 h-4 text-light-primary dark:text-dark-primary shrink-0"
                      aria-hidden="true"
                    />
                    <span className="font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface tabular-nums">
                      24h
                    </span>
                  </div>
                  <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    Store Transfer
                  </span>
                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <div className="flex items-center gap-gutter-xs">
                    <Star
                      className="w-4 h-4 text-light-primary dark:text-dark-primary shrink-0"
                      aria-hidden="true"
                    />
                    <span className="font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface tabular-nums">
                      4.9/5
                    </span>
                  </div>
                  <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    Buyer Rating
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="aspect-video w-full rounded-lg overflow-hidden border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest">
                <ThemeImage
                  src={HERO_SHOWCASE_IMAGE}
                  alt="ShopDeck Shopify storefront displayed on desktop and mobile devices"
                  fallbackTitle="ShopDeck Showcase"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Browse Themes Catalog */}
      <MarketplaceCatalog themes={THEMES} />

      {/* How It Works */}
      <section
        id="how-it-works"
        className="max-w-7xl mx-auto px-page-margin py-gutter-xl scroll-mt-20"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
          <article className="h-full rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-gutter-lg flex flex-col gap-gutter-sm">
            <Palette
              className="w-6 h-6 text-light-primary dark:text-dark-primary"
              aria-hidden="true"
            />
            <h3 className="font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface">
              Pick Your Niche Theme
            </h3>
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
              Every theme is built on Shopify OS 2.0 with clean sections, fast load times, and responsive mobile layouts.
            </p>
          </article>

          <article className="h-full rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-gutter-lg flex flex-col gap-gutter-sm">
            <Zap
              className="w-6 h-6 text-light-primary dark:text-dark-primary"
              aria-hidden="true"
            />
            <h3 className="font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface">
              24-Hour Store Transfer
            </h3>
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
              Receive direct Shopify partner ownership transfer along with theme ZIP files and pre-configured collections.
            </p>
          </article>

          <article className="h-full rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-gutter-lg flex flex-col gap-gutter-sm">
            <Rocket
              className="w-6 h-6 text-light-primary dark:text-dark-primary"
              aria-hidden="true"
            />
            <h3 className="font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface">
              Customize &amp; Launch
            </h3>
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
              Swap in your brand logo, connect your payment gateway, and go live with 14 days of setup support.
            </p>
          </article>
        </div>
      </section>

      {/* Custom Build CTA */}
      <CustomBuildBanner />
    </>
  );
}
