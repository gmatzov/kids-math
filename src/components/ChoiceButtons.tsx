type ChoiceButtonsProps = {
  choices: number[];
  selected: number | null;
  faded: number[];
  marked: number | null;
  locked: boolean;
  onSelect: (value: number) => void;
};

export default function ChoiceButtons({
  choices,
  selected,
  faded,
  marked,
  locked,
  onSelect,
}: ChoiceButtonsProps) {
  return (
    <div className="choices">
      {choices.map((choice) => (
        <button
          key={choice}
          type="button"
          className={choice === marked ? 'choice is-marked' : 'choice'}
          aria-pressed={choice === selected}
          disabled={locked || faded.includes(choice)}
          onClick={() => onSelect(choice)}
        >
          {choice === marked ? `✓ ${choice}` : choice}
        </button>
      ))}
    </div>
  );
}
