import type { Language } from './i18n';
import type { GradeId, Operation, Settings, TopicId } from './types';

export type Cap = 10 | 20 | 100 | 1000 | 10000;

export type GradeEntry =
  | { kind: 'band'; cap: Cap; topics: [TopicId, TopicId, TopicId] }
  | { kind: 'game'; topic: TopicId };

export function gradeLabel(grade: GradeId, language: Language): string {
  const he: Record<GradeId, string> = {
    k: 'גן חובה',
    '1': 'כיתה א׳',
    '2': 'כיתה ב׳',
    '3': 'כיתה ג׳',
  };
  const en: Record<GradeId, string> = {
    k: 'Kindergarten',
    '1': 'Grade 1',
    '2': 'Grade 2',
    '3': 'Grade 3',
  };
  return language === 'he' ? he[grade] : en[grade];
}

export function capLabel(cap: Cap, language: Language): string {
  const number = cap === 10000 ? '10,000' : String(cap);
  return language === 'he' ? `עד ${number}` : `Up to ${number}`;
}

export function gradeMenu(grade: GradeId): GradeEntry[] {
  switch (grade) {
    case 'k':
      return [
        { kind: 'game', topic: 'more' },
        { kind: 'game', topic: 'add10' },
      ];
    case '1':
      return [
        { kind: 'band', cap: 10, topics: ['add10', 'sub10', 'both10'] },
        { kind: 'band', cap: 20, topics: ['add20', 'sub20', 'both20'] },
        { kind: 'game', topic: 'tens' },
        { kind: 'game', topic: 'sequence' },
        { kind: 'game', topic: 'missing' },
      ];
    case '2':
      return [
        { kind: 'band', cap: 100, topics: ['add100', 'sub100', 'both100'] },
        { kind: 'band', cap: 1000, topics: ['add1000', 'sub1000', 'both1000'] },
        { kind: 'game', topic: 'sequence2' },
        { kind: 'game', topic: 'groups' },
        { kind: 'game', topic: 'share' },
      ];
    case '3':
      return [
        { kind: 'band', cap: 100, topics: ['add100', 'sub100', 'both100'] },
        { kind: 'band', cap: 1000, topics: ['add1000', 'sub1000', 'both1000'] },
        {
          kind: 'band',
          cap: 10000,
          topics: ['add10000', 'sub10000', 'both10000'],
        },
        { kind: 'game', topic: 'sequence2' },
        { kind: 'game', topic: 'jump' },
        { kind: 'game', topic: 'times' },
        { kind: 'game', topic: 'share' },
      ];
  }
}

export function gradeForTopic(topic: TopicId): GradeId {
  if (topic === 'more' || topic === 'add10') return 'k';
  if (
    topic === 'sub10' ||
    topic === 'both10' ||
    topic === 'add20' ||
    topic === 'sub20' ||
    topic === 'both20' ||
    topic === 'tens' ||
    topic === 'sequence' ||
    topic === 'missing'
  ) {
    return '1';
  }
  if (
    topic === 'add100' ||
    topic === 'sub100' ||
    topic === 'both100' ||
    topic === 'add1000' ||
    topic === 'sub1000' ||
    topic === 'both1000' ||
    topic === 'sequence2' ||
    topic === 'groups' ||
    topic === 'share'
  ) {
    return '2';
  }
  return '3';
}

export function topicExample(topic: TopicId): string {
  const examples: Record<TopicId, string> = {
    more: '●● · ●●●',
    add10: '3 + 2',
    sub10: '8 − 2',
    both10: '4 + 3',
    add20: '8 + 5',
    sub20: '13 − 5',
    both20: '8 + 5',
    tens: '30 + 40',
    add100: '38 + 27',
    sub100: '52 − 16',
    both100: '38 + 27',
    add1000: '200 + 300',
    sub1000: '800 − 300',
    both1000: '200 + 300',
    sequence: '2, 4, 6, ?',
    sequence2: '4, 8, 12, ?',
    missing: '6 + □ = 10',
    groups: '3 × 4',
    share: '12 ÷ 3',
    times: '7 × 8',
    jump: '64, 66, 68',
    add10000: '3000 + 2000',
    sub10000: '8000 − 2000',
    both10000: '3000 + 2000',
  };
  return examples[topic];
}

export function topicLabel(topic: TopicId, language: Language): string {
  const he: Record<TopicId, string> = {
    more: 'איפה יש יותר',
    add10: 'חיבור עד 10',
    sub10: 'חיסור עד 10',
    both10: 'חיבור וחיסור עד 10',
    add20: 'חיבור עד 20',
    sub20: 'חיסור עד 20',
    both20: 'חיבור וחיסור עד 20',
    tens: 'עשרות',
    add100: 'חיבור עד 100',
    sub100: 'חיסור עד 100',
    both100: 'חיבור וחיסור עד 100',
    add1000: 'חיבור עד 1000',
    sub1000: 'חיסור עד 1000',
    both1000: 'חיבור וחיסור עד 1000',
    sequence: 'סדרות',
    sequence2: 'סדרות',
    missing: 'מספר חסר',
    groups: 'כפולות',
    share: 'חילוק',
    times: 'לוח הכפל',
    jump: 'מה הקפיצה',
    add10000: 'חיבור עד 10000',
    sub10000: 'חיסור עד 10000',
    both10000: 'חיבור וחיסור עד 10000',
  };
  const en: Record<TopicId, string> = {
    more: 'Which has more',
    add10: 'Add to 10',
    sub10: 'Subtract to 10',
    both10: 'Add and subtract to 10',
    add20: 'Add to 20',
    sub20: 'Subtract to 20',
    both20: 'Add and subtract to 20',
    tens: 'Tens',
    add100: 'Add to 100',
    sub100: 'Subtract to 100',
    both100: 'Add and subtract to 100',
    add1000: 'Add to 1000',
    sub1000: 'Subtract to 1000',
    both1000: 'Add and subtract to 1000',
    sequence: 'Sequences',
    sequence2: 'Sequences',
    missing: 'Missing number',
    groups: 'Groups',
    share: 'Sharing',
    times: 'Times table',
    jump: 'Find the jump',
    add10000: 'Add to 10000',
    sub10000: 'Subtract to 10000',
    both10000: 'Add and subtract to 10000',
  };
  return language === 'he' ? he[topic] : en[topic];
}

export function topicSign(topic: TopicId): string {
  const operation = topicOperation(topic);
  if (operation === 'add') return '+';
  if (operation === 'subtract') return '−';
  if (operation === 'both') return '+ −';
  return '';
}

export function topicMax(topic: TopicId): number {
  switch (topic) {
    case 'more':
    case 'add10':
    case 'sub10':
    case 'both10':
      return 10;
    case 'add20':
    case 'sub20':
    case 'both20':
    case 'missing':
      return 20;
    case 'tens':
    case 'add100':
    case 'sub100':
    case 'both100':
    case 'sequence':
    case 'sequence2':
    case 'jump':
    case 'groups':
    case 'share':
    case 'times':
      return 100;
    case 'add1000':
    case 'sub1000':
    case 'both1000':
      return 1000;
    case 'add10000':
    case 'sub10000':
    case 'both10000':
      return 10000;
  }
}

export function topicOperation(topic: TopicId): Operation | null {
  switch (topic) {
    case 'add10':
    case 'add20':
    case 'add100':
    case 'add1000':
    case 'add10000':
      return 'add';
    case 'sub10':
    case 'sub20':
    case 'sub100':
    case 'sub1000':
    case 'sub10000':
      return 'subtract';
    case 'both10':
    case 'both20':
    case 'tens':
    case 'both100':
    case 'both1000':
    case 'both10000':
      return 'both';
    default:
      return null;
  }
}

export function playSettings(settings: Settings, topic: TopicId): Settings {
  return { ...settings, topic };
}

export function topicPrompt(topic: TopicId, language: Language): string {
  const he: Partial<Record<TopicId, string>> = {
    more: 'איפה יש יותר?',
    sequence: 'מה הבא?',
    sequence2: 'מה הבא?',
    missing: 'מה חסר?',
    groups: 'כמה ביחד?',
    share: 'כמה בכל קבוצה?',
    jump: 'מה הקפיצה?',
  };
  const en: Partial<Record<TopicId, string>> = {
    more: 'Which has more?',
    sequence: 'What is next?',
    sequence2: 'What is next?',
    missing: 'What is missing?',
    groups: 'How many altogether?',
    share: 'How many in each group?',
    jump: 'What is the jump?',
  };
  return (language === 'he' ? he[topic] : en[topic]) ?? '';
}
