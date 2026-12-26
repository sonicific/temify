import type { ThemeBadgeVariant } from '@/lib/themes';

const DOT_COLORS: Record<ThemeBadgeVariant, string> = {
  new: 'bg-success',
  'first-sales': 'bg-light-tertiary dark:bg-dark-tertiary',
  'early-sales': 'bg-light-primary dark:bg-dark-primary',
  'best-seller': 'bg-light-primary-container dark:bg-dark-primary-container',
};

export function ThemeBadge({
  label,
  variant,
}: {
  label: string;
  variant: ThemeBadgeVariant;
}) {
  return (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface font-label text-label-sm shrink-0 whitespace-nowrap">
      <span className={`w-1.5 h-1.5 rounded-full ${DOT_COLORS[variant]}`} aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
}
