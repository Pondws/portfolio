'use client';

import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { cn } from '@/lib/utils';

export function LocaleSwitcher() {
  const locale = useLocale();
  const pathname = usePathname();
  const t = useTranslations("Nav");

  return (
    <div role="group" aria-label={t('language')} className="flex rounded-xl bg-slate-100 p-1">
      {routing.locales.map((l) => {
        const active = l === locale;
        return (
          <Link
            key={l}
            href={pathname}
            locale={l}
            lang={l}
            aria-current={active ? 'true' : undefined}
            className={cn(
              'flex min-h-9 items-center rounded-lg px-3 text-sm font-semibold transition-colors',
              active ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900',
            )}
          >
            {l.toUpperCase()}
          </Link>
        )
      })}
    </div>
  )
}