'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'motion/react';
import {
  X,
  ShoppingBag,
  CheckCircle2,
  Laptop,
  Smartphone,
  ArrowUpRight,
  Sparkles,
  Plus,
  Minus,
} from 'lucide-react';
import type { ThemeItem } from '@/lib/themes';
import { useShopDeck, type ReservationRecord } from './ShopDeckProvider';
import { ThemeImage } from './ThemeImage';

const BUILD_TIERS = [
  { id: 'starter', label: 'Starter Build', price: '$219', detail: 'Up to 8 products · 3–5 days' },
  { id: 'growth', label: 'Growth Build', price: '$349', detail: 'Up to 20 products · 5–7 days' },
  { id: 'flagship', label: 'Flagship Store', price: '$549', detail: 'Custom sections & CRO setup' },
];

function LiveDemoDialog({
  theme,
  onClose,
  onReserve,
}: {
  theme: ThemeItem;
  onClose: () => void;
  onReserve: (theme: ThemeItem) => void;
}) {
  const [previewDevice, setPreviewDevice] = useState<'desktop' | 'mobile'>('desktop');
  const [demoCart, setDemoCart] = useState<Record<string, number>>({});

  const demoCartCount = Object.values(demoCart).reduce((acc, qty) => acc + qty, 0);
  const demoCartTotal = theme.demoProducts.reduce(
    (sum, p) => sum + p.price * (demoCart[p.id] || 0),
    0
  );

  function adjustDemoQty(productId: string, delta: number) {
    setDemoCart((prev) => {
      const next = Math.max(0, (prev[productId] || 0) + delta);
      if (next === 0) {
        const copy = { ...prev };
        delete copy[productId];
        return copy;
      }
      return { ...prev, [productId]: next };
    });
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97, y: 8 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97, y: 8 }}
      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
      onClick={(e) => e.stopPropagation()}
      className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-xl bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant flex flex-col"
    >
      <div className="px-gutter-lg py-gutter-md border-b border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-between gap-gutter-md sticky top-0 bg-light-surface-container dark:bg-dark-surface-container z-10">
        <div className="min-w-0">
          <h3
            id="demo-modal-title"
            className="font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface truncate"
          >
            {theme.name}
          </h3>
          <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant flex items-center gap-2">
            <span>{theme.niche}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono text-mono-sm">{theme.demoDomain}</span>
          </p>
        </div>

        <div className="flex items-center gap-gutter-sm shrink-0">
          <div
            role="group"
            aria-label="Preview device"
            className="hidden sm:inline-flex items-center p-1 rounded-full bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant"
          >
            <button
              type="button"
              onClick={() => setPreviewDevice('desktop')}
              aria-pressed={previewDevice === 'desktop'}
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-label text-label-sm whitespace-nowrap transition-colors cursor-pointer ${
                previewDevice === 'desktop'
                  ? 'bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container'
                  : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface'
              }`}
            >
              <Laptop className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Desktop</span>
            </button>
            <button
              type="button"
              onClick={() => setPreviewDevice('mobile')}
              aria-pressed={previewDevice === 'mobile'}
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-label text-label-sm whitespace-nowrap transition-colors cursor-pointer ${
                previewDevice === 'mobile'
                  ? 'bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container'
                  : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface'
              }`}
            >
              <Smartphone className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Mobile</span>
            </button>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close preview"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant hover:bg-light-surface-container-highest dark:hover:bg-dark-surface-container-highest cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="p-gutter-lg flex flex-col gap-gutter-lg">
        <div
          className={`${
            previewDevice === 'mobile' ? 'aspect-[9/16] max-w-[260px]' : 'aspect-video w-full'
          } rounded-lg overflow-hidden border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest mx-auto transition-all duration-200`}
        >
          <ThemeImage
            src={theme.imageUrl}
            alt={`${theme.name} storefront preview`}
            fallbackTitle={theme.name}
          />
        </div>

        <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
          {theme.shortDescription}
        </p>

        <div className="flex flex-col gap-gutter-sm pt-gutter-md border-t border-light-outline-variant dark:border-dark-outline-variant">
          <div className="flex items-center justify-between gap-gutter-sm">
            <h4 className="font-headline text-title-md text-light-on-surface dark:text-dark-on-surface">
              Pre-Loaded Storefront Products
            </h4>
            <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
              Test Cart: {demoCartCount} · ${demoCartTotal}
            </span>
          </div>

          <div className="divide-y divide-light-outline-variant dark:divide-dark-outline-variant border border-light-outline-variant dark:border-dark-outline-variant rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-low">
            {theme.demoProducts.map((product) => {
              const qty = demoCart[product.id] || 0;
              return (
                <div
                  key={product.id}
                  className="px-gutter-md py-3 flex items-center justify-between gap-gutter-md"
                >
                  <div className="min-w-0">
                    <p className="font-title text-body-md font-semibold text-light-on-surface dark:text-dark-on-surface truncate">
                      {product.name}
                    </p>
                    <p className="font-body text-label-sm font-normal text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {product.variant}
                      {product.tag ? ` · ${product.tag}` : ''}
                    </p>
                  </div>
                  <div className="flex items-center gap-gutter-md shrink-0">
                    <span className="font-mono text-mono-sm text-light-primary dark:text-dark-primary tabular-nums">
                      ${product.price}
                    </span>
                    <div className="inline-flex items-center gap-1 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant p-0.5">
                      <button
                        type="button"
                        onClick={() => adjustDemoQty(product.id, -1)}
                        disabled={qty === 0}
                        aria-label={`Remove ${product.name}`}
                        className="w-7 h-7 inline-flex items-center justify-center rounded-full text-light-on-surface dark:text-dark-on-surface disabled:opacity-35 hover:bg-light-surface-container-highest dark:hover:bg-dark-surface-container-highest cursor-pointer disabled:cursor-not-allowed"
                      >
                        <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                      <span className="w-5 text-center font-mono text-mono-sm text-light-on-surface dark:text-dark-on-surface tabular-nums">
                        {qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => adjustDemoQty(product.id, 1)}
                        aria-label={`Add ${product.name}`}
                        className="w-7 h-7 inline-flex items-center justify-center rounded-full text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container-highest dark:hover:bg-dark-surface-container-highest cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-md border-t border-light-outline-variant dark:border-dark-outline-variant">
          <div className="flex items-center gap-gutter-md">
            <span className="font-headline text-headline-md text-light-primary dark:text-dark-primary tabular-nums">
              {theme.priceLabel}
            </span>
            <Link
              href={`/themes/${theme.slug}`}
              onClick={onClose}
              className="inline-flex items-center gap-1 font-label text-label-lg text-light-on-surface dark:text-dark-on-surface hover:text-light-primary dark:hover:text-dark-primary transition-colors whitespace-nowrap"
            >
              <span>Full Theme Page</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
          <button
            type="button"
            onClick={() => onReserve(theme)}
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-2.5 rounded-full bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container font-label text-label-lg hover:opacity-90 transition-opacity cursor-pointer whitespace-nowrap"
          >
            <ShoppingBag className="w-4 h-4" aria-hidden="true" />
            <span>Reserve Theme</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
}

function ReserveDialog({
  theme,
  onClose,
  onSubmit,
}: {
  theme: ThemeItem;
  onClose: () => void;
  onSubmit: (input: Omit<ReservationRecord, 'id' | 'createdAt'>) => ReservationRecord;
}) {
  const [reserveEmail, setReserveEmail] = useState('');
  const [reserveStoreName, setReserveStoreName] = useState(theme.name);
  const [reserveDomain, setReserveDomain] = useState('');
  const [reserveError, setReserveError] = useState('');
  const [reserveReceipt, setReserveReceipt] = useState<ReservationRecord | null>(null);

  function handleReserveSubmit(e: React.FormEvent) {
    e.preventDefault();
    const email = reserveEmail.trim();
    const storeName = reserveStoreName.trim();
    if (!email || !email.includes('@')) {
      setReserveError('Enter a valid email address for the Shopify Partner transfer invite.');
      return;
    }
    if (!storeName) {
      setReserveError('Enter a name for your storefront transfer.');
      return;
    }
    const receipt = onSubmit({
      type: 'theme',
      title: theme.name,
      niche: theme.niche,
      priceLabel: theme.priceLabel,
      email,
      storeName,
      notes: reserveDomain.trim() ? `Target domain: ${reserveDomain.trim()}` : undefined,
    });
    setReserveError('');
    setReserveReceipt(receipt);
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97, y: 8 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97, y: 8 }}
      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
      onClick={(e) => e.stopPropagation()}
      className="w-full max-w-lg rounded-xl bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant overflow-hidden"
    >
      <div className="px-gutter-lg py-gutter-md border-b border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-between gap-gutter-md">
        <div>
          <h3
            id="reserve-modal-title"
            className="font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface"
          >
            {reserveReceipt ? 'Transfer Reserved' : `Reserve ${theme.name}`}
          </h3>
          <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {theme.niche} · {theme.priceLabel}
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close reservation dialog"
          className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant hover:bg-light-surface-container-highest dark:hover:bg-dark-surface-container-highest cursor-pointer"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>

      {reserveReceipt ? (
        <div className="p-gutter-lg flex flex-col gap-gutter-md">
          <div className="flex items-start gap-gutter-sm p-gutter-md rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant">
            <CheckCircle2 className="w-5 h-5 text-success shrink-0 mt-0.5" aria-hidden="true" />
            <div className="flex flex-col gap-1">
              <p className="font-headline text-title-md text-light-on-surface dark:text-dark-on-surface">
                Reference {reserveReceipt.id} confirmed
              </p>
              <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Your Shopify Partner transfer invite for{' '}
                <strong className="text-light-on-surface dark:text-dark-on-surface">
                  {reserveReceipt.title}
                </strong>{' '}
                will be sent to{' '}
                <strong className="text-light-on-surface dark:text-dark-on-surface">
                  {reserveReceipt.email}
                </strong>{' '}
                within 24 hours.
              </p>
            </div>
          </div>
          <div className="flex items-center justify-between text-body-md border-t border-light-outline-variant dark:border-dark-outline-variant pt-gutter-md">
            <span className="text-light-on-surface-variant dark:text-dark-on-surface-variant">
              One-time transfer
            </span>
            <span className="font-headline text-title-lg text-light-primary dark:text-dark-primary tabular-nums">
              {reserveReceipt.priceLabel}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-full py-3 rounded-full bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container font-label text-label-lg hover:opacity-90 cursor-pointer"
          >
            Done
          </button>
        </div>
      ) : (
        <form onSubmit={handleReserveSubmit} className="p-gutter-lg flex flex-col gap-gutter-md">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="reserve-email"
              className="font-label text-label-sm text-light-on-surface dark:text-dark-on-surface"
            >
              Shopify Owner Email
            </label>
            <input
              id="reserve-email"
              type="email"
              required
              value={reserveEmail}
              onChange={(e) => setReserveEmail(e.target.value)}
              placeholder="founder@yourbrand.com"
              className="w-full h-11 px-4 rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface font-body text-body-md focus:outline-none focus:ring-2 focus:ring-dark-primary"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="reserve-store"
              className="font-label text-label-sm text-light-on-surface dark:text-dark-on-surface"
            >
              Storefront Name
            </label>
            <input
              id="reserve-store"
              type="text"
              required
              value={reserveStoreName}
              onChange={(e) => setReserveStoreName(e.target.value)}
              placeholder="My Shopify Store"
              className="w-full h-11 px-4 rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface font-body text-body-md focus:outline-none focus:ring-2 focus:ring-dark-primary"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="reserve-domain"
              className="font-label text-label-sm text-light-on-surface dark:text-dark-on-surface"
            >
              Target Domain (optional)
            </label>
            <input
              id="reserve-domain"
              type="text"
              value={reserveDomain}
              onChange={(e) => setReserveDomain(e.target.value)}
              placeholder="yourbrand.com"
              className="w-full h-11 px-4 rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface font-body text-body-md focus:outline-none focus:ring-2 focus:ring-dark-primary"
            />
          </div>

          {reserveError && (
            <p className="font-body text-body-md text-light-error dark:text-dark-error">
              {reserveError}
            </p>
          )}

          <div className="flex items-center justify-between pt-gutter-sm border-t border-light-outline-variant dark:border-dark-outline-variant">
            <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {theme.deliveryLabel}
            </span>
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-2.5 rounded-full bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container font-label text-label-lg hover:opacity-90 cursor-pointer whitespace-nowrap"
            >
              <ShoppingBag className="w-4 h-4" aria-hidden="true" />
              <span>Confirm Transfer — {theme.priceLabel}</span>
            </button>
          </div>
        </form>
      )}
    </motion.div>
  );
}

function CustomBuildDialog({
  presetNiche,
  onClose,
  onSubmit,
}: {
  presetNiche: string;
  onClose: () => void;
  onSubmit: (input: Omit<ReservationRecord, 'id' | 'createdAt'>) => ReservationRecord;
}) {
  const [buildNiche, setBuildNiche] = useState(presetNiche);
  const [buildTier, setBuildTier] = useState(BUILD_TIERS[0].id);
  const [buildEmail, setBuildEmail] = useState('');
  const [buildNotes, setBuildNotes] = useState('');
  const [buildError, setBuildError] = useState('');
  const [buildReceipt, setBuildReceipt] = useState<ReservationRecord | null>(null);

  function handleBuildSubmit(e: React.FormEvent) {
    e.preventDefault();
    const niche = buildNiche.trim();
    const email = buildEmail.trim();
    if (!niche) {
      setBuildError('Tell us which niche or product category you are launching.');
      return;
    }
    if (!email || !email.includes('@')) {
      setBuildError('Enter a valid email address so we can send your build quote.');
      return;
    }
    const tier = BUILD_TIERS.find((t) => t.id === buildTier) || BUILD_TIERS[0];
    const receipt = onSubmit({
      type: 'custom',
      title: `Custom Build (${tier.label})`,
      niche,
      priceLabel: tier.price,
      email,
      storeName: niche,
      notes: buildNotes.trim() || undefined,
    });
    setBuildError('');
    setBuildReceipt(receipt);
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97, y: 8 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97, y: 8 }}
      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
      onClick={(e) => e.stopPropagation()}
      className="w-full max-w-xl rounded-xl bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant overflow-hidden"
    >
      <div className="px-gutter-lg py-gutter-md border-b border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-between gap-gutter-md">
        <div>
          <h3
            id="build-modal-title"
            className="font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface"
          >
            {buildReceipt ? 'Build Brief Received' : 'Request Custom Store Build'}
          </h3>
          <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Custom Shopify OS 2.0 storefronts delivered in 3–7 business days.
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close custom build dialog"
          className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant hover:bg-light-surface-container-highest dark:hover:bg-dark-surface-container-highest cursor-pointer"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>

      {buildReceipt ? (
        <div className="p-gutter-lg flex flex-col gap-gutter-md">
          <div className="flex items-start gap-gutter-sm p-gutter-md rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant">
            <CheckCircle2 className="w-5 h-5 text-success shrink-0 mt-0.5" aria-hidden="true" />
            <div className="flex flex-col gap-1">
              <p className="font-headline text-title-md text-light-on-surface dark:text-dark-on-surface">
                Brief {buildReceipt.id} logged
              </p>
              <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                We received your{' '}
                <strong className="text-light-on-surface dark:text-dark-on-surface">
                  {buildReceipt.niche}
                </strong>{' '}
                request ({buildReceipt.priceLabel}). Expect a timeline &amp; preview wireframe at{' '}
                <strong className="text-light-on-surface dark:text-dark-on-surface">
                  {buildReceipt.email}
                </strong>{' '}
                within 1 business day.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-full py-3 rounded-full bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container font-label text-label-lg hover:opacity-90 cursor-pointer"
          >
            Back to Marketplace
          </button>
        </div>
      ) : (
        <form onSubmit={handleBuildSubmit} className="p-gutter-lg flex flex-col gap-gutter-md">
          <div className="flex flex-col gap-1.5">
            <span className="font-label text-label-sm text-light-on-surface dark:text-dark-on-surface">
              Select Package
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-sm">
              {BUILD_TIERS.map((tier) => {
                const active = buildTier === tier.id;
                return (
                  <button
                    key={tier.id}
                    type="button"
                    onClick={() => setBuildTier(tier.id)}
                    aria-pressed={active}
                    className={`text-left p-3 rounded-lg border transition-colors cursor-pointer ${
                      active
                        ? 'border-light-primary-container dark:border-dark-primary-container bg-light-surface-container-high dark:bg-dark-surface-container-high'
                        : 'border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low hover:border-light-outline dark:hover:border-dark-outline'
                    }`}
                  >
                    <p className="font-label text-label-sm text-light-on-surface dark:text-dark-on-surface">
                      {tier.label}
                    </p>
                    <p className="font-headline text-title-lg text-light-primary dark:text-dark-primary tabular-nums">
                      {tier.price}
                    </p>
                    <p className="font-body text-label-sm font-normal text-light-on-surface-variant dark:text-dark-on-surface-variant mt-0.5">
                      {tier.detail}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="build-niche"
                className="font-label text-label-sm text-light-on-surface dark:text-dark-on-surface"
              >
                Target Niche
              </label>
              <input
                id="build-niche"
                type="text"
                required
                value={buildNiche}
                onChange={(e) => setBuildNiche(e.target.value)}
                placeholder="e.g., Ceramic Homeware"
                className="w-full h-11 px-4 rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface font-body text-body-md focus:outline-none focus:ring-2 focus:ring-dark-primary"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="build-email"
                className="font-label text-label-sm text-light-on-surface dark:text-dark-on-surface"
              >
                Contact Email
              </label>
              <input
                id="build-email"
                type="email"
                required
                value={buildEmail}
                onChange={(e) => setBuildEmail(e.target.value)}
                placeholder="you@brand.com"
                className="w-full h-11 px-4 rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface font-body text-body-md focus:outline-none focus:ring-2 focus:ring-dark-primary"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="build-notes"
              className="font-label text-label-sm text-light-on-surface dark:text-dark-on-surface"
            >
              Goals &amp; Reference Stores (optional)
            </label>
            <textarea
              id="build-notes"
              rows={3}
              value={buildNotes}
              onChange={(e) => setBuildNotes(e.target.value)}
              placeholder="Share your brand style, product count, or any reference links."
              className="w-full px-4 py-3 rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface font-body text-body-md focus:outline-none focus:ring-2 focus:ring-dark-primary resize-none"
            />
          </div>

          {buildError && (
            <p className="font-body text-body-md text-light-error dark:text-dark-error">
              {buildError}
            </p>
          )}

          <div className="flex items-center justify-end gap-gutter-sm pt-gutter-sm border-t border-light-outline-variant dark:border-dark-outline-variant">
            <button
              type="button"
              onClick={onClose}
              className="px-gutter-md py-2.5 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant font-label text-label-lg hover:bg-light-surface-container-highest dark:hover:bg-dark-surface-container-highest cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-2.5 rounded-full bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container font-label text-label-lg hover:opacity-90 cursor-pointer whitespace-nowrap"
            >
              <Sparkles className="w-4 h-4" aria-hidden="true" />
              <span>Submit Build Request</span>
            </button>
          </div>
        </form>
      )}
    </motion.div>
  );
}

export function ShopDeckModals() {
  const {
    demoTheme,
    closeLiveDemoModal,
    reserveTheme,
    closeReserveModal,
    openReserveModal,
    customBuildOpen,
    customBuildPresetNiche,
    customBuildSessionId,
    closeCustomBuildModal,
    addReservation,
  } = useShopDeck();

  useEffect(() => {
    const anyOpen = Boolean(demoTheme || reserveTheme || customBuildOpen);
    if (!anyOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (demoTheme) closeLiveDemoModal();
        if (reserveTheme) closeReserveModal();
        if (customBuildOpen) closeCustomBuildModal();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [demoTheme, reserveTheme, customBuildOpen, closeLiveDemoModal, closeReserveModal, closeCustomBuildModal]);

  return (
    <>
      <AnimatePresence>
        {demoTheme && (
          <motion.div
            key="live-demo-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={closeLiveDemoModal}
            className="fixed inset-0 z-50 flex items-center justify-center p-gutter-md bg-black/70 backdrop-blur-xs overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-labelledby="demo-modal-title"
          >
            <LiveDemoDialog
              key={demoTheme.slug}
              theme={demoTheme}
              onClose={closeLiveDemoModal}
              onReserve={openReserveModal}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {reserveTheme && (
          <motion.div
            key="reserve-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={closeReserveModal}
            className="fixed inset-0 z-50 flex items-center justify-center p-gutter-md bg-black/70 backdrop-blur-xs overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-labelledby="reserve-modal-title"
          >
            <ReserveDialog
              key={reserveTheme.slug}
              theme={reserveTheme}
              onClose={closeReserveModal}
              onSubmit={addReservation}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {customBuildOpen && (
          <motion.div
            key="build-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={closeCustomBuildModal}
            className="fixed inset-0 z-50 flex items-center justify-center p-gutter-md bg-black/70 backdrop-blur-xs overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-labelledby="build-modal-title"
          >
            <CustomBuildDialog
              key={customBuildSessionId}
              presetNiche={customBuildPresetNiche}
              onClose={closeCustomBuildModal}
              onSubmit={addReservation}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
