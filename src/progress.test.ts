import { describe, expect, it } from 'vitest';
import { text } from './i18n';
import { progressText } from './progress';

describe('progressText', () => {
  it('counts a fixed round with a total', () => {
    expect(progressText(text('he'), 5, 0)).toBe('1 מתוך 5');
    expect(progressText(text('he'), 5, 1)).toBe('2 מתוך 5');
    expect(progressText(text('en'), 10, 0)).toBe('1 of 10');
  });

  it('leaves the total off a free round', () => {
    expect(progressText(text('he'), 'free', 3)).toBe('תרגיל 4');
    expect(progressText(text('en'), 'free', 3)).toBe('Question 4');
  });
});
