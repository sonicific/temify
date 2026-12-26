import type { Metadata } from 'next';
import { BadgeCheck, Zap, Star, Palette, Rocket } from 'lucide-react';
import { THEMES, FAQ_ITEMS } from '@/lib/themes';
import { getRequestSiteUrl, OG_IMAGE_PATH, SITE_DESCRIPTION, SITE_NAME, SITE_TAGLINE } from '@/lib/seo';
import { HeroActions } from '@/components/HeroActions';
import { HeroShowcase } from '@/components/HeroShowcase';
import { MarketplaceCatalog } from '@/components/MarketplaceCatalog';
import { CustomBuildBanner } from '@/components/CustomBuildBanner';
import { FaqSection } from '@/components/FaqSection';
import { ScrollReveal } from '@/components/ScrollReveal';

export async function generateMetadata(): Promise<Metadata> {
  const siteUrl = await getRequestSiteUrl();
  const ogImageUrl = `${siteUrl}${OG_IMAGE_PATH}`;

  return {
    title: `${SITE_NAME} — ${SITE_TAGLINE}`,
    description: SITE_DESCRIPTION,
    alternates: {
      canonical: '/',
    },
    openGraph: {
      type: 'website',
      siteName: SITE_NAME,
      title: `${SITE_NAME} — ${SITE_TAGLINE}`,
      description: SITE_DESCRIPTION,
      url: siteUrl,
      images: [
        {
          url: ogImageUrl,
          secureUrl: ogImageUrl,
          width: 1200,
          height: 630,
          type: 'image/png',
          alt: `${SITE_NAME} — ${SITE_TAGLINE}`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${SITE_NAME} — ${SITE_TAGLINE}`,
      description: SITE_DESCRIPTION,
      images: [ogImageUrl],
    },
  };
}

export default async function HomePage() {
  const siteUrl = await getRequestSiteUrl();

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
        image: `${siteUrl}${theme.imageUrl}`,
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

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ_ITEMS.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([itemListJsonLd, faqJsonLd]),
        }}
      />

      {/* Hero Showcase */}
      <section className="max-w-7xl mx-auto px-3.5 sm:px-6 pt-4 sm:pt-8 lg:pt-section pb-6 sm:pb-8">
        <div className="rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container-low shadow-[var(--shadow-panel)] ring-1 ring-slate-900/[0.04] dark:shadow-none dark:ring-0 dark:border dark:border-dark-outline-variant p-4 sm:p-6 lg:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 items-center">
            <div className="lg:col-span-5 flex flex-col gap-5 sm:gap-6">
              <div className="flex flex-col gap-3 sm:gap-4">
                <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-surface dark:text-dark-on-surface text-balance">
                  Shopify Themes &amp; Stores for Sale
                </h1>
                <p className="font-body text-body-md sm:text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty max-w-prose">
                  Browse prebuilt Shopify OS 2.0 storefronts by niche—complete with curated products, mobile checkout styling, and 24-hour transfer—or request a custom build.
                </p>
              </div>

              <HeroActions />

              <div className="grid grid-cols-3 gap-2 sm:gap-4 pt-3.5 sm:pt-4 border-t border-slate-100 dark:border-dark-outline-variant/80">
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
              <HeroShowcase />
            </div>
          </div>
        </div>
      </section>

      {/* Browse Themes Catalog */}
      <MarketplaceCatalog themes={THEMES} />

      {/* How It Works */}
      <section
        id="how-it-works"
        className="max-w-7xl mx-auto px-3.5 sm:px-6 py-6 sm:py-8 scroll-mt-20"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 items-stretch">
          <ScrollReveal delay={0} className="h-full">
            <article className="h-full rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-low shadow-[var(--shadow-card)] ring-1 ring-slate-900/[0.04] dark:shadow-none dark:ring-0 dark:border dark:border-dark-outline-variant p-4 sm:p-6 flex flex-col gap-2">
              <Palette
                className="w-5 h-5 sm:w-6 sm:h-6 text-light-primary dark:text-dark-primary"
                aria-hidden="true"
              />
              <h3 className="font-headline text-title-md sm:text-title-lg text-light-on-surface dark:text-dark-on-surface">
                Pick Your Niche Theme
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                Every theme is built on Shopify OS 2.0 with clean sections, fast load times, and responsive mobile layouts.
              </p>
            </article>
          </ScrollReveal>

          <ScrollReveal delay={0.08} className="h-full">
            <article className="h-full rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-low shadow-[var(--shadow-card)] ring-1 ring-slate-900/[0.04] dark:shadow-none dark:ring-0 dark:border dark:border-dark-outline-variant p-4 sm:p-6 flex flex-col gap-2">
              <Zap
                className="w-5 h-5 sm:w-6 sm:h-6 text-light-primary dark:text-dark-primary"
                aria-hidden="true"
              />
              <h3 className="font-headline text-title-md sm:text-title-lg text-light-on-surface dark:text-dark-on-surface">
                24-Hour Store Transfer
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                Receive direct Shopify partner ownership transfer along with theme ZIP files and pre-configured collections.
              </p>
            </article>
          </ScrollReveal>

          <ScrollReveal delay={0.16} className="h-full">
            <article className="h-full rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-low shadow-[var(--shadow-card)] ring-1 ring-slate-900/[0.04] dark:shadow-none dark:ring-0 dark:border dark:border-dark-outline-variant p-4 sm:p-6 flex flex-col gap-2">
              <Rocket
                className="w-5 h-5 sm:w-6 sm:h-6 text-light-primary dark:text-dark-primary"
                aria-hidden="true"
              />
              <h3 className="font-headline text-title-md sm:text-title-lg text-light-on-surface dark:text-dark-on-surface">
                Customize &amp; Launch
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                Swap in your brand logo, connect your payment gateway, and go live with 14 days of setup support.
              </p>
            </article>
          </ScrollReveal>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <FaqSection />

      {/* Custom Build CTA */}
      <CustomBuildBanner />
    </>
  );
}
