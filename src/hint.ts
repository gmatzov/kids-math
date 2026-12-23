import type { Equation, RangeLimit } from './types';

export type ColumnNote = 'none' | 'trade' | 'smaller' | 'no-tens';

export type BallGroup = { count: number; crossed: number };

export type RodGroup = {
  rods: number;
  dots: number;
  crossedRods: number;
  crossedDots: number;
  openedDots: number;
};

export type Place = { top: number; bottom: number; note: ColumnNote };

export type HintPicture =
  | {
      kind: 'balls';
      left: BallGroup;
      right: BallGroup | null;
      sign: '+' | '−' | null;
    }
  | {
      kind: 'rods';
      left: RodGroup;
      right: RodGroup | null;
      sign: '+' | '−' | null;
    }
  | { kind: 'places'; hundreds: Place; tens: Place; ones: Place };

function places(value: number) {
  return {
    hundreds: Math.floor(value / 100),
    tens: Math.floor(value / 10) % 10,
    ones: value % 10,
  };
}

function rodsOf(
  value: number,
  borrow: boolean,
  takeRods: number,
  takeDots: number,
): RodGroup {
  const rods = Math.floor(value / 10);
  const dots = value % 10;
  return {
    rods: borrow ? rods - 1 : rods,
    dots,
    crossedRods: takeRods,
    crossedDots: takeDots,
    openedDots: borrow ? 10 : 0,
  };
}

export function hintPicture(
  equation: Equation,
  range: RangeLimit,
): HintPicture {
  if (range === 10) {
    if (equation.op === 'add') {
      return {
        kind: 'balls',
        left: { count: equation.a, crossed: 0 },
        right: { count: equation.b, crossed: 0 },
        sign: '+',
      };
    }
    return {
      kind: 'balls',
      left: { count: equation.a, crossed: equation.b },
      right: null,
      sign: null,
    };
  }

  if (range === 100) {
    if (equation.op === 'add') {
      return {
        kind: 'rods',
        sign: '+',
        left: rodsOf(equation.a, false, 0, 0),
        right: rodsOf(equation.b, false, 0, 0),
      };
    }
    const borrow = equation.b % 10 > equation.a % 10;
    return {
      kind: 'rods',
      sign: null,
      left: rodsOf(
        equation.a,
        borrow,
        Math.floor(equation.b / 10),
        equation.b % 10,
      ),
      right: null,
    };
  }

  const top = places(equation.a);
  const bottom = places(equation.b);
  const onesSmall = equation.op === 'subtract' && top.ones < bottom.ones;
  const tensSmall = equation.op === 'subtract' && top.tens < bottom.tens;
  const tensEmpty =
    equation.op === 'subtract' && top.tens === 0 && (onesSmall || tensSmall);
  return {
    kind: 'places',
    hundreds: {
      top: top.hundreds,
      bottom: bottom.hundreds,
      note:
        equation.op === 'subtract' && top.hundreds < bottom.hundreds
          ? 'trade'
          : 'none',
    },
    tens: {
      top: top.tens,
      bottom: bottom.tens,
      note: tensEmpty ? 'no-tens' : tensSmall ? 'trade' : 'none',
    },
    ones: {
      top: top.ones,
      bottom: bottom.ones,
      note: onesSmall ? 'smaller' : 'none',
    },
  };
}
