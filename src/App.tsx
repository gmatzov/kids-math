import { useEffect, useState } from 'react';
import LanguageFlag from './components/LanguageFlag';
import { text } from './i18n';
import {
  checkAnswer,
  nextProblem,
  pressDigit,
  pressErase,
  selectChoice,
  hideHint,
  showHint,
  startRound,
  type RoundState,
} from './round';
import { screenFor } from './screen';
import { playSettings, topicMax } from './topics';
import EndScreen from './screens/EndScreen';
import HomeScreen from './screens/HomeScreen';
import PlayScreen from './screens/PlayScreen';
import { playCheer } from './sound';
import { loadSettings, saveSettings } from './storage';
import type { GradeId, Settings, TopicId } from './types';

export default function App() {
  const [settings, setSettings] = useState<Settings>(() => loadSettings());
  const [round, setRound] = useState<RoundState | null>(null);
  const [place, setPlace] = useState<'grades' | 'grade'>('grades');
  const labels = text(settings.language);

  useEffect(() => {
    document.documentElement.lang = settings.language;
    document.documentElement.dir = settings.language === 'he' ? 'rtl' : 'ltr';
    document.title = labels.title;
    saveSettings(settings);
  }, [labels.title, settings]);

  function leaveRound() {
    setRound(null);
  }

  function openGrade(grade: GradeId) {
    setSettings({ ...settings, grade });
    setPlace('grade');
  }

  function playTopic(topic: TopicId) {
    const next = playSettings(settings, topic);
    setSettings(next);
    setRound(startRound(next));
  }

  function changeRound(update: (current: RoundState) => RoundState) {
    setRound((current) => {
      if (!current) return current;
      const next = update(current);
      if (
        next.feedback === 'correct' &&
        current.status === 'answering' &&
        settings.sound
      ) {
        playCheer();
      }
      return next;
    });
  }

  const screen = screenFor(place, round);

  return (
    <>
      <LanguageFlag
        language={settings.language}
        label={labels.switchTo}
        word={labels.languageWord}
        onToggle={() =>
          setSettings({
            ...settings,
            language: settings.language === 'he' ? 'en' : 'he',
          })
        }
      />
      {screen === 'grades' || screen === 'grade' ? (
        <HomeScreen
          settings={settings}
          labels={labels}
          place={screen}
          onChange={setSettings}
          onOpenGrade={openGrade}
          onBack={() => setPlace('grades')}
          onPlay={playTopic}
        />
      ) : null}
      {screen === 'play' && round ? (
        <PlayScreen
          settings={settings}
          labels={labels}
          round={round}
          onHome={leaveRound}
          onToggleSound={() =>
            setSettings({ ...settings, sound: !settings.sound })
          }
          onSelect={(value) =>
            changeRound((current) => selectChoice(current, value))
          }
          onDigit={(digit) =>
            changeRound((current) =>
              pressDigit(
                current,
                digit,
                String(topicMax(settings.topic)).length,
                topicMax(settings.topic),
              ),
            )
          }
          onErase={() => changeRound((current) => pressErase(current))}
          onHint={() =>
            changeRound((current) =>
              current.hinted ? hideHint(current) : showHint(current),
            )
          }
          onCheck={() => changeRound((current) => checkAnswer(current))}
          onNext={() =>
            changeRound((current) => nextProblem(current, settings))
          }
        />
      ) : null}
      {screen === 'done' && round ? (
        <EndScreen
          labels={labels}
          summary={round.summary}
          outcomes={round.outcomes}
          onAgain={() => setRound(startRound(settings))}
          onHome={leaveRound}
        />
      ) : null}
    </>
  );
}
