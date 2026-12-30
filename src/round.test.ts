import { describe, expect, it } from 'vitest';
import {
  checkAnswer,
  nextProblem,
  pressDigit,
  pressErase,
  hideHint,
  showHint,
  selectChoice,
  startRound,
} from './round';
import { taskKey } from './task';
import {
  defaultSettings,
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

const fixed: Settings = { ...defaultSettings, length: 5 };

describe('four choices in a round', () => {
  it('checks as soon as a choice is tapped', () => {
    const round = startRound(fixed, () => 0);
    const selected = selectChoice(round, round.equation.answer);
    expect(selected.status).toBe('correct');
    expect(selected.feedback).toBe('correct');
  });

  it('shakes and stays put when nothing is selected', () => {
    const round = startRound(fixed, () => 0);
    const checked = checkAnswer(round);
    expect(checked.feedback).toBe('empty');
    expect(checked.shake).toBe(1);
    expect(checked.equation).toEqual(round.equation);
    expect(checked.faded).toEqual([]);
  });

  it('keeps the same problem and fades a wrong choice', () => {
    const round = startRound(fixed, () => 0);
    const wrong = round.choices.find(
      (choice) => choice !== round.equation.answer,
    );
    expect(wrong).toBeTypeOf('number');
    const checked = selectChoice(round, wrong ?? 0);
    expect(checked.equation).toEqual(round.equation);
    expect(checked.choices).toEqual(round.choices);
    expect(checked.status).toBe('answering');
    expect(checked.feedback).toBe('wrong');
    expect(checked.faded).toEqual([wrong]);
    expect(selectChoice(checked, wrong ?? 0).selected).toBeNull();
  });

  it('accepts the right choice and moves on with Next', () => {
    let round = startRound(fixed, () => 0);
    round = checkAnswer(selectChoice(round, round.equation.answer));
    expect(round.status).toBe('correct');
    expect(round.feedback).toBe('correct');
    expect(round.outcomes[0]).toBe('correct');
    const moved = nextProblem(round, fixed, () => 0.2);
    expect(moved.finished).toBe(false);
    expect(moved.index).toBe(1);
    expect(moved.status).toBe('answering');
    expect(moved.outcomes[0]).toBe('correct');
  });

  it('checks a typed whole number and leaves a miss on the screen', () => {
    const typing = { ...defaultSettings, answerMode: 'type' as const };
    let round = startRound(typing, () => 0);
    expect(round.equation.answer).toBe(0);
    round = checkAnswer(round);
    expect(round.feedback).toBe('empty');
    round = pressDigit(round, '1', 2);
    round = checkAnswer(round);
    expect(round.feedback).toBe('wrong');
    expect(round.typed).toBe('1');
    expect(round.equation.answer).toBe(0);
    round = pressErase(round);
    round = pressDigit(round, '0', 2);
    round = checkAnswer(round);
    expect(round.status).toBe('correct');
    expect(round.feedback).toBe('fixed');
    expect(round.typed).toBe('0');
    expect(round.outcomes[0]).toBe('half');
  });

  it('replaces a wrong number so the next try appears', () => {
    const typing = { ...defaultSettings, answerMode: 'type' as const };
    let round = startRound(typing, () => 0);
    const equation = { a: 1, b: 1, op: 'add' as const, answer: 2 };
    round = { ...round, equation, task: { kind: 'sum', equation, answer: 2 } };
    round = pressDigit(round, '9', 2, 10);
    round = checkAnswer(round);
    expect(round.feedback).toBe('wrong');
    expect(round.typed).toBe('9');
    round = pressDigit(round, '2', 2, 10);
    expect(round.typed).toBe('2');
    round = checkAnswer(round);
    expect(round.status).toBe('correct');
    expect(round.feedback).toBe('fixed');
    expect(round.typed).toBe('2');
    expect(round.outcomes[0]).toBe('half');
  });

  it('builds the whole next try after a miss', () => {
    const typing = { ...defaultSettings, answerMode: 'type' as const };
    let round = startRound(typing, () => 0);
    const equation = { a: 6, b: 4, op: 'add' as const, answer: 10 };
    round = { ...round, equation, task: { kind: 'sum', equation, answer: 10 } };
    round = pressDigit(round, '9', 2, 10);
    round = checkAnswer(round);
    expect(round.typed).toBe('9');
    round = pressDigit(round, '1', 2, 10);
    expect(round.typed).toBe('1');
    round = pressDigit(round, '0', 2, 10);
    expect(round.typed).toBe('10');
    round = checkAnswer(round);
    expect(round.status).toBe('correct');
    expect(round.feedback).toBe('fixed');
    expect(round.typed).toBe('10');
  });

  it('fills half a star when a wrong choice is fixed', () => {
    let round = startRound(fixed, () => 0);
    const wrong = round.choices.find(
      (choice) => choice !== round.equation.answer,
    );
    round = selectChoice(round, wrong ?? 1);
    expect(round.outcomes[0]).toBe('open');
    round = selectChoice(round, round.equation.answer);
    expect(round.feedback).toBe('fixed');
    expect(round.outcomes[0]).toBe('half');
  });

  it('shows the answer after two misses and leaves the star empty', () => {
    let round = startRound(fixed, () => 0);
    const misses = round.choices.filter(
      (choice) => choice !== round.equation.answer,
    );
    round = selectChoice(round, misses[0] ?? 1);
    expect(round.status).toBe('answering');
    expect(round.outcomes[0]).toBe('open');
    round = selectChoice(round, misses[1] ?? 2);
    expect(round.status).toBe('revealed');
    expect(round.feedback).toBe('revealed');
    expect(round.outcomes[0]).toBe('open');
    expect(round.summary).toMatchObject({
      correct: 0,
      entered: 1,
      revealed: 1,
    });
  });

  it('opens the hint once and closes it without showing the answer', () => {
    let round = startRound(fixed, () => 0);
    expect(round.status).toBe('answering');
    round = showHint(round);
    expect(round.status).toBe('answering');
    expect(round.hinted).toBe(true);
    expect(round.summary.pictureHints).toBe(1);
    expect(round.summary.revealed).toBe(0);
    expect(showHint(round)).toBe(round);
    round = hideHint(round);
    expect(round.hinted).toBe(false);
    expect(round.status).toBe('answering');
    expect(round.summary.pictureHints).toBe(1);
    expect(round.summary.revealed).toBe(0);
    round = showHint(round);
    expect(round.hinted).toBe(true);
    expect(round.summary.pictureHints).toBe(1);
    expect(round.outcomes[0]).toBe('open');
  });

  it('asks a different question every time in one round', () => {
    for (const topic of topicIds) {
      const settings: Settings = {
        ...defaultSettings,
        topic: topic as TopicId,
        length: 20,
      };
      let round = startRound(settings, mulberry32(7));
      const keys = [taskKey(round.task)];
      for (let step = 1; step < 20; step += 1) {
        round = selectChoice(round, round.task.answer);
        expect(round.status).not.toBe('answering');
        round = nextProblem(round, settings, mulberry32(7 + step));
        keys.push(taskKey(round.task));
      }
      expect(new Set(keys).size, topic).toBe(20);
    }
  });

  it('opens the end after the last question', () => {
    let round = startRound(fixed, () => 0);
    for (let step = 0; step < 5; step += 1) {
      round = checkAnswer(selectChoice(round, round.equation.answer));
      round = nextProblem(round, fixed, () => 0.3);
    }
    expect(round.finished).toBe(true);
  });
});
