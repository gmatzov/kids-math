import { buildChoices } from './choices';
import { generateProblem } from './generate';
import type { Equation, Settings } from './types';

export type Outcome = 'open' | 'correct';

export type Feedback = 'none' | 'empty' | 'wrong' | 'correct';

export type RoundState = {
  equation: Equation;
  choices: number[];
  index: number;
  total: number | null;
  selected: number | null;
  faded: number[];
  status: 'answering' | 'correct';
  feedback: Feedback;
  outcomes: Outcome[];
  finished: boolean;
  shake: number;
};

export function startRound(
  settings: Settings,
  rng: () => number = Math.random,
): RoundState {
  const equation = generateProblem(settings.range, settings.operation, rng);
  const total = settings.length === 'free' ? null : settings.length;
  return {
    equation,
    choices:
      settings.answerMode === 'choices'
        ? buildChoices(equation, settings.range, rng)
        : [],
    index: 0,
    total,
    selected: null,
    faded: [],
    status: 'answering',
    feedback: 'none',
    outcomes: total === null ? [] : Array.from({ length: total }, () => 'open'),
    finished: false,
    shake: 0,
  };
}

export function selectChoice(state: RoundState, value: number): RoundState {
  if (state.status !== 'answering' || state.faded.includes(value)) return state;
  if (!state.choices.includes(value)) return state;
  return { ...state, selected: value, feedback: 'none' };
}

export function checkAnswer(state: RoundState): RoundState {
  if (state.status !== 'answering') return state;
  if (state.selected === null)
    return { ...state, feedback: 'empty', shake: state.shake + 1 };
  if (state.selected === state.equation.answer) {
    const outcomes = state.outcomes.slice();
    if (outcomes.length > 0) outcomes[state.index] = 'correct';
    return { ...state, status: 'correct', feedback: 'correct', outcomes };
  }
  return {
    ...state,
    faded: [...state.faded, state.selected],
    selected: null,
    feedback: 'wrong',
  };
}

export function nextProblem(
  state: RoundState,
  settings: Settings,
  rng: () => number = Math.random,
): RoundState {
  if (state.status !== 'correct') return state;
  const nextIndex = state.index + 1;
  if (state.total !== null && nextIndex >= state.total) {
    return { ...state, finished: true };
  }
  const equation = generateProblem(
    settings.range,
    settings.operation,
    rng,
    state.equation,
  );
  return {
    ...state,
    equation,
    choices:
      settings.answerMode === 'choices'
        ? buildChoices(equation, settings.range, rng)
        : [],
    index: nextIndex,
    selected: null,
    faded: [],
    status: 'answering',
    feedback: 'none',
  };
}
