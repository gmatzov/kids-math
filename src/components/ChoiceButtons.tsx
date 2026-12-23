type ChoiceButtonsProps = {
  choices: number[];
  selected: number | null;
  faded: number[];
  onSelect: (value: number) => void;
};

export default function ChoiceButtons({
  choices,
  selected,
  faded,
  onSelect,
}: ChoiceButtonsProps) {
  return (
    <div className="choices">
      {choices.map((choice) => (
        <button
          key={choice}
          type="button"
          className="choice"
          aria-pressed={choice === selected}
          disabled={faded.includes(choice)}
          onClick={() => onSelect(choice)}
        >
          {choice}
        </button>
      ))}
    </div>
  );
}
