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

export type SkillCategory = 'frontend' | 'backend' | 'tool';

export interface Skill {
  name: string;
  category: SkillCategory;
  /** ชื่อไอคอนใน lib/skill-icons.ts เช่น 'SiReact' */
  icon: SkillIconName;
}