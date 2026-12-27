import type { Outcome } from '../round';

const starPath =
  'M12 2.4 14.7 8.7 21.6 9.3 16.4 13.8 18 20.6 12 16.9 6 20.6 7.6 13.8 2.4 9.3 9.3 8.7Z';

export default function Stars({
  outcomes,
  big = false,
}: {
  outcomes: Outcome[];
  big?: boolean;
}) {
  return (
    <div className={big ? 'stars is-big' : 'stars'} aria-hidden="true">
      {outcomes.map((kind, index) => (
        <svg key={index} className={`star is-${kind}`} viewBox="0 0 24 24">
          <path className="star-line" d={starPath} />
          {kind === 'correct' || kind === 'half' ? (
            <path className="star-fill" d={starPath} />
          ) : null}
        </svg>
      ))}
    </div>
  );
}
