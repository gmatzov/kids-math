import type { Language } from '../i18n';

type LanguageFlagProps = {
  language: Language;
  label: string;
  onToggle: () => void;
};

function EnglishFlag() {
  return (
    <svg viewBox="0 0 300 180" aria-hidden="true">
      <rect width="300" height="180" fill="#ffffff" />
      <rect x="132" width="36" height="180" fill="#ce1126" />
      <rect y="72" width="300" height="36" fill="#ce1126" />
    </svg>
  );
}

function IsraelFlag() {
  return (
    <svg viewBox="0 0 220 160" aria-hidden="true">
      <rect width="220" height="160" fill="#ffffff" />
      <rect y="15" width="220" height="25" fill="#0038b8" />
      <rect y="120" width="220" height="25" fill="#0038b8" />
      <g
        fill="none"
        stroke="#0038b8"
        strokeWidth="6"
        strokeLinejoin="miter"
        strokeMiterlimit="4"
      >
        <path d="M110 52 L134.25 94 H85.75 Z" />
        <path d="M110 108 L134.25 66 H85.75 Z" />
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
