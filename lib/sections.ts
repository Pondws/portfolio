export const SECTIONS = ['about', 'skills', 'projects', 'experience', 'contact'] as const;

export type SectionId = (typeof SECTIONS)[number];