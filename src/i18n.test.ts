import { describe, expect, it } from 'vitest';
import { copy } from './i18n';

describe('labels', () => {
  it('uses the Hebrew and English pairs from the plan', () => {
    expect(copy.he.title).toBe('בואו נשחק');
    expect(copy.en.title).toBe("Let's play");
    expect(copy.he.go).toBe('יאללה');
    expect(copy.en.go).toBe('Come on');
    expect(copy.he.choices).toBe('בחירה');
    expect(copy.he.fourChoices).toBe('4');
    expect(copy.en.choices).toBe('Choice');
    expect(copy.en.fourChoices).toBe('4');
    expect(copy.he.free).toBe('בלי סוף');
    expect(copy.en.free).toBe('No end');
    expect(copy.he.length).toBe('כמה');
    expect(copy.en.length).toBe('How many');
    expect(copy.he.add).toBe('+ חיבור');
    expect(copy.he.subtract).toBe('− חיסור');
    expect(copy.he.home).toBe('בית');
    expect(copy.en.home).toBe('Home');
    expect(copy.he.hint).toBe('עזרה');
    expect(copy.he.count).toBe('ספרו');
    expect(copy.he.questionOf(1, 5)).toBe('יאללה');
    expect(copy.he.questionOf(2, 5)).toBe('עוד פעם');
    expect(copy.en.questionOf(1, 10)).toBe("Let's go");
    expect(copy.en.questionOf(2, 5)).toBe('Another');
    expect(copy.he.correctOf(4, 6)).toBe('4 מתוך 6');
    expect(copy.en.correctOf(4, 6)).toBe('4 of 6');
    expect(copy.he.smaller(2, 5)).toBe('2 קטן מ-5, צריך לפרוט');
    expect(copy.en.smaller(2, 5)).toBe('2 is smaller than 5, Trade');
    expect(copy.he.noTens).toBe('אין עשרות, פורטים מהמאות');
    expect(copy.en.noTens).toBe('No tens, trade from the hundreds');
    expect(copy.he.switchTo).toBe('English');
    expect(copy.en.switchTo).toBe('עברית');
  });
});
