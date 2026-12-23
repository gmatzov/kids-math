import type { Language } from './i18n';
import { defaultLanguage } from './i18n';

export type RangeLimit = 10 | 100 | 1000;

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
  range: RangeLimit;
  operation: Operation;
  answerMode: AnswerMode;
  length: RoundLength;
  language: Language;
  sound: boolean;
};

export const defaultSettings: Settings = {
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
