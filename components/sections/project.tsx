import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { getLocale, getTranslations } from 'next-intl/server';
import { Tile } from '@/components/ui/tile';
import { projects } from '@/content/projects';
import type { Locale } from '@/types/content';
import { profile } from '@/content/profile';

export async function Projects() {
  const t = await getTranslations('Projects');
  const locale = (await getLocale()) as Locale;

  return (
    <section id="projects" aria-labelledby="projects-title" className="flex flex-col gap-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2 id="projects-title" className="font-heading text-3xl font-bold text-foreground sm:text-4xl">
          {t('title')}
        </h2>
        <ExternalLink href={`https://github.com/${profile.github}`} label={t('seeAll')} />
      </div>

      <ul className="grid gap-4 lg:grid-cols-3">
        {projects.map((p) => (
          <li key={p.slug}>
            <Tile as="article" className="flex h-full flex-col gap-4 p-3">
              {p.cover ? (
                <div className="relative aspect-16/10 overflow-hidden rounded-2xl bg-muted">
                  <Image
                    src={p.cover}
                    alt={t('coverAlt', { title: p.title[locale] })}
                    fill
                    sizes="(min-width: 1024px) 33vw, 100vw"
                    className="object-cover object-top"
                  />
                </div>
              ) : (
                <div className="flex aspect-16/10 items-center justify-center rounded-2xl bg-muted text-sm text-muted-foreground">
                  {t('coverPlaceholder')}
                </div>
              )}

              <div className="flex flex-1 flex-col gap-3 px-3 pb-3">
                <h3 className="font-heading text-xl font-semibold text-foreground">{p.title[locale]}</h3>
                <p className="text-base leading-relaxed text-muted-foreground">{p.summary[locale]}</p>

                <ul className="flex flex-wrap gap-2">
                  {p.tech.map((name) => (
                    <li key={name} className="rounded-lg bg-muted px-2.5 py-1 text-sm text-foreground">
                      {name}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto flex flex-wrap gap-x-5 pt-2">
                  {p.demoUrl && <ExternalLink href={p.demoUrl} label={t('liveSite')} />}
                  {p.codeUrl && <ExternalLink href={p.codeUrl} label={t('sourceCode')} />}
                </div>
              </div>
            </Tile>
          </li>
        ))}
      </ul>
    </section>
  );
}

function ExternalLink({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group inline-flex min-h-11 items-center gap-1 text-base font-semibold text-primary"
    >
      {label}
      <ArrowUpRight
        className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        aria-hidden
      />
    </a>
  );
}