import type { Language } from '../i18n';

type LanguageFlagProps = {
  language: Language;
  label: string;
  word: string;
  onToggle: () => void;
};

function BritainFlag() {
  return (
    <svg viewBox="0 0 60 30" aria-hidden="true">
      <rect width="60" height="30" fill="#012169" />
      <path d="M0 0 L60 30 M60 0 L0 30" stroke="#ffffff" strokeWidth="6" />
      <path d="M0 0 L60 30 M60 0 L0 30" stroke="#C8102E" strokeWidth="3" />
      <path d="M30 0 V30 M0 15 H60" stroke="#ffffff" strokeWidth="10" />
      <path d="M30 0 V30 M0 15 H60" stroke="#C8102E" strokeWidth="6" />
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
  word,
  onToggle,
}: LanguageFlagProps) {
  return (
    <button
      type="button"
      className="flag"
      aria-label={`${word}, ${label}`}
      onClick={onToggle}
    >
      {language === 'he' ? <BritainFlag /> : <IsraelFlag />}
      <span>{word}</span>
    </button>
  );
}
