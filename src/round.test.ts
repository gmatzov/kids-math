import { describe, expect, it } from 'vitest';
import {
  checkAnswer,
  nextProblem,
  pressDigit,
  pressErase,
  revealAnswer,
  selectChoice,
  startRound,
  toggleHint,
} from './round';
import { defaultSettings, type Settings } from './types';

const fixed: Settings = { ...defaultSettings, length: 5 };

describe('four choices in a round', () => {
  it('does not check until the child presses the answer button', () => {
    const round = startRound(fixed, () => 0);
    const selected = selectChoice(round, round.equation.answer);
    expect(selected.status).toBe('answering');
    expect(selected.feedback).toBe('none');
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
    const checked = checkAnswer(selectChoice(round, wrong ?? 0));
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

  it('stays on the problem after three misses and offers a hint', () => {
    let round = startRound(fixed, () => 0);
    const misses = round.choices.filter(
      (choice) => choice !== round.equation.answer,
    );
    misses.slice(0, 3).forEach((choice) => {
      round = checkAnswer(selectChoice(round, choice));
    });
    expect(round.equation.answer).toBe(0);
    expect(round.status).toBe('answering');
    expect(round.nudge).toBe(true);
    expect(round.summary.correct).toBe(0);
    expect(round.summary.entered).toBe(1);
    round = checkAnswer(selectChoice(round, 0));
    expect(round.summary).toMatchObject({
      correct: 1,
      entered: 1,
      revealed: 0,
    });
  });

  it('counts the first picture and ignores a second open', () => {
    let round = startRound(fixed, () => 0);
    round = toggleHint(round);
    expect(round.hintOpen).toBe(true);
    expect(round.summary.pictureHints).toBe(1);
    expect(round.summary.correct).toBe(0);
    round = toggleHint(round);
    round = toggleHint(round);
    expect(round.summary.pictureHints).toBe(1);
    round = checkAnswer(selectChoice(round, round.equation.answer));
    expect(round.summary.correct).toBe(1);
    expect(round.summary.pictureHints).toBe(1);
  });

  it('shows the answer only after the picture, and does not count it clean', () => {
    let round = startRound(fixed, () => 0);
    expect(revealAnswer(round)).toBe(round);
    round = toggleHint(round);
    round = revealAnswer(round);
    expect(round.status).toBe('revealed');
    expect(round.summary).toMatchObject({
      correct: 0,
      pictureHints: 1,
      revealed: 1,
      entered: 1,
    });
    expect(round.outcomes[0]).toBe('open');
    expect(revealAnswer(round).summary.revealed).toBe(1);
    const moved = nextProblem(round, fixed, () => 0.4);
    expect(moved.index).toBe(1);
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
