export function getSiteUrl(): string {
  const envUrl = process.env.APP_URL;
  if (envUrl && envUrl.startsWith('http')) {
    return envUrl.replace(/\/$/, '');
  }
  return 'https://shopdeck.store';
}

export const SITE_NAME = 'ShopDeck';
export const SITE_TAGLINE = 'Launch-Ready Shopify Themes & Prebuilt Stores';
export const SITE_DESCRIPTION =
  'Browse prebuilt Shopify OS 2.0 storefronts by niche—complete with curated products, mobile checkout styling, and 24-hour transfer—or request a custom build.';
