import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  Palette,
  Zap,
  Rocket,
  CheckCircle2,
  ChevronDown,
} from 'lucide-react';
import { FAQ_ITEMS } from '@/lib/themes';
import { getSiteUrl } from '@/lib/seo';
import { HowItWorksCustomCta } from '@/components/HowItWorksCta';
import { ScrollReveal } from '@/components/ScrollReveal';

export const metadata: Metadata = {
  title: 'How It Works',
  description:
    'Learn how ShopDeck delivers prebuilt Shopify OS 2.0 themes in 24 hours via official Shopify Partner transfer, plus custom niche store builds and FAQ.',
  alternates: {
    canonical: '/how-it-works',
  },
};

export default function HowItWorksPage() {
  const siteUrl = getSiteUrl();

  const howToJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: 'How to launch a ShopDeck prebuilt Shopify store in 24 hours',
    description:
      'Every ShopDeck theme ships as a complete Shopify storefront transferred directly to your account.',
    totalTime: 'PT24H',
    step: [
      {
        '@type': 'HowToStep',
        position: 1,
        name: 'Choose Your Storefront',
        text: 'Preview live demos across niches, inspect mobile and desktop layouts, and reserve your prebuilt theme or submit a custom niche brief.',
      },
      {
        '@type': 'HowToStep',
        position: 2,
        name: '24-Hour Partner Transfer',
        text: 'We initiate an official Shopify Partner store transfer to your email, complete with theme ZIP backup, curated products, and navigation menus.',
      },
      {
        '@type': 'HowToStep',
        position: 3,
        name: 'Brand & Go Live',
        text: 'Connect your custom domain and payment gateway, adjust colors or copy in Shopify Theme Editor, and launch with 14 days of support.',
      },
    ],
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

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Browse Themes', item: `${siteUrl}/` },
      { '@type': 'ListItem', position: 2, name: 'How It Works', item: `${siteUrl}/how-it-works` },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([howToJsonLd, faqJsonLd, breadcrumbJsonLd]),
        }}
      />

      {/* Page Intro */}
      <section className="max-w-7xl mx-auto px-3.5 sm:px-6 pt-4 sm:pt-8 lg:pt-section pb-6 sm:pb-8">
        <div className="rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container-low shadow-[var(--shadow-panel)] ring-1 ring-slate-900/[0.04] dark:shadow-none dark:ring-0 dark:border dark:border-dark-outline-variant p-5 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-5 sm:gap-8">
          <div className="flex flex-col gap-gutter-md max-w-2xl">
            <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-surface dark:text-dark-on-surface text-balance">
              From Theme Pick to Live Store in 24 Hours
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
              Every ShopDeck theme ships as a complete, conversion-ready Shopify storefront—transferred directly to your Shopify account with zero coding required.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-md shrink-0">
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-full bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container shadow-[0_6px_18px_-4px_rgba(234,88,12,0.4)] dark:shadow-none font-label text-label-lg whitespace-nowrap transition-opacity duration-150 hover:opacity-90"
            >
              <span>Browse Themes</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 3-Step Transfer Process */}
      <section className="max-w-7xl mx-auto px-3.5 sm:px-6 py-6 sm:py-8 flex flex-col gap-4 sm:gap-6">
        <div className="flex flex-col gap-gutter-xs">
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface dark:text-dark-on-surface">
            Three Simple Steps
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Predictable handoff whether you choose a ready-made niche theme or a custom store build.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 items-stretch">
          <ScrollReveal delay={0} className="h-full">
            <article className="h-full rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-low shadow-[var(--shadow-card)] ring-1 ring-slate-900/[0.04] dark:shadow-none dark:ring-0 dark:border dark:border-dark-outline-variant p-5 sm:p-8 flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-orange-50 dark:bg-dark-surface-container-high dark:border dark:border-dark-outline-variant text-light-primary dark:text-dark-primary">
                  <Palette className="w-5 h-5" aria-hidden="true" />
                </span>
                <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                  Step 1
                </span>
              </div>
              <h3 className="font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface">
                Choose Your Storefront
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                Preview live demos across niches, inspect mobile and desktop layouts, and reserve your prebuilt theme or submit a custom niche brief.
              </p>
            </article>
          </ScrollReveal>

          <ScrollReveal delay={0.08} className="h-full">
            <article className="h-full rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-low shadow-[var(--shadow-card)] ring-1 ring-slate-900/[0.04] dark:shadow-none dark:ring-0 dark:border dark:border-dark-outline-variant p-5 sm:p-8 flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-orange-50 dark:bg-dark-surface-container-high dark:border dark:border-dark-outline-variant text-light-primary dark:text-dark-primary">
                  <Zap className="w-5 h-5" aria-hidden="true" />
                </span>
                <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                  Step 2
                </span>
              </div>
              <h3 className="font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface">
                24-Hour Partner Transfer
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                We initiate an official Shopify Partner store transfer to your email, complete with theme ZIP backup, curated products, and navigation menus.
              </p>
            </article>
          </ScrollReveal>

          <ScrollReveal delay={0.16} className="h-full">
            <article className="h-full rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-low shadow-[var(--shadow-card)] ring-1 ring-slate-900/[0.04] dark:shadow-none dark:ring-0 dark:border dark:border-dark-outline-variant p-5 sm:p-8 flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-orange-50 dark:bg-dark-surface-container-high dark:border dark:border-dark-outline-variant text-light-primary dark:text-dark-primary">
                  <Rocket className="w-5 h-5" aria-hidden="true" />
                </span>
                <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                  Step 3
                </span>
              </div>
              <h3 className="font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface">
                Brand &amp; Go Live
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                Connect your custom domain and payment gateway, adjust colors or copy in Shopify&apos;s visual editor, and launch with 14 days of support.
              </p>
            </article>
          </ScrollReveal>
        </div>
      </section>

      {/* Prebuilt vs Custom Comparison */}
      <section className="max-w-7xl mx-auto px-3.5 sm:px-6 py-6 sm:py-8 flex flex-col gap-4 sm:gap-6">
        <div className="flex flex-col gap-gutter-xs">
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface dark:text-dark-on-surface">
            Choose Your Launch Path
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Pick an instant prebuilt store or commission a bespoke build tailored to your catalog.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-lg items-stretch">
          <article className="h-full rounded-xl bg-light-surface-container dark:bg-dark-surface-container shadow-[var(--shadow-card)] ring-1 ring-slate-900/[0.04] dark:shadow-none dark:ring-0 dark:border dark:border-dark-outline-variant p-gutter-xl flex flex-col justify-between gap-gutter-lg">
            <div className="flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between gap-gutter-md">
                <h3 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
                  Prebuilt Niche Theme
                </h3>
                <span className="font-headline text-headline-md text-light-primary dark:text-dark-primary tabular-nums whitespace-nowrap">
                  $89–$189
                </span>
              </div>
              <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                Ideal for founders who want to launch fast with a proven niche layout and curated starter products.
              </p>
              <ul className="flex flex-col gap-gutter-sm pt-gutter-sm border-t border-slate-100 dark:border-dark-outline-variant/80">
                <li className="flex items-center gap-gutter-sm font-body text-body-md text-light-on-surface dark:text-dark-on-surface">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 dark:text-emerald-400 shrink-0" aria-hidden="true" />
                  <span>24-hour Shopify Partner ownership transfer</span>
                </li>
                <li className="flex items-center gap-gutter-sm font-body text-body-md text-light-on-surface dark:text-dark-on-surface">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 dark:text-emerald-400 shrink-0" aria-hidden="true" />
                  <span>4–8 pre-configured product listings &amp; collections</span>
                </li>
                <li className="flex items-center gap-gutter-sm font-body text-body-md text-light-on-surface dark:text-dark-on-surface">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 dark:text-emerald-400 shrink-0" aria-hidden="true" />
                  <span>Mobile-optimized cart drawer &amp; checkout styling</span>
                </li>
              </ul>
            </div>
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface dark:border dark:border-dark-outline-variant font-label text-label-lg whitespace-nowrap transition-colors duration-150 hover:bg-light-surface-container-highest dark:hover:bg-dark-surface-container-highest dark:hover:border-dark-outline"
            >
              <span>Explore Prebuilt Themes</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </Link>
          </article>

          <article className="h-full rounded-xl bg-light-surface-container dark:bg-dark-surface-container shadow-[var(--shadow-card)] ring-1 ring-slate-900/[0.04] dark:shadow-none dark:ring-0 dark:border dark:border-dark-outline-variant p-gutter-xl flex flex-col justify-between gap-gutter-lg">
            <div className="flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between gap-gutter-md">
                <h3 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
                  Custom Niche Build
                </h3>
                <span className="font-headline text-headline-md text-light-primary dark:text-dark-primary tabular-nums whitespace-nowrap">
                  From $219
                </span>
              </div>
              <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                Built from scratch around your brand identity, product catalog, and specific merchandising goals in 3–7 business days.
              </p>
              <ul className="flex flex-col gap-gutter-sm pt-gutter-sm border-t border-slate-100 dark:border-dark-outline-variant/80">
                <li className="flex items-center gap-gutter-sm font-body text-body-md text-light-on-surface dark:text-dark-on-surface">
                  <CheckCircle2
                    className="w-4 h-4 text-light-primary dark:text-dark-primary shrink-0"
                    aria-hidden="true"
                  />
                  <span>Custom homepage sections &amp; brand typography</span>
                </li>
                <li className="flex items-center gap-gutter-sm font-body text-body-md text-light-on-surface dark:text-dark-on-surface">
                  <CheckCircle2
                    className="w-4 h-4 text-light-primary dark:text-dark-primary shrink-0"
                    aria-hidden="true"
                  />
                  <span>Up to 20 products imported with SEO metadata</span>
                </li>
                <li className="flex items-center gap-gutter-sm font-body text-body-md text-light-on-surface dark:text-dark-on-surface">
                  <CheckCircle2
                    className="w-4 h-4 text-light-primary dark:text-dark-primary shrink-0"
                    aria-hidden="true"
                  />
                  <span>2 revision rounds &amp; 30-day launch support</span>
                </li>
              </ul>
            </div>
            <HowItWorksCustomCta />
          </article>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-7xl mx-auto px-3.5 sm:px-6 pb-8 sm:pb-section pt-2 sm:pt-4 flex flex-col gap-4 sm:gap-6">
        <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface dark:text-dark-on-surface">
          Frequently Asked Questions
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {FAQ_ITEMS.map((item, idx) => (
            <ScrollReveal key={item.question} delay={idx * 0.05}>
              <details className="group rounded-lg bg-light-surface-container dark:bg-dark-surface-container shadow-[var(--shadow-card)] ring-1 ring-slate-900/[0.04] dark:shadow-none dark:ring-0 dark:border dark:border-dark-outline-variant p-5 sm:p-6">
                <summary className="font-headline text-title-md text-light-on-surface dark:text-dark-on-surface cursor-pointer flex items-center justify-between gap-gutter-md">
                  <span>{item.question}</span>
                  <ChevronDown
                    className="w-4 h-4 text-light-on-surface-variant dark:text-dark-on-surface-variant shrink-0 transition-transform duration-150 group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant pt-gutter-sm text-pretty">
                  {item.answer}
                </p>
              </details>
            </ScrollReveal>
          ))}
        </div>
      </section>
    </>
  );
}
