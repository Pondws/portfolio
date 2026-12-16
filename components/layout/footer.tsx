import { ArrowUpRight } from 'lucide-react';
import { getTranslations } from 'next-intl/server';
import { profile } from '@/content/profile';
import { Link } from '@/i18n/navigation';
import { SECTIONS } from '@/lib/sections';
import { Tile } from '../ui/tile';

// const YEAR = 2026;

const linkClass =
  'inline-flex min-h-11 items-center gap-1 text-base text-muted-foreground transition-colors hover:text-foreground';

export async function Footer() {
  const [t, tNav] = await Promise.all([getTranslations('Footer'), getTranslations('Nav')]);
  // const locale = (await getLocale()) as Locale;

  return (
    <footer aria-label={t('label')} className="container mt-12 pb-6">
      <Tile className="flex flex-col gap-8 p-6 sm:p-10">
        <div className="grid grid-cols-2 gap-10 lg:grid-cols-10">
          <div className="col-span-2 flex flex-col gap-2 lg:col-span-3">
            <Link href="/" className="font-heading text-xl font-bold text-foreground">
              Pondws
            </Link>
            <p className="text-base text-muted-foreground">{t('tagline')}</p>
          </div>

          <nav className='lg:col-span-2' aria-labelledby="footer-menu">
            <h2 id="footer-menu" className="text-sm font-semibold text-foreground">
              {t('menu')}
            </h2>
            <ul className="mt-2">
              {SECTIONS.map((id) => (
                <li key={id}>
                  <Link href={`/#${id}`} className={linkClass}>
                    {tNav(id)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="order-last col-span-2 lg:order-0 lg:col-span-3">
            <h2 className="text-sm font-semibold text-foreground">{t('contact')}</h2>
            <ul className="mt-2">
              <li>
                <a href={`mailto:${profile.email}`} className={`${linkClass} break-all`}>
                  {profile.email}
                </a>
              </li>
            </ul>
          </div>

          <div className='lg:col-span-2'>
            <h2 className="text-sm font-semibold text-foreground">{t('social')}</h2>
            <ul className="mt-2">
              <li>
                <a
                  href={`https://github.com/${profile.github}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  GitHub
                  <ArrowUpRight className="size-4" aria-hidden />
                </a>
              </li>
              <li>
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  LinkedIn
                  <ArrowUpRight className="size-4" aria-hidden />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* <div className="flex flex-col gap-2 border-t pt-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>{t('rights', { year: YEAR, name: profile.fullName[locale] })}</p>
          <p>{t('builtWith')}</p>
          <a
            href="#top"
            className="inline-flex min-h-11 items-center gap-1.5 font-medium text-foreground hover:text-primary"
          >
            {t('backToTop')}
            <ArrowUp className="size-4" aria-hidden />
          </a>
        </div> */}
      </Tile>
    </footer>
  );
}