<div align="center">
  <img src="docs/banner.svg" alt="Temify — Launch-ready Shopify themes and prebuilt stores" width="100%" />

  <h1>Temify</h1>
  <p><strong>Launch-ready Shopify OS 2.0 themes &amp; prebuilt stores.</strong><br />
  Browse curated niche storefronts with preloaded products, mobile-first checkout styling, and 24-hour partner transfer — or commission a custom build.</p>

  <p>
    <img src="docs/badges/nextjs.svg" alt="Next.js 15" height="36" />
    <img src="docs/badges/react.svg" alt="React 19" height="36" />
    <img src="docs/badges/typescript.svg" alt="TypeScript 5.9" height="36" />
    <img src="docs/badges/tailwindcss.svg" alt="Tailwind CSS 4" height="36" />
    <img src="docs/badges/shopify.svg" alt="Shopify OS 2.0" height="36" />
    <img src="docs/badges/nodejs.svg" alt="Node.js 20+" height="36" />
  </p>

  <p>
    <a href="#-overview">Overview</a> ·
    <a href="#-preview">Preview</a> ·
    <a href="#-features">Features</a> ·
    <a href="#-catalog--charts">Catalog &amp; Charts</a> ·
    <a href="#-how-it-works">How It Works</a> ·
    <a href="#-architecture">Architecture</a> ·
    <a href="#-quick-start">Quick Start</a> ·
    <a href="#-design-system">Design System</a> ·
    <a href="#-seo--discovery">SEO &amp; Discovery</a> ·
    <a href="#-faq">FAQ</a>
  </p>
</div>

---

## ✨ Overview

**Temify** is a polished marketplace front end for launching Shopify businesses fast. Founders explore niche storefronts, preview live demos with working test carts, reserve a theme for 24-hour Shopify Partner ownership transfer, or request a custom storefront built to their catalog.

The project is a **Next.js 15 App Router** application with no backend required: catalog content lives in `lib/themes.ts`, interactive flows run client-side, and everything is styled with a custom **Tailwind CSS v4** design system in light and dark modes.

| Highlight | Details |
| --- | --- |
| 🛍️ **6 launch-ready themes** | Across Home & Craft, Tech & Gadgets, Gifts & Beauty, and Sports & Gear |
| ⚡ **24-hour handoff** | Official Shopify Partner store transfer with theme ZIP and 14-day setup support |
| 🎨 **Custom builds** | Starter, Growth, and Flagship packages delivered in 3–7 business days |
| 🔍 **Discovery-ready** | JSON-LD, Open Graph, sitemap, robots, and an AI-readable `/llms.txt` |

## 📸 Preview

A taste of the storefront artwork bundled with the catalog:

<table>
  <tr>
    <td align="center" width="33%">
      <img src="public/images/theme_crochet_cover_1798256650421.jpg" alt="CrochetAura Shopify theme preview" width="100%" />
      <br />
      <sub>🧶 <strong>CrochetAura</strong> · Crochet &amp; Knitting · $89</sub>
    </td>
    <td align="center" width="33%">
      <img src="public/images/theme_mobi_cover_1798256647998.jpg" alt="Mobi Vista Shopify theme preview" width="100%" />
      <br />
      <sub>📱 <strong>Mobi Vista</strong> · Mobile Accessories · $89</sub>
    </td>
    <td align="center" width="33%">
      <img src="public/images/theme_heart_cover_1798256655175.jpg" alt="Heart Bloom Shopify theme preview" width="100%" />
      <br />
      <sub>💐 <strong>Heart Bloom</strong> · Romantic Gifts · $149</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="33%">
      <img src="public/images/theme_pickle_cover_1798256658161.jpg" alt="Pickle Grip Shopify theme preview" width="100%" />
      <br />
      <sub>🏓 <strong>Pickle Grip</strong> · Pickleball Gear · From $189</sub>
    </td>
    <td align="center" width="33%">
      <img src="public/images/theme_veloce_cover_1798256651321.jpg" alt="Veloce Brew Shopify theme preview" width="100%" />
      <br />
      <sub>☕ <strong>Veloce Brew</strong> · Specialty Coffee · $119</sub>
    </td>
    <td align="center" width="33%">
      <img src="public/images/theme_lumina_cover_1798256658088.jpg" alt="Lumina Skin Shopify theme preview" width="100%" />
      <br />
      <sub>🧴 <strong>Lumina Skin</strong> · Clean Skincare · $129</sub>
    </td>
  </tr>
</table>

## 🚀 Features

| Feature | What it does |
| --- | --- |
| 🛍️ **Niche marketplace** | Search by name or niche, filter by category, switch between grid and list views, and expand an "Upcoming concepts" panel. |
| 🖥️ **Interactive live demo** | Preview any theme in desktop or mobile frames, add preloaded products to a test cart, then convert straight into a reservation. |
| 💳 **Reservation & custom build modals** | Validated forms for theme holds and custom briefs, with three build tiers and persisted receipt records. |
| 🌗 **Dark & light themes** | Dark-first interface with a persisted theme toggle and semantic color tokens for both modes. |
| 🎬 **Motion with restraint** | Auto-rotating hero showcase, scroll reveals, and animated accordions — all gated by `prefers-reduced-motion`. |
| 📱 **Responsive by design** | Mobile-first layouts, sticky header, inset modal scrollbars, and touch-friendly controls across breakpoints. |
| 🔍 **SEO built in** | Per-route metadata, social cards, rich JSON-LD, dynamic sitemap, robots rules, and an `/llms.txt` route. |
| ♿ **Accessible interactions** | Semantic landmarks, ARIA labels, visible focus rings, keyboard-dismissible dialogs, and reduced-motion support. |

## 📊 Catalog & Charts

| Theme | Niche | Category | Price | Included | Rating |
| --- | --- | --- | ---: | --- | --- |
| **CrochetAura** | Crochet & Knitting | Home & Craft | $89 | 5 products | 4.9 / 5 · 28 reviews |
| **Mobi Vista** | Mobile Accessories | Tech & Gadgets | $89 | 5 products | 4.9 / 5 · 22 reviews |
| **Heart Bloom** | Romantic Gifts | Gifts & Beauty | $149 | 2 verified orders | 5.0 / 5 · 16 reviews |
| **Pickle Grip** | Pickleball Gear | Sports & Gear | From $189 | 5 early orders | 4.9 / 5 · 19 reviews |
| **Veloce Brew** | Specialty Coffee | Home & Craft | $119 | 8 products | 4.9 / 5 · 41 reviews |
| **Lumina Skin** | Clean Skincare | Gifts & Beauty | $129 | 6 products | 4.9 / 5 · 24 reviews |

```mermaid
pie showData
    title Theme catalog by category
    "Home & Craft" : 2
    "Gifts & Beauty" : 2
    "Tech & Gadgets" : 1
    "Sports & Gear" : 1
```

```mermaid
xychart-beta
    title "Prebuilt theme prices (USD)"
    x-axis ["CrochetAura", "Mobi Vista", "Heart Bloom", "Pickle Grip", "Veloce Brew", "Lumina Skin"]
    y-axis "Price (USD)" 0 --> 200
    bar [89, 89, 149, 189, 119, 129]
```

<details>
<summary><strong>Upcoming concepts in the catalog</strong></summary>

<br />

| Concept | Niche | Price range | Status |
| --- | --- | --- | --- |
| **Kanso Living** | Minimalist Home Decor | From $119 | Launching next week |
| **PawTrail Supply** | Pet Care & Gear | From $99 | In partner review |
| **StrideForm Lab** | Running & Activewear | From $149 | In design QA |

</details>

## 🧭 How It Works

```mermaid
flowchart LR
    A["1 · Pick a storefront<br/>Browse prebuilt themes or request a custom build"] --> B["2 · 24-hour partner transfer<br/>Official Shopify Partner ownership handoff + theme ZIP"]
    B --> C["3 · Brand and go live<br/>Theme Editor, domain, payments, 14-day support"]
```

| Launch path | Price | Delivery | Best for |
| --- | --- | --- | --- |
| **Prebuilt niche theme** | $89–$189 | 24-hour Shopify Partner transfer | Founders who want a proven storefront live now |
| **Custom niche build** | From $219 | 3–7 business days | Brands that need bespoke sections, products, and styling |

<details>
<summary><strong>Custom build packages</strong></summary>

<br />

| Package | Price | Scope | Timeline |
| --- | ---: | --- | --- |
| **Starter Build** | $219 | Up to 8 products | 3–5 days |
| **Growth Build** | $349 | Up to 20 products | 5–7 days |
| **Flagship Store** | $549 | Custom sections & CRO setup | Tailored scope |

</details>

## 🧩 Architecture

```mermaid
flowchart TB
    subgraph Client["Browser"]
        UI["Pages and client components"]
        State["TemifyProvider<br/>Theme · Modals · Reservations"]
    end

    subgraph Next["Next.js 15 App Router"]
        Routes["Home · Theme detail · How it works"]
        Components["Catalog · Modals · Hero Showcase<br/>ScrollReveal"]
        Meta["sitemap.ts · robots.ts · llms.txt"]
    end

    subgraph Shared["Shared data"]
        Themes["lib/themes.ts<br/>Themes · FAQs · Concepts"]
        SeoLib["lib/seo.ts<br/>Site URL · metadata"]
    end

    UI --> Routes
    Routes --> Components
    Components --> State
    Routes --> Themes
    Components --> Themes
    Meta --> Themes
    Meta --> SeoLib
    Routes --> SeoLib
```

> **Note**
> There is no database or API layer. Theme reservations, custom build requests, and the color theme preference are stored in browser `localStorage`. To go live with real orders, connect `addReservation` in `components/TemifyProvider.tsx` to your backend or CRM.

### 🛠 Tech Stack

| Layer | Technology | Responsibility |
| --- | --- | --- |
| Framework | **Next.js 15** (App Router, standalone output) | Server components, metadata, route handlers, static theme pages |
| UI runtime | **React 19** + **TypeScript 5.9** | Typed, interactive client islands |
| Styling | **Tailwind CSS v4** + `tw-animate-css` + typography plugin | Token-driven design system in `app/globals.css` |
| Motion | **motion** | Scroll reveals, carousel transitions, modal and accordion animations |
| Icons | **lucide-react** | Consistent line-icon set across the UI |
| Utilities | **clsx**, **tailwind-merge**, **class-variance-authority** | Composable class names and variants |
| Quality | **ESLint 9** + `eslint-config-next` | Linting and Next.js best practices |

### 📁 Project Structure

```text
themify/
├─ app/
│  ├─ layout.tsx             # Fonts, metadata, JSON-LD, header/footer shell
│  ├─ page.tsx               # Marketplace home (hero, catalog, FAQ, CTA)
│  ├─ globals.css            # Tailwind v4 tokens, palettes, typography, motion rules
│  ├─ themes/[slug]/page.tsx # Static theme detail pages + Product JSON-LD
│  ├─ how-it-works/page.tsx  # 3-step process, pricing, FAQ
│  ├─ sitemap.ts             # Home, how-it-works, and theme routes
│  ├─ robots.ts              # Crawl rules and sitemap reference
│  └─ llms.txt/route.ts      # AI-readable summary of the site
├─ components/               # Header, footer, hero, catalog, modals, FAQ, motion
├─ lib/
│  ├─ themes.ts              # Catalog data, FAQs, upcoming concepts, helpers
│  └─ seo.ts                 # Site name, tagline, description, site URL
├─ public/images/            # Theme cover art and custom build backdrop
├─ hooks/use-mobile.ts       # Responsive helper
├─ docs/banner.svg           # README banner
├─ metadata.json             # App metadata
└─ next.config.ts            # Standalone output, image hosts, webpack tweaks
```

## ⚡ Quick Start

**Prerequisites:** Node.js 20 LTS or newer and npm 10+. No API keys or external services are required.

```bash
# 1. Install dependencies
npm install

# 2. (Optional) configure your canonical URL
#    Create .env.local and add:
#    APP_URL=https://your-domain.com

# 3. Start the development server
npm run dev
```

Open <http://localhost:3000> in your browser.

```bash
# Production build and preview
npm run build
npm run start

# Lint the codebase
npm run lint
```

### 🔐 Environment Variables

| Variable | Default | Used in | Purpose |
| --- | --- | --- | --- |
| `APP_URL` | `https://temify.store` | `lib/seo.ts` | Canonical URL for metadata, JSON-LD, sitemap, robots, and `llms.txt`. Must start with `http`. |
| `DISABLE_HMR` | — | `next.config.ts` | Set to `true` in dev to disable webpack file watching (useful in constrained environments). |

### 📜 Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Create an optimized production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint across the project |

## 🎨 Design System

The visual language lives in `app/globals.css` as Tailwind v4 `@theme` tokens: warm orange accents, deep midnight surfaces, cool slate typography, and soft layered shadows.

| Token | Light | Dark | Used for |
| --- | --- | --- | --- |
| `primary` | ![#EA580C](https://img.shields.io/badge/%23EA580C-EA580C?style=flat-square) | ![#FFB690](https://img.shields.io/badge/%23FFB690-FFB690?style=flat-square) | CTAs, links, active states |
| `surface` | ![#F8FAFC](https://img.shields.io/badge/%23F8FAFC-F8FAFC?style=flat-square) | ![#0B1326](https://img.shields.io/badge/%230B1326-0B1326?style=flat-square) | Page background |
| `surface-container` | ![#FFFFFF](https://img.shields.io/badge/%23FFFFFF-FFFFFF?style=flat-square) | ![#162036](https://img.shields.io/badge/%23162036-162036?style=flat-square) | Cards, panels, modals |
| `on-surface` | ![#0F172A](https://img.shields.io/badge/%230F172A-0F172A?style=flat-square) | ![#E6ECFA](https://img.shields.io/badge/%23E6ECFA-E6ECFA?style=flat-square) | Primary text |
| `on-surface-variant` | ![#475569](https://img.shields.io/badge/%23475569-475569?style=flat-square) | ![#9BA8C7](https://img.shields.io/badge/%239BA8C7-9BA8C7?style=flat-square) | Secondary text |
| `outline-variant` | ![#E2E8F0](https://img.shields.io/badge/%23E2E8F0-E2E8F0?style=flat-square) | ![#1F2B44](https://img.shields.io/badge/%231F2B44-1F2B44?style=flat-square) | Borders and dividers |
| `success` | ![#10B981](https://img.shields.io/badge/%2310B981-10B981?style=flat-square) | ![#10B981](https://img.shields.io/badge/%2310B981-10B981?style=flat-square) | Confirmations and positive states |

| Typeface | Role | Usage |
| --- | --- | --- |
| **Red Hat Text** | Display & headline | Hero titles, section headers, card headings |
| **Instrument Sans** | Body & label | Paragraphs, buttons, navigation, form labels |
| **Red Hat Mono** | Monospace | Prices, demo domains, metrics, receipt IDs |

Fonts are loaded with `next/font/google` (`display: swap`) and exposed as CSS variables. Motion durations and easing are centrally defined, and `prefers-reduced-motion` turns animations off globally.

## 🔍 SEO & Discovery

| Capability | Where it lives | What ships |
| --- | --- | --- |
| Structured data | `app/layout.tsx`, `app/page.tsx`, theme pages, how-it-works page | `Organization`, `WebSite`, `ItemList`, `Product`, `FAQPage`, `HowTo`, and `BreadcrumbList` JSON-LD |
| Social cards | `app/layout.tsx`, `app/themes/[slug]/page.tsx` | Open Graph and Twitter cards using the 1200×675 theme artwork |
| Sitemap | `app/sitemap.ts` | Home, how-it-works, and every generated theme route |
| Crawl rules | `app/robots.ts` | Allow-all rules plus sitemap and host hints |
| AI discovery | `app/llms.txt/route.ts` | Plain-text catalog summary with pages, themes, launch paths, and FAQs |
| Graceful media | `components/ThemeImage.tsx` | Fallback artwork when an image fails to load |

## ❓ FAQ

<details>
<summary><strong>Where do I add or edit a theme?</strong></summary>

<br />

Edit `THEMES` in `lib/themes.ts`. Each entry drives its own statically generated `/themes/[slug]` page, JSON-LD, sitemap entry, related themes, and `/llms.txt` listing automatically.

</details>

<details>
<summary><strong>How do I point metadata at my production domain?</strong></summary>

<br />

Set `APP_URL=https://your-domain.com` in `.env.local` or your deployment environment. `getSiteUrl()` in `lib/seo.ts` feeds metadata, canonical links, JSON-LD, sitemap, and robots from that value.

</details>

<details>
<summary><strong>Is there a backend or database?</strong></summary>

<br />

No. Catalog data is static and reservation records are stored in the browser via `localStorage`. Wire `addReservation` in `components/TemifyProvider.tsx` to your API, email service, or CRM for production order handling.

</details>

<details>
<summary><strong>How do I replace the theme artwork?</strong></summary>

<br />

Swap files in `public/images/` or update each theme's `imageUrl` in `lib/themes.ts`. Image dimensions of roughly 16:9 work best across cards, hero previews, and detail pages.

</details>

<details>
<summary><strong>Why is <code>DISABLE_HMR</code> supported?</strong></summary>

<br />

Some preview environments disable file watching. Setting `DISABLE_HMR=true` in development tells the webpack config in `next.config.ts` to ignore file changes so the preview stays stable.

</details>

## 🤝 Contributing

1. Create a feature branch from `master`.
2. Keep changes consistent with the tokens and patterns in `app/globals.css` and existing components.
3. Use clear commit messages following Conventional Commits (for example, `feat: add new niche theme`).
4. Run `npm run lint` and `npm run build` before opening a pull request.
5. Update `lib/themes.ts` (and supporting artwork) whenever you add or change catalog content.

---

<div align="center">
  <sub>Built with Next.js, React, and Tailwind CSS · Crafted for founders who launch fast.</sub>
  <br /><br />
  <a href="https://temify.store"><strong>temify.store</strong></a>
</div>
