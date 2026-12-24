import Buddy from '../components/Buddy';
import SoundButton from '../components/SoundButton';
import type { Copy } from '../i18n';
import type { Settings } from '../types';

type HomeScreenProps = {
  settings: Settings;
  labels: Copy;
  onChange: (settings: Settings) => void;
  onStart: () => void;
};

type Option<T extends string | number> = {
  value: T;
  label: string;
  detail?: string;
};

function OptionRow<T extends string | number>({
  name,
  label,
  value,
  options,
  onPick,
}: {
  name: string;
  label: string;
  value: T;
  options: Option<T>[];
  onPick: (value: T) => void;
}) {
  const settingId = `setting-${name}`;
  return (
    <div className="setting">
      <div className="setting-label" id={settingId}>
        {label}
      </div>
      <div className="setting-options" role="group" aria-labelledby={settingId}>
        {options.map((option) => (
          <button
            key={String(option.value)}
            type="button"
            aria-pressed={option.value === value}
            onClick={() => onPick(option.value)}
          >
            <span dir={/[+−]/.test(option.label) ? 'ltr' : undefined}>
              {option.label}
            </span>
            {option.detail ? <small>{option.detail}</small> : null}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function HomeScreen({
  settings,
  labels,
  onChange,
  onStart,
}: HomeScreenProps) {
  function update(patch: Partial<Settings>) {
    onChange({ ...settings, ...patch });
  }

  return (
    <main className="page">
      <div className="column">
        <h1>{labels.title}</h1>
        <Buddy name="capybara" />
        <button type="button" className="go" onClick={onStart}>
          {labels.go}
        </button>
        <div className="home-settings">
          <OptionRow
            name="range"
            label={labels.range}
            value={settings.range}
            onPick={(range) => update({ range })}
            options={[
              { value: 10, label: labels.upTo10 },
              { value: 100, label: labels.upTo100 },
              { value: 1000, label: labels.upTo1000 },
            ]}
          />
          <OptionRow
            name="operation"
            label={labels.operation}
            value={settings.operation}
            onPick={(operation) => update({ operation })}
            options={[
              { value: 'add', label: labels.add },
              { value: 'subtract', label: labels.subtract },
              { value: 'both', label: labels.both },
            ]}
          />
          <OptionRow
            name="answer"
            label={labels.answer}
            value={settings.answerMode}
            onPick={(answerMode) => update({ answerMode })}
            options={[
              {
                value: 'choices',
                label: labels.choices,
                detail: labels.fourChoices,
              },
              { value: 'type', label: labels.type },
            ]}
          />
          <OptionRow
            name="length"
            label={labels.length}
            value={settings.length}
            onPick={(length) => update({ length })}
            options={[
              { value: 'free', label: labels.free },
              { value: 5, label: '5' },
              { value: 10, label: '10' },
            ]}
          />
          <div className="tool-row">
            <SoundButton
              sound={settings.sound}
              labels={labels}
              onToggle={() => update({ sound: !settings.sound })}
            />
          </div>
        </div>
      </div>
    </main>
  );
}
