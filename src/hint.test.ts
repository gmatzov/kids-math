import { describe, expect, it } from 'vitest';
import { hintPicture } from './hint';
import type { Equation } from './types';

function problem(a: number, b: number, op: Equation['op']): Equation {
  return { a, b, op, answer: op === 'add' ? a + b : a - b };
}

describe('hintPicture', () => {
  it('draws two ball groups for addition up to 10 and does not write the sum', () => {
    expect(hintPicture(problem(4, 3, 'add'), 10)).toEqual({
      kind: 'balls',
      sign: '+',
      left: { count: 4, crossed: 0 },
      right: { count: 3, crossed: 0 },
    });
  });

  it('crosses out the subtracted balls and leaves a zero group empty', () => {
    expect(hintPicture(problem(5, 2, 'subtract'), 10)).toMatchObject({
      kind: 'balls',
      left: { count: 5, crossed: 2 },
      right: null,
    });
    expect(hintPicture(problem(0, 0, 'add'), 10)).toMatchObject({
      left: { count: 0, crossed: 0 },
      right: { count: 0, crossed: 0 },
    });
  });

  it('uses rods and dots up to 100, and opens one rod when it must', () => {
    expect(hintPicture(problem(34, 12, 'add'), 100)).toMatchObject({
      kind: 'rods',
      sign: '+',
      left: { rods: 3, dots: 4, openedDots: 0 },
      right: { rods: 1, dots: 2, openedDots: 0 },
    });
    expect(hintPicture(problem(42, 17, 'subtract'), 100).kind).toBe('rods');
    const borrowed = hintPicture(problem(42, 17, 'subtract'), 100);
    if (borrowed.kind !== 'rods') throw new Error('expected rods');
    expect(borrowed.left).toMatchObject({
      rods: 3,
      dots: 2,
      openedDots: 10,
      crossedRods: 1,
      crossedDots: 7,
    });
    const plain = hintPicture(problem(46, 12, 'subtract'), 100);
    if (plain.kind !== 'rods') throw new Error('expected rods');
    expect(plain.left.openedDots).toBe(0);
    expect(plain.left.crossedRods).toBe(1);
    expect(plain.left.crossedDots).toBe(2);
  });

  it('lines up hundreds, tens, and ones without the traded digits', () => {
    expect(hintPicture(problem(360, 25, 'add'), 1000)).toMatchObject({
      kind: 'places',
      hundreds: { top: 3, bottom: 0, note: 'none' },
      tens: { top: 6, bottom: 2, note: 'none' },
      ones: { top: 0, bottom: 5, note: 'none' },
    });
    expect(hintPicture(problem(402, 15, 'subtract'), 1000)).toMatchObject({
      hundreds: { top: 4, bottom: 0, note: 'none' },
      tens: { top: 0, bottom: 1, note: 'no-tens' },
      ones: { top: 2, bottom: 5, note: 'smaller' },
    });
  });
});
