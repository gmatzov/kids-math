import type { Language } from './i18n';
import type { Equation } from './types';

export type HintKind = 'one' | 'ten' | 'hundred' | 'thousand' | 'empty';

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

type Piece = { value: 1 | 10 | 100 | 1000; gone: boolean };

function toPieces(value: number): Piece[] {
  if (value <= 0) return [];
  if (value <= 10) {
    return Array.from({ length: value }, () => ({
      value: 1 as const,
      gone: false,
    }));
  }
  const pieces: Piece[] = [];
  const thousands = value > 1000 ? Math.floor(value / 1000) : 0;
  const rest = value - thousands * 1000;
  const hundreds = Math.floor(rest / 100);
  const tens = Math.floor((rest % 100) / 10);
  const ones = rest % 10;
  for (let index = 0; index < thousands; index += 1) {
    pieces.push({ value: 1000, gone: false });
  }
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

function asTokens(pieces: Piece[], group: HintToken['group']): HintToken[] {
  if (pieces.length === 0) return [{ kind: 'empty', gone: false, group }];
  return pieces.map((piece) => ({
    kind:
      piece.value === 1000
        ? 'thousand'
        : piece.value === 100
          ? 'hundred'
          : piece.value === 10
            ? 'ten'
            : 'one',
    gone: piece.gone,
    group,
  }));
}

export function buildHint(equation: Equation): HintModel {
  return {
    op: equation.op,
    left: asTokens(toPieces(equation.a), 'a'),
    right: asTokens(toPieces(equation.b), 'b'),
  };
}

export function hintSentence(
  equation: Equation,
  language: Language,
  shown = false,
): string {
  const count =
    equation.op === 'add'
      ? language === 'he'
        ? `ספרו ${equation.a} ועוד ${equation.b}`
        : `Count ${equation.a} and ${equation.b}`
      : language === 'he'
        ? `ספרו ${equation.a}. מורידים ${equation.b}`
        : `Count ${equation.a}. Take away ${equation.b}`;
  if (!shown) return count;
  return language === 'he'
    ? `${count}. התשובה ${equation.answer}`
    : `${count}. The answer is ${equation.answer}`;
}
