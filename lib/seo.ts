import { headers } from 'next/headers';

export function getSiteUrl(): string {
  const envUrl = process.env.APP_URL;
  if (envUrl && envUrl.startsWith('http')) {
    return envUrl.replace(/\/$/, '');
  }
  return 'https://shopdeck.store';
}

/**
 * Resolves the live public origin from incoming request headers so OpenGraph,
 * Twitter cards, and canonical URLs always point to the actual deployed/shared host
 * instead of a stale build-time or private dev URL.
 */
export async function getRequestSiteUrl(): Promise<string> {
  try {
    const h = await headers();
    const rawHost = h.get('x-forwarded-host') || h.get('host');
    const host = rawHost?.split(',')[0]?.trim();
    if (host && !host.startsWith('localhost') && !host.startsWith('127.0.0.1')) {
      const proto = h.get('x-forwarded-proto')?.split(',')[0]?.trim() || 'https';
      return `${proto}://${host}`;
    }
  } catch {
    // Fallback during static generation when request headers are unavailable
  }
  return getSiteUrl();
}

export const SITE_NAME = 'ShopDeck';
export const SITE_TAGLINE = 'Launch-Ready Shopify Themes & Prebuilt Stores';
export const SITE_DESCRIPTION =
  'Browse prebuilt Shopify OS 2.0 storefronts by niche—complete with curated products, mobile checkout styling, and 24-hour transfer—or request a custom build.';
export const OG_IMAGE_PATH = '/og';
