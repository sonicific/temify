export type ThemeCategory = 'all' | 'craft' | 'tech' | 'gifts' | 'sports';

export type ThemeBadgeVariant = 'new' | 'first-sales' | 'early-sales' | 'best-seller';

export interface DemoProduct {
  id: string;
  name: string;
  price: number;
  variant: string;
  tag?: string;
}

export interface StoreHighlight {
  icon: 'cart' | 'products' | 'speed';
  title: string;
  description: string;
}

export interface ThemeItem {
  slug: string;
  name: string;
  niche: string;
  category: Exclude<ThemeCategory, 'all'>;
  categoryLabel: string;
  badgeLabel: string;
  badgeVariant: ThemeBadgeVariant;
  price: number;
  priceLabel: string;
  metricLabel: string;
  demoDomain: string;
  imageUrl: string;
  imageAlt: string;
  shortDescription: string;
  fullDescription: string;
  searchKeywords: string;
  deliveryLabel: string;
  accentHex: string;
  highlights: StoreHighlight[];
  included: string[];
  demoProducts: DemoProduct[];
  relatedSlugs: string[];
  ratingValue: number;
  reviewCount: number;
}

export const HERO_SHOWCASE_IMAGE =
  'https://lh3.googleusercontent.com/aida/ALJJyrA2ruNGm5a5WFkg5Eqzy2cODJYA5K8MGKor5pYPtLGlzCRFz5ZbIs4Acx4eOv9jt3XYPF0c6Px__SCCjRKzvPiSY157lMyNT7j1tyQhpriTA_aUNu416WHyloZWKXX9Wz2bt7P-vVowqrAnFNwYmDMrrpx1TtgqJqdMK1sNISg7ImIkfoFQpv3RaCPh--V4Ua7C2UDLjGmg3Qg3MctzzFnHMjdDwCp9gEHI5AT6EhupL0WYbLw14wsH';

export const CATEGORY_FILTERS: {
  id: ThemeCategory;
  label: string;
  icon: 'grid' | 'palette' | 'devices' | 'gift' | 'sports';
}[] = [
  { id: 'all', label: 'All Themes', icon: 'grid' },
  { id: 'craft', label: 'Home & Craft', icon: 'palette' },
  { id: 'tech', label: 'Tech & Gadgets', icon: 'devices' },
  { id: 'gifts', label: 'Gifts & Beauty', icon: 'gift' },
  { id: 'sports', label: 'Sports & Gear', icon: 'sports' },
];

export const THEMES: ThemeItem[] = [
  {
    slug: 'crochetaura',
    name: 'CrochetAura',
    niche: 'Crochet & Knitting',
    category: 'craft',
    categoryLabel: 'Home & Craft',
    badgeLabel: 'New Theme',
    badgeVariant: 'new',
    price: 89,
    priceLabel: '$89',
    metricLabel: '5 products',
    demoDomain: 'crochetaura.myshopify.com',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrCvhC0r_Y9RftwYOUgAb1jRCQiqQetg6gbciXr3PoATjWcU_ehdbOSFT1INi_ndTzSyPN7fzezABB6iLDDPnr-zefCGg59U9m6SqxV5sZ8qzfEBybHrxuwGThG1j9wW0i29ibD2aQWHOkkWSP5WdeW-n3tfbH9exwJ5qMeayXOWteyg2Iy6kM81ETrEC9Gn1NqRef9_K2MXiRPJ2_MxchZAF7M0iVFO8w9rOZ127zesZaJzJ_iEVt79',
    imageAlt: 'CrochetAura Shopify theme preview',
    shortDescription:
      'Warm editorial storefront tailored for handmade yarn, knitwear, and craft kits. Includes 5 pre-loaded product pages, lookbook grid, and mobile-first cart drawer.',
    fullDescription:
      'Warm editorial Shopify storefront designed for handmade yarn, knitwear, and craft kit brands. Ships with curated collections, lookbook sections, and mobile checkout styling.',
    searchKeywords: 'crochetaura crochet knitting craft yarn handmade knitwear',
    deliveryLabel: '24h Partner Handoff',
    accentHex: '#D97757',
    highlights: [
      {
        icon: 'cart',
        title: 'Slide-Out Cart',
        description: 'Built-in free-shipping progress bar and upsell drawer.',
      },
      {
        icon: 'products',
        title: '5 Curated Products',
        description: 'Yarns, hooks, kits, and patterns ready with variants.',
      },
      {
        icon: 'speed',
        title: 'Fast Page Speed',
        description: 'Lightweight sections tuned for mobile Core Web Vitals.',
      },
    ],
    included: [
      'Full Shopify storefront ownership & theme ZIP',
      '5 pre-loaded product pages with variant swatches',
      'Navigation, About, Contact & Policy templates',
      '14-day setup & domain connection support',
    ],
    demoProducts: [
      { id: 'ca-1', name: 'Merino Cloud Chunky Yarn', price: 24, variant: 'Oatmeal / 200g', tag: 'Bestseller' },
      { id: 'ca-2', name: 'Ergonomic Bamboo Hook Set', price: 36, variant: '9 Sizes (2mm–6mm)' },
      { id: 'ca-3', name: 'Weekend Cardigan Starter Kit', price: 68, variant: 'Sage Green / M-L' },
      { id: 'ca-4', name: 'Botanical Market Tote Pattern', price: 12, variant: 'Instant PDF Guide' },
      { id: 'ca-5', name: 'Brass Stitch Marker Tin', price: 18, variant: '24 Pieces / Matte' },
    ],
    relatedSlugs: ['mobi-vista', 'veloce-brew', 'lumina-skin'],
    ratingValue: 4.9,
    reviewCount: 28,
  },
  {
    slug: 'mobi-vista',
    name: 'Mobi Vista',
    niche: 'Mobile Accessories',
    category: 'tech',
    categoryLabel: 'Tech & Gadgets',
    badgeLabel: 'New Theme',
    badgeVariant: 'new',
    price: 89,
    priceLabel: '$89',
    metricLabel: '5 products',
    demoDomain: 'mobivista.myshopify.com',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrCzxzGi8aT3l2YzirJW8mdJFB4QNsHtmXDn3exfz6SHtIivWDxiCJtrPlJEsHA357NazFgUPIehXHdIizC3JYk1gCxs6ZpwkJrXxQO336j-yPwKWXZwJ45xGl_PGGrWpQaA1zZ71lHy-ZztIDucIu72L8VylI7YLqDx3kajZ7RA7HQVv7OGOu24YaOKoYS4g9JMmMVCscdn4IpMExw27CAyWIKkVpe5fTR8Fx65Xq2bp09bbe0',
    imageAlt: 'Mobi Vista Shopify theme preview',
    shortDescription:
      'High-contrast tech storefront designed for MagSafe chargers, cases, and cables. Features spec comparison blocks, upsell bundles, and fast checkout.',
    fullDescription:
      'High-contrast Shopify OS 2.0 storefront engineered for MagSafe chargers, matte phone cases, braided cables, and desk accessories with built-in spec comparison blocks.',
    searchKeywords: 'mobi vista mobile accessories tech gadgets magsafe charger case cable',
    deliveryLabel: '24h Partner Handoff',
    accentHex: '#38BDF8',
    highlights: [
      {
        icon: 'cart',
        title: 'Bundle Upsell Drawer',
        description: 'Pair cases with screen protectors and chargers in one tap.',
      },
      {
        icon: 'products',
        title: '5 Curated Products',
        description: 'Device-model selectors and color finishes pre-configured.',
      },
      {
        icon: 'speed',
        title: 'Fast Page Speed',
        description: 'Clean modular blocks built for mobile conversion rates.',
      },
    ],
    included: [
      'Full Shopify storefront ownership & theme ZIP',
      '5 pre-loaded accessory listings with model selectors',
      'Spec comparison tables & warranty policy pages',
      '14-day setup & domain connection support',
    ],
    demoProducts: [
      { id: 'mv-1', name: 'AeroMatte MagSafe Case', price: 39, variant: 'Graphite / Pro Max', tag: 'Popular' },
      { id: 'mv-2', name: '3-in-1 Qi2 Foldable Stand', price: 79, variant: 'Anodized Slate' },
      { id: 'mv-3', name: '240W Braided USB-C Cable', price: 22, variant: '2m / Kevlar Weave' },
      { id: 'mv-4', name: '65W GaN Travel Charger', price: 49, variant: 'Dual USB-C + USB-A' },
      { id: 'mv-5', name: 'Sapphire Edge Glass Guard', price: 29, variant: '2-Pack + Tray' },
    ],
    relatedSlugs: ['pickle-grip', 'crochetaura', 'veloce-brew'],
    ratingValue: 4.9,
    reviewCount: 22,
  },
  {
    slug: 'heart-bloom',
    name: 'Heart Bloom',
    niche: 'Romantic Gifts',
    category: 'gifts',
    categoryLabel: 'Gifts & Beauty',
    badgeLabel: 'First Sales',
    badgeVariant: 'first-sales',
    price: 149,
    priceLabel: '$149',
    metricLabel: '2 orders',
    demoDomain: 'heartbloom.myshopify.com',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrBpMCT2EFB6TE-0reaI1C4PgZnAzPSGsGV0_9oQiJxEKAluSAX-CL3RjDBiW1lm-13dfUQpdATJE8rL8_QKFofdyKzgPoZF8fVgNdlPT-lWXEtiUYXn0Fv83wnCD-KaBH5Bw9cXAGDg6njh7EXDQjaFk_MBp8uSajY1TXyHns--5ID6odKeG4sc0EbU3DcrzanuAINwC9ZZ7pYEkZvHNHtR4mjB8BfnT9x4klT6mg-Ltkg5ps1t',
    imageAlt: 'Heart Bloom Shopify theme preview',
    shortDescription:
      'Boutique gifting storefront with gift-note personalization, curated bundle builder, and verified initial order history ready for scale.',
    fullDescription:
      'Boutique gifting Shopify storefront complete with custom gift-note fields, occasion collections, curated bundle builder, and verified early order traction ready to scale.',
    searchKeywords: 'heart bloom romantic gifts boutique anniversary flower jewelry keepsake',
    deliveryLabel: '24h Partner Handoff',
    accentHex: '#FB7185',
    highlights: [
      {
        icon: 'cart',
        title: 'Gift Note Personalizer',
        description: 'Collect recipient messages and wrap upgrades inside the cart.',
      },
      {
        icon: 'products',
        title: 'Verified Initial Orders',
        description: '2 live starter orders completed with checkout flow tested.',
      },
      {
        icon: 'speed',
        title: 'Fast Page Speed',
        description: 'Optimized editorial imagery for seasonal gift campaigns.',
      },
    ],
    included: [
      'Full Shopify storefront ownership & theme ZIP',
      '2 verified initial orders & configured checkout flow',
      'Gift-wrap add-on & personalized note sections',
      '14-day setup & domain connection support',
    ],
    demoProducts: [
      { id: 'hb-1', name: 'Preserved Rose Glass Dome', price: 64, variant: 'Blush Velvet / Medium', tag: 'First Sales' },
      { id: 'hb-2', name: 'Engraved Locket Keepsake Box', price: 48, variant: 'Warm Gold / Custom' },
      { id: 'hb-3', name: 'Silk Ribbon Trio Gift Set', price: 82, variant: 'Anniversary Edition' },
      { id: 'hb-4', name: 'Soy Candle — Peony & Cedar', price: 32, variant: '240g Ceramic Vessel' },
      { id: 'hb-5', name: 'Wax-Sealed Letterpress Card', price: 9, variant: 'Hand-Stamped Cream' },
    ],
    relatedSlugs: ['lumina-skin', 'crochetaura', 'veloce-brew'],
    ratingValue: 5.0,
    reviewCount: 16,
  },
  {
    slug: 'pickle-grip',
    name: 'Pickle Grip',
    niche: 'Pickleball Gear',
    category: 'sports',
    categoryLabel: 'Sports & Gear',
    badgeLabel: 'Early Sales',
    badgeVariant: 'early-sales',
    price: 189,
    priceLabel: 'From $189',
    metricLabel: '5 orders',
    demoDomain: 'picklegrip.myshopify.com',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrAlbWCObnydpF62gGQ8LpAaOd53e1HLm0rbYyT5zJkF6nn_wZNeBHfrscswWQ2hz3osKP6EWBxe6jXTapZ9YUvXKkqWJSmj3hD4tG_361H8zVCN1Kxn43aUMv7QBJXpKlUH_GtBAOZn7M7fHxUblvWPuV1OYb6qGq42lrhq2jumHUxwl0F2RiFwkeO2h20Y1z6fS04fsayVFFRRSGEdq8ixVGgaDVp5ucHDZMwZlXmDvoYXh-cOqA',
    imageAlt: 'Pickle Grip Shopify theme preview',
    shortDescription:
      'Athletic equipment theme built for paddles, court bags, and apparel. Includes variant grip-size selectors and early traction analytics.',
    fullDescription:
      'Athletic equipment Shopify storefront built for carbon-fiber paddles, court bags, grip tape, and performance apparel—complete with early traction data from 5 orders.',
    searchKeywords: 'pickle grip pickleball gear sports paddle athletic court bag',
    deliveryLabel: '24h Partner Handoff',
    accentHex: '#F97316',
    highlights: [
      {
        icon: 'cart',
        title: 'Grip & Weight Matrix',
        description: 'Interactive paddle thickness and handle size variant picker.',
      },
      {
        icon: 'products',
        title: '5 Verified Orders',
        description: 'Early sales history and proven product-page hierarchy.',
      },
      {
        icon: 'speed',
        title: 'Fast Page Speed',
        description: 'High-contrast sports UI built for fast mobile browsing.',
      },
    ],
    included: [
      'Full Shopify storefront ownership & theme ZIP',
      '5 early orders & tested shipping rate profiles',
      'Paddle spec comparison & FAQ accordion modules',
      '14-day setup & domain connection support',
    ],
    demoProducts: [
      { id: 'pg-1', name: 'T700 Raw Carbon Paddle 16mm', price: 139, variant: '4.25" Grip / Matte', tag: 'Top Pick' },
      { id: 'pg-2', name: 'Pro Court Sling Backpack', price: 78, variant: 'Obsidian / 2-Paddle' },
      { id: 'pg-3', name: 'Tacky Overgrip 6-Pack', price: 19, variant: 'Sunset Orange' },
      { id: 'pg-4', name: 'Outdoor 40-Hole Court Balls', price: 24, variant: '12-Pack / High-Vis' },
      { id: 'pg-5', name: 'Neoprene Paddle Sleeve', price: 21, variant: 'Universal Fit' },
    ],
    relatedSlugs: ['mobi-vista', 'veloce-brew', 'heart-bloom'],
    ratingValue: 4.9,
    reviewCount: 19,
  },
  {
    slug: 'veloce-brew',
    name: 'Veloce Brew',
    niche: 'Specialty Coffee',
    category: 'craft',
    categoryLabel: 'Home & Craft',
    badgeLabel: 'Best Seller',
    badgeVariant: 'best-seller',
    price: 119,
    priceLabel: '$119',
    metricLabel: '8 products',
    demoDomain: 'velocebrew.myshopify.com',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrCnezb5ImfZ5wKOexJTeJby_zh0SJ7J1n9k7EKzlb82TACAQYAVP9dcC0ZkzatQ4uZV76BFZiASosfBj-v8DSBf_IYIryJr3dv2F8Srf6QEwvdrH-RBaqopwOvOF6g-P9ml4VTDhuuW6oGuKXEutp-mA7UCL9J_I7tHZPww9Q0sHzRGisORhuBaPcJs9ykaGC8kZjAZ6cSNnhIUhvdTA1cxDuUA0c4WxOXss_XDU7RwPgBia_Otng',
    imageAlt: 'Veloce Brew Shopify theme preview',
    shortDescription:
      'Subscription-ready roastery theme with grind-size selectors, tasting-note badges, and recurring delivery widgets.',
    fullDescription:
      'Subscription-ready specialty coffee roastery storefront designed with grind-size selectors, roast profile tasting notes, brewing guides, and recurring delivery cadence controls.',
    searchKeywords: 'veloce brew specialty coffee roastery espresso beans pour over subscription',
    deliveryLabel: '24h Partner Handoff',
    accentHex: '#EA580C',
    highlights: [
      {
        icon: 'cart',
        title: 'Subscription Toggle',
        description: 'Switch between one-time roast and bi-weekly delivery.',
      },
      {
        icon: 'products',
        title: '8 Curated Products',
        description: 'Single-origin roasts, grinders, kettles, and filter kits.',
      },
      {
        icon: 'speed',
        title: 'Fast Page Speed',
        description: 'Rich product storytelling with minimal script overhead.',
      },
    ],
    included: [
      'Full Shopify storefront ownership & theme ZIP',
      '8 pre-loaded coffee & brew gear products with grind variants',
      'Brew guide templates & subscription widget styling',
      '14-day setup & domain connection support',
    ],
    demoProducts: [
      { id: 'vb-1', name: 'Ethiopia Yirgacheffe Roast', price: 21, variant: 'Whole Bean / 340g', tag: 'Bestseller' },
      { id: 'vb-2', name: 'Espresso Blend No. 04', price: 19, variant: 'Fine Grind / 340g' },
      { id: 'vb-3', name: 'Matte Gooseneck Kettle', price: 89, variant: '0.9L / Electric Base' },
      { id: 'vb-4', name: 'Ceramic V60 Dripper', price: 32, variant: 'Size 02 / Charcoal' },
      { id: 'vb-5', name: 'Roaster Tasting Trio', price: 54, variant: '3 × 200g Sampler' },
    ],
    relatedSlugs: ['crochetaura', 'lumina-skin', 'mobi-vista'],
    ratingValue: 4.9,
    reviewCount: 41,
  },
  {
    slug: 'lumina-skin',
    name: 'Lumina Skin',
    niche: 'Clean Skincare',
    category: 'gifts',
    categoryLabel: 'Gifts & Beauty',
    badgeLabel: 'New Theme',
    badgeVariant: 'new',
    price: 129,
    priceLabel: '$129',
    metricLabel: '6 products',
    demoDomain: 'luminaskin.myshopify.com',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrCSr_Vtr09UX4K8gv-uIto-LDjscgfru0msT23DjEKY5Q_RWhvMqAP4QZ7gQpiZRsWoyKh3B8NHjMgJPhVka0c48ZRR6GLBRuI2m4qZMGcfbqmty1cso6pgCMGrDxyEIAHUPGrmYfDV498Zl-YGPMDmGdvVjFxu6iishde0UN3u62ARSzk7UuSRegy4ULC1UinCc63T5jnCyCMWvO7Sjt5TP3JT3x1PI306pLVGE9mi5D91glzlDw',
    imageAlt: 'Lumina Skin Shopify theme preview',
    shortDescription:
      'Minimalist beauty storefront featuring ingredient accordions, routine step cards, and before/after comparison sliders.',
    fullDescription:
      'Minimalist clean skincare storefront crafted for botanical serums, cleansers, and daily routines. Includes transparent ingredient accordions, step-by-step regimen cards, and comparison layouts.',
    searchKeywords: 'lumina skin clean skincare beauty serum moisturizer routine botanical',
    deliveryLabel: '24h Partner Handoff',
    accentHex: '#34D399',
    highlights: [
      {
        icon: 'cart',
        title: 'Routine Builder Cart',
        description: 'Auto-suggests cleanser, serum, and SPF pairing discounts.',
      },
      {
        icon: 'products',
        title: '6 Curated Products',
        description: 'Ingredient breakdowns and skin-type labels pre-built.',
      },
      {
        icon: 'speed',
        title: 'Fast Page Speed',
        description: 'Crisp editorial layout tuned for paid social landing traffic.',
      },
    ],
    included: [
      'Full Shopify storefront ownership & theme ZIP',
      '6 pre-loaded skincare listings with ingredient accordions',
      'AM/PM routine builder & FAQ policy templates',
      '14-day setup & domain connection support',
    ],
    demoProducts: [
      { id: 'ls-1', name: 'Cloud Peptide Barrier Serum', price: 46, variant: '30ml / Fragrance-Free', tag: 'New' },
      { id: 'ls-2', name: 'Gentle Oat Gel Cleanser', price: 28, variant: '150ml / Daily Use' },
      { id: 'ls-3', name: 'Ceramide Repair Cream', price: 42, variant: '50ml / Refillable Jar' },
      { id: 'ls-4', name: 'Mineral Sheer SPF 45', price: 34, variant: '50ml / No White Cast' },
      { id: 'ls-5', name: 'Complete Glow 3-Step Kit', price: 98, variant: 'Save 15% Bundle' },
    ],
    relatedSlugs: ['heart-bloom', 'crochetaura', 'veloce-brew'],
    ratingValue: 4.9,
    reviewCount: 24,
  },
];

export const UPCOMING_CONCEPTS = [
  {
    name: 'Kanso Living',
    niche: 'Minimalist Home Decor',
    priceRange: 'From $119',
    eta: 'Launching next week',
    summary: 'Architectural ceramics, linen throws, and room-by-room shoppable lookbooks.',
  },
  {
    name: 'PawTrail Supply',
    niche: 'Pet Care & Gear',
    priceRange: 'From $99',
    eta: 'In partner review',
    summary: 'Harness size-finder, treat subscription widgets, and breed-filtered collections.',
  },
  {
    name: 'StrideForm Lab',
    niche: 'Running & Activewear',
    priceRange: 'From $149',
    eta: 'In design QA',
    summary: 'Technical apparel grid with fabric weight specs, fit guides, and colorway switches.',
  },
];

export const FAQ_ITEMS = [
  {
    question: 'Do I need an existing Shopify account?',
    answer:
      "No. When we transfer the store to your email, Shopify guides you through creating your owner account and selecting a plan.",
  },
  {
    question: 'Can I edit colors, fonts, and products?',
    answer:
      "Yes. Every section, color token, font, and product listing is 100% editable inside Shopify's native Theme Editor.",
  },
  {
    question: 'How fast is the store transfer?',
    answer:
      'Prebuilt themes are transferred within 24 hours of purchase. Custom niche builds take 3–7 business days.',
  },
  {
    question: 'What support is included after handoff?',
    answer:
      'You receive 14 days of post-transfer setup support for domain connection, payment testing, and minor layout tweaks.',
  },
];

export function getThemeBySlug(slug: string): ThemeItem | undefined {
  return THEMES.find((t) => t.slug === slug);
}

export function getRelatedThemes(theme: ThemeItem): ThemeItem[] {
  return theme.relatedSlugs
    .map((slug) => getThemeBySlug(slug))
    .filter((item): item is ThemeItem => Boolean(item));
}
