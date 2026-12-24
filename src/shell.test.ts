import { describe, expect, it } from 'vitest';
import { defaultLanguage, text } from './i18n';

describe('shell', () => {
  it('opens in Hebrew', () => {
    expect(defaultLanguage).toBe('he');
    expect(text('he').title).toBe('יאללה לחשב');
  });

  it('keeps an English title beside the Hebrew one', () => {
    expect(text('en').title).toBe("Let's count");
  });
});
