import { describe, expect, it } from 'vitest';
import {
  allClean,
  freshSummary,
  hintsUsed,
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
    expect(hintsUsed(shown)).toBe(2);
    expect(hintsUsed(freshSummary)).toBe(0);
    expect(shown.entered).toBe(1);
    expect(recordReveal(shown, true, true)).toEqual(shown);
  });

  it('is a clean round only when every entered problem was solved cleanly', () => {
    expect(allClean(freshSummary)).toBe(false);
    const solved = recordAnswer(freshSummary, true, false);
    expect(allClean(solved)).toBe(true);
    const shown = recordReveal(
      recordPicture(freshSummary, false, false),
      true,
      false,
    );
    expect(allClean(shown)).toBe(false);
  });

  it('still counts a clean answer after the picture', () => {
    const opened = recordPicture(freshSummary, false, false);
    expect(recordAnswer(opened, true, true).correct).toBe(1);
    expect(recordPicture(opened, true, true)).toEqual(opened);
  });
});
