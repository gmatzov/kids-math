import type { Language } from './i18n';
import { defaultLanguage } from './i18n';

export type RangeLimit = 10 | 100 | 1000;

export const gradeIds = ['k', '1', '2', '3'] as const;

export type GradeId = (typeof gradeIds)[number];

export const topicIds = [
  'more',
  'add10',
  'sub10',
  'both10',
  'add20',
  'sub20',
  'both20',
  'tens',
  'to100',
  'to1000',
  'sequence',
  'sequence2',
  'missing',
  'groups',
  'share',
  'times',
  'jump',
  'to10000',
] as const;

export type TopicId = (typeof topicIds)[number];

export type Operation = 'add' | 'subtract' | 'both';

export type AnswerMode = 'choices' | 'type';

export type RoundLength = 'free' | 5 | 10;

export type Op = 'add' | 'subtract';

export type Equation = {
  a: number;
  b: number;
  op: Op;
  answer: number;
};

export type Settings = {
  grade: GradeId;
  topic: TopicId;
  range: RangeLimit;
  operation: Operation;
  answerMode: AnswerMode;
  length: RoundLength;
  language: Language;
  sound: boolean;
};

export const defaultSettings: Settings = {
  grade: 'k',
  topic: 'add10',
  range: 10,
  operation: 'add',
  answerMode: 'choices',
  length: 5,
  language: defaultLanguage,
  sound: false,
};

export const rangeLimits: RangeLimit[] = [10, 100, 1000];

export const operations: Operation[] = ['add', 'subtract', 'both'];

export const answerModes: AnswerMode[] = ['choices', 'type'];

export const roundLengths: RoundLength[] = ['free', 5, 10];
