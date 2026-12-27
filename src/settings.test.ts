import { describe, expect, it } from 'vitest';
import { normalizeSettings } from './storage';
import { defaultSettings } from './types';

describe('settings', () => {
  it('starts at up to 10, addition, four choices, five questions, Hebrew, and quiet', () => {
    expect(defaultSettings).toEqual({
      grade: 'k',
      topic: 'add10',
      range: 10,
      operation: 'add',
      answerMode: 'choices',
      length: 5,
      language: 'he',
      sound: false,
    });
  });

  it('keeps a saved choice and drops a broken one', () => {
    expect(
      normalizeSettings({
        range: 100,
        operation: 'both',
        answerMode: 'type',
        length: 'free',
        language: 'en',
        sound: true,
        extra: true,
      }),
    ).toEqual({
      grade: '2',
      topic: 'both100',
      range: 100,
      operation: 'both',
      answerMode: 'type',
      length: 10,
      language: 'en',
      sound: true,
    });
    expect(
      normalizeSettings({ topic: 'to10000', length: 'free' }),
    ).toMatchObject({ topic: 'both10000', length: 10 });

    expect(normalizeSettings({ range: 7, length: 12, language: 'fr' })).toEqual(
      defaultSettings,
    );
  });
});
