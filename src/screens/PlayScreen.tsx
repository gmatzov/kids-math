import { useEffect, useState } from 'react';
import type { Outcome } from '../round';
import Buddy from '../components/Buddy';
import ChoiceButtons from '../components/ChoiceButtons';
import HintVisual from '../components/HintVisual';
import Equation from '../components/Equation';
import NumberPad from '../components/NumberPad';
import SoundButton from '../components/SoundButton';
import type { Copy } from '../i18n';
import { progressText } from '../progress';
import type { RoundState } from '../round';
import type { Settings } from '../types';

const starPath =
  'M12 2.4 14.7 8.7 21.6 9.3 16.4 13.8 18 20.6 12 16.9 6 20.6 7.6 13.8 2.4 9.3 9.3 8.7Z';

function StarMark({ kind, index }: { kind: Outcome; index: number }) {
  const clip = `star-half-${index}`;
  return (
    <svg className={`star is-${kind}`} viewBox="0 0 24 24" aria-hidden="true">
      <defs>
        {kind === 'half' ? (
          <clipPath id={clip}>
            <rect x="0" y="0" width="12" height="24" />
          </clipPath>
        ) : null}
      </defs>
      <path className="star-line" d={starPath} />
      {kind !== 'open' ? (
        <path
          className="star-fill"
          d={starPath}
          clipPath={kind === 'half' ? `url(#${clip})` : undefined}
        />
      ) : null}
    </svg>
  );
}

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
  onReveal: () => void;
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
  onReveal,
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
    round.feedback === 'correct'
      ? 'feedback is-good'
      : round.feedback === 'fixed'
        ? 'feedback is-fixed'
        : round.feedback === 'wrong'
          ? 'feedback is-retry'
          : 'feedback';
  const actionClass = ready
    ? round.feedback === 'correct'
      ? 'primary is-pop'
      : round.feedback === 'fixed'
        ? 'primary is-hop'
        : 'primary is-next'
    : 'primary';
  const hintClass = [
    'help',
    round.hintOpen ? 'is-open' : '',
    round.nudge ? 'blink' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <main className="page">
      <div
        className={
          round.mode === 'type'
            ? 'column play-column is-typing'
            : 'column play-column'
        }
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
            {round.hintOpen ? (
              <HintVisual
                equation={round.equation}
                range={settings.range}
                labels={labels}
              />
            ) : (
              <Buddy name={cheer.on ? 'balloon' : 'ball'} small />
            )}
          </div>
          <p className="progress">
            {progressText(labels, settings.length, round.index)}
          </p>
          {round.total !== null ? (
            <div className="stars" aria-hidden="true">
              {round.outcomes.map((outcome, star) => (
                <StarMark key={star} kind={outcome} index={star} />
              ))}
            </div>
          ) : null}
          <Equation
            equation={round.equation}
            reveal={round.status === 'revealed'}
          />
          <p className={feedbackClass} aria-live="polite">
            {feedback}
          </p>
          {round.nudge ? <p className="nudge">{labels.tryHint}</p> : null}
          {round.mode === 'choices' ? (
            <ChoiceButtons
              choices={round.choices}
              selected={round.selected}
              faded={round.faded}
              marked={
                round.status === 'revealed' ? round.equation.answer : null
              }
              locked={ready}
              onSelect={onSelect}
            />
          ) : (
            <>
              <p
                key={round.shake}
                className={round.feedback === 'wrong' ? 'typed shake' : 'typed'}
              >
                {round.status === 'revealed'
                  ? round.equation.answer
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
          <div className="help-row">
            <button type="button" className={hintClass} onClick={onHint}>
              {labels.hint}
            </button>
            <button
              type="button"
              className={round.pictureUsed ? 'help' : 'help is-quiet'}
              disabled={!round.pictureUsed || round.status !== 'answering'}
              onClick={onReveal}
            >
              {labels.show}
            </button>
          </div>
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
