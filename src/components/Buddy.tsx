type BuddyName = 'capybara' | 'ball' | 'balloon' | 'rabbit' | 'bird';

function Eyes({ cy }: { cy: number }) {
  return (
    <>
      <circle cx="31" cy={cy} r="4.5" fill="#fffdf8" />
      <circle cx="49" cy={cy} r="4.5" fill="#fffdf8" />
      <circle cx="32.4" cy={cy + 0.5} r="2.1" fill="#16324f" />
      <circle cx="50.4" cy={cy + 0.5} r="2.1" fill="#16324f" />
    </>
  );
}

function Smile({ y }: { y: number }) {
  return (
    <path
      d={`M32 ${y} Q40 ${y + 8} 48 ${y}`}
      fill="none"
      stroke="#16324f"
      strokeWidth="2.5"
      strokeLinecap="round"
    />
  );
}

export default function Buddy({
  name,
  small = false,
}: {
  name: BuddyName;
  small?: boolean;
}) {
  return (
    <svg
      className={small ? 'buddy is-small' : 'buddy'}
      viewBox="0 0 80 80"
      aria-hidden="true"
    >
      {name === 'capybara' ? (
        <>
          <circle cx="24" cy="28" r="8" fill="#f0a35a" />
          <circle cx="56" cy="28" r="8" fill="#f0a35a" />
          <circle cx="40" cy="44" r="24" fill="#f6c28b" />
          <ellipse cx="28" cy="48" rx="4" ry="2.4" fill="#f4a3b5" />
          <ellipse cx="52" cy="48" rx="4" ry="2.4" fill="#f4a3b5" />
          <Eyes cy={42} />
          <Smile y={50} />
        </>
      ) : null}
      {name === 'ball' ? (
        <>
          <circle cx="40" cy="40" r="24" fill="#49c2f2" />
          <circle cx="30" cy="30" r="6" fill="#ffffff" opacity="0.7" />
          <Eyes cy={38} />
          <Smile y={46} />
        </>
      ) : null}
      {name === 'balloon' ? (
        <>
          <ellipse cx="40" cy="32" rx="20" ry="24" fill="#ff6b6b" />
          <path d="M40 55 L35 63 L45 63 Z" fill="#e35454" />
          <path
            d="M40 63 C34 72 46 74 40 80"
            fill="none"
            stroke="#e35454"
            strokeWidth="2"
          />
          <Eyes cy={30} />
          <Smile y={38} />
        </>
      ) : null}
      {name === 'rabbit' ? (
        <>
          <ellipse cx="26" cy="22" rx="7" ry="16" fill="#fffdf8" />
          <ellipse cx="54" cy="22" rx="7" ry="16" fill="#fffdf8" />
          <ellipse cx="26" cy="24" rx="3" ry="9" fill="#f4a3b5" />
          <ellipse cx="54" cy="24" rx="3" ry="9" fill="#f4a3b5" />
          <circle cx="40" cy="48" r="22" fill="#fffdf8" />
          <Eyes cy={46} />
          <Smile y={54} />
        </>
      ) : null}
      {name === 'bird' ? (
        <>
          <circle cx="38" cy="44" r="22" fill="#ffd166" />
          <path d="M56 42 L72 38 L56 50 Z" fill="#f4a261" />
          <ellipse cx="26" cy="54" rx="10" ry="6" fill="#ffe8a3" />
          <Eyes cy={40} />
          <Smile y={48} />
        </>
      ) : null}
    </svg>
  );
}
