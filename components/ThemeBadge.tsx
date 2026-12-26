import type { ThemeBadgeVariant } from '@/lib/themes';

const BADGE_STYLES: Record<ThemeBadgeVariant, { pill: string; dot: string }> = {
  new: {
    pill: 'bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-600/15 dark:bg-emerald-500/12 dark:text-emerald-300 dark:ring-emerald-400/20',
    dot: 'bg-emerald-500 dark:bg-emerald-400',
  },
  'first-sales': {
    pill: 'bg-sky-50 text-sky-700 ring-1 ring-inset ring-sky-600/15 dark:bg-sky-500/12 dark:text-sky-300 dark:ring-sky-400/20',
    dot: 'bg-sky-500 dark:bg-sky-400',
  },
  'early-sales': {
    pill: 'bg-amber-50 text-amber-700 ring-1 ring-inset ring-amber-600/15 dark:bg-amber-500/12 dark:text-amber-300 dark:ring-amber-400/20',
    dot: 'bg-amber-500 dark:bg-amber-400',
  },
  'best-seller': {
    pill: 'bg-orange-50 text-orange-700 ring-1 ring-inset ring-orange-600/15 dark:bg-orange-500/12 dark:text-orange-300 dark:ring-orange-400/20',
    dot: 'bg-orange-500 dark:bg-orange-400',
  },
};

export function ThemeBadge({
  label,
  variant,
}: {
  label: string;
  variant: ThemeBadgeVariant;
}) {
  const styles = BADGE_STYLES[variant];
  return (
    <span
      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full font-label text-[11px] leading-4 shrink-0 whitespace-nowrap ${styles.pill}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${styles.dot}`} aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
}
