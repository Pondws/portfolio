import { Project } from '@/types/content';

export const projects: Project[] = [
  {
    slug: 'order-management-system',
    title: {
      th: 'ระบบจัดการออเดอร์',
      en: 'Order management system'
    },
    summary: {
      th: '',
      en: ''
    },
    tech: ['Next.js', 'Express', 'PostgreSQL'],
    demoUrl: '#',
  },
  {
    slug: 'e-commerce',
    title: {
      th: 'ระบบจัดการออเดอร์',
      en: 'Order management system'
    },
    summary: {
      th: '',
      en: ''
    },
    tech: ['Next.js', 'Express', 'PostgreSQL'],
    demoUrl: '#',
  },
  {
    slug: 'booking-system',
    title: {
      th: '[mock] ระบบจัดการงานของบริษัท',
      en: '[mock] Company task system'
    },
    summary: {
      th: '[mock] พัฒนาหน้าจอจัดการงาน ลดเวลาทำงานซ้ำของทีม',
      en: '[mock] Built task screens that cut repetitive work for the team.',
    },
    tech: ['Next.js', 'NestJS', 'PostgreSQL'],
    demoUrl: '#',
  },
]