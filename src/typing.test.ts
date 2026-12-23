import { describe, expect, it } from 'vitest';
import { applyDigit, digitCap, eraseDigit, typedNumber } from './typing';

describe('typing', () => {
  it('caps the digits at the range', () => {
    expect(digitCap(10)).toBe(2);
    expect(digitCap(100)).toBe(3);
    expect(digitCap(1000)).toBe(4);
  });

  it('shows zero, replaces a lone zero, and keeps a later zero', () => {
    expect(applyDigit('', '0', 2)).toBe('0');
    expect(applyDigit('0', '3', 2)).toBe('3');
    expect(applyDigit('1', '0', 2)).toBe('10');
  });

  it('ignores a digit past the cap and erases back to empty', () => {
    expect(applyDigit('10', '4', 2)).toBe('10');
    expect(eraseDigit('10')).toBe('1');
    expect(eraseDigit('')).toBe('');
    expect(typedNumber('')).toBeNull();
    expect(typedNumber('10')).toBe(10);
    expect(typedNumber('0')).toBe(0);
  });
});
