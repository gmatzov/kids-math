import ChoiceButtons from '../components/ChoiceButtons';
import Equation from '../components/Equation';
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
  onCheck,
  onNext,
}: PlayScreenProps) {
  const ready = round.status === 'correct';
  let feedback = '';
  if (round.feedback === 'correct') feedback = labels.wellDone;
  if (round.feedback === 'wrong') feedback = labels.tryAgain;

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
        <Equation equation={round.equation} />
        <p className="feedback" aria-live="polite">
          {feedback}
        </p>
        {settings.answerMode === 'choices' ? (
          <ChoiceButtons
            choices={round.choices}
            selected={round.selected}
            faded={round.faded}
            onSelect={onSelect}
          />
        ) : null}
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
