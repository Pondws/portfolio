import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { getLocale, getTranslations } from 'next-intl/server';
import { buttonVariants } from '@/components/ui/button';
import { Tile } from '@/components/ui/tile';
import { profile } from '@/content/profile';
import { Link } from '@/i18n/navigation';
import { cn } from '@/lib/utils';
import { Locale } from '@/types/content';

export async function Hero() {
  const t = await getTranslations('Hero');
  const locale = (await getLocale()) as Locale;

  return (
    <section aria-labelledby="hero-title" className="grid gap-4 pt-6 lg:grid-cols-[1.35fr_1fr]">
      <Tile className="flex flex-col justify-center gap-7 p-7 sm:p-10 lg:p-14">
        <h1
          id="hero-title"
          className="font-heading text-[34px] leading-tight font-bold tracking-tight text-foreground sm:text-5xl lg:text-[44px]"
        >
          <span className="block">{t('greeting')}</span>
          <span className="block">Frontend Developer</span>
          <span className="block">{t('tagline')}</span>
        </h1>

        <p className="-mt-3 text-lg font-medium text-muted-foreground">{profile.fullName[locale]}</p>

        <p className="max-w-[56ch] text-lg leading-relaxed text-foreground/80 sm:text-[19px]">
          {t('intro')}
        </p>

        <div className="flex flex-wrap gap-3">
          <Link
            href="/#projects"
            className={cn(
              buttonVariants({ size: 'lg' }),
              'group min-h-12 w-full rounded-xl px-6 text-base font-semibold sm:w-auto',
            )}
          >
            {t('viewWork')}
            <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" aria-hidden />
          </Link>
          <a
            href={profile.resume}
            download
            className={cn(
              buttonVariants({ variant: 'outline', size: 'lg' }),
              'min-h-12 w-full rounded-xl px-6 text-base font-semibold sm:w-auto',
            )}
          >
            {t('resume')}
          </a>
        </div>
      </Tile>

      <Tile className="p-3">
        {profile.photo ? (
          <Image
            src={profile.photo}
            alt={t('photoAlt')}
            width={960}
            height={1200}
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="aspect-4/5 w-full rounded-2xl object-cover object-top sm:aspect-16/10 lg:aspect-4/5"
          />
        ) : (
          <div
            role="img"
            aria-label={t('photoAlt')}
            className="flex aspect-4/5 items-center justify-center rounded-2xl bg-muted p-4 text-center text-muted-foreground sm:aspect-16/10 lg:aspect-4/5"
          />
        )}
      </Tile>
    </section>
  );
}