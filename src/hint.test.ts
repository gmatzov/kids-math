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

  it('stacks subtraction as two groups with a minus between them', () => {
    const hint = buildHint(problem(7, 2, 'subtract'));
    expect(hint.op).toBe('subtract');
    expect(tally(hint.left)).toMatchObject({ ones: 7, goneOnes: 0 });
    expect(tally(hint.right)).toMatchObject({ ones: 2, goneOnes: 0 });
    expect(hint.left.every((token) => token.group === 'a')).toBe(true);
    expect(hint.right.every((token) => token.group === 'b')).toBe(true);
  });

  it('keeps the taken group in its own color', () => {
    expect(tally(buildHint(problem(30, 1, 'subtract')).left)).toMatchObject({
      tens: 3,
      ones: 0,
    });
    expect(tally(buildHint(problem(30, 1, 'subtract')).right)).toMatchObject({
      ones: 1,
    });
    expect(tally(buildHint(problem(100, 40, 'subtract')).right)).toMatchObject({
      tens: 4,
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
    expect(tally(buildHint(problem(1000, 0, 'subtract')).right).empty).toBe(1);
  });

  it('keeps the answer out of the hint until it is shown', () => {
    expect(hintSentence(problem(3, 2, 'add'), 'he')).toBe('ספרו 3 ועוד 2');
    expect(hintSentence(problem(3, 2, 'add'), 'he', true)).toBe(
      'ספרו 3 ועוד 2. התשובה 5',
    );
    expect(hintSentence(problem(7, 2, 'subtract'), 'en')).toBe(
      'Count 7. Take away 2',
    );
  });
});
