import { MonitorSmartphone, Webhook } from 'lucide-react';
import { BiLogoPostgresql } from 'react-icons/bi';
import { FaCss3Alt } from 'react-icons/fa';
import {
  SiChakraui,
  SiDocker,
  SiExpress,
  SiFigma,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiMui,
  SiNextdotjs,
  SiNodedotjs,
  SiPostman,
  SiPrisma,
  SiReact,
  SiTailwindcss,
  SiTypescript,
} from 'react-icons/si';

type IconComponent = React.ComponentType<{ className?: string }>;

type SkillIcon = {
  Icon: IconComponent;
  color: string;
  className?: string;
};

const icons = {
  SiHtml5: { Icon: SiHtml5, color: 'text-brand-html' },
  FaCss3Alt: { Icon: FaCss3Alt, color: 'text-brand-css', className: 'scale-120' },
  SiJavascript: { Icon: SiJavascript, color: 'text-brand-javascript' },
  SiTypescript: { Icon: SiTypescript, color: 'text-brand-typescript' },
  SiReact: { Icon: SiReact, color: 'text-brand-react' },
  SiNextdotjs: { Icon: SiNextdotjs, color: 'text-brand-nextjs' },
  SiTailwindcss: { Icon: SiTailwindcss, color: 'text-brand-tailwind' },
  SiChakraui: { Icon: SiChakraui, color: 'text-brand-chakra' },
  SiMui: { Icon: SiMui, color: 'text-brand-mui' },
  SiNodedotjs: { Icon: SiNodedotjs, color: 'text-brand-node' },
  SiExpress: { Icon: SiExpress, color: 'text-brand-express' },
  BiLogoPostgresql: { Icon: BiLogoPostgresql, color: 'text-brand-postgresql', className: 'scale-120' },
  SiPrisma: { Icon: SiPrisma, color: 'text-brand-prisma' },
  SiGit: { Icon: SiGit, color: 'text-brand-git' },
  SiGithub: { Icon: SiGithub, color: 'text-brand-github' },
  SiPostman: { Icon: SiPostman, color: 'text-brand-postman' },
  SiFigma: { Icon: SiFigma, color: 'text-brand-figma' },
  SiDocker: { Icon: SiDocker, color: 'text-brand-docker' },
  MonitorSmartphone: { Icon: MonitorSmartphone, color: 'text-primary' },
  Webhook: { Icon: Webhook, color: 'text-primary' },
} satisfies Record<string, SkillIcon>;

export type SkillIconName = keyof typeof icons;

export const skillIcons: Record<SkillIconName, SkillIcon> = icons;