import { MonitorSmartphone, Webhook } from 'lucide-react';
import {
  SiChakraui,
  SiCss,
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
  SiPostgresql,
  SiPostman,
  SiPrisma,
  SiReact,
  SiTailwindcss,
  SiTypescript,
} from 'react-icons/si';

type IconComponent = React.ComponentType<{ className?: string }>;

// สีแบรนด์อ้างอิงจาก simple-icons.org ใช้ตอน hover
export const skillIcons = {
  SiHtml5: { Icon: SiHtml5, color: '#E34F26' },
  SiCss: { Icon: SiCss, color: '#663399' },
  SiJavascript: { Icon: SiJavascript, color: '#F7DF1E' },
  SiTypescript: { Icon: SiTypescript, color: '#3178C6' },
  SiReact: { Icon: SiReact, color: '#61DAFB' },
  SiNextdotjs: { Icon: SiNextdotjs, color: '#000000' },
  SiTailwindcss: { Icon: SiTailwindcss, color: '#06B6D4' },
  SiChakraui: { Icon: SiChakraui, color: '#319795' },
  SiMui: { Icon: SiMui, color: '#007FFF' },
  SiNodedotjs: { Icon: SiNodedotjs, color: '#5FA04E' },
  SiExpress: { Icon: SiExpress, color: '#000000' },
  SiPostgresql: { Icon: SiPostgresql, color: '#4169E1' },
  SiPrisma: { Icon: SiPrisma, color: '#2D3748' },
  SiGit: { Icon: SiGit, color: '#F05032' },
  SiGithub: { Icon: SiGithub, color: '#181717' },
  SiPostman: { Icon: SiPostman, color: '#FF6C37' },
  SiFigma: { Icon: SiFigma, color: '#F24E1E' },
  SiDocker: { Icon: SiDocker, color: '#2496ED' },
  // ไม่มีโลโก้แบรนด์ ใช้ไอคอนจาก lucide กับสี primary ของเว็บ
  MonitorSmartphone: { Icon: MonitorSmartphone, color: 'var(--primary)' },
  Webhook: { Icon: Webhook, color: 'var(--primary)' },
} satisfies Record<string, { Icon: IconComponent; color: string }>;

export type SkillIconName = keyof typeof skillIcons;