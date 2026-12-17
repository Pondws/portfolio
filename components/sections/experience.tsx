import { getFormatter, getLocale, getTranslations } from 'next-intl/server';
import { Tile } from '@/components/ui/tile';
import { experience } from '@/content/experience';
import { cn } from '@/lib/utils';
import type { Locale } from '@/types/content';

export async function Experience() {
  const [t, format] = await Promise.all([getTranslations('Experience'), getFormatter()]);
  const locale = (await getLocale()) as Locale;

  // '2026-03' → 'มี.ค. 2569' หรือ 'Mar 2026'
  const month = (ym: string) =>
    format.dateTime(new Date(`${ym}-01T00:00:00Z`), { month: 'short', year: 'numeric', timeZone: 'UTC' });

  return (
    <section id="experience" aria-labelledby="experience-title" className="flex flex-col gap-6">
      <h2 id="experience-title" className="font-heading text-3xl font-bold text-foreground sm:text-4xl">
        {t('title')}
      </h2>

      <Tile className="p-6 sm:p-10">
        <ol>
          {experience.map((item, i) => {
            const current = !item.end;
            const last = i === experience.length - 1;

            return (
              <li key={`${item.company}-${item.start}`} className="flex gap-5 sm:gap-8">
                {/* เส้น timeline: จุด + เส้นลากลงไปหารายการถัดไป */}
                <div className="flex flex-col items-center" aria-hidden>
                  <span
                    className={cn(
                      'mt-1.5 size-4 shrink-0 rounded-full',
                      current ? 'bg-primary ring-4 ring-primary/20' : 'border-2 border-border bg-card',
                    )}
                  />
                  {!last && <span className="mt-2 w-0.5 flex-1 bg-border" />}
                </div>

                <div className={cn('grid flex-1 gap-3 lg:grid-cols-12 lg:gap-8', !last && 'pb-10')}>
                  <p className="text-sm font-medium text-muted-foreground lg:col-span-3 lg:pt-1">
                    <time dateTime={item.start}>{month(item.start)}</time>
                    {' – '}
                    {item.end ? <time dateTime={item.end}>{month(item.end)}</time> : t('present')}
                  </p>

                  <div className="flex flex-col gap-1 lg:col-span-4">
                    <h3 className="font-heading text-xl font-semibold text-foreground">{item.role[locale]}</h3>
                    <p className="text-base text-muted-foreground">{item.company}</p>
                    {current && (
                      <span className="mt-1 w-fit rounded-lg bg-accent px-2.5 py-1 text-sm font-medium text-primary">
                        {t('current')}
                      </span>
                    )}
                  </div>

                  <ul className="flex list-disc flex-col gap-1.5 pl-5 text-base leading-relaxed text-muted-foreground lg:col-span-5">
                    {item.points.map((point) => (
                      <li key={point[locale]}>{point[locale]}</li>
                    ))}
                  </ul>
                </div>
              </li>
            );
          })}
        </ol>
      </Tile>
    </section>
  );
}