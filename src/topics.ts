import type { Language } from './i18n';
import type { Operation, TopicId } from './types';

export function topicLabel(topic: TopicId, language: Language): string {
  const he: Record<TopicId, string> = {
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
    missing: 'מספר חסר',
    groups: 'כפולות',
    share: 'חילוק',
    times: 'לוח הכפל',
    jump: 'מה הקפיצה',
    to10000: 'עד 10000',
  };
  const en: Record<TopicId, string> = {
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
    sequence: 'מה הבא?',
    missing: 'מה חסר?',
    groups: 'כמה ביחד?',
    share: 'כמה בכל קבוצה?',
    jump: 'מה הקפיצה?',
  };
  const en: Partial<Record<TopicId, string>> = {
    sequence: 'What is next?',
    missing: 'What is missing?',
    groups: 'How many altogether?',
    share: 'How many in each group?',
    jump: 'What is the jump?',
  };
  return (language === 'he' ? he[topic] : en[topic]) ?? '';
}
