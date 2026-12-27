import type { Language } from './i18n';
import type { GradeId, Operation, TopicId } from './types';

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

export function gradeGames(grade: GradeId): TopicId[] {
  switch (grade) {
    case 'k':
      return ['more', 'add10'];
    case '1':
      return [
        'add10',
        'sub10',
        'add20',
        'sub20',
        'tens',
        'sequence',
        'missing',
      ];
    case '2':
      return ['to100', 'sequence2', 'groups', 'to1000'];
    case '3':
      return ['times', 'share', 'jump', 'to10000'];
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
    topic === 'to100' ||
    topic === 'sequence2' ||
    topic === 'groups' ||
    topic === 'to1000'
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
    to100: '27 + 15',
    to1000: '200 + 300',
    sequence: '2, 4, 6, ?',
    sequence2: '4, 8, 12, ?',
    missing: '6 + □ = 10',
    groups: '3 × 4',
    share: '12 ÷ 3',
    times: '7 × 8',
    jump: '64, 66, 68',
    to10000: '3000 + 2000',
  };
  return examples[topic];
}

export function topicLabel(topic: TopicId, language: Language): string {
  const he: Record<TopicId, string> = {
    more: 'איפה יש יותר',
    add10: 'חיבור עד 10',
    sub10: 'חיסור עד 10',
    both10: '+ − עד 10',
    add20: 'חיבור עד 20',
    sub20: 'חיסור עד 20',
    both20: '+ − עד 20',
    tens: 'עשרות',
    to100: 'עד 100',
    to1000: 'עד 1000',
    sequence: 'סדרות',
    sequence2: 'סדרות',
    missing: 'מספר חסר',
    groups: 'כפולות',
    share: 'חילוק',
    times: 'לוח הכפל',
    jump: 'מה הקפיצה',
    to10000: 'עד 10000',
  };
  const en: Record<TopicId, string> = {
    more: 'Which has more',
    add10: 'Add to 10',
    sub10: 'Subtract to 10',
    both10: '+ − to 10',
    add20: 'Add to 20',
    sub20: 'Subtract to 20',
    both20: '+ − to 20',
    tens: 'Tens',
    to100: 'Up to 100',
    to1000: 'Up to 1000',
    sequence: 'Sequences',
    sequence2: 'Sequences',
    missing: 'Missing number',
    groups: 'Groups',
    share: 'Sharing',
    times: 'Times table',
    jump: 'Find the jump',
    to10000: 'Up to 10000',
  };
  return language === 'he' ? he[topic] : en[topic];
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
    case 'to100':
    case 'sequence':
    case 'sequence2':
    case 'jump':
    case 'groups':
    case 'share':
    case 'times':
      return 100;
    case 'to1000':
      return 1000;
    case 'to10000':
      return 10000;
  }
}

export function topicOperation(topic: TopicId): Operation | null {
  switch (topic) {
    case 'add10':
    case 'add20':
      return 'add';
    case 'sub10':
    case 'sub20':
      return 'subtract';
    case 'both10':
    case 'both20':
    case 'tens':
    case 'to100':
    case 'to1000':
    case 'to10000':
      return 'both';
    default:
      return null;
  }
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
