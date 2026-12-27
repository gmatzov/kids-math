import HintPicture from './HintPicture';
import type { Language } from '../i18n';
import type { Task } from '../task';

function Dots({ count, tone }: { count: number; tone: 'a' | 'b' }) {
  return (
    <span className="hint-row">
      {Array.from({ length: count }, (_, index) => (
        <span
          key={index}
          className={tone === 'b' ? 'dot is-b is-mini' : 'dot is-mini'}
        />
      ))}
    </span>
  );
}

function Groups({ groups, size }: { groups: number; size: number }) {
  return (
    <div className="hint-join is-wrap">
      {Array.from({ length: groups }, (_, group) => (
        <span className="mini-group" key={group}>
          <Dots count={size} tone={group % 2 === 0 ? 'a' : 'b'} />
        </span>
      ))}
    </div>
  );
}

export default function TaskHint({
  task,
  caption,
  language,
  shown,
}: {
  task: Task;
  caption: string;
  language: Language;
  shown: boolean;
}) {
  if (task.kind === 'sum' || task.kind === 'missing') {
    return (
      <HintPicture
        equation={task.equation}
        caption={caption}
        language={language}
        shown={shown}
      />
    );
  }
  if (task.kind === 'sequence' || task.kind === 'jump') {
    const count = task.kind === 'sequence' ? task.jump : task.answer;
    return (
      <div className="hint-card">
        <p className="hint-caption">{caption}</p>
        <Dots count={count} tone="a" />
      </div>
    );
  }
  if (task.kind === 'groups') {
    return (
      <div className="hint-card">
        <p className="hint-caption">{caption}</p>
        <Groups groups={task.groups} size={task.size} />
      </div>
    );
  }
  if (task.kind === 'share') {
    return (
      <div className="hint-card">
        <p className="hint-caption">{caption}</p>
        <Groups groups={task.parts} size={task.answer} />
      </div>
    );
  }
  if (task.kind === 'more') return null;
  if (task.a === 0 || task.b === 0) {
    return (
      <div className="hint-card">
        <p className="hint-caption">{caption}</p>
        <p className="hint-caption">0</p>
      </div>
    );
  }
  return (
    <div className="hint-card">
      <p className="hint-caption">{caption}</p>
      <div
        className="times-grid"
        style={{ gridTemplateColumns: `repeat(${task.b}, 12px)` }}
      >
        {Array.from({ length: task.a * task.b }, (_, index) => (
          <span key={index} className="dot is-mini" />
        ))}
      </div>
    </div>
  );
}
