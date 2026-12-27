import { useEffect, useState } from 'react';
import Buddy from '../components/Buddy';
import ChoiceButtons from '../components/ChoiceButtons';
import MoreQuestion from '../components/MoreQuestion';
import TaskHint from '../components/TaskHint';
import TaskLine from '../components/TaskLine';
import NumberPad from '../components/NumberPad';
import SoundButton from '../components/SoundButton';
import Stars from '../components/Stars';
import type { Copy } from '../i18n';
import { progressText } from '../progress';
import type { RoundState } from '../round';
import { topicPrompt } from '../topics';
import type { Settings } from '../types';

type PlayScreenProps = {
  settings: Settings;
  labels: Copy;
  round: RoundState;
  onHome: () => void;
  onToggleSound: () => void;
  onStop: () => void;
  onSelect: (value: number) => void;
  onDigit: (digit: string) => void;
  onErase: () => void;
  onHint: () => void;
  onCheck: () => void;
  onNext: () => void;
};

export default function PlayScreen({
  settings,
  labels,
  round,
  onHome,
  onToggleSound,
  onStop,
  onSelect,
  onDigit,
  onErase,
  onHint,
  onCheck,
  onNext,
}: PlayScreenProps) {
  const ready = round.status === 'correct' || round.status === 'revealed';
  const [cheer, setCheer] = useState({ index: -1, on: false });
  if (round.feedback === 'correct' && cheer.index !== round.index) {
    setCheer({ index: round.index, on: true });
  }
  if (round.feedback !== 'correct' && cheer.on) {
    setCheer({ index: round.index, on: false });
  }

  useEffect(() => {
    if (!cheer.on) return;
    const timer = window.setTimeout(
      () => setCheer((current) => ({ ...current, on: false })),
      1200,
    );
    return () => window.clearTimeout(timer);
  }, [cheer.on, cheer.index]);

  useEffect(() => {
    if (round.mode !== 'type' || ready) return;
    function onKey(event: KeyboardEvent) {
      if (/^[0-9]$/.test(event.key)) onDigit(event.key);
      if (event.key === 'Backspace') {
        event.preventDefault();
        onErase();
      }
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onDigit, onErase, ready, round.mode]);
  let feedback = '';
  if (round.feedback === 'correct') feedback = labels.wellDone;
  if (round.feedback === 'fixed') feedback = labels.fixedIt;
  if (round.feedback === 'wrong') feedback = labels.tryAgain;
  if (round.feedback === 'revealed') feedback = labels.hereIsTheAnswer;

  const feedbackClass =
    round.feedback === 'correct' || round.feedback === 'revealed'
      ? 'feedback is-good'
      : round.feedback === 'fixed'
        ? 'feedback is-fixed'
        : round.feedback === 'wrong'
          ? 'feedback is-retry'
          : 'feedback';
  const actionClass = ready
    ? round.feedback === 'fixed'
      ? 'primary is-hop'
      : 'primary is-pop'
    : 'primary';
  const hintClass = round.hinted
    ? 'help is-show'
    : round.nudge
      ? 'help blink'
      : 'help';
  const hintOpen = round.hinted || round.status === 'revealed';
  const answerShown = round.status === 'revealed' || round.status === 'correct';
  const prompt = topicPrompt(settings.topic, settings.language);
  const more = round.task.kind === 'more' ? round.task : null;

  return (
    <main className="page">
      <div
        className={[
          'column',
          'play-column',
          round.mode === 'type' ? 'is-typing' : '',
          hintOpen ? 'is-hint' : '',
        ]
          .filter(Boolean)
          .join(' ')}
      >
        <div className="play-tools">
          <button type="button" className="back" onClick={onHome}>
            {labels.home}
          </button>
          <SoundButton
            sound={settings.sound}
            labels={labels}
            onToggle={onToggleSound}
          />
        </div>
        <div className="play-scroll">
          <div className="stage">
            <Buddy name={answerShown || cheer.on ? 'balloon' : 'ball'} small />
          </div>
          <p className="progress">
            {progressText(labels, settings.length, round.index)}
          </p>
          {round.total !== null && !hintOpen ? (
            <Stars outcomes={round.outcomes} />
          ) : null}
          {more ? (
            <MoreQuestion
              task={more}
              prompt={prompt}
              sameLabel={labels.same}
              hinted={hintOpen}
              shown={answerShown}
              faded={round.faded}
              locked={ready}
              onSelect={onSelect}
            />
          ) : (
            <TaskLine task={round.task} reveal={answerShown} />
          )}
          {!more && prompt ? <p className="note">{prompt}</p> : null}
          {more ? (
            feedback ? <p className={feedbackClass}>{feedback}</p> : null
          ) : hintOpen ? (
            <TaskHint
              task={round.task}
              caption={answerShown ? labels.hereIsTheAnswer : labels.count}
              language={settings.language}
              shown={answerShown}
            />
          ) : (
            <p className={feedbackClass} aria-live="polite">
              {feedback}
            </p>
          )}
          {round.nudge && !hintOpen ? (
            <p className="nudge">{labels.tryHint}</p>
          ) : null}
          {more ? null : round.mode === 'choices' ? (
            <ChoiceButtons
              choices={round.choices}
              selected={round.selected}
              faded={round.faded}
              marked={answerShown ? round.task.answer : null}
              locked={ready}
              onSelect={onSelect}
            />
          ) : (
            <>
              <p
                key={round.shake}
                className={round.feedback === 'wrong' ? 'typed shake' : 'typed'}
              >
                {answerShown
                  ? round.task.answer
                  : round.typed === ''
                    ? '?'
                    : round.typed}
              </p>
              <NumberPad
                labels={labels}
                locked={ready}
                onDigit={onDigit}
                onErase={onErase}
              />
            </>
          )}
        </div>
        <div className="play-dock">
          <button
            type="button"
            className={ready ? 'help is-quiet' : hintClass}
            disabled={ready}
            onClick={onHint}
          >
            {round.hinted ? labels.show : labels.hint}
          </button>
          {more ? (
            ready ? (
              <button type="button" className={actionClass} onClick={onNext}>
                {labels.next}
              </button>
            ) : null
          ) : round.mode === 'type' || ready ? (
            <button
              type="button"
              className={actionClass}
              onClick={ready ? onNext : onCheck}
            >
              <span
                key={round.shake}
                className={round.feedback === 'empty' ? 'shake' : undefined}
              >
                {ready ? labels.next : labels.check}
              </span>
            </button>
          ) : null}
          {settings.length === 'free' ? (
            <button type="button" className="stop" onClick={onStop}>
              {labels.stop}
            </button>
          ) : null}
        </div>
      </div>
    </main>
  );
}
