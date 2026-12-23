import type { Copy } from '../i18n';

type NumberPadProps = {
  labels: Copy;
  locked: boolean;
  onDigit: (digit: string) => void;
  onErase: () => void;
};

const digits = ['1', '2', '3', '4', '5', '6', '7', '8', '9'];

export default function NumberPad({
  labels,
  locked,
  onDigit,
  onErase,
}: NumberPadProps) {
  return (
    <div className="pad">
      {digits.map((digit) => (
        <button
          key={digit}
          type="button"
          className="key"
          disabled={locked}
          onClick={() => onDigit(digit)}
        >
          {digit}
        </button>
      ))}
      <button
        type="button"
        className="key erase"
        disabled={locked}
        onClick={onErase}
      >
        {labels.erase}
      </button>
      <button
        type="button"
        className="key"
        disabled={locked}
        onClick={() => onDigit('0')}
      >
        0
      </button>
    </div>
  );
}
