import { describe, expect, it } from 'vitest';
import { gradeMenu } from './topics';

function row(grade: 'k' | '1' | '2' | '3') {
  return gradeMenu(grade).map((entry) =>
    entry.kind === 'band' ? `עד ${entry.cap}` : entry.topic,
  );
}

describe('grade menus', () => {
  it('puts plus, minus, and both on one row in grade 1', () => {
    expect(row('1')).toEqual(['עד 10', 'עד 20', 'tens', 'sequence', 'missing']);
    const ten = gradeMenu('1')[0];
    expect(ten?.kind).toBe('band');
    if (ten?.kind === 'band') {
      expect(ten.topics).toEqual(['add10', 'sub10', 'both10']);
    }
  });

  it('puts sequences between the sums and the multiplication in grade 2', () => {
    expect(row('2')).toEqual([
      'עד 100',
      'עד 1000',
      'sequence2',
      'groups',
      'share',
    ]);
  });

  it('lets grade 3 review the earlier sums before the table', () => {
    expect(row('3')).toEqual([
      'עד 100',
      'עד 1000',
      'עד 10000',
      'sequence2',
      'jump',
      'times',
      'share',
    ]);
  });
});
