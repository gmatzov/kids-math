export type Summary = {
  correct: number;
  pictureHints: number;
  revealed: number;
  entered: number;
};

export const freshSummary: Summary = {
  correct: 0,
  pictureHints: 0,
  revealed: 0,
  entered: 0,
};

export function recordAnswer(
  summary: Summary,
  correct: boolean,
  alreadyEntered: boolean,
): Summary {
  return {
    ...summary,
    entered: summary.entered + (alreadyEntered ? 0 : 1),
    correct: summary.correct + (correct ? 1 : 0),
  };
}

export function recordPicture(
  summary: Summary,
  alreadyEntered: boolean,
  alreadyOpened: boolean,
): Summary {
  if (alreadyOpened) return summary;
  return {
    ...summary,
    entered: summary.entered + (alreadyEntered ? 0 : 1),
    pictureHints: summary.pictureHints + 1,
  };
}

export function hintsUsed(summary: Summary) {
  return summary.pictureHints + summary.revealed;
}

export function allClean(summary: Summary) {
  return summary.entered > 0 && summary.correct === summary.entered;
}

export function recordReveal(
  summary: Summary,
  alreadyEntered: boolean,
  alreadyRevealed: boolean,
): Summary {
  if (alreadyRevealed) return summary;
  return {
    ...summary,
    entered: summary.entered + (alreadyEntered ? 0 : 1),
    revealed: summary.revealed + 1,
  };
}
