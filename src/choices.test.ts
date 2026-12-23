import { describe, expect, it } from 'vitest';
import { buildChoices } from './choices';
import { generateProblem } from './generate';
import type { Equation, RangeLimit } from './types';

function mulberry32(seed: number) {
  let state = seed;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let next = Math.imul(state ^ (state >>> 15), 1 | state);
    next = (next + Math.imul(next ^ (next >>> 7), 61 | next)) ^ next;
    return ((next ^ (next >>> 14)) >>> 0) / 4294967296;
  };
}

describe('buildChoices', () => {
  it('builds four different answers, one of them right, none below zero', () => {
    const ranges: RangeLimit[] = [10, 100, 1000];
    for (const range of ranges) {
      for (let seed = 1; seed <= 25; seed += 1) {
        const rng = mulberry32(seed);
        const equation = generateProblem(range, 'both', rng);
        const choices = buildChoices(equation, range, rng);
        expect(choices).toHaveLength(4);
        expect(new Set(choices).size).toBe(4);
        expect(
          choices.filter((choice) => choice === equation.answer),
        ).toHaveLength(1);
        expect(choices.every((choice) => choice >= 0)).toBe(true);
      }
    }
  });

  it('draws the other three from the planned misses for 8 + 5', () => {
    const equation: Equation = { a: 8, b: 5, op: 'add', answer: 13 };
    const allowed = new Set([13, 14, 12, 15, 11, 8, 5, 3]);
    for (let seed = 1; seed <= 20; seed += 1) {
      const choices = buildChoices(equation, 10, mulberry32(seed));
      expect(choices.every((choice) => allowed.has(choice))).toBe(true);
    }
  });

  it('fills 0 + 0 from 1, 2, and 3', () => {
    const choices = buildChoices(
      { a: 0, b: 0, op: 'add', answer: 0 },
      10,
      () => 0,
    );
    expect(new Set(choices)).toEqual(new Set([0, 1, 2, 3]));
  });

  it('keeps the same four numbers for the same draw', () => {
    const equation: Equation = { a: 6, b: 3, op: 'add', answer: 9 };
    const first = buildChoices(equation, 10, mulberry32(4));
    const second = buildChoices(equation, 10, mulberry32(4));
    expect(second).toEqual(first);
  });
});
