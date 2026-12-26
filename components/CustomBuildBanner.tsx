'use client';

import { Sparkles } from 'lucide-react';
import { useShopDeck } from './ShopDeckProvider';
import { ScrollReveal } from './ScrollReveal';
import { ThemeImage } from './ThemeImage';

const BANNER_BG_IMAGE = '/images/custom_build_banner_bg_1798258826518.jpg';

export function CustomBuildBanner() {
  const { openCustomBuildModal } = useShopDeck();

  return (
    <section
      id="custom-build"
      className="max-w-7xl mx-auto px-3.5 sm:px-6 pb-8 sm:pb-section pt-2 sm:pt-4 scroll-mt-20"
    >
      <ScrollReveal>
        <div className="relative overflow-hidden rounded-xl bg-[#0F172A] shadow-[0_14px_38px_-12px_rgba(15,23,42,0.28)] dark:shadow-[0_14px_40px_-12px_rgba(0,0,0,0.55)] ring-1 ring-slate-900/10 dark:ring-white/10 p-5 sm:p-8 lg:p-10 flex flex-col md:flex-row md:items-center justify-between gap-5 sm:gap-6">
          {/* Studio Backdrop Image */}
          <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
            <ThemeImage
              src={BANNER_BG_IMAGE}
              alt=""
              className="w-full h-full object-cover object-right opacity-85"
            />
            {/* Measured directional contrast scrim so typography is effortlessly legible */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#0B1326]/95 via-[#0B1326]/82 to-[#0B1326]/45" />
            <div className="absolute -top-24 -left-16 w-72 h-72 rounded-full bg-orange-500/15 blur-3xl" />
          </div>

          <div className="relative z-10 flex flex-col gap-1.5 max-w-xl">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-md text-white [text-shadow:0_2px_12px_rgba(0,0,0,0.35)]">
              Want a store built for your niche?
            </h2>
            <p className="font-body text-body-md sm:text-body-lg text-slate-200/90 tabular-nums">
              Custom Shopify builds from $219 · Delivered in 3–7 business days
            </p>
          </div>

          <button
            type="button"
            onClick={() => openCustomBuildModal()}
            className="relative z-10 inline-flex items-center justify-center gap-1.5 sm:gap-2 px-5 py-2.5 sm:px-6 sm:py-3 rounded-full bg-[#F97316] text-white shadow-[0_8px_24px_-4px_rgba(249,115,22,0.5)] font-label text-[13px] sm:text-label-lg shrink-0 whitespace-nowrap transition-all duration-150 hover:bg-[#EA580C] hover:-translate-y-0.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-300"
          >
            <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" aria-hidden="true" />
            <span>Request a Custom Store</span>
          </button>
        </div>
      </ScrollReveal>
    </section>
  );
}
