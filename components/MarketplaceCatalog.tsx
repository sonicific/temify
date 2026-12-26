'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import {
  Search,
  LayoutGrid,
  List,
  Palette,
  Smartphone,
  Gift,
  Trophy,
  Eye,
  ArrowUpRight,
  Store,
  RefreshCw,
  ChevronDown,
  ChevronUp,
  Sparkles,
} from 'lucide-react';
import {
  CATEGORY_FILTERS,
  UPCOMING_CONCEPTS,
  type ThemeCategory,
  type ThemeItem,
} from '@/lib/themes';
import { useShopDeck } from './ShopDeckProvider';
import { ThemeImage } from './ThemeImage';
import { ThemeBadge } from './ThemeBadge';

const FILTER_ICONS = {
  grid: LayoutGrid,
  palette: Palette,
  devices: Smartphone,
  gift: Gift,
  sports: Trophy,
} as const;

export function MarketplaceCatalog({ themes }: { themes: ThemeItem[] }) {
  const { openLiveDemoModal, openCustomBuildModal } = useShopDeck();
  const [activeCategory, setActiveCategory] = useState<ThemeCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showUpcoming, setShowUpcoming] = useState(false);

  const filteredThemes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return themes.filter((theme) => {
      const matchesCategory = activeCategory === 'all' || theme.category === activeCategory;
      const matchesSearch =
        !q ||
        theme.name.toLowerCase().includes(q) ||
        theme.niche.toLowerCase().includes(q) ||
        theme.searchKeywords.includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [themes, activeCategory, searchQuery]);

  function resetFilters() {
    setSearchQuery('');
    setActiveCategory('all');
  }

  return (
    <section
      id="themes"
      className="max-w-7xl mx-auto px-3.5 sm:px-6 py-6 sm:py-8 flex flex-col gap-4 sm:gap-6 scroll-mt-20"
    >
      {/* Header + Search + View Toggle */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
        <div className="flex flex-col gap-gutter-xs">
          <div className="flex items-center gap-gutter-md">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface dark:text-dark-on-surface">
              Browse Themes
            </h2>
            <span
              id="theme-count"
              className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums"
            >
              {filteredThemes.length} {filteredThemes.length === 1 ? 'theme' : 'themes'}
            </span>
          </div>
          <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Ready-to-launch Shopify storefronts with full theme files and demo product catalogs.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-gutter-sm w-full md:w-auto">
          <div className="relative w-full sm:w-64">
            <Search
              className="w-4 h-4 text-light-on-surface-variant dark:text-dark-on-surface-variant absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="theme-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search niche or theme..."
              aria-label="Search themes by niche or name"
              className="w-full h-11 pl-10 pr-4 rounded-full bg-white dark:bg-dark-surface-container shadow-[0_1px_2px_rgba(15,23,42,0.05)] ring-1 ring-slate-200/80 dark:ring-0 dark:border dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-variant dark:placeholder:text-dark-on-surface-variant font-body text-body-md focus:outline-none focus:ring-2 focus:ring-light-primary/60 dark:focus:ring-dark-primary/70 dark:focus:border-dark-outline"
            />
          </div>

          <div
            role="group"
            aria-label="View mode"
            className="h-11 inline-flex items-center p-1 gap-0.5 rounded-full bg-white dark:bg-dark-surface-container shadow-[0_1px_2px_rgba(15,23,42,0.05)] ring-1 ring-slate-200/80 dark:ring-0 dark:border dark:border-dark-outline-variant shrink-0 self-start sm:self-auto"
          >
            <button
              id="view-grid-btn"
              type="button"
              onClick={() => setViewMode('grid')}
              aria-label="Grid view"
              title="Grid view"
              aria-pressed={viewMode === 'grid'}
              className={`w-9 h-full inline-flex items-center justify-center rounded-full transition-colors duration-150 cursor-pointer ${
                viewMode === 'grid'
                  ? 'bg-slate-100 dark:bg-dark-surface-container-highest text-light-on-surface dark:text-dark-on-surface'
                  : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface'
              }`}
            >
              <LayoutGrid className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              id="view-list-btn"
              type="button"
              onClick={() => setViewMode('list')}
              aria-label="List view"
              title="List view"
              aria-pressed={viewMode === 'list'}
              className={`w-9 h-full inline-flex items-center justify-center rounded-full transition-colors duration-150 cursor-pointer ${
                viewMode === 'list'
                  ? 'bg-slate-100 dark:bg-dark-surface-container-highest text-light-on-surface dark:text-dark-on-surface'
                  : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface'
              }`}
            >
              <List className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Category Filter Buttons */}
      <div className="flex flex-wrap items-center gap-1.5 sm:gap-2" role="group" aria-label="Filter themes by category">
        {CATEGORY_FILTERS.map((cat) => {
          const Icon = FILTER_ICONS[cat.icon];
          const isSelected = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.id)}
              aria-pressed={isSelected}
              className={`inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full font-label text-xs sm:text-label-lg whitespace-nowrap shrink-0 transition-all duration-150 cursor-pointer ${
                isSelected
                  ? 'bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container shadow-[0_4px_12px_-2px_rgba(234,88,12,0.35)] dark:shadow-none'
                  : 'bg-white dark:bg-dark-surface-container text-light-on-surface-variant dark:text-dark-on-surface-variant shadow-[0_1px_2px_rgba(15,23,42,0.04)] ring-1 ring-slate-200/75 dark:ring-0 dark:border dark:border-dark-outline-variant hover:bg-slate-50 dark:hover:bg-dark-surface-container-high hover:text-light-on-surface dark:hover:text-dark-on-surface dark:hover:border-dark-outline'
              }`}
            >
              <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" aria-hidden="true" />
              <span>{cat.label}</span>
            </button>
          );
        })}
      </div>

      {/* Theme Cards Grid / List */}
      {filteredThemes.length > 0 ? (
        <div
          id="theme-grid"
          className={
            viewMode === 'list'
              ? 'grid grid-cols-1 gap-3.5 sm:gap-4 items-stretch'
              : 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 items-stretch'
          }
        >
          {filteredThemes.map((theme) => (
            <motion.article
              layout
              key={theme.slug}
              initial={{ opacity: 0.94, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className={`h-full rounded-lg bg-light-surface-container dark:bg-dark-surface-container shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-card-hover)] ring-1 ring-slate-900/[0.04] dark:shadow-none dark:ring-0 dark:border dark:border-dark-outline-variant dark:hover:border-dark-outline overflow-hidden flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 ${
                viewMode === 'list' ? 'md:flex-row md:items-center' : ''
              }`}
            >
              <Link
                href={`/themes/${theme.slug}`}
                className={
                  viewMode === 'list'
                    ? 'block p-3 sm:p-4 pb-0 md:pb-4 md:pr-0 md:w-72 md:shrink-0 group'
                    : 'block p-3 sm:p-4 pb-0 group'
                }
              >
                <div className="aspect-video w-full rounded-md overflow-hidden bg-slate-100 dark:bg-dark-surface-container-lowest">
                  <ThemeImage
                    src={theme.imageUrl}
                    alt={theme.imageAlt}
                    fallbackTitle={theme.name}
                    className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                  />
                </div>
              </Link>

              <div className="p-4 sm:p-6 flex flex-col gap-3 sm:gap-4 flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <Link
                      href={`/themes/${theme.slug}`}
                      className="font-headline text-title-md sm:text-title-lg text-light-on-surface dark:text-dark-on-surface hover:text-light-primary dark:hover:text-dark-primary transition-colors block truncate"
                    >
                      {theme.name}
                    </Link>
                    <p className="font-body text-xs sm:text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
                      {theme.niche}
                    </p>
                  </div>
                  <ThemeBadge label={theme.badgeLabel} variant={theme.badgeVariant} />
                </div>

                {viewMode === 'list' && (
                  <p className="hidden lg:block font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant line-clamp-2">
                    {theme.shortDescription}
                  </p>
                )}

                <div className="flex items-center justify-between pt-2 sm:pt-2.5 border-t border-slate-100 dark:border-dark-outline-variant/80 mt-auto">
                  <span className="font-headline text-title-lg sm:text-headline-md text-light-primary dark:text-dark-primary tabular-nums">
                    {theme.priceLabel}
                  </span>
                  <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                    {theme.metricLabel}
                  </span>
                </div>
              </div>

              <div
                className={
                  viewMode === 'list'
                    ? 'px-4 pb-4 sm:px-6 sm:pb-6 md:pt-6 md:w-72 md:shrink-0 flex items-center gap-2'
                    : 'px-4 pb-4 sm:px-6 sm:pb-6 flex items-center gap-2'
                }
              >
                <button
                  type="button"
                  onClick={() => openLiveDemoModal(theme)}
                  className="flex-1 inline-flex items-center justify-center gap-1 sm:gap-1.5 px-3 py-2 sm:px-4 sm:py-2.5 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface dark:border dark:border-dark-outline-variant font-label text-xs sm:text-label-lg whitespace-nowrap transition-colors duration-150 hover:bg-light-surface-container-highest dark:hover:bg-dark-surface-container-highest dark:hover:border-dark-outline cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" aria-hidden="true" />
                  <span>Live Demo</span>
                </button>
                <Link
                  href={`/themes/${theme.slug}`}
                  className="flex-1 inline-flex items-center justify-center gap-1 sm:gap-1.5 px-3 py-2 sm:px-4 sm:py-2.5 rounded-full bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container font-label text-xs sm:text-label-lg whitespace-nowrap transition-opacity duration-150 hover:opacity-90"
                >
                  <span>View Details</span>
                  <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" aria-hidden="true" />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      ) : (
        <div
          id="empty-state"
          className="rounded-lg bg-light-surface-container dark:bg-dark-surface-container shadow-[var(--shadow-card)] ring-1 ring-slate-900/[0.04] dark:shadow-none dark:ring-0 dark:border dark:border-dark-outline-variant p-gutter-xl text-center flex flex-col items-center gap-gutter-md"
        >
          <Store
            className="w-8 h-8 text-light-on-surface-variant dark:text-dark-on-surface-variant"
            aria-hidden="true"
          />
          <p className="font-body text-body-lg text-light-on-surface dark:text-dark-on-surface">
            No themes match that filter.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-gutter-sm px-gutter-md py-2 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface dark:border dark:border-dark-outline-variant font-label text-label-lg hover:bg-light-surface-container-highest dark:hover:bg-dark-surface-container-highest cursor-pointer"
          >
            <RefreshCw className="w-4 h-4" aria-hidden="true" />
            <span>Reset Filters</span>
          </button>
        </div>
      )}

      {/* Expandable Upcoming Concepts Panel */}
      {showUpcoming && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg pt-gutter-xs">
          {UPCOMING_CONCEPTS.map((concept) => (
            <article
              key={concept.name}
              className="rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-low shadow-[var(--shadow-card)] ring-1 ring-slate-900/[0.04] dark:shadow-none dark:ring-0 dark:border dark:border-dashed dark:border-dark-outline-variant p-gutter-lg flex flex-col justify-between gap-gutter-md"
            >
              <div className="flex flex-col gap-gutter-xs">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {concept.eta}
                  </span>
                  <span className="font-mono text-mono-sm text-light-primary dark:text-dark-primary tabular-nums">
                    {concept.priceRange}
                  </span>
                </div>
                <h3 className="font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface">
                  {concept.name}
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {concept.niche}
                </p>
                <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant pt-1">
                  {concept.summary}
                </p>
              </div>
              <button
                type="button"
                onClick={() => openCustomBuildModal(concept.niche)}
                className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-2 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface dark:border dark:border-dark-outline-variant font-label text-label-sm hover:bg-light-surface-container-highest dark:hover:bg-dark-surface-container-highest cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5 text-light-primary dark:text-dark-primary" aria-hidden="true" />
                <span>Request Early Access</span>
              </button>
            </article>
          ))}
        </div>
      )}

      <div className="flex justify-center pt-gutter-xs">
        <button
          type="button"
          onClick={() => {
            if (activeCategory !== 'all' || searchQuery.trim()) {
              resetFilters();
            } else {
              setShowUpcoming((prev) => !prev);
            }
          }}
          className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-full bg-white dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface shadow-[0_1px_2px_rgba(15,23,42,0.06)] ring-1 ring-slate-200/80 dark:shadow-none dark:ring-0 dark:border dark:border-dark-outline-variant font-label text-label-lg whitespace-nowrap transition-colors duration-150 hover:bg-slate-50 dark:hover:bg-dark-surface-container-highest dark:hover:border-dark-outline cursor-pointer"
        >
          <span>
            {activeCategory !== 'all' || searchQuery.trim()
              ? 'Show All Themes'
              : showUpcoming
                ? 'Hide Upcoming'
                : 'View more'}
          </span>
          {showUpcoming && activeCategory === 'all' && !searchQuery.trim() ? (
            <ChevronUp className="w-4 h-4" aria-hidden="true" />
          ) : (
            <ChevronDown className="w-4 h-4" aria-hidden="true" />
          )}
        </button>
      </div>
    </section>
  );
}
