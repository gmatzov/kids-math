import type { Equation, Op, Operation, TopicId } from './types';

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

function orderedPair(left: number, right: number): [number, number] {
  return left <= right ? [left, right] : [right, left];
}

export function taskKey(task: Task): string {
  switch (task.kind) {
    case 'sum': {
      if (task.equation.op === 'subtract') {
        return `sum:subtract:${task.equation.a}:${task.equation.b}`;
      }
      const [left, right] = orderedPair(task.equation.a, task.equation.b);
      return `sum:add:${left}:${right}`;
    }
    case 'sequence':
      return `sequence:${task.shown.map((term) => (term === null ? '?' : term)).join(',')}`;
    case 'missing': {
      if (task.equation.op === 'add') {
        return `missing:add:${task.answer}:${task.equation.answer}`;
      }
      return `missing:${task.blank}:${task.equation.a}:${task.equation.op}:${task.equation.b}:${task.equation.answer}`;
    }
    case 'groups': {
      const [left, right] = orderedPair(task.groups, task.size);
      return `groups:${left}:${right}`;
    }
    case 'share':
      return `share:${task.total}:${task.parts}`;
    case 'times': {
      const [left, right] = orderedPair(task.a, task.b);
      return `times:${left}:${right}`;
    }
    case 'jump':
      return `jump:${task.shown.join(',')}`;
    case 'more':
      return `more:${task.left}:${task.right}`;
  }
}

function sumEquations(cap: number, operation: Operation): Equation[] {
  const ops: Op[] = operation === 'both' ? ['add', 'subtract'] : [operation];
  const equations: Equation[] = [];
  for (const op of ops) {
    for (let a = 0; a <= cap; a += 1) {
      const maxB = op === 'add' ? cap - a : a;
      for (let b = 0; b <= maxB; b += 1) {
        equations.push({
          a,
          b,
          op,
          answer: op === 'add' ? a + b : a - b,
        });
      }
    }
  }
  return equations;
}

function sumTasks(cap: number, operation: Operation): Task[] {
  return sumEquations(cap, operation).map((equation) => ({
    kind: 'sum',
    equation,
    answer: equation.answer,
  }));
}

function scaledSums(cap: number, scale: number, operation: Operation): Task[] {
  return sumEquations(cap, operation).map((equation) => ({
    kind: 'sum',
    equation: {
      a: equation.a * scale,
      b: equation.b * scale,
      op: equation.op,
      answer: equation.answer * scale,
    },
    answer: equation.answer * scale,
  }));
}

function sequenceTasks(jumps: number[]): Task[] {
  const tasks: Task[] = [];
  for (const jump of jumps) {
    const cap = jump === 1 ? 20 : 100;
    const maxStart = cap - jump * 3;
    for (let start = 0; start <= maxStart; start += 1) {
      const rising = [0, 1, 2, 3].map((index) => start + index * jump);
      for (const terms of [rising, [...rising].reverse()]) {
        for (const hideAt of [1, 2, 3]) {
          tasks.push({
            kind: 'sequence',
            shown: terms.map((term, index) => (index === hideAt ? null : term)),
            answer: terms[hideAt] ?? start,
            jump,
          });
        }
      }
    }
  }
  return tasks;
}

function buildCatalog(topic: TopicId): Task[] {
  switch (topic) {
    case 'add10':
      return sumTasks(10, 'add');
    case 'sub10':
      return sumTasks(10, 'subtract');
    case 'both10':
      return sumTasks(10, 'both');
    case 'add20':
      return sumTasks(20, 'add');
    case 'sub20':
      return sumTasks(20, 'subtract');
    case 'both20':
      return sumTasks(20, 'both');
    case 'tens':
      return scaledSums(10, 10, 'both');
    case 'add100':
      return sumTasks(100, 'add');
    case 'sub100':
      return sumTasks(100, 'subtract');
    case 'both100':
      return sumTasks(100, 'both');
    case 'add1000':
      return scaledSums(10, 100, 'add');
    case 'sub1000':
      return scaledSums(10, 100, 'subtract');
    case 'both1000':
      return scaledSums(10, 100, 'both');
    case 'add10000':
      return [
        ...scaledSums(10, 1000, 'add'),
        ...scaledSums(50, 100, 'add'),
        ...scaledSums(20, 10, 'add'),
      ];
    case 'sub10000':
      return [
        ...scaledSums(10, 1000, 'subtract'),
        ...scaledSums(50, 100, 'subtract'),
        ...scaledSums(20, 10, 'subtract'),
      ];
    case 'both10000':
      return [
        ...scaledSums(10, 1000, 'both'),
        ...scaledSums(50, 100, 'both'),
        ...scaledSums(20, 10, 'both'),
      ];
    case 'sequence':
      return sequenceTasks([1, 2, 5, 10]);
    case 'sequence2':
      return sequenceTasks([2, 4, 5, 10]);
    case 'missing':
      return sumEquations(20, 'both').flatMap((equation) =>
        (['a', 'b'] as const).map((blank) => ({
          kind: 'missing' as const,
          equation,
          blank,
          answer: blank === 'a' ? equation.a : equation.b,
        })),
      );
    case 'groups': {
      const tasks: Task[] = [];
      for (const size of [2, 4, 5, 10]) {
        const maxGroups = size === 10 ? 5 : 8;
        for (let groups = 2; groups <= maxGroups; groups += 1) {
          tasks.push({ kind: 'groups', groups, size, answer: groups * size });
        }
      }
      return tasks;
    }
    case 'share': {
      const tasks: Task[] = [];
      for (const parts of [2, 4, 5, 10]) {
        const maxEach = parts === 10 ? 2 : 6;
        for (let each = 1; each <= maxEach; each += 1) {
          tasks.push({
            kind: 'share',
            total: parts * each,
            parts,
            answer: each,
          });
        }
      }
      return tasks;
    }
    case 'times': {
      const tasks: Task[] = [];
      for (let a = 0; a <= 10; a += 1) {
        for (let b = 0; b <= 10; b += 1) {
          tasks.push({ kind: 'times', a, b, answer: a * b });
        }
      }
      return tasks;
    }
    case 'jump': {
      const tasks: Task[] = [];
      for (const jump of [1, 2, 5, 10]) {
        for (let start = 0; start <= 100 - jump * 3; start += 1) {
          tasks.push({
            kind: 'jump',
            shown: [0, 1, 2, 3].map((index) => start + index * jump),
            answer: jump,
          });
        }
      }
      return tasks;
    }
    case 'more': {
      const tasks: Task[] = [];
      for (let left = 0; left <= 10; left += 1) {
        for (let right = 0; right <= 10; right += 1) {
          if (left === 0 && right === 0) continue;
          const answer =
            left === right ? moreSame : left > right ? moreLeft : moreRight;
          tasks.push({ kind: 'more', left, right, answer });
        }
      }
      return tasks;
    }
  }
}

const catalogs = new Map<TopicId, Task[]>();

export function tasksFor(topic: TopicId): Task[] {
  const cached = catalogs.get(topic);
  if (cached) return cached;
  const seen = new Set<string>();
  const tasks = buildCatalog(topic).filter((task) => {
    const key = taskKey(task);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
  catalogs.set(topic, tasks);
  return tasks;
}

function pick(tasks: Task[], rng: () => number): Task {
  const index = Math.min(tasks.length - 1, Math.floor(rng() * tasks.length));
  return tasks[index] ?? tasks[0];
}

export function freshTask(
  topic: TopicId,
  rng: () => number,
  asked: readonly string[],
): Task {
  const all = tasksFor(topic);
  const banned = new Set(asked);
  const open = all.filter((task) => !banned.has(taskKey(task)));
  return pick(open.length > 0 ? open : all, rng);
}

export function makeTask(
  topic: TopicId,
  rng: () => number = Math.random,
): Task {
  return pick(tasksFor(topic), rng);
}

export function taskEquation(task: Task): Equation {
  if (task.kind === 'more') {
    return { a: task.left, b: 0, op: 'add', answer: task.left };
  }
  if (task.kind === 'sum' || task.kind === 'missing') return task.equation;
  return { a: task.answer, b: 0, op: 'add', answer: task.answer };
}
