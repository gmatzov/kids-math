import type { Copy } from '../i18n';

type NumberPadProps = {
  labels: Copy;
  onDigit: (digit: string) => void;
  onErase: () => void;
};

const digits = ['1', '2', '3', '4', '5', '6', '7', '8', '9'];

export default function NumberPad({
  labels,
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
          onClick={() => onDigit(digit)}
        >
          {digit}
        </button>
      ))}
      <button type="button" className="key erase" onClick={onErase}>
        {labels.erase}
      </button>
      <button type="button" className="key" onClick={() => onDigit('0')}>
        0
      </button>
    </div>
  );
}
