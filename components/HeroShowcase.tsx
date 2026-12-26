"use client";

import { THEMES } from "@/lib/themes";
import { ArrowUpRight, Search, ShoppingCart } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ThemeImage } from "./ThemeImage";

const FEATURED_SLUGS = [
  "crochetaura",
  "veloce-brew",
  "lumina-skin",
  "mobi-vista",
];
const AUTO_ADVANCE_MS = 4500;

interface StorefrontPreset {
  headline: string;
  mobileHeadline: string;
  subtitle: string;
  ctaLabel: string;
  surfaceBg: string;
  buttonBg: string;
  textColor: string;
  emblemBg: string;
  navLinks: string[];
}

const HERO_PRESETS: Record<string, StorefrontPreset> = {
  crochetaura: {
    headline: "Beautiful Crochet & Knitting Essentials",
    mobileHeadline: "Beautiful Crochet & Knitting Essentials",
    subtitle: "Quality yarns, tools and accessories for your next project.",
    ctaLabel: "Shop Now",
    surfaceBg: "#F4EDE6",
    buttonBg: "#6B3F4C",
    textColor: "#2B1E1B",
    emblemBg: "#8A4F61",
    navLinks: ["Home", "Shop", "Patterns", "About"],
  },
  "veloce-brew": {
    headline: "Small-Batch Roasts & Brew Essentials",
    mobileHeadline: "Small-Batch Roasts & Brew Gear",
    subtitle:
      "Single-origin beans and pour-over gear crafted for morning rituals.",
    ctaLabel: "Shop Roasts",
    surfaceBg: "#F3ECE4",
    buttonBg: "#9A3412",
    textColor: "#231814",
    emblemBg: "#C2410C",
    navLinks: ["Roasts", "Gear", "Subscribe", "Guides"],
  },
  "lumina-skin": {
    headline: "Botanical Skincare For Daily Glow",
    mobileHeadline: "Botanical Skincare Essentials",
    subtitle: "Barrier-first serums and gentle cleansers for luminous skin.",
    ctaLabel: "Shop Routine",
    surfaceBg: "#F1F6F3",
    buttonBg: "#1F513F",
    textColor: "#14261F",
    emblemBg: "#2F6F58",
    navLinks: ["Shop", "Routines", "Ingredients", "Journal"],
  },
  "mobi-vista": {
    headline: "Precision MagSafe & Desk Accessories",
    mobileHeadline: "Precision MagSafe Accessories",
    subtitle: "Matte cases, Qi2 stands, and braided cables engineered to last.",
    ctaLabel: "Explore Gear",
    surfaceBg: "#EEF2F6",
    buttonBg: "#0F172A",
    textColor: "#0F172A",
    emblemBg: "#0284C7",
    navLinks: ["Cases", "Chargers", "Bundles", "Specs"],
  },
};

const TILE_POSITIONS = [
  "object-left-top",
  "object-center",
  "object-right-bottom",
  "object-left-bottom",
];

export function HeroShowcase() {
  const featured = FEATURED_SLUGS.map((slug) =>
    THEMES.find((t) => t.slug === slug),
  ).filter((t): t is (typeof THEMES)[number] => Boolean(t));
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused || featured.length <= 1) return;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % featured.length);
    }, AUTO_ADVANCE_MS);

    return () => window.clearInterval(timer);
  }, [isPaused, featured.length]);

  const active = featured[activeIndex] || THEMES[0];
  const preset = HERO_PRESETS[active.slug] || HERO_PRESETS.crochetaura;

  return (
    <div
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      className="relative w-full rounded-xl bg-gradient-to-b from-slate-100/95 via-slate-100/75 to-slate-200/60 dark:from-[#0A1122] dark:via-[#0D162C] dark:to-[#101C36] ring-1 ring-slate-900/[0.05] dark:ring-white/[0.07] p-3.5 sm:p-5 lg:p-6 flex flex-col gap-3.5 sm:gap-4 overflow-hidden"
    >
      {/* Subtle Ambient Backlight */}
      <div
        className="pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 w-80 h-44 rounded-full bg-orange-500/10 dark:bg-orange-500/12 blur-3xl"
        aria-hidden="true"
      />

      {/* Device Stage: MacBook Laptop Frame + Overlapping iPhone Frame */}
      <div className="relative w-full pt-1 pb-2 sm:pb-3 px-2 sm:px-3">
        {/* Laptop Mockup (~88% width so overlapping phone sits cleanly on right) */}
        <div className="relative w-[88%] sm:w-[86%] z-10">
          {/* Laptop Screen Lid */}
          <div className="rounded-t-[12px] sm:rounded-t-[18px] bg-[#141923] p-[4px] sm:p-[7px] pb-[5px] sm:pb-[8px] ring-1 ring-slate-400/25 dark:ring-white/15 shadow-[0_18px_40px_-14px_rgba(15,23,42,0.38)] dark:shadow-[0_24px_56px_-12px_rgba(0,0,0,0.75)]">
            {/* Webcam Dot */}
            <div
              className="flex justify-center pb-[3px] sm:pb-[4px]"
              aria-hidden="true"
            >
              <span className="w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full bg-slate-600/80 ring-1 ring-slate-500/30" />
            </div>

            {/* Inner 16:10 Storefront Screen */}
            <div className="relative aspect-[16/10] w-full rounded-[5px] sm:rounded-[8px] overflow-hidden bg-white">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.slug}
                  initial={{ opacity: 0.2, scale: 1.015 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.2 }}
                  transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0 flex flex-col bg-white"
                >
                  {/* Mini Store Navbar */}
                  <div className="h-5 sm:h-7 px-2 sm:px-3.5 bg-white border-b border-slate-200/70 flex items-center justify-between gap-2 shrink-0">
                    <div className="flex items-center gap-1 sm:gap-1.5 min-w-0">
                      <span
                        className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 rounded-full shrink-0 opacity-90"
                        style={{ backgroundColor: preset.emblemBg }}
                      />
                      <span
                        className="font-headline font-bold text-[7.5px] sm:text-[10.5px] tracking-tight truncate"
                        style={{ color: preset.textColor }}
                      >
                        {active.name}
                      </span>
                    </div>

                    <div className="hidden sm:flex items-center gap-2.5 lg:gap-3 text-[8px] font-medium text-slate-500">
                      {preset.navLinks.map((nav) => (
                        <span key={nav}>{nav}</span>
                      ))}
                    </div>

                    <div
                      className="flex items-center gap-1.5 text-slate-600 shrink-0"
                      aria-hidden="true"
                    >
                      <Search className="w-2 h-2 sm:w-2.5 sm:h-2.5" />
                      <ShoppingCart className="w-2 h-2 sm:w-2.5 sm:h-2.5" />
                    </div>
                  </div>

                  {/* Mini Storefront Hero Split */}
                  <div
                    className="relative flex-1 overflow-hidden flex items-center"
                    style={{ backgroundColor: preset.surfaceBg }}
                  >
                    {/* Right-aligned product photography */}
                    <div className="absolute inset-y-0 right-0 w-[68%]">
                      <ThemeImage
                        src={active.imageUrl}
                        alt={`${active.name} desktop storefront preview`}
                        fallbackTitle={active.name}
                        className="w-full h-full object-cover object-center"
                      />
                    </div>

                    {/* Smooth editorial fade from surfaceBg into photo */}
                    <div
                      className="absolute inset-0 pointer-events-none"
                      style={{
                        background: `linear-gradient(90deg, ${preset.surfaceBg} 0%, ${preset.surfaceBg} 36%, ${preset.surfaceBg}D9 52%, ${preset.surfaceBg}40 70%, transparent 90%)`,
                      }}
                      aria-hidden="true"
                    />

                    {/* Editorial Copy Left */}
                    <div className="relative z-10 w-[60%] pl-2.5 sm:pl-4 lg:pl-5 pr-1 flex flex-col gap-1 sm:gap-1.5">
                      <h3
                        className="font-display font-bold text-[10px] sm:text-[15px] lg:text-[17px] leading-[1.1] tracking-tight"
                        style={{ color: preset.textColor }}
                      >
                        {preset.headline}
                      </h3>
                      <p
                        className="font-body text-[6.5px] sm:text-[9px] leading-snug opacity-75 line-clamp-2 max-w-[92%]"
                        style={{ color: preset.textColor }}
                      >
                        {preset.subtitle}
                      </p>
                      <span
                        className="mt-0.5 inline-flex w-fit items-center px-2 py-0.5 sm:px-3 sm:py-1 rounded-full text-white font-label text-[6.5px] sm:text-[8.5px] shadow-xs"
                        style={{ backgroundColor: preset.buttonBg }}
                      >
                        {preset.ctaLabel}
                      </span>
                    </div>
                  </div>

                  {/* Bottom Mini Product Cards Strip */}
                  <div className="h-[24%] bg-white px-2 sm:px-3 py-1 sm:py-1.5 grid grid-cols-4 gap-1 sm:gap-1.5 shrink-0">
                    {TILE_POSITIONS.map((posClass, tileIdx) => (
                      <div
                        key={posClass}
                        className="relative rounded-[3px] sm:rounded-[5px] overflow-hidden bg-slate-100 ring-1 ring-slate-900/[0.05]"
                      >
                        <ThemeImage
                          src={active.imageUrl}
                          alt=""
                          className={`w-full h-full object-cover ${posClass} ${
                            tileIdx % 2 === 1 ? "scale-125" : "scale-110"
                          }`}
                        />
                      </div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Metallic Aluminum Laptop Base Deck */}
          <div className="relative w-[106%] -ml-[3%] h-[7px] sm:h-[10px] rounded-b-[9px] sm:rounded-b-[12px] bg-gradient-to-b from-[#E2E8F0] via-[#94A3B8] to-[#64748B] dark:from-[#94A3B8] dark:via-[#64748B] dark:to-[#334155] shadow-[0_10px_22px_-6px_rgba(15,23,42,0.4)]">
            <div
              className="mx-auto w-9 sm:w-14 h-[2.5px] sm:h-[3.5px] rounded-b-full bg-slate-500/60 dark:bg-slate-900/55"
              aria-hidden="true"
            />
          </div>
        </div>

        {/* Overlapping Mobile Frame (Bottom-Right Foreground) */}
        <div className="absolute right-0.5 sm:right-1.5 bottom-0 w-[25.5%] sm:w-[24.5%] z-20">
          <div className="rounded-[13px] sm:rounded-[20px] bg-[#141923] p-[3px] sm:p-[5px] ring-1 ring-slate-400/30 dark:ring-white/20 shadow-[0_16px_36px_-8px_rgba(15,23,42,0.52)] dark:shadow-[0_22px_48px_-6px_rgba(0,0,0,0.85)]">
            {/* Inner 9:18.5 Vertical Screen */}
            <div className="relative aspect-[9/18.5] w-full rounded-[10px] sm:rounded-[15px] overflow-hidden bg-white flex flex-col">
              {/* Top Phone Notch */}
              <div
                className="absolute top-0 left-1/2 -translate-x-1/2 w-[38%] h-[5px] sm:h-[8px] rounded-b-[5px] sm:rounded-b-[7px] bg-[#141923] z-20"
                aria-hidden="true"
              />

              <AnimatePresence mode="wait">
                <motion.div
                  key={active.slug}
                  initial={{ opacity: 0.2 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0.2 }}
                  transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0 flex flex-col bg-white"
                >
                  {/* Mobile Store Header */}
                  <div className="pt-2 sm:pt-3 pb-1 px-1.5 sm:px-2 bg-white border-b border-slate-100 flex items-center justify-between gap-1 shrink-0">
                    <div className="flex items-center gap-1 min-w-0">
                      <span
                        className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full shrink-0"
                        style={{ backgroundColor: preset.emblemBg }}
                      />
                      <span
                        className="font-headline font-bold text-[5.5px] sm:text-[7.5px] truncate"
                        style={{ color: preset.textColor }}
                      >
                        {active.name}
                      </span>
                    </div>
                    <ShoppingCart
                      className="w-2 h-2 sm:w-2.5 sm:h-2.5 text-slate-600 shrink-0"
                      aria-hidden="true"
                    />
                  </div>

                  {/* Mobile Editorial Center Hero */}
                  <div
                    className="px-1.5 sm:px-2 pt-1.5 sm:pt-2.5 pb-1.5 sm:pb-2 flex flex-col items-center text-center gap-0.5 sm:gap-1 shrink-0"
                    style={{ backgroundColor: preset.surfaceBg }}
                  >
                    <span
                      className="font-display font-bold text-[6.5px] sm:text-[8.5px] leading-[1.12] tracking-tight"
                      style={{ color: preset.textColor }}
                    >
                      {preset.mobileHeadline}
                    </span>
                    <span
                      className="hidden sm:block font-body text-[6px] leading-tight opacity-70 line-clamp-2"
                      style={{ color: preset.textColor }}
                    >
                      {preset.subtitle}
                    </span>
                    <span
                      className="mt-0.5 inline-flex items-center px-1.5 py-0.5 sm:px-2 sm:py-0.5 rounded-full text-white font-label text-[5.5px] sm:text-[6.5px]"
                      style={{ backgroundColor: preset.buttonBg }}
                    >
                      {preset.ctaLabel}
                    </span>
                  </div>

                  {/* Mobile Bottom Showcase Image */}
                  <div className="relative flex-1 overflow-hidden">
                    <ThemeImage
                      src={active.imageUrl}
                      alt={`${active.name} mobile storefront preview`}
                      fallbackTitle={active.name}
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Home Indicator */}
              <div
                className="pointer-events-none absolute bottom-1 left-1/2 -translate-x-1/2 w-[34%] h-[2px] rounded-full bg-white/85 z-20 shadow-xs"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Interactive Control Bar (Cleanly Outside the Device Screens) */}
      <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-200/70 dark:border-white/[0.08]">
        <div className="flex items-center gap-2 min-w-0">
          <div className="min-w-0">
            <p className="font-headline font-bold text-xs sm:text-sm text-light-on-surface dark:text-dark-on-surface leading-tight truncate">
              {active.name}
            </p>
            <p className="font-body text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
              {active.niche} · {active.priceLabel}
            </p>
          </div>
          <Link
            href={`/themes/${active.slug}`}
            className="hidden sm:inline-flex items-center gap-0.5 font-label text-[11px] text-light-primary dark:text-dark-primary hover:underline whitespace-nowrap shrink-0 ml-1"
          >
            <span>Inspect</span>
            <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
          </Link>
        </div>

        {/* Theme Switcher Tabs */}
        <div
          role="tablist"
          aria-label="Featured storefront previews"
          className="inline-flex items-center gap-1 p-1 rounded-full bg-white/80 dark:bg-dark-surface-container/90 ring-1 ring-slate-900/[0.06] dark:ring-white/10 shrink-0"
        >
          {featured.map((item, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={item.slug}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-label={`Preview ${item.name}`}
                onClick={() => setActiveIndex(idx)}
                className={`rounded-full font-label text-[11px] whitespace-nowrap transition-all duration-200 cursor-pointer flex items-center justify-center ${
                  isSelected
                    ? "bg-light-primary-container dark:bg-dark-primary-container text-white px-2 sm:px-2.5 py-0.5 sm:py-1 shadow-xs"
                    : "text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface px-1.5 sm:px-2 py-0.5 sm:py-1"
                }`}
              >
                <span className="hidden sm:inline">
                  {item.name.split(" ")[0]}
                </span>
                <span
                  className={`sm:hidden block h-1.5 rounded-full transition-all ${
                    isSelected
                      ? "w-3.5 bg-white"
                      : "w-1.5 bg-slate-400 dark:bg-slate-500"
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
