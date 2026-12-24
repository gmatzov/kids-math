import type { Equation, RangeLimit } from './types';

function addCandidate(
  pool: number[],
  answer: number,
  value: number,
  max: number,
) {
  if (value >= 0 && value <= max && value !== answer && !pool.includes(value)) {
    pool.push(value);
  }
}

function shuffle(values: number[], rng: () => number) {
  const next = [...values];
  for (let index = next.length - 1; index > 0; index -= 1) {
    const swap = Math.min(index, Math.floor(rng() * (index + 1)));
    const current = next[index];
    next[index] = next[swap];
    next[swap] = current;
  }
  return next;
}

export function buildChoices(
  equation: Equation,
  range: RangeLimit,
  rng: () => number = Math.random,
) {
  const { answer } = equation;
  const pool: number[] = [];
  addCandidate(pool, answer, answer + 1, range);
  addCandidate(pool, answer, answer - 1, range);
  addCandidate(pool, answer, answer + 2, range);
  addCandidate(pool, answer, answer - 2, range);
  addCandidate(pool, answer, equation.a, range);
  addCandidate(pool, answer, equation.b, range);
  addCandidate(
    pool,
    answer,
    equation.op === 'add'
      ? Math.abs(equation.a - equation.b)
      : equation.a + equation.b,
    range,
  );
  if (range >= 100) {
    addCandidate(pool, answer, answer + 10, range);
    addCandidate(pool, answer, answer - 10, range);
  }
  if (range >= 1000) {
    addCandidate(pool, answer, answer + 100, range);
    addCandidate(pool, answer, answer - 100, range);
  }

  const picked = shuffle(pool, rng).slice(0, 3);
  let filler = 0;
  while (picked.length < 3 && filler <= range) {
    if (filler !== answer && !picked.includes(filler)) picked.push(filler);
    filler += 1;
  }

  const slot = Math.min(3, Math.floor(rng() * 4));
  const choices = [...picked];
  choices.splice(slot, 0, answer);
  return choices;
}
