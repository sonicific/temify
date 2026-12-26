"use client";

import { Layers, Moon, Sparkles, Sun } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useTemify } from "./TemifyProvider";

export function SiteHeader() {
  const pathname = usePathname();
  const { isDark, toggleTheme, openCustomBuildModal } = useTemify();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isBrowseActive = pathname === "/" || pathname.startsWith("/themes/");
  const isHowActive = pathname === "/how-it-works";

  return (
    <header
      className={`sticky top-0 z-30 transition-all duration-200 border-b ${
        isScrolled
          ? "bg-light-surface/90 dark:bg-dark-surface/90 backdrop-blur-md border-slate-200/80 dark:border-dark-outline-variant/80 shadow-[0_1px_12px_rgba(15,23,42,0.04)] dark:shadow-none"
          : "bg-light-surface dark:bg-dark-surface border-transparent shadow-none"
      }`}
    >
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-2 sm:gap-6">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 sm:gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary rounded-sm whitespace-nowrap shrink-0"
        >
          <Layers
            className="w-5 h-5 sm:w-6 sm:h-6 text-light-primary-container dark:text-dark-primary-container shrink-0"
            strokeWidth={2.2}
            aria-hidden="true"
          />
          <span className="font-headline font-bold tracking-tight text-[17px] sm:text-title-lg bg-gradient-to-r from-slate-900 via-slate-800 to-orange-600 dark:from-white dark:via-orange-100 dark:to-orange-400 bg-clip-text text-transparent">
            Shopdesk
          </span>
        </Link>

        <nav
          className="hidden md:flex items-center gap-gutter-xl"
          aria-label="Primary Navigation"
        >
          <Link
            href="/"
            className={`font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-150 ${
              isBrowseActive
                ? "text-light-primary dark:text-dark-primary"
                : "text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface"
            }`}
          >
            Browse Themes
          </Link>
          <Link
            href="/how-it-works"
            className={`font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-150 ${
              isHowActive
                ? "text-light-primary dark:text-dark-primary"
                : "text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface"
            }`}
          >
            How It Works
          </Link>
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={() => openCustomBuildModal()}
            className="inline-flex items-center justify-center gap-1.5 sm:gap-2 h-8 sm:h-9 px-3 sm:px-4 rounded-full bg-white dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface shadow-[0_1px_2px_rgba(15,23,42,0.06)] ring-1 ring-slate-200/80 dark:ring-0 dark:border dark:border-dark-outline-variant font-label text-xs sm:text-[13px] whitespace-nowrap shrink-0 transition-all duration-150 hover:bg-slate-50 dark:hover:bg-dark-surface-container-highest dark:hover:border-dark-outline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary cursor-pointer"
          >
            <Sparkles
              className="w-3.5 h-3.5 text-light-primary dark:text-dark-primary shrink-0"
              aria-hidden="true"
            />
            <span>Request Build</span>
          </button>

          <button
            id="theme-toggle"
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            className="inline-flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface shadow-[0_1px_2px_rgba(15,23,42,0.06)] ring-1 ring-slate-200/80 dark:ring-0 dark:border dark:border-dark-outline-variant shrink-0 transition-all duration-150 hover:bg-slate-50 dark:hover:bg-dark-surface-container-highest dark:hover:border-dark-outline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary cursor-pointer"
          >
            {isDark ? (
              <Sun
                className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-dark-primary"
                aria-hidden="true"
              />
            ) : (
              <Moon
                className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-light-primary"
                aria-hidden="true"
              />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
