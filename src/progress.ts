import type { Copy } from './i18n';
import type { RoundLength } from './types';

export function progressText(labels: Copy, length: RoundLength, index: number) {
  return labels.questionOf(index + 1, length);
}
