import { describe, expect, it } from 'vitest';
import { text } from './i18n';
import { progressText } from './progress';

describe('progressText', () => {
  it('counts a fixed round with a total', () => {
    expect(progressText(text('he'), 5, 0)).toBe('יאללה');
    expect(progressText(text('he'), 5, 1)).toBe('עוד פעם');
    expect(progressText(text('en'), 10, 0)).toBe("Let's go");
  });

  it('leaves the total off a free round', () => {
    expect(progressText(text('he'), 'free', 3)).toBe('עוד פעם');
    expect(progressText(text('en'), 'free', 3)).toBe('Another');
  });
});
