import { getLocale, getTranslations } from 'next-intl/server';
import { Tile } from '@/components/ui/tile';
import { about } from '@/content/about';
import { cn } from '@/lib/utils';
import type { Locale } from '@/types/content';

export async function About() {
  const t = await getTranslations('About');
  const locale = (await getLocale()) as Locale;

  return (
    <section id="about" aria-labelledby="about-title" className="flex flex-col gap-6">
      <h2 id="about-title" className="font-heading text-3xl font-bold text-foreground sm:text-4xl">
        {t('title')}
      </h2>

      <div className="grid gap-4 sm:grid-cols-6 lg:grid-cols-3">
        <Tile className="flex flex-col justify-between gap-6 p-6 sm:col-span-3 sm:row-span-2 sm:p-7 lg:col-span-2 lg:p-10">
          <div className="flex flex-col gap-4">
            <p className="font-heading text-xl leading-snug font-semibold text-foreground lg:text-3xl">
              {about.lead[locale]}
            </p>
            <p className="max-w-prose leading-relaxed text-muted-foreground lg:text-lg">{about.body[locale]}</p>
          </div>
        </Tile>

        {about.facts.map((fact, i) => (
          <Tile
            key={fact.id}
            as="article"
            className={cn(
              'flex flex-col gap-2 p-6 lg:col-span-1 lg:p-7',
              i < 2 ? 'sm:col-span-3' : 'sm:col-span-2',
            )}
          >
            <h3 className="mt-2 font-heading text-xl font-semibold text-foreground lg:text-2xl">
              {t(`facts.${fact.id}`)}
            </h3>
            {fact.value && <p className="text-lg font-medium text-foreground">{fact.value[locale]}</p>}
            <p className="leading-relaxed text-muted-foreground">{fact.detail[locale]}</p>
            {fact.stack && (
              <ul className="mt-1 flex flex-wrap gap-2" aria-label={t('stackLabel')}>
                {fact.stack.map((name) => (
                  <li key={name} className="rounded-lg bg-muted px-3 py-2 text-sm leading-none font-medium">
                    {name}
                  </li>
                ))}
              </ul>
            )}
          </Tile>
        ))}
      </div>
    </section>
  );
}