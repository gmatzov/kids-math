import type { Equation, Operation, Op, RangeLimit } from './types';

export function formatEquation(equation: Equation, reveal = false): string {
  const sign = equation.op === 'add' ? '+' : '−';
  const right = reveal ? String(equation.answer) : '?';
  return `${equation.a} ${sign} ${equation.b} = ${right}`;
}

function sameProblem(left: Equation, right: Equation) {
  return left.a === right.a && left.b === right.b && left.op === right.op;
}

function whole(rng: () => number, max: number) {
  return Math.min(max, Math.floor(rng() * (max + 1)));
}

function oneProblem(range: RangeLimit, op: Op, rng: () => number): Equation {
  const belowCap = range - 1;
  if (op === 'add') {
    const a = whole(rng, belowCap);
    const b = whole(rng, Math.min(belowCap, range - a));
    return { a, b, op, answer: a + b };
  }
  const a = whole(rng, belowCap);
  const b = whole(rng, a);
  return { a, b, op, answer: a - b };
}

function pickOp(operation: Operation, rng: () => number): Op {
  if (operation === 'both') return rng() < 0.5 ? 'add' : 'subtract';
  return operation;
}

export function generateProblem(
  range: RangeLimit,
  operation: Operation,
  rng: () => number = Math.random,
  previous?: Equation,
): Equation {
  const first = oneProblem(range, pickOp(operation, rng), rng);
  if (!previous || !sameProblem(first, previous)) return first;
  return oneProblem(range, pickOp(operation, rng), rng);
}
