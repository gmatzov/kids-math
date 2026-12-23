import { buildChoices } from './choices';
import { generateProblem } from './generate';
import { applyDigit, eraseDigit, typedNumber } from './typing';
import type { AnswerMode, Equation, Settings } from './types';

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
  mode: AnswerMode;
  typed: string;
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
    mode: settings.answerMode,
    typed: '',
  };
}

export function pressDigit(
  state: RoundState,
  digit: string,
  cap: number,
): RoundState {
  if (state.status !== 'answering' || state.mode !== 'type') return state;
  return {
    ...state,
    typed: applyDigit(state.typed, digit, cap),
    feedback: 'none',
  };
}

export function pressErase(state: RoundState): RoundState {
  if (state.status !== 'answering' || state.mode !== 'type') return state;
  return { ...state, typed: eraseDigit(state.typed), feedback: 'none' };
}

export function selectChoice(state: RoundState, value: number): RoundState {
  if (state.status !== 'answering' || state.faded.includes(value)) return state;
  if (!state.choices.includes(value)) return state;
  return { ...state, selected: value, feedback: 'none' };
}

function markCorrect(state: RoundState): RoundState {
  const outcomes = state.outcomes.slice();
  if (outcomes.length > 0) outcomes[state.index] = 'correct';
  return { ...state, status: 'correct', feedback: 'correct', outcomes };
}

export function checkAnswer(state: RoundState): RoundState {
  if (state.status !== 'answering') return state;
  const given =
    state.mode === 'type' ? typedNumber(state.typed) : state.selected;
  if (given === null)
    return { ...state, feedback: 'empty', shake: state.shake + 1 };
  if (given === state.equation.answer) return markCorrect(state);
  if (state.mode === 'choices') {
    return {
      ...state,
      faded: [...state.faded, state.selected ?? given],
      selected: null,
      feedback: 'wrong',
    };
  }
  return { ...state, feedback: 'wrong', shake: state.shake + 1 };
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
    typed: '',
    status: 'answering',
    feedback: 'none',
  };
}
