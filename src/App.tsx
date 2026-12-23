import { defaultLanguage, text } from './i18n';

export default function App() {
  const labels = text(defaultLanguage);

  return (
    <main className="page">
      <div className="column">
        <h1>{labels.title}</h1>
        <p className="nums">6 + 3 = ?</p>
      </div>
    </main>
  );
}
