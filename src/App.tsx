import { useEffect, useState } from 'react';
import LanguageFlag from './components/LanguageFlag';
import { text } from './i18n';
import HomeScreen from './screens/HomeScreen';
import { loadSettings, saveSettings } from './storage';
import type { Settings } from './types';

export default function App() {
  const [settings, setSettings] = useState<Settings>(() => loadSettings());
  const labels = text(settings.language);

  useEffect(() => {
    document.documentElement.lang = settings.language;
    document.documentElement.dir = settings.language === 'he' ? 'rtl' : 'ltr';
    document.title = labels.title;
    saveSettings(settings);
  }, [labels.title, settings]);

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
      <HomeScreen
        settings={settings}
        labels={labels}
        onChange={setSettings}
        onStart={() => undefined}
      />
    </>
  );
}
