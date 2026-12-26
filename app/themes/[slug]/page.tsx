import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { getRelatedThemes, getThemeBySlug } from '@/lib/themes';
import { getRequestSiteUrl, OG_IMAGE_PATH } from '@/lib/seo';
import { ThemeDetailClient } from '@/components/ThemeDetailClient';
import { ThemeImage } from '@/components/ThemeImage';
import { ScrollReveal } from '@/components/ScrollReveal';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const theme = getThemeBySlug(slug);
  if (!theme) {
    return { title: 'Theme Not Found' };
  }
  const siteUrl = await getRequestSiteUrl();
  const ogImageUrl = `${siteUrl}${OG_IMAGE_PATH}?slug=${theme.slug}`;
  return {
    title: `${theme.name} — ${theme.niche} Shopify Theme`,
    description: theme.fullDescription,
    alternates: {
      canonical: `/themes/${theme.slug}`,
    },
    openGraph: {
      type: 'website',
      title: `${theme.name} — Theme Detail — ShopDeck`,
      description: theme.fullDescription,
      url: `${siteUrl}/themes/${theme.slug}`,
      images: [
        {
          url: ogImageUrl,
          secureUrl: ogImageUrl,
          width: 1200,
          height: 630,
          type: 'image/png',
          alt: theme.imageAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${theme.name} — ${theme.niche} Shopify Theme`,
      description: theme.fullDescription,
      images: [ogImageUrl],
    },
  };
}

export default async function ThemeDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const theme = getThemeBySlug(slug);
  if (!theme) {
    notFound();
  }

  const related = getRelatedThemes(theme);
  const siteUrl = await getRequestSiteUrl();

  const productJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: `${theme.name} — ${theme.niche} Shopify Theme`,
    description: theme.fullDescription,
    image: `${siteUrl}${theme.imageUrl}`,
    category: theme.niche,
    sku: `SD-${theme.slug.toUpperCase()}`,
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
  };

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Browse Themes', item: `${siteUrl}/` },
      {
        '@type': 'ListItem',
        position: 2,
        name: theme.name,
        item: `${siteUrl}/themes/${theme.slug}`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([productJsonLd, breadcrumbJsonLd]),
        }}
      />

      {/* Back Breadcrumb */}
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 pt-4 sm:pt-6">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 font-label text-xs sm:text-label-lg text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors duration-150"
        >
          <ArrowLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" aria-hidden="true" />
          <span>Back to Browse Themes</span>
        </Link>
      </div>

      {/* Main Detail Split */}
      <section className="max-w-7xl mx-auto px-3.5 sm:px-6 py-4 sm:py-6">
        <ThemeDetailClient theme={theme} />
      </section>

      {/* Related Themes */}
      <section className="max-w-7xl mx-auto px-3.5 sm:px-6 pb-8 sm:pb-section pt-4 sm:pt-6 flex flex-col gap-4 sm:gap-6">
        <ScrollReveal>
          <div className="flex items-center justify-between gap-gutter-md">
            <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
              Similar Niche Themes
            </h2>
            <Link
              href="/"
              className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-primary dark:text-dark-primary hover:underline whitespace-nowrap"
            >
              <span>View All</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </Link>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 items-stretch">
          {related.map((item, idx) => (
            <ScrollReveal key={item.slug} delay={idx * 0.06}>
              <Link
                href={`/themes/${item.slug}`}
                className="rounded-lg bg-light-surface-container dark:bg-dark-surface-container shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-card-hover)] ring-1 ring-slate-900/[0.04] dark:shadow-none dark:ring-0 dark:border dark:border-dark-outline-variant dark:hover:border-dark-outline p-3.5 sm:p-4 flex items-center gap-3.5 sm:gap-4 transition-all duration-150 hover:-translate-y-0.5"
              >
                <div className="w-24 h-16 rounded-sm overflow-hidden shrink-0 bg-slate-100 dark:bg-dark-surface-container-lowest">
                  <ThemeImage
                    src={item.imageUrl}
                    alt={`${item.name} preview`}
                    fallbackTitle={item.name}
                  />
                </div>
                <div className="flex flex-col gap-0.5 min-w-0">
                  <span className="font-headline font-bold text-title-md text-light-on-surface dark:text-dark-on-surface [text-shadow:0_1px_1px_rgba(15,23,42,0.08)] dark:[text-shadow:0_1px_10px_rgba(255,255,255,0.12)] truncate">
                    {item.name}
                  </span>
                  <span className="font-body text-body-md text-light-primary dark:text-dark-primary tabular-nums truncate">
                    {item.priceLabel} · {item.metricLabel}
                  </span>
                </div>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </section>
    </>
  );
}
