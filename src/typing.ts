import type { RangeLimit } from './types';

export function digitCap(range: RangeLimit) {
  if (range === 10) return 2;
  if (range === 100) return 3;
  return 4;
}

export function applyDigit(current: string, digit: string, cap: number) {
  if (!/^[0-9]$/.test(digit) || current.length >= cap) return current;
  if (current === '0') return digit;
  return current + digit;
}

export function eraseDigit(current: string) {
  return current.slice(0, -1);
}

export function typedNumber(current: string) {
  if (current === '') return null;
  return Number(current);
}
