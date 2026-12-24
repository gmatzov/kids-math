type BuddyName = 'capybara' | 'ball' | 'balloon' | 'rabbit' | 'bird';

function Eyes({ cy }: { cy: number }) {
  return (
    <g className="eyes">
      <circle cx="30" cy={cy} r="5" fill="#fffdf8" />
      <circle cx="50" cy={cy} r="5" fill="#fffdf8" />
      <circle cx="31.4" cy={cy + 0.7} r="2.3" fill="#16324f" />
      <circle cx="51.4" cy={cy + 0.7} r="2.3" fill="#16324f" />
      <circle cx="32.2" cy={cy - 0.4} r="0.9" fill="#fffdf8" />
      <circle cx="52.2" cy={cy - 0.4} r="0.9" fill="#fffdf8" />
    </g>
  );
}

function Smile({ y }: { y: number }) {
  return (
    <path
      d={`M31 ${y} Q40 ${y + 9} 49 ${y}`}
      fill="none"
      stroke="#16324f"
      strokeWidth="2.4"
      strokeLinecap="round"
    />
  );
}

function Cheeks({ cy }: { cy: number }) {
  return (
    <>
      <ellipse cx="22" cy={cy} rx="4.5" ry="2.6" fill="#f7b6c8" />
      <ellipse cx="58" cy={cy} rx="4.5" ry="2.6" fill="#f7b6c8" />
    </>
  );
}

export default function Buddy({
  name,
  small = false,
  look = false,
}: {
  name: BuddyName;
  small?: boolean;
  look?: boolean;
}) {
  const className = ['buddy', small ? 'is-small' : '', look ? 'is-look' : '']
    .filter(Boolean)
    .join(' ');

  return (
    <svg className={className} viewBox="0 0 80 80" aria-hidden="true">
      {name === 'capybara' ? (
        <>
          <g className="rays">
            {Array.from({ length: 8 }, (_, index) => (
              <rect
                key={index}
                x="36.5"
                y="2"
                width="7"
                height="12"
                rx="3.5"
                fill="#ffd166"
                transform={`rotate(${index * 45} 40 40)`}
              />
            ))}
          </g>
          <circle cx="40" cy="40" r="20" fill="#ffc107" />
          <Cheeks cy={44} />
          <Eyes cy={38} />
          <Smile y={44} />
        </>
      ) : null}
      {name === 'ball' ? (
        <>
          <ellipse cx="40" cy="70" rx="16" ry="4" fill="#8ecae6" />
          <circle cx="40" cy="42" r="22" fill="#49c2f2" />
          <ellipse cx="24" cy="52" rx="8" ry="5" fill="#7ad7f8" />
          <Cheeks cy={48} />
          <Eyes cy={40} />
          <Smile y={48} />
        </>
      ) : null}
      {name === 'balloon' ? (
        <>
          <ellipse cx="40" cy="32" rx="20" ry="24" fill="#ff6b6b" />
          <ellipse cx="32" cy="24" rx="6" ry="8" fill="#ffd0d0" opacity="0.8" />
          <path d="M40 54 L35 63 L45 63 Z" fill="#e35454" />
          <path
            d="M40 63 C33 72 47 74 40 80"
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
          <ellipse cx="26" cy="20" rx="8" ry="16" fill="#fffdf8" />
          <ellipse cx="54" cy="20" rx="8" ry="16" fill="#fffdf8" />
          <ellipse cx="26" cy="22" rx="3.5" ry="10" fill="#f7b6c8" />
          <ellipse cx="54" cy="22" rx="3.5" ry="10" fill="#f7b6c8" />
          <circle cx="40" cy="48" r="22" fill="#fffdf8" />
          <Cheeks cy={52} />
          <Eyes cy={46} />
          <ellipse cx="40" cy="54" rx="2.2" ry="1.6" fill="#f4a3b5" />
          <Smile y={56} />
        </>
      ) : null}
      {name === 'bird' ? (
        <>
          <ellipse cx="40" cy="72" rx="14" ry="3.5" fill="#8ecae6" />
          <circle cx="36" cy="42" r="22" fill="#ffd166" />
          <path d="M54 40 L74 34 L56 50 Z" fill="#f4a261" />
          <ellipse cx="22" cy="50" rx="10" ry="6" fill="#ffe08a" />
          <Eyes cy={38} />
          <Smile y={46} />
        </>
      ) : null}
    </svg>
  );
}
