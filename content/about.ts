import type { About } from '@/types/content';

export const about: About = {
  lead: {
    th: 'ผมชื่อ [ชื่อจริง นามสกุล] หรือปอนด์ เป็น Frontend Developer ที่ชอบทำหน้าเว็บให้ใช้ง่ายและเร็วบนทุกอุปกรณ์',
    en: "I'm [Full Name], or Pond, a Frontend Developer who builds websites that are easy to use and fast on every device.",
  },
  body: {
    th: '[mock] เริ่มจากฝึกงานที่ [ชื่อบริษัท] แล้วได้รับงาน Freelance ต่อจากทีมเดิม ได้ทำงานจริงตั้งแต่แปลง design เป็นหน้าเว็บไปจนถึงเชื่อมต่อ API ตอนนี้กำลังขยับไปฝั่ง Backend เพื่อดูแลงานได้ครบทั้งระบบ',
    en: '[mock] I started as an intern at [Company] and stayed on as a freelancer with the same team, turning designs into pages and connecting them to APIs. Now I am moving into backend work so I can own features end to end.',
  },
  facts: [
    {
      id: 'experience',
      value: { th: '1 ปี', en: '1 year' },
      detail: {
        th: 'ฝึกงาน [X] + Freelance [Y] เดือน ที่บริษัทเดียวกัน',
        en: '[X] months internship + [Y] months freelance at the same company',
      },
    },
    {
      id: 'learning',
      detail: { th: 'ฝั่ง Backend เพื่อทำงานได้ครบทั้งระบบ', en: 'Backend, to work across the whole stack' },
      stack: ['Node.js', 'Express', 'NestJS', 'Prisma', 'PostgreSQL'],
    },
    {
      id: 'location',
      value: { th: 'สมุทรปราการ', en: 'Samut Prakan, Thailand' },
      detail: { th: 'ทำงานได้ทั้งออฟฟิศ ไฮบริด หรือที่บ้าน', en: 'Open to on-site, hybrid or remote' },
    },
    {
      id: 'education',
      value: { th: '[ชื่อปริญญา] สาขา[ชื่อสาขา]', en: '[Degree] in [Major]' },
      detail: { th: '[ชื่อมหาวิทยาลัย], จบปี [ปีที่จบ]', en: '[University], class of [Year]' },
    },
    {
      id: 'goal',
      value: { th: 'Fullstack Developer', en: 'Fullstack Developer' },
      detail: {
        th: 'อยากดูแลงานตั้งแต่หน้าเว็บ API ไปจนถึงขึ้นระบบจริง',
        en: 'Own features from the UI and API all the way to production',
      },
    },
  ],
};