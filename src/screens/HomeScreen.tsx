import Buddy from '../components/Buddy';
import SoundButton from '../components/SoundButton';
import type { Copy } from '../i18n';
import { gradeGames, gradeLabel, topicExample, topicLabel } from '../topics';
import { gradeIds, type GradeId, type Settings, type TopicId } from '../types';

type HomeScreenProps = {
  settings: Settings;
  labels: Copy;
  place: 'grades' | 'grade';
  onChange: (settings: Settings) => void;
  onOpenGrade: (grade: GradeId) => void;
  onBack: () => void;
  onPlay: (topic: TopicId) => void;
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
  place,
  onChange,
  onOpenGrade,
  onBack,
  onPlay,
}: HomeScreenProps) {
  function update(patch: Partial<Settings>) {
    onChange({ ...settings, ...patch });
  }

  if (place === 'grades') {
    return (
      <main className="page">
        <div className="column">
          <h1>{labels.title}</h1>
          <Buddy name="capybara" />
          <div className="grade-list">
            {gradeIds.map((grade) => (
              <button
                key={grade}
                type="button"
                className="grade"
                onClick={() => onOpenGrade(grade)}
              >
                {gradeLabel(grade, settings.language)}
              </button>
            ))}
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="page">
      <div className="column">
        <div className="play-tools">
          <button type="button" className="back" onClick={onBack}>
            {labels.home}
          </button>
        </div>
        <h1>{gradeLabel(settings.grade, settings.language)}</h1>
        <div className="home-settings">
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
          <div className="game-list">
            {gradeGames(settings.grade).map((topic) => (
              <button
                key={topic}
                type="button"
                className="game"
                onClick={() => onPlay(topic)}
              >
                <strong>{topicExample(topic)}</strong>
                <small>{topicLabel(topic, settings.language)}</small>
              </button>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
