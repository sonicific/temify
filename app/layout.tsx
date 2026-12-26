import type { Metadata } from 'next';
import { Red_Hat_Text, Instrument_Sans, Red_Hat_Mono } from 'next/font/google';
import './globals.css';
import { ShopDeckProvider } from '@/components/ShopDeckProvider';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { ShopDeckModals } from '@/components/ShopDeckModals';
import { HERO_SHOWCASE_IMAGE } from '@/lib/themes';
import { getSiteUrl, SITE_DESCRIPTION, SITE_NAME, SITE_TAGLINE } from '@/lib/seo';

const redHatText = Red_Hat_Text({
  subsets: ['latin'],
  weight: ['600', '700'],
  variable: '--font-red-hat-text',
  display: 'swap',
});

const instrumentSans = Instrument_Sans({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  variable: '--font-instrument-sans',
  display: 'swap',
});

const redHatMono = Red_Hat_Mono({
  subsets: ['latin'],
  weight: ['500'],
  variable: '--font-red-hat-mono',
  display: 'swap',
});

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${SITE_NAME} — ${SITE_TAGLINE}`,
    template: `%s — ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  keywords: [
    'Shopify themes',
    'prebuilt Shopify stores',
    'Shopify OS 2.0',
    'turnkey ecommerce store',
    'niche Shopify storefronts',
    'custom Shopify build',
  ],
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
        url: HERO_SHOWCASE_IMAGE,
        width: 1200,
        height: 675,
        alt: 'ShopDeck Shopify storefront displayed on desktop and mobile devices',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${SITE_NAME} — ${SITE_TAGLINE}`,
    description: SITE_DESCRIPTION,
    images: [HERO_SHOWCASE_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-snippet': -1,
      'max-image-preview': 'large',
    },
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const organizationJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE_NAME,
    url: siteUrl,
    description: SITE_DESCRIPTION,
    logo: HERO_SHOWCASE_IMAGE,
  };

  const websiteJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_NAME,
    url: siteUrl,
    potentialAction: {
      '@type': 'SearchAction',
      target: `${siteUrl}/?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  };

  return (
    <html
      lang="en"
      className={`dark ${redHatText.variable} ${instrumentSans.variable} ${redHatMono.variable}`}
      suppressHydrationWarning
    >
      <body
        className="bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface min-h-screen flex flex-col antialiased"
        suppressHydrationWarning
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([organizationJsonLd, websiteJsonLd]),
          }}
        />
        <ShopDeckProvider>
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
          <ShopDeckModals />
        </ShopDeckProvider>
      </body>
    </html>
  );
}
