import { describe, expect, it } from 'vitest';
import {
  freshSummary,
  recordAnswer,
  recordPicture,
  recordReveal,
} from './score';

describe('score', () => {
  it('counts a clean answer once, even after a miss', () => {
    const missed = recordAnswer(freshSummary, false, false);
    const solved = recordAnswer(missed, true, true);
    expect(solved).toEqual({
      correct: 1,
      pictureHints: 0,
      revealed: 0,
      entered: 1,
    });
  });

  it('does not count a shown answer as clean', () => {
    const opened = recordPicture(freshSummary, false, false);
    const shown = recordReveal(opened, true, false);
    expect(shown.correct).toBe(0);
    expect(shown.pictureHints).toBe(1);
    expect(shown.revealed).toBe(1);
    expect(shown.entered).toBe(1);
    expect(recordReveal(shown, true, true)).toEqual(shown);
  });

  it('still counts a clean answer after the picture', () => {
    const opened = recordPicture(freshSummary, false, false);
    expect(recordAnswer(opened, true, true).correct).toBe(1);
    expect(recordPicture(opened, true, true)).toEqual(opened);
  });
});
