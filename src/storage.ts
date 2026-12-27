import {
  answerModes,
  defaultSettings,
  operations,
  rangeLimits,
  roundLengths,
  gradeIds,
  topicIds,
  type GradeId,
  type Operation,
  type RangeLimit,
  type Settings,
  type TopicId,
} from './types';
import { gradeForTopic } from './topics';
import { languages, type Language } from './i18n';

const storageKey = 'kids-math-settings';

function oneOf<T>(value: unknown, allowed: readonly T[], fallback: T): T {
  return allowed.some((item) => item === value) ? (value as T) : fallback;
}

function topicFromOlder(range: RangeLimit, operation: Operation): TopicId {
  if (range === 1000) return 'both1000';
  if (range === 100) return 'both100';
  if (operation === 'subtract') return 'sub10';
  if (operation === 'both') return 'both10';
  return 'add10';
}

function migrateTopic(value: unknown): unknown {
  if (value === 'to100') return 'both100';
  if (value === 'to1000') return 'both1000';
  if (value === 'to10000') return 'both10000';
  return value;
}

function migrateLength(value: unknown): unknown {
  if (value === 'free') return 10;
  return value;
}

export function normalizeSettings(value: unknown): Settings {
  const record =
    value && typeof value === 'object' ? (value as Partial<Settings>) : {};
  const range = oneOf(record.range, rangeLimits, defaultSettings.range);
  const operation = oneOf(
    record.operation,
    operations,
    defaultSettings.operation,
  );
  const topic = oneOf(
    migrateTopic(record.topic),
    topicIds,
    topicFromOlder(range, operation),
  );
  return {
    grade: oneOf<GradeId>(record.grade, gradeIds, gradeForTopic(topic)),
    topic,
    range,
    operation,
    answerMode: oneOf(
      record.answerMode,
      answerModes,
      defaultSettings.answerMode,
    ),
    length: oneOf(
      migrateLength(record.length),
      roundLengths,
      defaultSettings.length,
    ),
    language: oneOf<Language>(
      record.language,
      languages,
      defaultSettings.language,
    ),
    sound:
      typeof record.sound === 'boolean' ? record.sound : defaultSettings.sound,
  };
}

export function loadSettings(): Settings {
  try {
    const raw = localStorage.getItem(storageKey);
    if (!raw) return defaultSettings;
    return normalizeSettings(JSON.parse(raw));
  } catch {
    return defaultSettings;
  }
}

export function saveSettings(settings: Settings) {
  localStorage.setItem(storageKey, JSON.stringify(settings));
}
