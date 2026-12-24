import { describe, expect, it } from 'vitest';
import { buildHint, hintSentence, type HintToken } from './hint';
import type { Equation } from './types';

function problem(a: number, b: number, op: Equation['op']): Equation {
  return { a, b, op, answer: op === 'add' ? a + b : a - b };
}

function tally(tokens: HintToken[]) {
  const count = (kind: HintToken['kind'], gone: boolean) =>
    tokens.filter((token) => token.kind === kind && token.gone === gone).length;
  return {
    ones: count('one', false),
    goneOnes: count('one', true),
    tens: count('ten', false),
    goneTens: count('ten', true),
    hundreds: count('hundred', false),
    goneHundreds: count('hundred', true),
    empty: count('empty', false),
  };
}

describe('counting hint', () => {
  it('puts addition into two groups a child can count', () => {
    const hint = buildHint(problem(3, 2, 'add'));
    expect(tally(hint.left)).toMatchObject({ ones: 3, empty: 0 });
    expect(tally(hint.right)).toMatchObject({ ones: 2 });
    expect(hint.left.every((token) => token.group === 'a')).toBe(true);
    expect(hint.right.every((token) => token.group === 'b')).toBe(true);
  });

  it('shows an empty circle for zero', () => {
    const hint = buildHint(problem(0, 4, 'add'));
    expect(tally(hint.left).empty).toBe(1);
    expect(tally(hint.right).ones).toBe(4);
    expect(tally(buildHint(problem(0, 0, 'add')).right).empty).toBe(1);
  });

  it('keeps numbers up to 10 as single circles', () => {
    expect(tally(buildHint(problem(10, 0, 'add')).left).ones).toBe(10);
    expect(tally(buildHint(problem(10, 0, 'add')).left).tens).toBe(0);
  });

  it('crosses out the circles taken away', () => {
    const hint = buildHint(problem(7, 2, 'subtract'));
    expect(tally(hint.left)).toMatchObject({ ones: 5, goneOnes: 2 });
    expect(hint.right).toEqual([]);
  });

  it('opens a ten when the ones are not enough', () => {
    expect(tally(buildHint(problem(30, 1, 'subtract')).left)).toMatchObject({
      tens: 2,
      ones: 9,
      goneOnes: 1,
    });
  });

  it('crosses out whole tens when that is enough', () => {
    expect(tally(buildHint(problem(100, 40, 'subtract')).left)).toMatchObject({
      tens: 6,
      goneTens: 4,
      ones: 0,
      hundreds: 0,
    });
  });

  it('groups bigger numbers into tens and hundreds', () => {
    const hint = buildHint(problem(23, 14, 'add'));
    expect(tally(hint.left)).toMatchObject({ tens: 2, ones: 3 });
    expect(tally(hint.right)).toMatchObject({ tens: 1, ones: 4 });
    expect(tally(buildHint(problem(1000, 0, 'subtract')).left).hundreds).toBe(
      10,
    );
  });

  it('says the count and the answer in short words', () => {
    expect(hintSentence(problem(3, 2, 'add'), 'he')).toBe(
      'ספרו 3 ועוד 2. התשובה 5',
    );
    expect(hintSentence(problem(7, 2, 'subtract'), 'en')).toBe(
      'Start with 7. Take away 2. 5 left',
    );
  });
});
