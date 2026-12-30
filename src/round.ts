import { buildChoices } from './choices';
import { freshTask, taskEquation, taskKey, type Task } from './task';
import { topicMax } from './topics';
import {
  freshSummary,
  recordAnswer,
  recordPicture,
  recordReveal,
  type Summary,
} from './score';
import { applyDigit, eraseDigit, typedNumber } from './typing';
import type { AnswerMode, Equation, Settings } from './types';

function choiceAnchor(answer: number): Equation {
  return { a: answer, b: 0, op: 'add', answer };
}

function choiceCap(task: Task, settings: Settings) {
  if (task.kind === 'jump') return 12;
  return topicMax(settings.topic);
}

function choicesFor(task: Task, settings: Settings, rng: () => number) {
  if (task.kind === 'more') return [0, 1, 2];
  if (settings.answerMode !== 'choices') return [];
  return buildChoices(
    choiceAnchor(task.answer),
    choiceCap(task, settings),
    rng,
  );
}

export type Outcome = 'open' | 'half' | 'correct';

export type Feedback =
  'none' | 'empty' | 'wrong' | 'correct' | 'fixed' | 'revealed';

export type RoundState = {
  equation: Equation;
  task: Task;
  choices: number[];
  index: number;
  total: number | null;
  selected: number | null;
  faded: number[];
  status: 'answering' | 'correct' | 'revealed';
  feedback: Feedback;
  outcomes: Outcome[];
  finished: boolean;
  shake: number;
  mode: AnswerMode;
  typed: string;
  entered: boolean;
  wrongs: number;
  nudge: boolean;
  hinted: boolean;
  hintUsed: boolean;
  asked: string[];
  summary: Summary;
};

export function startRound(
  settings: Settings,
  rng: () => number = Math.random,
): RoundState {
  const task = freshTask(settings.topic, rng, []);
  const equation = taskEquation(task);
  const total = settings.length;
  return {
    equation,
    task,
    choices: choicesFor(task, settings, rng),
    index: 0,
    total,
    selected: null,
    faded: [],
    status: 'answering',
    feedback: 'none',
    outcomes: total === null ? [] : Array.from({ length: total }, () => 'open'),
    finished: false,
    shake: 0,
    mode: task.kind === 'more' ? 'choices' : settings.answerMode,
    typed: '',
    entered: false,
    wrongs: 0,
    nudge: false,
    hinted: false,
    hintUsed: false,
    asked: [taskKey(task)],
    summary: freshSummary,
  };
}

export function showHint(state: RoundState): RoundState {
  if (state.status !== 'answering' || state.hinted) return state;
  return {
    ...state,
    hinted: true,
    hintUsed: true,
    nudge: false,
    entered: true,
    summary: recordPicture(state.summary, state.entered, state.hintUsed),
  };
}

export function hideHint(state: RoundState): RoundState {
  if (state.status !== 'answering' || !state.hinted) return state;
  return { ...state, hinted: false };
}

export function pressDigit(
  state: RoundState,
  digit: string,
  cap: number,
  max = Number.POSITIVE_INFINITY,
): RoundState {
  if (state.status !== 'answering' || state.mode !== 'type') return state;
  const base = state.feedback === 'wrong' ? '' : state.typed;
  return {
    ...state,
    typed: applyDigit(base, digit, cap, max),
    feedback: 'none',
  };
}

export function pressErase(state: RoundState): RoundState {
  if (state.status !== 'answering' || state.mode !== 'type') return state;
  return { ...state, typed: eraseDigit(state.typed), feedback: 'none' };
}

export function revealAnswer(state: RoundState): RoundState {
  if (state.status !== 'answering') return state;
  return {
    ...state,
    status: 'revealed',
    feedback: 'revealed',
    entered: true,
    nudge: false,
    summary: recordReveal(state.summary, state.entered, false),
  };
}

export function selectChoice(state: RoundState, value: number): RoundState {
  if (state.status !== 'answering' || state.faded.includes(value)) return state;
  if (!state.choices.includes(value)) return state;
  return checkAnswer({ ...state, selected: value, feedback: 'none' });
}

function markCorrect(state: RoundState): RoundState {
  const fixed = state.wrongs > 0;
  const outcomes = state.outcomes.slice();
  if (outcomes.length > 0) outcomes[state.index] = fixed ? 'half' : 'correct';
  return {
    ...state,
    status: 'correct',
    feedback: fixed ? 'fixed' : 'correct',
    outcomes,
    entered: true,
    summary: recordAnswer(state.summary, true, state.entered),
  };
}

export function checkAnswer(state: RoundState): RoundState {
  if (state.status !== 'answering') return state;
  const given =
    state.mode === 'type' ? typedNumber(state.typed) : state.selected;
  if (given === null)
    return { ...state, feedback: 'empty', shake: state.shake + 1 };
  if (given === state.task.answer) return markCorrect(state);
  const wrongs = state.wrongs + 1;
  const missed: RoundState = {
    ...state,
    feedback: 'wrong',
    entered: true,
    wrongs,
    nudge: wrongs >= 2,
    faded:
      state.mode === 'choices'
        ? [...state.faded, state.selected ?? given]
        : state.faded,
    selected: null,
    shake: state.mode === 'type' ? state.shake + 1 : state.shake,
    summary: recordAnswer(state.summary, false, state.entered),
  };
  if (wrongs >= 2) return revealAnswer(missed);
  return missed;
}

export function nextProblem(
  state: RoundState,
  settings: Settings,
  rng: () => number = Math.random,
): RoundState {
  if (state.status === 'answering') return state;
  const nextIndex = state.index + 1;
  if (state.total !== null && nextIndex >= state.total) {
    return { ...state, finished: true };
  }
  const task = freshTask(settings.topic, rng, state.asked);
  const equation = taskEquation(task);
  const key = taskKey(task);
  return {
    ...state,
    equation,
    task,
    asked: state.asked.includes(key) ? state.asked : [...state.asked, key],
    choices: choicesFor(task, settings, rng),
    index: nextIndex,
    selected: null,
    faded: [],
    typed: '',
    entered: false,
    wrongs: 0,
    nudge: false,
    hinted: false,
    hintUsed: false,
    status: 'answering',
    feedback: 'none',
  };
}
