import { LocaleSwitcher } from "@/app/[locale]/locale-switcher";
import { cn } from "@/lib/utils";
import { getTranslations } from "next-intl/server";
import Link from "next/link";
import { MobileMenu } from "./mobile-menu";
import { buttonVariants } from "../ui/button";
import { SECTIONS } from '@/lib/sections';

export async function Navbar() {
  const t = await getTranslations('Nav');
  const items = SECTIONS.map((id) => ({ id, label: t(id) }));

  return (
    <header className="container sticky top-4 z-50">
      <nav
        aria-label={t('label')}
        className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white/90 py-2 pr-2 pl-5 shadow-sm backdrop-blur"
      >
        <Link
          href="/"
          className="font-heading mr-auto text-lg font-bold text-slate-900"
        >
          Pondws
        </Link>

        <ul className="hidden lg:flex items-center gap-1">
          {items.map((item) => (
            <li key={item.id}>
              <Link
                href={`/#${item.id}`}
                className={
                  item.id === 'contact'
                    ? cn(buttonVariants({ size: 'lg' }), 'ml-2 min-h-10 px-5')
                    : buttonVariants({ variant: 'ghost', size: 'lg', className: 'min-h-10 text-slate-700' })
                }
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <LocaleSwitcher />

        <MobileMenu
          items={items}
          openLabel={t('openMenu')}
          closeLabel={t('closeMenu')}
        />
      </nav>
    </header>
  )
}