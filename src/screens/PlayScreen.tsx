import { useState } from 'react';
import Equation from '../components/Equation';
import SoundButton from '../components/SoundButton';
import type { Copy } from '../i18n';
import { progressText } from '../progress';
import type { Equation as Problem, Settings } from '../types';

type PlayScreenProps = {
  settings: Settings;
  labels: Copy;
  equation: Problem;
  index: number;
  onHome: () => void;
  onToggleSound: () => void;
  onStop: () => void;
};

export default function PlayScreen({
  settings,
  labels,
  equation,
  index,
  onHome,
  onToggleSound,
  onStop,
}: PlayScreenProps) {
  const [shake, setShake] = useState(false);
  const stars = settings.length === 'free' ? 0 : settings.length;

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
          {progressText(labels, settings.length, index)}
        </p>
        {stars > 0 ? (
          <div className="stars" aria-hidden="true">
            {Array.from({ length: stars }, (_, star) => (
              <span key={star} className="star">
                ☆
              </span>
            ))}
          </div>
        ) : null}
        <Equation equation={equation} />
        <button
          type="button"
          className={shake ? 'primary shake' : 'primary'}
          onAnimationEnd={() => setShake(false)}
          onClick={() => setShake(true)}
        >
          {labels.check}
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
