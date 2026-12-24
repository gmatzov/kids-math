import { describe, expect, it } from 'vitest';
import { formatEquation, generateProblem } from './generate';
import type { Equation, RangeLimit } from './types';

function from(values: number[]) {
  let index = 0;
  return () => {
    const value = values[Math.min(index, values.length - 1)];
    index += 1;
    return value;
  };
}

function mulberry32(seed: number) {
  let state = seed;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let next = Math.imul(state ^ (state >>> 15), 1 | state);
    next = (next + Math.imul(next ^ (next >>> 7), 61 | next)) ^ next;
    return ((next ^ (next >>> 14)) >>> 0) / 4294967296;
  };
}

describe('generateProblem', () => {
  it('keeps addition inside the cap, including zero and the cap as a sum', () => {
    const low = generateProblem(10, 'add', from([0, 0]));
    const high = generateProblem(10, 'add', from([0.999, 0.999]));
    expect(low).toEqual({ a: 0, b: 0, op: 'add', answer: 0 });
    expect(high).toEqual({ a: 10, b: 0, op: 'add', answer: 10 });
  });

  it('never adds past the cap', () => {
    const ranges: RangeLimit[] = [10, 100, 1000];
    for (const range of ranges) {
      for (let seed = 1; seed <= 40; seed += 1) {
        const problem = generateProblem(range, 'add', mulberry32(seed));
        expect(problem.a).toBeGreaterThanOrEqual(0);
        expect(problem.b).toBeGreaterThanOrEqual(0);
        expect(problem.a).toBeLessThanOrEqual(range);
        expect(problem.b).toBeLessThanOrEqual(range);
        expect(problem.answer).toBe(problem.a + problem.b);
        expect(problem.answer).toBeGreaterThanOrEqual(0);
        expect(problem.answer).toBeLessThanOrEqual(range);
      }
    }
  });

  it('never subtracts past zero', () => {
    const ranges: RangeLimit[] = [10, 100, 1000];
    for (const range of ranges) {
      for (let seed = 1; seed <= 40; seed += 1) {
        const problem = generateProblem(range, 'subtract', mulberry32(seed));
        expect(problem.a).toBeGreaterThanOrEqual(0);
        expect(problem.a).toBeLessThanOrEqual(range);
        expect(problem.b).toBeGreaterThanOrEqual(0);
        expect(problem.b).toBeLessThanOrEqual(problem.a);
        expect(problem.answer).toBe(problem.a - problem.b);
        expect(problem.answer).toBeGreaterThanOrEqual(0);
        expect(problem.answer).toBeLessThanOrEqual(range);
      }
    }
  });

  it('can subtract a number from itself or subtract zero', () => {
    expect(
      generateProblem(10, 'subtract', from([5.5 / 11, 0.999])),
    ).toMatchObject({
      a: 5,
      b: 5,
      answer: 0,
    });
    expect(generateProblem(10, 'subtract', from([3.5 / 11, 0]))).toMatchObject({
      a: 3,
      b: 0,
      answer: 3,
    });
  });

  it('picks addition or subtraction with both', () => {
    expect(generateProblem(10, 'both', from([0.1, 0, 0])).op).toBe('add');
    expect(generateProblem(10, 'both', from([0.8, 4 / 11, 0])).op).toBe(
      'subtract',
    );
  });

  it('keeps every number from 0 through the cap, so 11 never appears up to 10', () => {
    for (let seed = 1; seed <= 200; seed += 1) {
      const problem = generateProblem(10, 'both', mulberry32(seed));
      for (const value of [problem.a, problem.b, problem.answer]) {
        expect(Number.isInteger(value)).toBe(true);
        expect(value).toBeGreaterThanOrEqual(0);
        expect(value).toBeLessThanOrEqual(10);
      }
      if (problem.op === 'add') {
        expect(problem.a + problem.b).toBe(problem.answer);
        expect(problem.answer).toBeLessThanOrEqual(10);
      }
    }
  });

  it('rolls once more when the problem matches the previous one', () => {
    const previous: Equation = { a: 0, b: 0, op: 'add', answer: 0 };
    const next = generateProblem(
      10,
      'add',
      from([0, 0, 1.5 / 11, 0]),
      previous,
    );
    expect(next).toEqual({ a: 1, b: 0, op: 'add', answer: 1 });
  });

  it('keeps sampled numbers inside every range', () => {
    const ranges: RangeLimit[] = [10, 100, 1000];
    for (const range of ranges) {
      for (let seed = 1; seed <= 30; seed += 1) {
        const problem = generateProblem(range, 'both', mulberry32(seed));
        expect(problem.a).toBeGreaterThanOrEqual(0);
        expect(problem.b).toBeGreaterThanOrEqual(0);
        expect(problem.a).toBeLessThanOrEqual(range);
        expect(problem.b).toBeLessThanOrEqual(range);
        expect(problem.answer).toBeGreaterThanOrEqual(0);
        expect(problem.answer).toBeLessThanOrEqual(range);
        if (problem.op === 'subtract')
          expect(problem.b).toBeLessThanOrEqual(problem.a);
      }
    }
  });
});

describe('formatEquation', () => {
  it('stays in the same written form until the answer is shown', () => {
    const equation: Equation = { a: 6, b: 3, op: 'add', answer: 9 };
    expect(formatEquation(equation)).toBe('6 + 3 = ?');
    expect(formatEquation(equation, true)).toBe('6 + 3 = 9');
    expect(formatEquation({ a: 8, b: 5, op: 'subtract', answer: 3 })).toBe(
      '8 − 5 = ?',
    );
  });
});
