import { describe, expect, it } from 'vitest';
import { makeTask } from './task';
import type { TopicId } from './types';

function mulberry32(seed: number) {
  let state = seed;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let next = Math.imul(state ^ (state >>> 15), 1 | state);
    next = (next + Math.imul(next ^ (next >>> 7), 61 | next)) ^ next;
    return ((next ^ (next >>> 14)) >>> 0) / 4294967296;
  };
}

function inside(value: number, max: number) {
  expect(value).toBeGreaterThanOrEqual(0);
  expect(value).toBeLessThanOrEqual(max);
}

describe('makeTask', () => {
  it('keeps every number in an up-to-10 sum between 0 and 10', () => {
    for (let seed = 1; seed <= 30; seed += 1) {
      const task = makeTask('add10', mulberry32(seed));
      expect(task.kind).toBe('sum');
      if (task.kind !== 'sum') continue;
      inside(task.equation.a, 10);
      inside(task.equation.b, 10);
      expect(task.answer).toBe(task.equation.a + task.equation.b);
      inside(task.answer, 10);
    }
  });

  it('keeps up-to-20 sums inside 20, including a sum that crosses 10', () => {
    let crossed = false;
    for (let seed = 1; seed <= 80; seed += 1) {
      const task = makeTask('add20', mulberry32(seed));
      if (task.kind !== 'sum') continue;
      inside(task.equation.a, 20);
      inside(task.equation.b, 20);
      inside(task.answer, 20);
      if (task.equation.a < 10 && task.equation.b < 10 && task.answer >= 10) {
        crossed = true;
      }
    }
    expect(crossed).toBe(true);
  });

  it('builds tens from whole tens inside 100', () => {
    for (let seed = 1; seed <= 20; seed += 1) {
      const task = makeTask('tens', mulberry32(seed));
      if (task.kind !== 'sum') continue;
      expect(task.equation.a % 10).toBe(0);
      expect(task.equation.b % 10).toBe(0);
      inside(task.answer, 100);
    }
  });

  it('hides one term of a steady sequence, rising or falling', () => {
    let falling = false;
    for (let seed = 1; seed <= 40; seed += 1) {
      const task = makeTask('sequence', mulberry32(seed));
      expect(task.kind).toBe('sequence');
      if (task.kind !== 'sequence') continue;
      const filled = task.shown.map((term) =>
        term === null ? task.answer : term,
      );
      const jump = filled[1] - filled[0];
      expect([1, 2, 5, 10, -1, -2, -5, -10]).toContain(jump);
      expect(filled[2] - filled[1]).toBe(jump);
      expect(filled[3] - filled[2]).toBe(jump);
      expect(task.shown.filter((term) => term === null)).toHaveLength(1);
      expect(task.shown[0]).not.toBeNull();
      inside(task.answer, 100);
      if (jump < 0) falling = true;
    }
    expect(falling).toBe(true);
  });

  it('uses a jump of 4 only in the grade 2 sequence', () => {
    let sawFour = false;
    for (let seed = 1; seed <= 40; seed += 1) {
      const task = makeTask('sequence2', mulberry32(seed));
      expect(task.kind).toBe('sequence');
      if (task.kind !== 'sequence') continue;
      const filled = task.shown.map((term) =>
        term === null ? task.answer : term,
      );
      const jump = Math.abs(filled[1] - filled[0]);
      expect([2, 4, 5, 10]).toContain(jump);
      if (jump === 4) sawFour = true;
    }
    expect(sawFour).toBe(true);
  });

  it('asks for a missing part, not the total', () => {
    const task = makeTask('missing', mulberry32(4));
    expect(task.kind).toBe('missing');
    if (task.kind !== 'missing') return;
    expect(task.answer).toBe(
      task.blank === 'a' ? task.equation.a : task.equation.b,
    );
    inside(task.equation.answer, 20);
  });

  it('makes equal groups and a matching share', () => {
    for (const topic of ['groups', 'share'] as TopicId[]) {
      for (let seed = 1; seed <= 20; seed += 1) {
        const task = makeTask(topic, mulberry32(seed));
        if (task.kind === 'groups') {
          expect(task.answer).toBe(task.groups * task.size);
          expect([2, 4, 5, 10]).toContain(task.size);
        }
        if (task.kind === 'share') {
          expect(task.total).toBe(task.parts * task.answer);
          expect([2, 4, 5, 10]).toContain(task.parts);
        }
      }
    }
  });

  it('stays inside the times table and names the jump', () => {
    for (let seed = 1; seed <= 30; seed += 1) {
      const times = makeTask('times', mulberry32(seed));
      expect(times.kind).toBe('times');
      if (times.kind !== 'times') continue;
      inside(times.a, 10);
      inside(times.b, 10);
      expect(times.answer).toBe(times.a * times.b);
      const jump = makeTask('jump', mulberry32(seed + 9));
      expect(jump.kind).toBe('jump');
      if (jump.kind !== 'jump') continue;
      expect(jump.shown[1] - jump.shown[0]).toBe(jump.answer);
      expect([1, 2, 5, 10]).toContain(jump.answer);
    }
  });

  it('compares two groups up to 10, including a tie', () => {
    let tie = false;
    for (let seed = 1; seed <= 40; seed += 1) {
      const task = makeTask('more', mulberry32(seed));
      expect(task.kind).toBe('more');
      if (task.kind !== 'more') continue;
      inside(task.left, 10);
      inside(task.right, 10);
      if (task.left === task.right) {
        tie = true;
        expect(task.answer).toBe(2);
      } else if (task.left > task.right) {
        expect(task.answer).toBe(0);
      } else {
        expect(task.answer).toBe(1);
      }
    }
    expect(tie).toBe(true);
  });

  it('keeps addition to 100 as addition and inside 100', () => {
    for (let seed = 1; seed <= 20; seed += 1) {
      const task = makeTask('add100', mulberry32(seed));
      expect(task.kind).toBe('sum');
      if (task.kind !== 'sum') continue;
      expect(task.equation.op).toBe('add');
      inside(task.answer, 100);
    }
  });

  it('keeps subtraction to 100 as subtraction', () => {
    for (let seed = 1; seed <= 20; seed += 1) {
      const task = makeTask('sub100', mulberry32(seed));
      if (task.kind !== 'sum') continue;
      expect(task.equation.op).toBe('subtract');
      expect(task.answer).toBe(task.equation.a - task.equation.b);
      inside(task.answer, 100);
    }
  });

  it('keeps hundreds inside 1000 and on a hundred', () => {
    for (const topic of ['add1000', 'sub1000', 'both1000'] as const) {
      for (let seed = 1; seed <= 20; seed += 1) {
        const task = makeTask(topic, mulberry32(seed));
        if (task.kind !== 'sum') continue;
        inside(task.answer, 1000);
        expect(task.equation.a % 100).toBe(0);
        expect(task.equation.b % 100).toBe(0);
        if (topic === 'add1000') expect(task.equation.op).toBe('add');
        if (topic === 'sub1000') expect(task.equation.op).toBe('subtract');
      }
    }
  });

  it('keeps big sums inside 10000', () => {
    for (let seed = 1; seed <= 30; seed += 1) {
      const task = makeTask('both10000', mulberry32(seed));
      expect(task.kind).toBe('sum');
      if (task.kind !== 'sum') continue;
      inside(task.equation.a, 10000);
      inside(task.equation.b, 10000);
      inside(task.answer, 10000);
      expect(task.equation.a % 10).toBe(0);
      expect(task.equation.b % 10).toBe(0);
      expect(task.answer % 10).toBe(0);
    }
  });
});
