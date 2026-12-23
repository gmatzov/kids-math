import type { Copy } from './i18n';
import type { RoundLength } from './types';

export function progressText(labels: Copy, length: RoundLength, index: number) {
  const current = index + 1;
  if (length === 'free') return labels.questionOnly(current);
  return labels.questionOf(current, length);
}
