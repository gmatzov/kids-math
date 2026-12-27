import { describe, expect, it } from 'vitest';
import {
  checkAnswer,
  nextProblem,
  pressDigit,
  pressErase,
  revealAnswer,
  showHint,
  selectChoice,
  startRound,
} from './round';
import { defaultSettings, type Settings } from './types';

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
    expect(round.outcomes[0]).toBe('half');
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

  it('shows the answer after three misses and leaves the star empty', () => {
    let round = startRound(fixed, () => 0);
    const misses = round.choices.filter(
      (choice) => choice !== round.equation.answer,
    );
    misses.slice(0, 2).forEach((choice) => {
      round = selectChoice(round, choice);
    });
    expect(round.status).toBe('answering');
    expect(round.nudge).toBe(true);
    expect(round.outcomes[0]).toBe('open');
    round = selectChoice(round, misses[2] ?? 1);
    expect(round.status).toBe('revealed');
    expect(round.feedback).toBe('revealed');
    expect(round.outcomes[0]).toBe('open');
    expect(round.summary).toMatchObject({
      correct: 0,
      entered: 1,
      revealed: 1,
    });
  });

  it('shows circles first and the answer only on the next tap', () => {
    let round = startRound(fixed, () => 0);
    expect(round.status).toBe('answering');
    round = showHint(round);
    expect(round.status).toBe('answering');
    expect(round.hinted).toBe(true);
    expect(round.summary.pictureHints).toBe(1);
    expect(round.summary.revealed).toBe(0);
    expect(showHint(round)).toBe(round);
    round = revealAnswer(round);
    expect(round.status).toBe('revealed');
    expect(round.feedback).toBe('revealed');
    expect(round.summary).toMatchObject({
      correct: 0,
      pictureHints: 1,
      revealed: 1,
      entered: 1,
    });
    expect(round.outcomes[0]).toBe('open');
    expect(revealAnswer(round)).toBe(round);
    const moved = nextProblem(round, fixed, () => 0.4);
    expect(moved.index).toBe(1);
    expect(moved.status).toBe('answering');
    expect(moved.outcomes[0]).toBe('open');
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
