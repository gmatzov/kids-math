import { generateProblem } from './generate';
import type { Equation, TopicId } from './types';

export type Task =
  | { kind: 'sum'; equation: Equation; answer: number }
  | {
      kind: 'sequence';
      shown: Array<number | null>;
      answer: number;
      jump: number;
    }
  | { kind: 'missing'; equation: Equation; blank: 'a' | 'b'; answer: number }
  | { kind: 'groups'; groups: number; size: number; answer: number }
  | { kind: 'share'; total: number; parts: number; answer: number }
  | { kind: 'times'; a: number; b: number; answer: number }
  | { kind: 'jump'; shown: number[]; answer: number }
  | { kind: 'more'; left: number; right: number; answer: number };

export const moreLeft = 0;
export const moreRight = 1;
export const moreSame = 2;

function whole(rng: () => number, max: number) {
  if (max <= 0) return 0;
  return Math.min(max, Math.floor(rng() * (max + 1)));
}

function sumTask(
  cap: number,
  operation: 'add' | 'subtract' | 'both',
  rng: () => number,
  previous?: Equation,
): Task {
  const equation = generateProblem(cap, operation, rng, previous);
  return { kind: 'sum', equation, answer: equation.answer };
}

function tensTask(rng: () => number): Task {
  const small = generateProblem(10, 'both', rng);
  const equation = {
    a: small.a * 10,
    b: small.b * 10,
    op: small.op,
    answer: small.answer * 10,
  };
  return { kind: 'sum', equation, answer: equation.answer };
}

function sequenceTask(rng: () => number, jumps = [1, 2, 5, 10]): Task {
  const jump = jumps[Math.floor(rng() * jumps.length)] ?? 1;
  const cap = jump === 1 ? 20 : 100;
  const length = 4;
  const start = whole(rng, cap - jump * (length - 1));
  const rising = Array.from({ length }, (_, index) => start + index * jump);
  const terms = rng() < 0.45 ? [...rising].reverse() : rising;
  const hideAt =
    rng() < 0.7 ? length - 1 : 1 + Math.floor(rng() * (length - 2));
  return {
    kind: 'sequence',
    shown: terms.map((term, index) => (index === hideAt ? null : term)),
    answer: terms[hideAt] ?? start,
    jump,
  };
}

function missingTask(rng: () => number): Task {
  const equation = generateProblem(20, 'both', rng);
  const blank = rng() < 0.5 ? 'a' : 'b';
  return {
    kind: 'missing',
    equation,
    blank,
    answer: blank === 'a' ? equation.a : equation.b,
  };
}

function groupsTask(rng: () => number): Task {
  const sizes = [2, 4, 5, 10];
  const size = sizes[Math.floor(rng() * sizes.length)] ?? 2;
  const groups = 2 + Math.floor(rng() * 4);
  return { kind: 'groups', groups, size, answer: groups * size };
}

function shareTask(rng: () => number): Task {
  const partsChoices = [2, 4, 5, 10];
  const parts = partsChoices[Math.floor(rng() * partsChoices.length)] ?? 2;
  const each = 1 + Math.floor(rng() * (parts >= 10 ? 2 : 5));
  return { kind: 'share', total: parts * each, parts, answer: each };
}

function moreTask(rng: () => number): Task {
  let left = whole(rng, 10);
  let right = rng() < 0.25 ? left : whole(rng, 10);
  if (left === 0 && right === 0) {
    left = 1 + Math.floor(rng() * 4);
    right = left;
  }
  const answer =
    left === right ? moreSame : left > right ? moreLeft : moreRight;
  return { kind: 'more', left, right, answer };
}

function timesTask(rng: () => number): Task {
  const a = whole(rng, 10);
  const b = whole(rng, 10);
  return { kind: 'times', a, b, answer: a * b };
}

function jumpTask(rng: () => number): Task {
  const jumps = [1, 2, 5, 10];
  const jump = jumps[Math.floor(rng() * jumps.length)] ?? 1;
  const start = whole(rng, 100 - jump * 3);
  return {
    kind: 'jump',
    shown: [0, 1, 2, 3].map((index) => start + index * jump),
    answer: jump,
  };
}

function scaledSum(
  cap: number,
  scale: number,
  operation: 'add' | 'subtract' | 'both',
  rng: () => number,
): Task {
  const small = generateProblem(cap, operation, rng);
  const equation = {
    a: small.a * scale,
    b: small.b * scale,
    op: small.op,
    answer: small.answer * scale,
  };
  return { kind: 'sum', equation, answer: equation.answer };
}

function hundredsTask(
  operation: 'add' | 'subtract' | 'both',
  rng: () => number,
): Task {
  return scaledSum(10, 100, operation, rng);
}

function friendlyBig(
  operation: 'add' | 'subtract' | 'both',
  rng: () => number,
): Task {
  const roll = rng();
  const scale = roll < 0.7 ? 1000 : roll < 0.95 ? 100 : 10;
  const cap = scale === 1000 ? 10 : scale === 100 ? 50 : 20;
  return scaledSum(cap, scale, operation, rng);
}

export function makeTask(
  topic: TopicId,
  rng: () => number = Math.random,
): Task {
  switch (topic) {
    case 'add10':
      return sumTask(10, 'add', rng);
    case 'sub10':
      return sumTask(10, 'subtract', rng);
    case 'both10':
      return sumTask(10, 'both', rng);
    case 'add20':
      return sumTask(20, 'add', rng);
    case 'sub20':
      return sumTask(20, 'subtract', rng);
    case 'both20':
      return sumTask(20, 'both', rng);
    case 'tens':
      return tensTask(rng);
    case 'add100':
      return sumTask(100, 'add', rng);
    case 'sub100':
      return sumTask(100, 'subtract', rng);
    case 'both100':
      return sumTask(100, 'both', rng);
    case 'add1000':
      return hundredsTask('add', rng);
    case 'sub1000':
      return hundredsTask('subtract', rng);
    case 'both1000':
      return hundredsTask('both', rng);
    case 'add10000':
      return friendlyBig('add', rng);
    case 'sub10000':
      return friendlyBig('subtract', rng);
    case 'both10000':
      return friendlyBig('both', rng);
    case 'sequence':
      return sequenceTask(rng);
    case 'sequence2':
      return sequenceTask(rng, [2, 4, 5, 10]);
    case 'missing':
      return missingTask(rng);
    case 'groups':
      return groupsTask(rng);
    case 'share':
      return shareTask(rng);
    case 'times':
      return timesTask(rng);
    case 'jump':
      return jumpTask(rng);
    case 'more':
      return moreTask(rng);
  }
}

export function taskEquation(task: Task): Equation {
  if (task.kind === 'more') {
    return { a: task.left, b: 0, op: 'add', answer: task.left };
  }
  if (task.kind === 'sum' || task.kind === 'missing') return task.equation;
  return { a: task.answer, b: 0, op: 'add', answer: task.answer };
}
