import { formatEquation } from '../generate';
import type { Task } from '../task';

function sequenceText(
  shown: Array<number | null>,
  reveal: boolean,
  answer: number,
) {
  return shown
    .map((term) =>
      term === null ? (reveal ? String(answer) : '?') : String(term),
    )
    .join(', ');
}

function Line({ text, reveal }: { text: string; reveal: boolean }) {
  const long = text.length > 16 ? ' is-long' : '';
  return (
    <p className={reveal ? `equation is-shown${long}` : `equation${long}`}>
      {text}
    </p>
  );
}

export default function TaskLine({
  task,
  reveal,
}: {
  task: Task;
  reveal: boolean;
}) {
  if (task.kind === 'sequence') {
    return (
      <Line
        text={sequenceText(task.shown, reveal, task.answer)}
        reveal={reveal}
      />
    );
  }
  if (task.kind === 'jump') {
    return <Line text={task.shown.join(', ')} reveal={false} />;
  }
  if (task.kind === 'groups') {
    return (
      <Line
        text={`${task.groups} × ${task.size} = ${reveal ? task.answer : '?'}`}
        reveal={reveal}
      />
    );
  }
  if (task.kind === 'share') {
    return (
      <Line
        text={`${task.total} ÷ ${task.parts} = ${reveal ? task.answer : '?'}`}
        reveal={reveal}
      />
    );
  }
  if (task.kind === 'times') {
    return (
      <Line
        text={`${task.a} × ${task.b} = ${reveal ? task.answer : '?'}`}
        reveal={reveal}
      />
    );
  }
  if (task.kind === 'missing') {
    const sign = task.equation.op === 'add' ? '+' : '−';
    const piece = (value: number, hidden: boolean) =>
      hidden && !reveal ? '□' : String(value);
    return (
      <Line
        text={`${piece(task.equation.a, task.blank === 'a')} ${sign} ${piece(task.equation.b, task.blank === 'b')} = ${task.equation.answer}`}
        reveal={reveal}
      />
    );
  }
  if (task.kind === 'more') return null;
  return <Line text={formatEquation(task.equation, reveal)} reveal={reveal} />;
}
