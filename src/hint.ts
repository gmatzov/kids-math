import type { Language } from './i18n';
import type { Equation } from './types';

export type HintKind = 'one' | 'ten' | 'hundred' | 'empty';

export type HintToken = {
  kind: HintKind;
  gone: boolean;
  group: 'a' | 'b';
};

export type HintModel = {
  op: Equation['op'];
  left: HintToken[];
  right: HintToken[];
};

type Piece = { value: 1 | 10 | 100; gone: boolean };

function toPieces(value: number): Piece[] {
  if (value <= 0) return [];
  if (value <= 10) {
    return Array.from({ length: value }, () => ({
      value: 1 as const,
      gone: false,
    }));
  }
  const pieces: Piece[] = [];
  const hundreds = Math.floor(value / 100);
  const tens = Math.floor((value % 100) / 10);
  const ones = value % 10;
  for (let index = 0; index < hundreds; index += 1) {
    pieces.push({ value: 100, gone: false });
  }
  for (let index = 0; index < tens; index += 1) {
    pieces.push({ value: 10, gone: false });
  }
  for (let index = 0; index < ones; index += 1) {
    pieces.push({ value: 1, gone: false });
  }
  return pieces;
}

function markOne(items: Piece[], value: Piece['value']): boolean {
  for (let index = items.length - 1; index >= 0; index -= 1) {
    if (!items[index].gone && items[index].value === value) {
      items[index] = { value, gone: true };
      return true;
    }
  }
  return false;
}

function explode(items: Piece[], from: 10 | 100, into: 1 | 10): boolean {
  for (let index = items.length - 1; index >= 0; index -= 1) {
    if (!items[index].gone && items[index].value === from) {
      const born = Array.from({ length: 10 }, () => ({
        value: into,
        gone: false,
      }));
      items.splice(index, 1, ...born);
      return true;
    }
  }
  return false;
}

function takeAway(start: Piece[], amount: number): Piece[] {
  const items = start.map((piece) => ({ ...piece }));
  let left = amount;
  while (left > 0) {
    if (left >= 100 && markOne(items, 100)) {
      left -= 100;
      continue;
    }
    if (left >= 10 && markOne(items, 10)) {
      left -= 10;
      continue;
    }
    if (markOne(items, 1)) {
      left -= 1;
      continue;
    }
    if (explode(items, 10, 1)) continue;
    if (explode(items, 100, 10)) continue;
    break;
  }
  return items;
}

function asTokens(pieces: Piece[], group: HintToken['group']): HintToken[] {
  if (pieces.length === 0) return [{ kind: 'empty', gone: false, group }];
  return pieces.map((piece) => ({
    kind: piece.value === 100 ? 'hundred' : piece.value === 10 ? 'ten' : 'one',
    gone: piece.gone,
    group,
  }));
}

export function buildHint(equation: Equation): HintModel {
  if (equation.op === 'subtract') {
    return {
      op: 'subtract',
      left: asTokens(takeAway(toPieces(equation.a), equation.b), 'a'),
      right: [],
    };
  }
  return {
    op: 'add',
    left: asTokens(toPieces(equation.a), 'a'),
    right: asTokens(toPieces(equation.b), 'b'),
  };
}

export function hintSentence(equation: Equation, language: Language): string {
  if (equation.op === 'add') {
    return language === 'he'
      ? `ספרו ${equation.a} ועוד ${equation.b}. התשובה ${equation.answer}`
      : `Count ${equation.a} and ${equation.b}. The answer is ${equation.answer}`;
  }
  return language === 'he'
    ? `יש ${equation.a}. מורידים ${equation.b}. נשאר ${equation.answer}`
    : `Start with ${equation.a}. Take away ${equation.b}. ${equation.answer} left`;
}
