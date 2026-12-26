'use client';

import { useState } from 'react';
import { Store } from 'lucide-react';

interface ThemeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
}

export function ThemeImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle,
  loading = 'eager',
}: ThemeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className="w-full h-full flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-light-surface-container to-light-surface-container-highest dark:from-dark-surface-container dark:to-dark-surface-container-highest text-light-on-surface-variant dark:text-dark-on-surface-variant p-4 text-center"
        role="img"
        aria-label={alt}
      >
        <Store className="w-8 h-8 text-light-primary dark:text-dark-primary opacity-80" aria-hidden="true" />
        <span className="font-headline text-title-md text-light-on-surface dark:text-dark-on-surface truncate max-w-full">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={loading}
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
