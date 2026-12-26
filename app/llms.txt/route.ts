import { FAQ_ITEMS, THEMES } from '@/lib/themes';
import { getSiteUrl, SITE_DESCRIPTION, SITE_NAME } from '@/lib/seo';

export async function GET() {
  const siteUrl = getSiteUrl();

  const lines = [
    `# ${SITE_NAME}`,
    '',
    `> ${SITE_DESCRIPTION}`,
    '',
    '## Key Pages',
    `- [Browse Themes](${siteUrl}/): Marketplace catalog of prebuilt Shopify OS 2.0 storefronts.`,
    `- [How It Works](${siteUrl}/how-it-works): 3-step 24-hour Shopify Partner transfer process, pricing tiers, and FAQ.`,
    '',
    '## Available Prebuilt Shopify Themes',
    ...THEMES.map(
      (t) =>
        `- [${t.name}](${siteUrl}/themes/${t.slug}) (${t.niche}, ${t.priceLabel}, ${t.metricLabel}): ${t.shortDescription}`
    ),
    '',
    '## Launch Paths',
    '- Prebuilt Niche Theme ($89–$189): 24-hour Shopify Partner ownership transfer, 4–8 pre-configured products, mobile-optimized cart drawer, 14-day setup support.',
    '- Custom Niche Build (From $219): Delivered in 3–7 business days with custom homepage sections, up to 20 products with SEO metadata, 2 revision rounds, and 30-day support.',
    '',
    '## Frequently Asked Questions',
    ...FAQ_ITEMS.map((faq) => `- **${faq.question}** ${faq.answer}`),
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
}
