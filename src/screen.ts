export type Place = 'grades' | 'grade';

export function screenFor(
  place: Place,
  round: { finished: boolean } | null,
): Place | 'play' | 'done' {
  if (round?.finished) return 'done';
  if (round) return 'play';
  return place;
}
