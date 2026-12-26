import { useEffect, useState } from 'react';
import LanguageFlag from './components/LanguageFlag';
import { text } from './i18n';
import {
  checkAnswer,
  nextProblem,
  pressDigit,
  pressErase,
  selectChoice,
  revealAnswer,
  showHint,
  startRound,
  type RoundState,
} from './round';
import { topicMax } from './topics';
import EndScreen from './screens/EndScreen';
import HomeScreen from './screens/HomeScreen';
import PlayScreen from './screens/PlayScreen';
import { playCheer } from './sound';
import { loadSettings, saveSettings } from './storage';
import type { Settings } from './types';

export default function App() {
  const [settings, setSettings] = useState<Settings>(() => loadSettings());
  const [round, setRound] = useState<RoundState | null>(null);
  const labels = text(settings.language);

  useEffect(() => {
    document.documentElement.lang = settings.language;
    document.documentElement.dir = settings.language === 'he' ? 'rtl' : 'ltr';
    document.title = labels.title;
    saveSettings(settings);
  }, [labels.title, settings]);

  function goHome() {
    setRound(null);
  }

  const screen = round?.finished ? 'done' : round ? 'play' : 'home';

  return (
    <>
      <LanguageFlag
        language={settings.language}
        label={labels.switchTo}
        onToggle={() =>
          setSettings({
            ...settings,
            language: settings.language === 'he' ? 'en' : 'he',
          })
        }
      />
      {screen === 'home' ? (
        <HomeScreen
          settings={settings}
          labels={labels}
          onChange={setSettings}
          onStart={() => setRound(startRound(settings))}
        />
      ) : null}
      {screen === 'play' && round ? (
        <PlayScreen
          settings={settings}
          labels={labels}
          round={round}
          onHome={goHome}
          onToggleSound={() =>
            setSettings({ ...settings, sound: !settings.sound })
          }
          onStop={() => setRound({ ...round, finished: true })}
          onSelect={(value) => {
            const next = selectChoice(round, value);
            if (next.feedback === 'correct' && settings.sound) playCheer();
            setRound(next);
          }}
          onDigit={(digit) =>
            setRound(
              pressDigit(
                round,
                digit,
                String(topicMax(settings.topic)).length,
                topicMax(settings.topic),
              ),
            )
          }
          onErase={() => setRound(pressErase(round))}
          onHint={() =>
            setRound(round.hinted ? revealAnswer(round) : showHint(round))
          }
          onCheck={() => {
            const next = checkAnswer(round);
            if (next.feedback === 'correct' && settings.sound) playCheer();
            setRound(next);
          }}
          onNext={() => setRound(nextProblem(round, settings))}
        />
      ) : null}
      {screen === 'done' && round ? (
        <EndScreen
          labels={labels}
          summary={round.summary}
          outcomes={round.outcomes}
          onAgain={() => setRound(startRound(settings))}
          onHome={goHome}
        />
      ) : null}
    </>
  );
}
