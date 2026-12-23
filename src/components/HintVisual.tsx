import type { Copy } from '../i18n';
import {
  hintPicture,
  type BallGroup,
  type ColumnNote,
  type RodGroup,
} from '../hint';
import type { Equation, RangeLimit } from '../types';

type HintVisualProps = {
  equation: Equation;
  range: RangeLimit;
  labels: Copy;
};

function Balls({ group, tone }: { group: BallGroup; tone: 'coral' | 'leaf' }) {
  return (
    <span className={`ball-group ${tone}`}>
      {Array.from({ length: group.count }, (_, index) => (
        <i
          key={index}
          className={
            index >= group.count - group.crossed ? 'ball is-crossed' : 'ball'
          }
        />
      ))}
    </span>
  );
}

function BallSide({
  group,
  tone,
  nothing,
}: {
  group: BallGroup;
  tone: 'coral' | 'leaf';
  nothing: string;
}) {
  if (group.count === 0) return <span className="nothing">{nothing}</span>;
  return <Balls group={group} tone={tone} />;
}

function Rods({ group, tone }: { group: RodGroup; tone: 'coral' | 'leaf' }) {
  const dots = [
    ...Array.from({ length: group.openedDots }, () => 'opened'),
    ...Array.from({ length: group.dots }, () => 'plain'),
  ];
  const empty = group.rods === 0 && dots.length === 0;
  if (empty) return <span className="nothing" />;
  return (
    <span className={`rod-group ${tone}`}>
      {Array.from({ length: group.rods }, (_, index) => (
        <i
          key={`rod-${index}`}
          className={index < group.crossedRods ? 'rod is-crossed' : 'rod'}
        />
      ))}
      {dots.map((kind, index) => (
        <i
          key={`dot-${index}`}
          className={[
            'dot',
            kind === 'opened' ? 'is-opened' : '',
            index < group.crossedDots ? 'is-crossed' : '',
          ]
            .filter(Boolean)
            .join(' ')}
        />
      ))}
    </span>
  );
}

function noteText(note: ColumnNote, top: number, bottom: number, labels: Copy) {
  if (note === 'smaller') return labels.smaller(top, bottom);
  if (note === 'no-tens') return labels.noTens;
  if (note === 'trade') return labels.trade;
  return '';
}

export default function HintVisual({
  equation,
  range,
  labels,
}: HintVisualProps) {
  const picture = hintPicture(equation, range);

  if (picture.kind === 'balls') {
    return (
      <div className="hint-panel">
        <BallSide group={picture.left} tone="coral" nothing={labels.nothing} />
        {picture.sign ? (
          <span className="hint-sign">{picture.sign}</span>
        ) : null}
        {picture.right ? (
          <BallSide
            group={picture.right}
            tone="leaf"
            nothing={labels.nothing}
          />
        ) : null}
      </div>
    );
  }

  if (picture.kind === 'rods') {
    return (
      <div className="hint-panel">
        <Rods group={picture.left} tone="coral" />
        {picture.sign ? (
          <span className="hint-sign">{picture.sign}</span>
        ) : null}
        {picture.right ? <Rods group={picture.right} tone="leaf" /> : null}
      </div>
    );
  }

  const columns = [
    { key: 'hundreds', label: labels.hundreds, place: picture.hundreds },
    { key: 'tens', label: labels.tens, place: picture.tens },
    { key: 'ones', label: labels.ones, place: picture.ones },
  ];

  const notes = columns
    .map((column) =>
      noteText(
        column.place.note,
        column.place.top,
        column.place.bottom,
        labels,
      ),
    )
    .filter((note) => note !== '');

  return (
    <div className="hint-panel places-wrap">
      <div className="places">
        {columns.map((column) => (
          <div key={column.key} className="place">
            <span className="place-name">{column.label}</span>
            <span className="place-digit">{column.place.top}</span>
            <span className="place-digit">{column.place.bottom}</span>
          </div>
        ))}
      </div>
      {notes.map((note, index) => (
        <p key={`${index}:${note}`} className="place-note">
          {note}
        </p>
      ))}
    </div>
  );
}
