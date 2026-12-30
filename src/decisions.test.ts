import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { defaultLanguage } from './i18n';
import {
  checkAnswer,
  hideHint,
  nextProblem,
  pressDigit,
  selectChoice,
  showHint,
  startRound,
} from './round';
import { freshSummary, hintsUsed } from './score';
import { screenFor } from './screen';
import { taskKey, tasksFor, type Task } from './task';
import { gradeMenu, playSettings, topicMax } from './topics';
import {
  defaultSettings,
  roundLengths,
  topicIds,
  type Settings,
  type TopicId,
} from './types';

function mulberry32(seed: number) {
  let state = seed;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let next = Math.imul(state ^ (state >>> 15), 1 | state);
    next = (next + Math.imul(next ^ (next >>> 7), 61 | next)) ^ next;
    return ((next ^ (next >>> 14)) >>> 0) / 4294967296;
  };
}

function numbersOf(task: Task): number[] {
  switch (task.kind) {
    case 'sum':
    case 'missing':
      return [
        task.equation.a,
        task.equation.b,
        task.equation.answer,
        task.answer,
      ];
    case 'sequence':
      return task.shown.map((term) => term ?? task.answer).concat(task.jump);
    case 'groups':
      return [task.groups, task.size, task.answer];
    case 'share':
      return [task.total, task.parts, task.answer];
    case 'times':
      return [task.a, task.b, task.answer];
    case 'jump':
      return [...task.shown, task.answer];
    case 'more':
      return [task.left, task.right];
  }
}

function fact(task: Task): string {
  if (task.kind === 'times') {
    const [left, right] = [task.a, task.b].sort((a, b) => a - b);
    return `times:${left}:${right}`;
  }
  if (task.kind === 'sum' && task.equation.op === 'add') {
    const [left, right] = [task.equation.a, task.equation.b].sort(
      (a, b) => a - b,
    );
    return `add:${left}:${right}`;
  }
  return taskKey(task);
}

function playRound(topic: TopicId, seed: number) {
  const settings: Settings = { ...defaultSettings, topic, length: 20 };
  let round = startRound(settings, mulberry32(seed));
  const facts = [fact(round.task)];
  for (let step = 1; step < 20; step += 1) {
    round = selectChoice(round, round.task.answer);
    round = nextProblem(round, settings, mulberry32(seed + step));
    facts.push(fact(round.task));
  }
  return facts;
}

const styles = readFileSync(
  join(dirname(fileURLToPath(import.meta.url)), 'styles.css'),
  'utf8',
);

describe('decisions already made', () => {
  it('has no fraction game', () => {
    expect(topicIds.join(' ')).not.toMatch(/fraction|שבר/);
    for (const topic of topicIds) {
      for (const task of tasksFor(topic)) {
        expect(String(task.kind)).not.toMatch(/fraction/);
      }
    }
  });

  it('keeps every game inside its cap, including the result', () => {
    for (const topic of topicIds) {
      const cap = topicMax(topic);
      expect(tasksFor(topic).length, topic).toBeGreaterThanOrEqual(20);
      for (const task of tasksFor(topic)) {
        for (const value of numbersOf(task)) {
          expect(value, topic).toBeGreaterThanOrEqual(0);
          expect(value, topic).toBeLessThanOrEqual(cap);
        }
        if (task.kind === 'sum' && task.equation.op === 'add') {
          expect(task.answer).toBe(task.equation.a + task.equation.b);
        }
        if (task.kind === 'sum' && task.equation.op === 'subtract') {
          expect(task.equation.a).toBeGreaterThanOrEqual(task.equation.b);
          expect(task.answer).toBe(task.equation.a - task.equation.b);
        }
        if (task.kind === 'times') {
          expect(task.answer).toBe(task.a * task.b);
        }
      }
    }
  });

  it('treats 4×5 and 5×4 as one exercise, and the same for addition', () => {
    expect(taskKey({ kind: 'times', a: 4, b: 5, answer: 20 })).toBe(
      taskKey({ kind: 'times', a: 5, b: 4, answer: 20 }),
    );
    expect(
      taskKey({
        kind: 'sum',
        equation: { a: 4, b: 5, op: 'add', answer: 9 },
        answer: 9,
      }),
    ).toBe(
      taskKey({
        kind: 'sum',
        equation: { a: 5, b: 4, op: 'add', answer: 9 },
        answer: 9,
      }),
    );
    expect(
      taskKey({
        kind: 'missing',
        equation: { a: 4, b: 5, op: 'add', answer: 9 },
        blank: 'b',
        answer: 5,
      }),
    ).toBe(
      taskKey({
        kind: 'missing',
        equation: { a: 5, b: 4, op: 'add', answer: 9 },
        blank: 'a',
        answer: 5,
      }),
    );
    const takeThree = taskKey({
      kind: 'sum',
      equation: { a: 8, b: 3, op: 'subtract', answer: 5 },
      answer: 5,
    });
    const takeFive = taskKey({
      kind: 'sum',
      equation: { a: 8, b: 5, op: 'subtract', answer: 3 },
      answer: 3,
    });
    expect(takeThree).not.toBe(takeFive);
    expect(
      taskKey({ kind: 'groups', groups: 4, size: 5, answer: 20 }),
    ).not.toBe(taskKey({ kind: 'groups', groups: 5, size: 4, answer: 20 }));
    for (const topic of ['times', 'add10', 'both10'] as TopicId[]) {
      const facts = playRound(topic, 11);
      expect(new Set(facts).size, topic).toBe(20);
    }
  });

  it('opens the grade doors in the agreed order', () => {
    expect(
      gradeMenu('k').map((entry) => entry.kind === 'game' && entry.topic),
    ).toEqual(['more', 'add10']);
    expect(
      gradeMenu('1').map((entry) =>
        entry.kind === 'band' ? `עד ${entry.cap}` : entry.topic,
      ),
    ).toEqual(['עד 10', 'עד 20', 'tens', 'sequence', 'missing']);
    expect(
      gradeMenu('2').map((entry) =>
        entry.kind === 'band' ? `עד ${entry.cap}` : entry.topic,
      ),
    ).toEqual(['עד 100', 'עד 1000', 'sequence2', 'groups', 'share']);
    expect(
      gradeMenu('3').map((entry) =>
        entry.kind === 'band' ? `עד ${entry.cap}` : entry.topic,
      ),
    ).toEqual([
      'עד 100',
      'עד 1000',
      'עד 10000',
      'sequence2',
      'jump',
      'times',
      'share',
    ]);
  });

  it('returns from a game to the grade that was opened', () => {
    expect(screenFor('grade', { finished: false })).toBe('play');
    expect(screenFor('grade', null)).toBe('grade');
    expect(screenFor('grades', null)).toBe('grades');
    const grade3 = playSettings({ ...defaultSettings, grade: '3' }, 'share');
    const grade2 = playSettings({ ...defaultSettings, grade: '2' }, 'share');
    expect(grade3).toMatchObject({ grade: '3', topic: 'share' });
    expect(grade2).toMatchObject({ grade: '2', topic: 'share' });
  });

  it('fills half a star after a miss, and shows the answer after two misses', () => {
    const settings: Settings = {
      ...defaultSettings,
      topic: 'add10',
      length: 5,
    };
    let fixed = startRound(settings, () => 0);
    const wrong = fixed.choices.find((choice) => choice !== fixed.task.answer);
    fixed = selectChoice(fixed, wrong ?? 1);
    expect(fixed.outcomes[0]).toBe('open');
    fixed = selectChoice(fixed, fixed.task.answer);
    expect(fixed.outcomes[0]).toBe('half');

    let revealed = startRound(settings, () => 0);
    const misses = revealed.choices.filter(
      (choice) => choice !== revealed.task.answer,
    );
    revealed = selectChoice(revealed, misses[0] ?? 1);
    expect(revealed.status).toBe('answering');
    revealed = selectChoice(revealed, misses[1] ?? 2);
    expect(revealed.status).toBe('revealed');
    expect(revealed.outcomes[0]).toBe('open');
  });

  it('shows the next typed number after a miss, and reveals a second miss', () => {
    const typing: Settings = { ...defaultSettings, answerMode: 'type' };
    const equation = { a: 1, b: 1, op: 'add' as const, answer: 2 };
    const sum = { kind: 'sum' as const, equation, answer: 2 };
    let fixed = startRound(typing, () => 0);
    fixed = { ...fixed, equation, task: sum };
    fixed = pressDigit(fixed, '9', 2, 10);
    fixed = checkAnswer(fixed);
    expect(fixed.typed).toBe('9');
    fixed = pressDigit(fixed, '2', 2, 10);
    expect(fixed.typed).toBe('2');
    fixed = checkAnswer(fixed);
    expect(fixed.feedback).toBe('fixed');
    expect(fixed.typed).toBe('2');
    expect(fixed.outcomes[0]).toBe('half');

    let revealed = startRound(typing, () => 0);
    revealed = { ...revealed, equation, task: sum };
    revealed = pressDigit(revealed, '9', 2, 10);
    revealed = checkAnswer(revealed);
    revealed = pressDigit(revealed, '8', 2, 10);
    expect(revealed.typed).toBe('8');
    revealed = checkAnswer(revealed);
    expect(revealed.status).toBe('revealed');
    expect(revealed.outcomes[0]).toBe('open');
  });

  it('counts a hint once and always has a hint total to show', () => {
    expect(hintsUsed(freshSummary)).toBe(0);
    let round = startRound(defaultSettings, () => 0);
    round = showHint(round);
    round = hideHint(round);
    round = showHint(round);
    expect(round.hinted).toBe(true);
    expect(round.status).toBe('answering');
    expect(round.summary.revealed).toBe(0);
    expect(hintsUsed(round.summary)).toBe(1);
  });

  it('lets the play screen stay still and scrolls only an open hint', () => {
    expect(styles).toMatch(/body\s*\{[^}]*overflow:\s*hidden/);
    expect(styles).toMatch(/\.page\s*\{[^}]*overflow:\s*hidden/);
    expect(styles).toMatch(
      /\.hint-scroll \.hint-card\s*\{[^}]*overflow-y:\s*auto/,
    );
    expect(styles).not.toMatch(/\.play-scroll\s*\{[^}]*overflow-y:\s*auto/);
  });

  it('starts in Hebrew, with the sound off, for 5, 10, or 20 questions', () => {
    expect(defaultLanguage).toBe('he');
    expect(defaultSettings.language).toBe('he');
    expect(defaultSettings.sound).toBe(false);
    expect(roundLengths).toEqual([5, 10, 20]);
  });
});
