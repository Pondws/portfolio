import { getTranslations } from 'next-intl/server';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Tile } from '@/components/ui/tile';
import { skills } from '@/content/skills';
import { skillIcons } from '@/lib/skill-icons';
import { Skill, SkillCategory } from '@/types/content';

const FILTERS = ['all', 'frontend', 'backend', 'tool'] as const;
type Filter = (typeof FILTERS)[number];

function skillsFor(filter: Filter) {
  return filter === 'all' ? skills : skills.filter((s) => s.category === (filter as SkillCategory));
}

function SkillCard({ skill }: { skill: Skill }) {
  const { Icon, color } = skillIcons[skill.icon];

  return (
    <Tile
      as="li"
      style={{ '--brand': color } as React.CSSProperties}
      className="group flex flex-col items-center gap-3 px-3 py-6 text-center transition-transform"
    >
      <Icon className="size-8 transition-colors text-(--brand)" aria-hidden />
      <span className="text-sm font-medium text-foreground sm:text-base">{skill.name}</span>
    </Tile>
  );
}

export async function Skills() {
  const t = await getTranslations('Skills');

  return (
    <section id="skills" aria-labelledby="skills-title">
      <Tabs defaultValue="all" className="gap-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 id="skills-title" className="font-heading text-3xl font-bold text-foreground sm:text-4xl">
            {t('title')}
          </h2>

          <TabsList
            aria-label={t('filterLabel')}
            className="min-h-12 w-full justify-start overflow-x-auto bg-card p-1 sm:w-auto gap-1"
          >
            {FILTERS.map((f) => (
              <TabsTrigger
                key={f}
                value={f}
                className="rounded-lg px-3 text-base aria-selected:bg-primary aria-selected:text-primary-foreground data-[state=active]:shadow-none"
              >
                {t(f)}
                <span className="hidden opacity-70 sm:inline">{skillsFor(f).length}</span>
              </TabsTrigger>
            ))}
          </TabsList>
        </div>

        {FILTERS.map((f) => (
          <TabsContent key={f} value={f}>
            <ul className="grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-9">
              {skillsFor(f).map((skill) => (
                <SkillCard key={skill.name} skill={skill} />
              ))}
            </ul>
          </TabsContent>
        ))}
      </Tabs>
    </section>
  );
}

