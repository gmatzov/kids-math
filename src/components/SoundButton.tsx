import type { Copy } from '../i18n';

type SoundButtonProps = {
  sound: boolean;
  labels: Copy;
  onToggle: () => void;
};

export default function SoundButton({
  sound,
  labels,
  onToggle,
}: SoundButtonProps) {
  return (
    <button
      type="button"
      className="speaker"
      aria-pressed={sound}
      aria-label={sound ? labels.soundOn : labels.soundOff}
      onClick={onToggle}
    >
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <path
          d="M10 20h8l10-8v24l-10-8H10z"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        {sound ? (
          <path
            d="M34 18c3 3 3 9 0 12M38 14c5 5 5 15 0 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
          />
        ) : (
          <path
            d="M34 18l10 12M44 18L34 30"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
          />
        )}
      </svg>
    </button>
  );
}
