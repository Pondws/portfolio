import { ArrowUpRight, Mail } from 'lucide-react';
import { getTranslations } from 'next-intl/server';
import { buttonVariants } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Tile } from '@/components/ui/tile';
import { profile } from '@/content/profile';
import { cn } from '@/lib/utils';

const fieldClass = 'h-11 rounded-xl bg-background px-4 text-base';
const socialClass = 'inline-flex min-h-11 items-center gap-1 font-semibold underline-offset-4 hover:underline';

export async function Contact() {
  const t = await getTranslations('Contact');

  return (
    <section id="contact" aria-labelledby="contact-title" className="flex flex-col gap-6">
      <h2 id="contact-title" className="font-heading text-3xl font-bold text-foreground sm:text-4xl">
        {t('title')}
      </h2>

      <div className="grid gap-4 lg:grid-cols-2">
        <Tile className="flex flex-col gap-6 bg-primary p-6 text-primary-foreground sm:p-10">
          <h3 className="font-heading text-3xl leading-tight font-bold">{t('heading')}</h3>
          <p className="max-w-prose text-lg leading-relaxed text-primary-foreground/85">{t('description')}</p>

          <div className="mt-auto flex flex-col gap-4">
            <a
              href={`mailto:${profile.email}`}
              className={cn(
                buttonVariants({ variant: 'secondary', size: 'lg' }),
                'min-h-12 w-full justify-start gap-3 rounded-xl px-5 text-base font-semibold break-all sm:w-fit',
              )}
            >
              <Mail className="size-5 shrink-0" aria-hidden />
              {profile.email}
            </a>

            <ul className="flex flex-wrap gap-x-6">
              <li>
                <a href={`https://github.com/${profile.github}`} target="_blank" rel="noopener noreferrer" className={socialClass}>
                  GitHub
                  <ArrowUpRight className="size-4" aria-hidden />
                </a>
              </li>
              <li>
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className={socialClass}>
                  LinkedIn
                  <ArrowUpRight className="size-4" aria-hidden />
                </a>
              </li>
            </ul>
          </div>
        </Tile>

        {/* ฟอร์ม: ตอนนี้ทำแค่หน้าตา Phase 3 ค่อยต่อ Server Action กับ Resend */}
        <Tile className="p-6 sm:p-10">
          <form className="flex flex-col gap-5" aria-labelledby="contact-form-title">
            <h3 id="contact-form-title" className="font-heading text-xl font-semibold text-foreground">
              {t('formTitle')}
            </h3>

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="flex flex-col gap-2">
                <Label htmlFor="contact-name">{t('name')}</Label>
                <Input
                  id="contact-name"
                  name="name"
                  autoComplete="name"
                  required
                  placeholder={t('namePlaceholder')}
                  className={fieldClass}
                />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="contact-company">{t('company')}</Label>
                <Input
                  id="contact-company"
                  name="company"
                  autoComplete="organization"
                  placeholder={t('companyPlaceholder')}
                  className={fieldClass}
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor="contact-email">{t('email')}</Label>
              <Input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                placeholder={t('emailPlaceholder')}
                className={fieldClass}
              />
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor="contact-message">{t('message')}</Label>
              <Textarea
                id="contact-message"
                name="message"
                required
                rows={5}
                placeholder={t('messagePlaceholder')}
                className="min-h-32 rounded-xl bg-background px-4 py-3 text-base"
              />
            </div>

            <button
              type="submit"
              className={cn(
                buttonVariants({ size: 'lg' }),
                'min-h-12 w-full rounded-xl text-base font-semibold sm:w-fit sm:px-8',
              )}
            >
              {t('send')}
            </button>
          </form>
        </Tile>
      </div>
    </section>
  );
}