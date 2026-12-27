import { moreLeft, moreRight, moreSame, type Task } from '../task';

function Dots({ count }: { count: number }) {
  if (count === 0) return <span className="more-empty" />;
  return (
    <span className="more-dots">
      {Array.from({ length: count }, (_, index) => (
        <span key={index} className="dot is-mini" />
      ))}
    </span>
  );
}

export default function MoreQuestion({
  task,
  prompt,
  sameLabel,
  hinted,
  shown,
  faded,
  locked,
  onSelect,
}: {
  task: Extract<Task, { kind: 'more' }>;
  prompt: string;
  sameLabel: string;
  hinted: boolean;
  shown: boolean;
  faded: number[];
  locked: boolean;
  onSelect: (value: number) => void;
}) {
  const piles = [
    { side: moreLeft, count: task.left },
    { side: moreRight, count: task.right },
  ];
  return (
    <div className="more">
      <p className="note">{prompt}</p>
      <div className="more-row">
        {piles.map((pile) => {
          const marked = shown && task.answer === pile.side;
          return (
            <button
              key={pile.side}
              type="button"
              className={marked ? 'more-pile is-marked' : 'more-pile'}
              disabled={locked || faded.includes(pile.side)}
              onClick={() => onSelect(pile.side)}
            >
              <Dots count={pile.count} />
              {hinted || shown ? <strong>{pile.count}</strong> : null}
            </button>
          );
        })}
      </div>
      <button
        type="button"
        className={
          shown && task.answer === moreSame ? 'choice is-marked' : 'choice'
        }
        disabled={locked || faded.includes(moreSame)}
        onClick={() => onSelect(moreSame)}
      >
        {shown && task.answer === moreSame ? `✓ ${sameLabel}` : sameLabel}
      </button>
    </div>
  );
}
