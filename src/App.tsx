import { useEffect, useState } from 'react';
import LanguageFlag from './components/LanguageFlag';
import { generateProblem } from './generate';
import type { Copy } from './i18n';
import { text } from './i18n';
import HomeScreen from './screens/HomeScreen';
import PlayScreen from './screens/PlayScreen';
import { loadSettings, saveSettings } from './storage';
import type { Equation, Settings } from './types';

type Screen = 'home' | 'play' | 'done';

function DoneScreen({ labels, onHome }: { labels: Copy; onHome: () => void }) {
  return (
    <main className="page">
      <div className="column">
        <h1>{labels.allDone}</h1>
        <button type="button" className="go" onClick={onHome}>
          {labels.home}
        </button>
      </div>
    </main>
  );
}

export default function App() {
  const [settings, setSettings] = useState<Settings>(() => loadSettings());
  const [screen, setScreen] = useState<Screen>('home');
  const [equation, setEquation] = useState<Equation | null>(null);
  const labels = text(settings.language);

  useEffect(() => {
    document.documentElement.lang = settings.language;
    document.documentElement.dir = settings.language === 'he' ? 'rtl' : 'ltr';
    document.title = labels.title;
    saveSettings(settings);
  }, [labels.title, settings]);

  function goHome() {
    setScreen('home');
    setEquation(null);
  }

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
      {screen === 'home' || !equation ? (
        <HomeScreen
          settings={settings}
          labels={labels}
          onChange={setSettings}
          onStart={() => {
            setEquation(generateProblem(settings.range, settings.operation));
            setScreen('play');
          }}
        />
      ) : null}
      {screen === 'play' && equation ? (
        <PlayScreen
          settings={settings}
          labels={labels}
          equation={equation}
          index={0}
          onHome={goHome}
          onToggleSound={() =>
            setSettings({ ...settings, sound: !settings.sound })
          }
          onStop={() => setScreen('done')}
        />
      ) : null}
      {screen === 'done' ? (
        <DoneScreen labels={labels} onHome={goHome} />
      ) : null}
    </>
  );
}
