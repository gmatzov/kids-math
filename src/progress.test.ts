import { describe, expect, it } from 'vitest';
import { text } from './i18n';
import { progressText } from './progress';

describe('progressText', () => {
  it('counts a fixed round with a total', () => {
    expect(progressText(text('he'), 5, 0)).toBe('1 מתוך 5');
    expect(progressText(text('he'), 5, 1)).toBe('2 מתוך 5');
    expect(progressText(text('en'), 10, 0)).toBe('1 of 10');
  });

  it('counts a round of twenty', () => {
    expect(progressText(text('he'), 20, 0)).toBe('1 מתוך 20');
    expect(progressText(text('en'), 20, 19)).toBe('20 of 20');
  });
});
