'use client';

import { motion } from 'motion/react';
import { useLocale } from 'next-intl';
import { useRouter } from 'next/navigation';
import { cn } from '@/lib/utils';

const localesList = [
  { key: 'en', label: 'EN' },
  { key: 'ar', label: 'AR' },
  { key: 'fr', label: 'FR' },
];

export const LocaleSwitcher = ({ className }: { className?: string }) => {
  const locale = useLocale();
  const router = useRouter();

  const handleClick = (newLocale: string) => {
    console.log('Switching to locale:', newLocale);
    document.cookie = `NEXT_LOCALE=${newLocale}; path=/; max-age=31536000`;
    router.refresh();
  };

  return (
    <div
      className={cn(
        'relative isolate flex gap-1 justify-center items-center h-7 rounded-full bg-background p-1 ring-1 ring-border',
        className,
      )}
    >
      {localesList.map(({ key, label }) => {
        const isActive = key === locale;
        return (
          <button
            key={key}
            type="button"
            aria-label={label}
            className="relative h-6 w-6  rounded-full"
            onClick={() => handleClick(key)}
          >
            {isActive && (
              <motion.div
                className="absolute inset-0 rounded-full bg-secondary"
                layoutId="activeLocale"
                transition={{ type: 'spring', duration: 0.5 }}
              />
            )}
            <span
              className={cn(
                'relative z-10 m-auto flex h-full w-full items-center justify-center text-xs font-medium',
                isActive ? 'text-foreground' : 'text-muted-foreground',
              )}
            >
              {label}
            </span>
          </button>
        );
      })}
    </div>
  );
};
