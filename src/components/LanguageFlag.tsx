import type { Language } from '../i18n';

type LanguageFlagProps = {
  language: Language;
  label: string;
  onToggle: () => void;
};

function EnglishFlag() {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <rect width="48" height="48" fill="#ffffff" />
      <rect x="19" width="10" height="48" fill="#cf142b" />
      <rect y="19" width="48" height="10" fill="#cf142b" />
    </svg>
  );
}

function IsraelFlag() {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <rect width="48" height="48" fill="#ffffff" />
      <rect y="6" width="48" height="6" fill="#0038b8" />
      <rect y="36" width="48" height="6" fill="#0038b8" />
      <g
        fill="none"
        stroke="#0038b8"
        strokeWidth="1.7"
        transform="translate(24 18)"
      >
        <polygon points="0,-7.2 6.2,4.2 -6.2,4.2" />
        <polygon points="0,7.2 6.2,-4.2 -6.2,-4.2" />
      </g>
    </svg>
  );
}

export default function LanguageFlag({
  language,
  label,
  onToggle,
}: LanguageFlagProps) {
  return (
    <button
      type="button"
      className="flag"
      aria-label={label}
      onClick={onToggle}
    >
      {language === 'he' ? <EnglishFlag /> : <IsraelFlag />}
    </button>
  );
}
