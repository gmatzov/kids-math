import { useEffect } from 'react';
import ChoiceButtons from '../components/ChoiceButtons';
import HintVisual from '../components/HintVisual';
import Equation from '../components/Equation';
import NumberPad from '../components/NumberPad';
import SoundButton from '../components/SoundButton';
import type { Copy } from '../i18n';
import { progressText } from '../progress';
import type { RoundState } from '../round';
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
  if (round.feedback === 'wrong') feedback = labels.tryAgain;
  if (round.feedback === 'revealed') feedback = labels.hereIsTheAnswer;

  return (
    <main className="page">
      <div className="column">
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
        <p className="progress">
          {progressText(labels, settings.length, round.index)}
        </p>
        {round.total !== null ? (
          <div className="stars" aria-hidden="true">
            {round.outcomes.map((outcome, star) => (
              <span
                key={star}
                className={outcome === 'correct' ? 'star is-full' : 'star'}
              >
                {outcome === 'correct' ? '★' : '☆'}
              </span>
            ))}
          </div>
        ) : null}
        <Equation
          equation={round.equation}
          reveal={round.status === 'revealed'}
        />
        {round.hintOpen ? (
          <HintVisual
            equation={round.equation}
            range={settings.range}
            labels={labels}
          />
        ) : null}
        <p className="feedback" aria-live="polite">
          {feedback}
        </p>
        {round.nudge ? <p className="nudge">{labels.tryHint}</p> : null}
        {round.mode === 'choices' ? (
          <ChoiceButtons
            choices={round.choices}
            selected={round.selected}
            faded={round.faded}
            marked={round.status === 'revealed' ? round.equation.answer : null}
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
            <NumberPad labels={labels} onDigit={onDigit} onErase={onErase} />
          </>
        )}
        <div className="help-row">
          <button
            type="button"
            className={round.nudge ? 'help blink' : 'help'}
            onClick={onHint}
          >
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
          key={round.shake}
          type="button"
          className={round.feedback === 'empty' ? 'primary shake' : 'primary'}
          onClick={ready ? onNext : onCheck}
        >
          {ready ? labels.next : labels.check}
        </button>
        {settings.length === 'free' ? (
          <button type="button" className="stop" onClick={onStop}>
            {labels.stop}
          </button>
        ) : null}
      </div>
    </main>
  );
}
