import {
  buildHint,
  hintSentence,
  type HintKind,
  type HintToken,
} from '../hint';
import type { Language } from '../i18n';
import type { Equation } from '../types';

const kinds: HintKind[] = ['hundred', 'ten', 'one', 'empty'];

function rows(tokens: HintToken[]) {
  return kinds
    .map((kind) => {
      const row = tokens.filter((token) => token.kind === kind);
      return [
        ...row.filter((token) => !token.gone),
        ...row.filter((token) => token.gone),
      ];
    })
    .filter((row) => row.length > 0);
}

function Pile({ tokens }: { tokens: HintToken[] }) {
  return (
    <div className="hint-pile">
      {rows(tokens).map((row) => (
        <div className="hint-row" key={row[0].kind}>
          {row.map((token, index) => (
            <span
              key={`${token.kind}-${token.group}-${index}`}
              className={[
                'dot',
                token.kind === 'ten' ? 'is-ten' : '',
                token.kind === 'hundred' ? 'is-hundred' : '',
                token.kind === 'empty' ? 'is-empty' : '',
                token.group === 'b' ? 'is-b' : '',
                token.gone ? 'is-gone' : '',
              ]
                .filter(Boolean)
                .join(' ')}
            >
              {token.kind === 'ten' ? (
                <span className="ten-dots">
                  {Array.from({ length: 10 }, (_, dot) => (
                    <i key={dot} />
                  ))}
                </span>
              ) : token.kind === 'hundred' ? (
                '100'
              ) : null}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}

type HintPictureProps = {
  equation: Equation;
  caption: string;
  language: Language;
  shown: boolean;
};

export default function HintPicture({
  equation,
  caption,
  language,
  shown,
}: HintPictureProps) {
  const hint = buildHint(equation);
  const live = [...hint.left, ...hint.right].filter(
    (token) => !token.gone && token.kind !== 'empty',
  ).length;
  const gone = [...hint.left, ...hint.right].filter(
    (token) => token.gone,
  ).length;
  return (
    <div
      className="hint-card"
      dir="ltr"
      role="img"
      aria-label={hintSentence(equation, language, shown)}
      data-op={hint.op}
      data-live={live}
      data-gone={gone}
    >
      <p className="hint-caption">{caption}</p>
      <div
        className={hint.op === 'subtract' ? 'hint-join is-stack' : 'hint-join'}
      >
        <Pile tokens={hint.left} />
        <span className="hint-sign">{hint.op === 'add' ? '+' : '−'}</span>
        <Pile tokens={hint.right} />
      </div>
    </div>
  );
}
