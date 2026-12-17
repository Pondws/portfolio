import { routing } from "@/i18n/routing";
import type { SkillIconName } from '@/lib/skill-icons';

export type Locale = (typeof routing.locales)[number]

export type LocalizedText = Record<Locale, string>

export type ProjectType = 'Frontend' | 'Fullstack' | 'Backend'

export interface Project {
  slug: string;
  // type: ProjectType;
  title: LocalizedText;
  summary: LocalizedText;
  tech: string[];
  cover?: string;
  demoUrl?: string;
  codeUrl?: string;
}

export interface Profile {
  nickname: string;
  fullName: LocalizedText;
  email: string;
  photo: string;
  resume: string;
  github: string;
  linkedin: string;
}

export type AboutFactId = 'experience' | 'learning' | 'location' | 'education' | 'goal';

export interface AboutFact {
  id: AboutFactId;
  value?: LocalizedText;
  detail: LocalizedText;
  stack?: string[];
}

export interface About {
  lead: LocalizedText;
  body: LocalizedText;
  facts: AboutFact[];
}

export type SkillCategory = 'frontend' | 'backend' | 'tool';

export interface Skill {
  name: string;
  category: SkillCategory;
  icon: SkillIconName;
}

export interface ExperienceItem {
  company: string;
  role: LocalizedText;
  start: string;
  end?: string;
  points: LocalizedText[];
}