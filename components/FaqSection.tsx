'use client';

import { useState } from 'react';
import { ChevronDown, MessageCircleQuestion, Sparkles } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { FAQ_ITEMS } from '@/lib/themes';
import { ScrollReveal } from './ScrollReveal';
import { useShopDeck } from './ShopDeckProvider';

interface FaqSectionProps {
  compact?: boolean;
}

export function FaqSection({ compact = false }: FaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const prefersReducedMotion = useReducedMotion();
  const { openCustomBuildModal } = useShopDeck();

  const handleToggle = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section
      id="faq"
      className={`max-w-7xl mx-auto px-3.5 sm:px-6 scroll-mt-20 ${
        compact ? 'pb-8 sm:pb-section pt-2 sm:pt-4' : 'py-8 sm:py-12'
      }`}
    >
      <div className="max-w-3xl mx-auto flex flex-col gap-6 sm:gap-8">
        {/* Centered Header */}
        <ScrollReveal className="flex flex-col items-center text-center gap-2.5">
          <span className="inline-flex items-center gap-1.5 font-label text-label-sm uppercase tracking-wider text-light-primary dark:text-dark-primary">
            <MessageCircleQuestion className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>FAQ</span>
          </span>
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface dark:text-dark-on-surface text-balance">
            Frequently Asked Questions
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty max-w-xl">
            Everything you need to know about Shopify Partner transfers, theme editing, and post-launch support.
          </p>
        </ScrollReveal>

        {/* Centered Accordion Stack */}
        <div className="flex flex-col gap-3">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${idx}`;
            const buttonId = `faq-button-${idx}`;

            return (
              <ScrollReveal key={item.question} delay={idx * 0.04} y={14}>
                <div
                  className={`rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-low transition-all duration-200 ${
                    isOpen
                      ? 'shadow-[var(--shadow-card-hover)] ring-1 ring-orange-500/20 dark:shadow-none dark:ring-0 dark:border dark:border-dark-outline'
                      : 'shadow-[var(--shadow-card)] ring-1 ring-slate-900/[0.04] hover:ring-slate-900/[0.08] dark:shadow-none dark:ring-0 dark:border dark:border-dark-outline-variant dark:hover:border-dark-outline'
                  }`}
                >
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => handleToggle(idx)}
                      className="w-full text-left px-4 py-3.5 sm:px-5 sm:py-4 flex items-center justify-between gap-4 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary rounded-lg"
                    >
                      <span className="font-headline text-title-sm sm:text-title-md text-light-on-surface dark:text-dark-on-surface leading-snug">
                        {item.question}
                      </span>
                      <span
                        className={`w-7 h-7 rounded-full inline-flex items-center justify-center shrink-0 transition-colors duration-200 ${
                          isOpen
                            ? 'bg-orange-50 text-light-primary dark:bg-dark-surface-container-high dark:text-dark-primary'
                            : 'bg-light-surface-container-high text-light-on-surface-variant dark:bg-dark-surface-container-high/70 dark:text-dark-on-surface-variant'
                        }`}
                        aria-hidden="true"
                      >
                        <ChevronDown
                          className={`w-4 h-4 transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </span>
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        initial={prefersReducedMotion ? false : { height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={prefersReducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="px-4 pb-4 sm:px-5 sm:pb-5 pt-0.5">
                          <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty leading-relaxed">
                            {item.answer}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        {/* Centered Bottom Link */}
        <ScrollReveal delay={0.12} className="flex justify-center pt-1">
          <button
            type="button"
            onClick={() => openCustomBuildModal()}
            className="inline-flex items-center gap-1.5 text-label-md font-label text-light-primary dark:text-dark-primary hover:underline underline-offset-4 cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Need something specific? Request a custom build</span>
          </button>
        </ScrollReveal>
      </div>
    </section>
  );
}
