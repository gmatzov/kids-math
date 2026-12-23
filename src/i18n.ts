export const languages = ['he', 'en'] as const;

export type Language = (typeof languages)[number];

export const defaultLanguage: Language = 'he';

type Copy = {
  title: string;
};

export const copy: Record<Language, Copy> = {
  he: {
    title: 'חשבון',
  },
  en: {
    title: 'Math',
  },
};

export function text(language: Language): Copy {
  return copy[language];
}
